// Mappa interattiva degli eventi (gira nel browser).
// - scelta del giorno: tutti, weekend, i prossimi 14 giorni o una data qualsiasi
// - posizione del telefono (solo se l'utente acconsente) oppure un luogo scelto dall'elenco
// - raggio 10, 25, 50 o 100 km, oppure «Tutta Italia» (0 = nessun limite, dal più vicino al più lontano)
// La posizione non lascia mai il telefono: le distanze si calcolano qui.
// Mappa: Leaflet + OpenStreetMap (nessuna chiave a pagamento).

import L from 'leaflet';
import { cuore } from './cuore';
import 'leaflet/dist/leaflet.css';

interface EventoMappa {
  titolo: string;
  url: string;
  categoria: string;
  cat?: string;
  giornoInizio: string; // AAAA-MM-GG
  giornoFine: string;
  fineMs: number;
  quando: string;
  luogo: string;
  localita: string;
  lat: number;
  lon: number;
  approssimata: boolean;
  stato: string;
  nuoveDate: boolean;
  data: { giorno: string; mese: string; settimana: string };
}
interface Centro { slug: string; nome: string; lat: number; lon: number } // slug = codice ISTAT (o codice-frazione)
interface Dati { eventi: EventoMappa[] }

// Riquadro che contiene l'Italia: la mappa parte da qui se non ci sono eventi da inquadrare.
const RIQUADRO_INIZIALE: L.LatLngBoundsExpression = [[35.45, 6.6], [47.15, 18.6]];

type Giorno = 'tutti' | 'weekend' | string; // oppure AAAA-MM-GG
interface Partenza { lat: number; lon: number; nome: string; daGps: boolean; slug?: string; precisione?: number }

const GIORNI_VISIBILI = 14;
const PER_PAGINA = 40;        // schede mostrate nell'elenco; le altre con «Mostra altri»
const CASELLA = 72;           // lato (in pixel) della casella entro cui le puntine vicine si raggruppano in un cerchio col numero
const RAGGI = [10, 25, 50, 100, 0]; // 0 = tutta Italia

// ---------- date (fuso italiano) ----------
const oggiRoma = () =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());

function piuGiorni(iso: string, n: number): string {
  const [a, m, g] = iso.split('-').map(Number);
  return new Date(Date.UTC(a, m - 1, g + n)).toISOString().slice(0, 10);
}
const giornoSettimana = (iso: string) => new Date(`${iso}T12:00:00Z`).getUTCDay(); // 0 = domenica
const formato = (iso: string, opzioni: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...opzioni }).format(new Date(`${iso}T12:00:00Z`));

/** Sabato e domenica di questo fine settimana (se oggi è domenica: solo oggi). */
function weekend(oggi: string): [string, string] {
  const g = giornoSettimana(oggi);
  if (g === 0) return [oggi, oggi];
  if (g === 6) return [oggi, piuGiorni(oggi, 1)];
  const sabato = piuGiorni(oggi, 6 - g);
  return [sabato, piuGiorni(sabato, 1)];
}

// ---------- distanze ----------
function distanzaKm(a: { lat: number; lon: number }, b: { lat: number; lon: number }): number {
  const rad = (x: number) => (x * Math.PI) / 180;
  const h = Math.sin(rad(b.lat - a.lat) / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(rad(b.lon - a.lon) / 2) ** 2;
  return 2 * 6371 * Math.asin(Math.sqrt(h));
}
const testoKm = (km: number) => (km < 1 ? `${Math.max(10, Math.round(km * 100) * 10)} m` : `${km.toLocaleString('it-IT', { maximumFractionDigits: 1 })} km`);

// ---------- testo sicuro dentro l'HTML ----------
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export async function avviaEsplora(): Promise<void> {
  // I dati stanno in un file a parte (mappa-eventi.json): se non arrivano resta l'elenco già scritto nella pagina.
  let dati: Dati;
  try {
    const url = (document.querySelector('.esplora') as HTMLElement).dataset.eventi!;
    const r = await fetch(url);
    if (!r.ok) throw new Error(String(r.status));
    dati = (await r.json()) as Dati;
  } catch {
    return;
  }
  const el = {
    giorni: document.getElementById('giorni')!,
    altraData: document.getElementById('altra-data') as HTMLInputElement,
    usaPosizione: document.getElementById('usa-posizione') as HTMLButtonElement,
    centro: document.getElementById('centro') as HTMLInputElement,
    elencoLuoghi: document.getElementById('elenco-luoghi') as HTMLDataListElement,
    raggi: document.getElementById('raggi')!,
    statoPosizione: document.getElementById('stato-posizione')!,
    titolo: document.getElementById('titolo-risultati')!,
    risultati: document.getElementById('risultati')!,
    mappa: document.getElementById('mappa')!,
    notaMappa: document.getElementById('nota-mappa')!,
  };

  // ----- stato iniziale, letto dall'indirizzo (così un link si può condividere) -----
  const parametri = new URLSearchParams(location.search);
  let giorno: Giorno = parametri.get('giorno') ?? 'tutti';
  if (giorno !== 'tutti' && giorno !== 'weekend' && !/^\d{4}-\d{2}-\d{2}$/.test(giorno)) giorno = 'tutti';
  let raggio = parametri.has('r') && RAGGI.includes(Number(parametri.get('r'))) ? Number(parametri.get('r')) : 25;
  let partenza: Partenza | null = null;
  let lista: (EventoMappa & { km?: number })[] = []; // eventi che passano i filtri
  let mostrati = PER_PAGINA;                          // quante schede dell'elenco sono visibili

  // ----- elenco dei luoghi di partenza (comuni e frazioni), scaricato solo quando serve -----
  let luoghi: Centro[] | null = null;
  const etichetta = (c: Centro) => c.nome;
  const normalizza = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  async function caricaLuoghi(): Promise<Centro[]> {
    if (luoghi) return luoghi;
    const url = (document.querySelector('.esplora') as HTMLElement).dataset.luoghi!;
    const risposta = await fetch(url);
    const { luoghi: righe } = (await risposta.json()) as { luoghi: [string, string, string, number, number][] };
    luoghi = righe.map(([slug, nome, sigla, lat, lon]) => ({ slug, nome: `${nome} (${sigla})`, lat, lon }));
    return luoghi;
  }
  // Con tutti i comuni d'Italia l'elenco è lungo: si propongono solo le prime 40 corrispondenze a ciò che si scrive.
  function suggerimenti(testo: string) {
    if (!luoghi) return;
    const q = normalizza(testo.trim());
    if (q.length < 2) { el.elencoLuoghi.innerHTML = ''; return; }
    const inizio: Centro[] = [], dentro: Centro[] = [];
    for (const c of luoghi) {
      const n = normalizza(c.nome);
      if (n.startsWith(q)) inizio.push(c); else if (n.includes(q)) dentro.push(c);
      if (inizio.length >= 40) break;
    }
    el.elencoLuoghi.innerHTML = inizio.concat(dentro).slice(0, 40).map((c) => `<option value="${esc(etichetta(c))}"></option>`).join('');
  }

  // ----- mappa -----
  const mappa = L.map(el.mappa, { scrollWheelZoom: false }).fitBounds(RIQUADRO_INIZIALE);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    alt: 'Mappa di OpenStreetMap',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(mappa);
  const livelloEventi = L.layerGroup().addTo(mappa);
  const livelloPartenza = L.layerGroup().addTo(mappa);
  const icone = new Map<string, L.DivIcon>();
  /** Puntina colorata come la testata della categoria (grigia se concluso; bordo tratteggiato se la posizione è solo il centro del paese). */
  const icona = (cat: string | undefined, concluso: boolean, approssimata: boolean): L.DivIcon => {
    const chiave = `${concluso ? 'concluso' : cat || 'altro'}${approssimata ? '-ap' : ''}`;
    let i = icone.get(chiave);
    if (!i) {
      i = L.divIcon({ className: `puntina ${concluso ? 'puntina--concluso' : `puntina--${cat || 'altro'}`}${approssimata ? ' puntina--approssimata' : ''}`, html: '<span></span>', iconSize: [30, 30], iconAnchor: [15, 30] });
      icone.set(chiave, i);
    }
    return i;
  };

  // ----- filtro -----
  function eventiFiltrati(): (EventoMappa & { km?: number })[] {
    const adesso = Date.now();
    let lista = dati.eventi.slice();
    if (giorno === 'tutti') lista = lista.filter((e) => e.fineMs >= adesso);
    else if (giorno === 'weekend') {
      const [sab, dom] = weekend(oggiRoma());
      lista = lista.filter((e) => e.giornoInizio <= dom && e.giornoFine >= sab && e.fineMs >= adesso);
    } else lista = lista.filter((e) => e.giornoInizio <= giorno && giorno <= e.giornoFine);

    if (!partenza) return lista;
    const p = partenza;
    return lista
      .map((e) => ({ ...e, km: distanzaKm(p, e) }))
      .filter((e) => raggio === 0 || e.km <= raggio)
      .sort((a, b) => a.km - b.km);
  }

  function descrizioneGiorno(): string {
    if (giorno === 'tutti') return 'in programma';
    const oggi = oggiRoma();
    if (giorno === 'weekend') {
      const [sab, dom] = weekend(oggi);
      return sab === dom ? 'oggi, domenica' : `nel weekend (${formato(sab, { day: 'numeric' })}-${formato(dom, { day: 'numeric', month: 'long' })})`;
    }
    if (giorno === oggi) return 'oggi';
    if (giorno === piuGiorni(oggi, 1)) return 'domani';
    return formato(giorno, { weekday: 'long', day: 'numeric', month: 'long' });
  }

  // ----- disegno -----
  function disegnaGiorni(): void {
    const oggi = oggiRoma();
    const conta = (g: string) => dati.eventi.filter((e) => e.stato !== 'annullato' && e.giornoInizio <= g && g <= e.giornoFine).length;
    const bottoni: string[] = [
      `<button type="button" class="chip" data-giorno="tutti" aria-pressed="${giorno === 'tutti'}">Tutti</button>`,
      `<button type="button" class="chip" data-giorno="weekend" aria-pressed="${giorno === 'weekend'}">Weekend</button>`,
    ];
    for (let i = 0; i < GIORNI_VISIBILI; i++) {
      const g = piuGiorni(oggi, i);
      const n = conta(g);
      const nome = i === 0 ? 'Oggi' : i === 1 ? 'Domani' : formato(g, { weekday: 'short' });
      bottoni.push(
        `<button type="button" class="giorno${n ? '' : ' giorno--vuoto'}" data-giorno="${g}" aria-pressed="${giorno === g}"
          aria-label="${esc(formato(g, { weekday: 'long', day: 'numeric', month: 'long' }))}: ${n ? `${n} event${n === 1 ? 'o' : 'i'}` : 'nessun evento'}">
          <span class="giorno__nome">${esc(nome)}</span>
          <span class="giorno__num">${formato(g, { day: 'numeric' })}</span>
          <span class="giorno__mese">${esc(formato(g, { month: 'short' }))}</span>
          <span class="giorno__conta">${n || '·'}</span>
        </button>`,
      );
    }
    el.giorni.innerHTML = bottoni.join('');
    el.altraData.value = /^\d{4}-/.test(giorno) ? giorno : '';
    // Porta in vista il giorno scelto nella striscia
    // (si sposta solo la striscia, mai la pagina: scrollIntoView farebbe saltare la home più in basso)
    const scelto = el.giorni.querySelector<HTMLElement>('[aria-pressed="true"]');
    if (scelto) el.giorni.scrollLeft = scelto.offsetLeft - (el.giorni.clientWidth - scelto.offsetWidth) / 2;
  }

  /** Scheda che sale dal fondo della mappa quando si tocca una puntina (al posto del fumetto). */
  const schedaMappa = document.createElement('div');
  schedaMappa.className = 'mappa-scheda';
  schedaMappa.hidden = true;
  el.mappa.appendChild(schedaMappa);
  L.DomEvent.disableClickPropagation(schedaMappa);
  L.DomEvent.disableScrollPropagation(schedaMappa);
  const chiudiScheda = (): void => { schedaMappa.hidden = true; };
  schedaMappa.addEventListener('click', (ev) => { if ((ev.target as HTMLElement).closest('[data-chiudi]')) chiudiScheda(); });
  mappa.on('click', chiudiScheda);

  function apriScheda(e: EventoMappa & { km?: number }): void {
    schedaMappa.dataset.cat = e.cat || '';
    schedaMappa.innerHTML = `<div class="mappa-scheda__testata"><span>${esc(e.categoria)}</span><button type="button" data-chiudi aria-label="Chiudi">×</button></div>
      <div class="mappa-scheda__corpo">
        <a class="mappa-scheda__titolo" href="${esc(e.url)}">${esc(e.titolo)}</a>
        <p>${esc(e.quando)}</p>
        <p>${esc(e.luogo)}${e.km !== undefined ? ` · a ${testoKm(e.km)}` : ''}</p>
        ${e.approssimata ? '<small>Posizione indicativa (centro del paese)</small>' : ''}
        <div class="mappa-scheda__azioni">
          <a class="bottone" href="${esc(e.url)}">Apri evento</a>
          <a class="bottone bottone--secondario" href="https://www.google.com/maps/dir/?api=1&destination=${e.lat},${e.lon}" rel="noopener">Indicazioni</a>
        </div>
      </div>`;
    schedaMappa.hidden = false;
    // Se la puntina finisce sotto la scheda, sposta la mappa in modo che resti visibile.
    const alto = el.mappa.clientHeight, ingombro = schedaMappa.offsetHeight + 40;
    const y = mappa.latLngToContainerPoint([e.lat, e.lon]).y;
    if (y > alto - ingombro) mappa.panBy([0, y - (alto - ingombro)], { animate: true });
  }

  /** Elenco a pagine: solo le prime «mostrati» schede, le altre con il pulsante «Mostra altri». */
  function disegnaElenco(): void {
    const adesso = Date.now();
    if (!lista.length) {
      const dove = descrizioneDove();
      const allarga = partenza && raggio !== 0 ? ' oppure <button type="button" class="collegamento" data-allarga>cerca in tutta Italia</button>' : '';
      el.risultati.innerHTML = `<li class="vuoto">Nessun evento ${esc(descrizioneGiorno())}${esc(dove)}. Prova un altro giorno${allarga}.</li>`;
      return;
    }
    const schede = lista.slice(0, mostrati).map((e, i) => {
      const concluso = e.fineMs < adesso;
      const etichetta = e.stato === 'annullato' ? ['Annullato', 'annullato'] : e.stato === 'rinviato' ? ['Rinviato', 'nuove-date'] : concluso ? ['Concluso', 'concluso'] : e.nuoveDate ? ['Nuove date', 'nuove-date'] : null;
      return `<li class="scheda${concluso ? ' scheda--conclusa' : ''}"${e.cat ? ` data-cat="${esc(e.cat)}"` : ''}>
        <div class="data" aria-hidden="true"><span class="data__settimana">${esc(e.data.settimana)}</span><span class="data__giorno">${esc(e.data.giorno)}</span><span class="data__mese">${esc(e.data.mese)}</span></div>
        <div>
          <span class="scheda__categoria">${esc(e.categoria)}</span>${etichetta ? ` <span class="stato stato--${etichetta[1]}">${etichetta[0]}</span>` : ''}
          <h3 class="scheda__titolo"><a href="${esc(e.url)}">${esc(e.titolo)}</a></h3>
          <p class="scheda__info">${esc(e.quando)} · ${esc(e.luogo)}, ${esc(e.localita)}</p>
          ${e.km !== undefined ? `<p class="scheda__distanza">a ${testoKm(e.km)}${partenza?.daGps ? ' da te' : ` da ${esc(partenza!.nome)}`}</p>` : ''}
          <button type="button" class="vedi-mappa" data-indice="${i}">Mostra sulla mappa</button>
        </div>
        ${concluso ? '' : cuore(e.url, e.titolo)}
      </li>`;
    });
    const restanti = lista.length - mostrati;
    if (restanti > 0) schede.push(`<li class="altri"><button type="button" class="bottone bottone--secondario" data-altri>Mostra altri ${Math.min(PER_PAGINA, restanti)} (ne restano ${restanti.toLocaleString('it-IT')})</button></li>`);
    el.risultati.innerHTML = schede.join('');
  }

  /**
   * Puntine raggruppate: la zona visibile è divisa in caselle di CASELLA pixel. Una casella con un solo evento
   * mostra la puntina, con più eventi mostra un cerchio col numero. Toccando il cerchio la mappa ingrandisce;
   * se gli eventi sono nello stesso punto (o la mappa è già al massimo) si apre la scheda con l'elenco.
   */
  function disegnaPuntine(): void {
    livelloEventi.clearLayers();
    const adesso = Date.now();
    const zona = mappa.getBounds().pad(0.05);
    const zoom = mappa.getZoom();
    const caselle = new Map<string, (EventoMappa & { km?: number })[]>();
    for (const e of lista) {
      if (!zona.contains([e.lat, e.lon])) continue;
      const pt = mappa.project([e.lat, e.lon], zoom);
      const chiave = `${Math.floor(pt.x / CASELLA)}:${Math.floor(pt.y / CASELLA)}`;
      const g = caselle.get(chiave);
      if (g) g.push(e); else caselle.set(chiave, [e]);
    }
    for (const gruppo of caselle.values()) {
      if (gruppo.length === 1) {
        const e = gruppo[0];
        L.marker([e.lat, e.lon], { icon: icona(e.cat, e.fineMs < adesso, e.approssimata), title: e.titolo, alt: e.titolo })
          .on('click', () => apriScheda(e))
          .addTo(livelloEventi);
        continue;
      }
      const lat = gruppo.reduce((t, e) => t + e.lat, 0) / gruppo.length;
      const lon = gruppo.reduce((t, e) => t + e.lon, 0) / gruppo.length;
      const grande = gruppo.length >= 100 ? ' gruppo--grande' : gruppo.length >= 10 ? ' gruppo--medio' : '';
      L.marker([lat, lon], {
        icon: L.divIcon({ className: `gruppo${grande}`, html: `<span>${gruppo.length >= 1000 ? Math.round(gruppo.length / 100) / 10 + 'k' : gruppo.length}</span>`, iconSize: [40, 40] }),
        title: `${gruppo.length} eventi`, alt: `${gruppo.length} eventi qui`,
      }).on('click', () => {
        const limiti = L.latLngBounds(gruppo.map((e) => L.latLng(e.lat, e.lon)));
        const stessoPunto = limiti.getNorthEast().equals(limiti.getSouthWest(), 1e-5);
        if (stessoPunto || zoom >= mappa.getMaxZoom() - 1) apriElenco(gruppo);
        else mappa.fitBounds(limiti, { padding: [48, 48], maxZoom: mappa.getMaxZoom() - 1 });
      }).addTo(livelloEventi);
    }
    const conIndicative = [...caselle.values()].some((g) => g.some((e) => e.approssimata));
    el.notaMappa.textContent = conIndicative ? 'Puntine con il bordo tratteggiato e leggere: posizione indicativa (centro del paese), il luogo esatto non è noto.' : '';
  }

  /** Scheda con l'elenco degli eventi che stanno nello stesso punto. */
  function apriElenco(gruppo: (EventoMappa & { km?: number })[]): void {
    schedaMappa.dataset.cat = '';
    const ordinati = gruppo.slice().sort((x, y) => x.giornoInizio.localeCompare(y.giornoInizio));
    schedaMappa.innerHTML = `<div class="mappa-scheda__testata"><span>${ordinati.length} eventi in questo punto</span><button type="button" data-chiudi aria-label="Chiudi">×</button></div>
      <ul class="mappa-scheda__elenco">${ordinati.slice(0, 30).map((e) => `<li><a href="${esc(e.url)}"><b>${esc(e.titolo)}</b><span>${esc(e.quando)} · ${esc(e.luogo)}</span></a></li>`).join('')}</ul>
      ${ordinati.length > 30 ? `<p class="mappa-scheda__altri">…e altri ${ordinati.length - 30}. Scegli un giorno o una categoria per restringere.</p>` : ''}`;
    schedaMappa.hidden = false;
  }

  function descrizioneDove(): string {
    const nomePartenza = partenza ? (partenza.daGps ? 'te' : partenza.nome) : '';
    return !partenza ? '' : raggio === 0 ? ` in tutta Italia, dal più vicino a ${nomePartenza}` : ` entro ${raggio} km da ${nomePartenza}`;
  }

  function disegnaRisultati(): void {
    lista = eventiFiltrati();
    mostrati = PER_PAGINA;
    const quanti = lista.length === 0 ? 'Nessun evento' : lista.length === 1 ? '1 evento' : `${lista.length.toLocaleString('it-IT')} eventi`;
    el.titolo.textContent = `${quanti} ${descrizioneGiorno()}${descrizioneDove()}`;
    disegnaElenco();

    // partenza e cerchio del raggio
    livelloPartenza.clearLayers();
    if (partenza) {
      const centro = L.latLng(partenza.lat, partenza.lon);
      if (raggio > 0) L.circle(centro, { radius: raggio * 1000, className: 'cerchio-raggio', interactive: false }).addTo(livelloPartenza);
      L.circleMarker(centro, { radius: 8, className: 'punto-partenza', interactive: true })
        .bindTooltip(partenza.daGps ? 'Sei qui' : partenza.nome)
        .addTo(livelloPartenza);
    }

    // inquadratura (senza animazione, così le puntine si calcolano sulla zona già a posto)
    const punti: L.LatLng[] = lista.map((e) => L.latLng(e.lat, e.lon));
    if (partenza) punti.push(L.latLng(partenza.lat, partenza.lon));
    if (punti.length > 1) mappa.fitBounds(L.latLngBounds(punti), { padding: [36, 36], maxZoom: 15, animate: false });
    else if (punti.length === 1) mappa.setView(punti[0], 14, { animate: false });
    else if (partenza && raggio > 0) mappa.fitBounds(L.latLng(partenza.lat, partenza.lon).toBounds(raggio * 2000), { animate: false });
    disegnaPuntine();
  }

  function disegnaDove(): void {
    el.raggi.hidden = !partenza;
    el.raggi.querySelectorAll<HTMLButtonElement>('[data-raggio]').forEach((b) => b.setAttribute('aria-pressed', String(Number(b.dataset.raggio) === raggio)));
    if (document.activeElement !== el.centro) el.centro.value = partenza && !partenza.daGps ? partenza.nome : '';
  }

  function aggiornaIndirizzo(): void {
    const p = new URLSearchParams();
    if (giorno !== 'tutti') p.set('giorno', giorno);
    if (partenza && !partenza.daGps && partenza.slug) p.set('da', partenza.slug); // la posizione GPS non va mai nell'indirizzo
    if (partenza) p.set('r', String(raggio));
    const q = p.toString();
    history.replaceState(null, '', q ? `?${q}` : location.pathname);
  }

  function aggiorna(): void {
    disegnaGiorni();
    disegnaDove();
    disegnaRisultati();
    aggiornaIndirizzo();
  }

  // ----- posizione del telefono -----
  const messaggio = (testo: string, tipo: 'info' | 'ok' | 'errore' = 'info') => {
    el.statoPosizione.textContent = testo;
    el.statoPosizione.dataset.tipo = tipo;
  };

  function chiediPosizione(silenzioso = false): void {
    if (!('geolocation' in navigator)) {
      messaggio('Questo browser non può dare la posizione. Scegli un luogo dall\'elenco.', 'errore');
      return;
    }
    if (!silenzioso) messaggio('Sto cercando la tua posizione…');
    el.usaPosizione.disabled = true;
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        el.usaPosizione.disabled = false;
        partenza = { lat: pos.coords.latitude, lon: pos.coords.longitude, nome: 'la tua posizione', daGps: true, precisione: pos.coords.accuracy };
        messaggio(`Posizione trovata (precisione circa ${testoKm(pos.coords.accuracy / 1000)}).`, 'ok');
        aggiorna();
      },
      (errore) => {
        el.usaPosizione.disabled = false;
        if (silenzioso) return;
        if (errore.code === errore.PERMISSION_DENIED)
          messaggio('Non hai dato il permesso per la posizione. Per attivarlo: tocca il lucchetto accanto all\'indirizzo del sito, poi Autorizzazioni → Posizione → Consenti. Oppure scegli un luogo dall\'elenco.', 'errore');
        else if (errore.code === errore.POSITION_UNAVAILABLE)
          messaggio('Il telefono non trova la posizione. Controlla che la localizzazione sia accesa (tendina in alto → Posizione) e riprova.', 'errore');
        else messaggio('Ci sta mettendo troppo. Riprova, oppure scegli un luogo dall\'elenco.', 'errore');
      },
      { enableHighAccuracy: false, timeout: 15000, maximumAge: 5 * 60 * 1000 },
    );
  }

  // Pulsante sulla mappa: porta la vista sulla tua posizione (la chiede solo al tocco).
  const Centra = L.Control.extend({
    onAdd() {
      const b = L.DomUtil.create('button', 'mappa-centra') as HTMLButtonElement;
      b.type = 'button';
      b.setAttribute('aria-label', 'Centra sulla mia posizione');
      b.title = 'Centra sulla mia posizione';
      b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/><circle cx="12" cy="12" r="7.5"/></svg>';
      L.DomEvent.disableClickPropagation(b);
      b.addEventListener('click', () => {
        if (partenza?.daGps) mappa.setView([partenza.lat, partenza.lon], Math.max(mappa.getZoom(), 13));
        else chiediPosizione();
      });
      return b;
    },
  });
  new Centra({ position: 'topleft' }).addTo(mappa);

  // ----- eventi dei controlli -----
  el.giorni.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-giorno]');
    if (!b) return;
    giorno = b.dataset.giorno!;
    aggiorna();
  });
  el.altraData.addEventListener('change', () => {
    if (el.altraData.value) { giorno = el.altraData.value; aggiorna(); }
  });
  el.usaPosizione.addEventListener('click', () => chiediPosizione());
  el.centro.addEventListener('focus', () => { caricaLuoghi().catch(() => {}); }, { once: true });
  const scegliLuogo = async () => {
    const testo = el.centro.value.trim().toLowerCase();
    if (!testo) {
      if (partenza && !partenza.daGps) { partenza = null; messaggio(''); aggiorna(); }
      return;
    }
    const elenco = await caricaLuoghi();
    // prima il nome esatto con la sigla, poi il solo nome del paese
    const esatti = elenco.filter((x) => x.nome.toLowerCase() === testo);
    const soloNome = elenco.filter((x) => x.nome.toLowerCase().replace(/ \([a-z]{2}\)$/, '') === testo);
    const c = esatti[0] ?? (soloNome.length === 1 ? soloNome[0] : undefined);
    if (!c && soloNome.length > 1) { messaggio('Ci sono più paesi con questo nome: scegline uno dai suggerimenti, con la sigla della provincia.', 'errore'); return; }
    if (!c) { messaggio('Non trovo questo paese. Scegli uno dei suggerimenti.', 'errore'); return; }
    partenza = { ...c, daGps: false };
    el.centro.value = c.nome;
    el.centro.blur();
    messaggio(`Parti da ${c.nome}.`);
    aggiorna();
  };
  el.centro.addEventListener('input', () => { caricaLuoghi().then(() => suggerimenti(el.centro.value)).catch(() => {}); });
  el.centro.addEventListener('change', scegliLuogo);
  el.centro.addEventListener('keydown', (ev) => { if (ev.key === 'Enter') { ev.preventDefault(); scegliLuogo(); } });
  el.risultati.addEventListener('click', (ev) => {
    const bersaglio = ev.target as HTMLElement;
    if (bersaglio.closest('[data-allarga]')) { raggio = 0; aggiorna(); return; }
    if (bersaglio.closest('[data-altri]')) { mostrati += PER_PAGINA; disegnaElenco(); return; }
    const vedi = bersaglio.closest<HTMLButtonElement>('.vedi-mappa');
    if (vedi) {
      const e = lista[Number(vedi.dataset.indice)];
      if (!e) return;
      el.mappa.scrollIntoView({ behavior: 'smooth', block: 'center' });
      mappa.setView([e.lat, e.lon], Math.max(mappa.getZoom(), 15), { animate: false });
      apriScheda(e);
    }
  });
  // Spostando o ingrandendo la mappa si ridisegnano le puntine della zona visibile.
  let attesaPuntine: number | undefined;
  mappa.on('moveend', () => { window.clearTimeout(attesaPuntine); attesaPuntine = window.setTimeout(disegnaPuntine, 120); });
  el.raggi.addEventListener('click', (ev) => {
    const b = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-raggio]');
    if (!b) return;
    raggio = Number(b.dataset.raggio);
    aggiorna();
  });

  aggiorna();

  // Partenza scritta nell'indirizzo (?da=codice): carica l'elenco e applicala.
  const daParametro = parametri.get('da');
  if (daParametro) {
    caricaLuoghi().then((elenco) => {
      const c = elenco.find((x) => x.slug === daParametro);
      if (c) { partenza = { ...c, daGps: false }; messaggio(`Parti da ${c.nome}.`); aggiorna(); }
    }).catch(() => {});
  }

  // La posizione personale si usa SOLO quando si tocca «Usa la mia posizione»: mai in automatico,
  // così chi vuole guardare altrove (anche oltre i 100 km) vede subito tutti gli eventi.

}
