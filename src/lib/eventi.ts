// Eventi: legge src/data/eventi.json, controlla che i dati siano completi
// e aggiunge ciò che serve alle pagine (indirizzo della pagina, stato, luogo completo).
// Se un dato è sbagliato la costruzione del sito si ferma con un messaggio chiaro.

import { cercaCoordinateEvento } from './osmGrezzi';
import { cercaGeocodificata } from './geocodifica';
import grezzi from '../data/eventi.json';
import { GIORNI_INDICE, FASE, SOLO_CITTA_SCELTE } from './indicizzazione';
import scelte from '../data/citta-scelte.json';
import categorieDati from '../data/categorie.json';
import reindirizzamenti from '../data/reindirizzamenti.json';
import { comune as trovaComune, provincia, regione, regioni, provinceDi, percorsoComune, percorsoFrazione } from './luoghi';
import type { Comune, Frazione, Provincia, Regione } from './luoghi';
import { istante, fineGiornata, haOrario, leggi } from './date';

export type TipoPrezzo = 'gratuito' | 'euro' | 'offerta' | 'non-indicato';
export type Stato = 'pubblicato' | 'annullato' | 'rinviato' | 'in-revisione';

export interface Fonte { nome: string; tipo: 'ufficiale' | 'stampa' | 'aggregatore' | 'organizzatore'; url: string; consultata: string }
export interface Categoria { slug: string; nome: string; plurale: string }

export interface EventoGrezzo {
  slug: string;
  titolo: string;
  categoria: string;
  inizio: string;
  fine: string | null;
  luogo: string;
  indirizzo: string;
  cap?: string | null; // facoltativo: se manca si usa quello della frazione o del comune
  comune: string;
  frazione: string | null;
  lat: number;
  lon: number;
  coordinateApprossimate: boolean;
  descrizione: string;
  prezzo: { tipo: TipoPrezzo; importo?: number };
  prenotazione: string | null;
  organizzatore: string | null;
  stato: Stato;
  inizioPrecedente: string | null;
  fonti: Fonte[];
  inserito: string;
  inseritoDa?: 'giuseppe' | 'ia' | 'organizzatore';
}

export interface Evento extends EventoGrezzo {
  anno: number;
  percorso: string; // es. /evento/2026/calici-a-corte-minturno/
  comuneDati: Comune;
  frazioneDati: Frazione | null;
  provinciaDati: Provincia;
  regioneDati: Regione;
  categoriaDati: Categoria;
  inizioIstante: Date;
  fineIstante: Date; // quando l'evento si considera finito
  concluso: boolean;
  /** Concluso da più di GIORNI_ARCHIVIO giorni: la sua pagina non si costruisce più, resta solo nell'archivio per mese (/archivio/). */
  archiviato: boolean;
  /** Pagina da far indicizzare ai motori di ricerca: in corso o che inizia entro GIORNI_INDICE giorni, e scheda di qualità (filtroQualita). */
  indicizzabile: boolean;
  conImmagine: boolean; // ha un'immagine PNG propria (solo eventi non conclusi che iniziano entro 30 giorni): le altre usano l'immagine comune
  etichettaStato: string | null; // "Concluso", "Nuove date", "Annullato", "Rinviato"
}

export const categorie: Categoria[] = categorieDati;

/** Dopo questi giorni dalla fine, la pagina di un evento non si costruisce più (alleggerisce il sito: restano l'elenco dell'archivio e i dati grezzi). */
export const GIORNI_ARCHIVIO = 7;
const ORA = new Date(); // momento della costruzione del sito (si rigenera più volte al giorno)

function errore(e: Partial<EventoGrezzo>, messaggio: string): never {
  throw new Error(`[eventi.json] Evento "${e.titolo ?? e.slug ?? '?'}": ${messaggio}`);
}

function controlla(e: EventoGrezzo): void {
  const obbligatori: (keyof EventoGrezzo)[] = ['slug', 'titolo', 'categoria', 'inizio', 'luogo', 'comune', 'descrizione', 'stato', 'fonti', 'inserito'];
  for (const campo of obbligatori) if (!e[campo]) errore(e, `manca il campo "${campo}"`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(e.slug)) errore(e, `slug non valido "${e.slug}" (solo minuscole, numeri e trattini)`);
  leggi(e.inizio);
  if (e.fine) {
    leggi(e.fine);
    if (istante(e.fine) < istante(e.inizio)) errore(e, 'la fine è prima dell\'inizio');
    if (haOrario(e.inizio) !== haOrario(e.fine)) errore(e, 'inizio e fine devono avere entrambi l\'orario o nessuno dei due');
  }
  if (!categorie.some((c) => c.slug === e.categoria)) errore(e, `categoria sconosciuta "${e.categoria}"`);
  const c = trovaComune(e.comune);
  if (!c) errore(e, `comune con codice ISTAT ${e.comune} non presente in territorio.json`);
  if (e.frazione && !c.frazioni.some((f) => f.slug === e.frazione)) errore(e, `frazione "${e.frazione}" non presente in ${c.nome}`);
  if (typeof e.lat !== 'number' || typeof e.lon !== 'number') errore(e, 'mancano le coordinate');
  if (!['pubblicato', 'annullato', 'rinviato', 'in-revisione'].includes(e.stato)) errore(e, `stato sconosciuto "${e.stato}"`);
  if (!e.fonti.length) errore(e, 'serve almeno una fonte');
  if (/@|\b\d{3}[\s.]?\d{6,7}\b/.test(`${e.descrizione} ${e.organizzatore ?? ''}`))
    errore(e, 'la descrizione o l\'organizzatore sembrano contenere un\'email o un telefono: i contatti non si pubblicano');
}

/**
 * Frazione scritta nel luogo, nell'indirizzo o nel titolo («Piazza Rotelli, Scauri»). Chi importa gli eventi indica solo il comune:
 * senza questo passaggio la pagina di Scauri restava vuota anche con eventi a Scauri (26/12/2026).
 */
function frazioneDaTesto(e: EventoGrezzo): Frazione | null {
  const frazioni = trovaComune(e.comune)?.frazioni ?? [];
  if (frazioni.length === 0) return null;
  for (const testo of [e.luogo, e.indirizzo, e.titolo]) {
    const t = ` ${(testo ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ')} `;
    const trovata = frazioni.map((f) => ({ f, i: t.indexOf(` ${f.slug.replace(/-/g, ' ')} `) })).filter((x) => x.i >= 0).sort((a, b) => a.i - b.i)[0];
    if (trovata) return trovata.f;
  }
  return null;
}

function arricchisci(e0: EventoGrezzo): Evento {
  // Se la posizione era solo il centro del paese, si cerca il luogo vero in OpenStreetMap (stesso comune, nome molto simile).
  let e = e0;
  const daTesto = e0.frazione ? null : frazioneDaTesto(e0);
  if (daTesto) e = { ...e0, frazione: daTesto.slug, ...(e0.coordinateApprossimate ? { lat: daTesto.lat, lon: daTesto.lon } : {}) };
  if (e0.coordinateApprossimate) {
    const o = cercaCoordinateEvento(e0.luogo, e0.comune);
    if (o) e = { ...e, lat: o.lat, lon: o.lon, coordinateApprossimate: false };
    else {
      const g = cercaGeocodificata(e0.luogo, e0.indirizzo, e0.comune);
      if (g) e = { ...e, lat: g.lat, lon: g.lon, coordinateApprossimate: false };
    }
  }
  const comuneDati = trovaComune(e.comune)!;
  const frazioneDati = e.frazione ? comuneDati.frazioni.find((f) => f.slug === e.frazione)! : null;
  const provinciaDati = provincia(comuneDati.provincia);
  const regioneDati = regione(provinciaDati.regione);
  const inizioIstante = istante(e.inizio);
  // Fine: l'orario di fine se c'è, altrimenti la fine della giornata (ultima o unica).
  const fineIstante = e.fine
    ? haOrario(e.fine) ? istante(e.fine) : fineGiornata(e.fine)
    : fineGiornata(e.inizio);
  const concluso = fineIstante < ORA;

  let etichettaStato: string | null = null;
  if (e.stato === 'annullato') etichettaStato = 'Annullato';
  else if (e.stato === 'rinviato') etichettaStato = 'Rinviato a data da definire';
  else if (concluso) etichettaStato = 'Concluso';
  else if (e.inizioPrecedente) etichettaStato = 'Nuove date';

  return {
    ...e,
    anno: leggi(e.inizio).anno,
    percorso: `/evento/${leggi(e.inizio).anno}/${e.slug}/`,
    comuneDati,
    frazioneDati,
    provinciaDati,
    regioneDati,
    categoriaDati: categorie.find((c) => c.slug === e.categoria)!,
    inizioIstante,
    fineIstante,
    concluso,
    archiviato: concluso && fineIstante.getTime() < ORA.getTime() - GIORNI_ARCHIVIO * 86400000,
    conImmagine: !concluso && inizioIstante.getTime() <= ORA.getTime() + 30 * 86400000,
    indicizzabile: GIORNI_INDICE > 0 && !concluso && inizioIstante.getTime() <= ORA.getTime() + GIORNI_INDICE * 86400000,
    etichettaStato,
  };
}

function carica(): Evento[] {
  // Si controllano TUTTI gli eventi, anche quelli "in-revisione" (non pubblicati): così un evento
  // approvato più tardi non può rompere la costruzione del sito.
  const tutti = grezzi as EventoGrezzo[];
  tutti.forEach(controlla);
  // Un indirizzo che è già un reindirizzamento (scheda doppia unita) non può essere anche una pagina evento: se per un momento
  // restano tutti e due (ricerca e unione dei doppioni in contemporanea), vince il reindirizzamento e la scheda si salta.
  const lista = tutti.filter((e) => e.stato !== 'in-revisione' && !(`/evento/${leggi(e.inizio).anno}/${e.slug}/` in (reindirizzamenti as Record<string, string>)));
  const visti = new Set<string>();
  for (const e of lista) {
    const chiave = `${leggi(e.inizio).anno}/${e.slug}`;
    if (visti.has(chiave)) errore(e, `indirizzo doppio /evento/${chiave}/: cambia lo slug, ad esempio aggiungendo la data`);
    visti.add(chiave);
  }
  return filtroQualita(lista.map(arricchisci).sort((a, b) => a.inizioIstante.getTime() - b.inizioIstante.getTime()));
}

/** Caratteri minimi della descrizione perché una scheda entri nell'indice dei motori di ricerca. */
export const DESCRIZIONE_MINIMA_INDICE = 200;
/** Giorni minimi tra l'inserimento della scheda e la fine dell'evento: con meno, Google arriva quando è già finito. */
export const ANTICIPO_MINIMO_INDICE = 21;
const normalizza = (t: string) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// Titoli di programmi, stagioni e articoli-elenco: non sono un singolo evento con una data e un luogo.
const ELENCO = /guida completa|\b(calendario|programma|programmazione|cartellone|agenda|rassegna|stagion[ei]|cors[oi])\b/;

// Dal 27/12/2026 si propongono solo le schede delle città su cui si punta (src/data/citta-scelte.json).
const codiciScelti = new Set(scelte.citta.map((c) => c.codice));

/** Scheda abbastanza completa e affidabile da proporre a Google. Non dipende dal giorno: una scheda non entra ed esce di continuo. */
function schedaDiQualita(e: Evento): boolean {
  if (SOLO_CITTA_SCELTE && FASE === 2 && !codiciScelti.has(e.comune)) return false;
  if (e.descrizione.trim().length < DESCRIZIONE_MINIMA_INDICE) return false;
  if (!e.organizzatore) return false;
  if (!e.fonti.some((f) => f.tipo === 'ufficiale' || f.tipo === 'organizzatore')) return false;
  if (ELENCO.test(normalizza(e.titolo))) return false;
  return e.fineIstante.getTime() - Date.parse(e.inserito) >= ANTICIPO_MINIMO_INDICE * 86400000;
}

// Filtro di qualità per l'indice (14/12/2026, reso più severo il 22/12/2026). Il 12/11/2026 Google ha tolto quasi tutto il sito dai
// risultati, home compresa, e da allora legge poche pagine al giorno: proporne 2.000 al giorno che cambiano di continuo non serve.
// Nell'indice entrano solo le schede complete, con fonte ufficiale o di chi organizza, inserite con anticipo; per lo stesso evento
// ripetuto nello stesso comune (stesso titolo) solo la prossima data. Le altre restano online con «noindex».
function filtroQualita(lista: Evento[]): Evento[] {
  const visti = new Set<string>();
  for (const e of lista) {
    if (!e.indicizzabile) continue;
    if (!schedaDiQualita(e)) { e.indicizzabile = false; continue; }
    const chiave = `${e.comune}|${normalizza(e.titolo)}`;
    if (visti.has(chiave)) e.indicizzabile = false;
    else visti.add(chiave);
  }
  return lista;
}

const tuttiGliEventi: Evento[] = carica();
/** Eventi con una pagina: quelli non ancora finiti e quelli finiti da meno di GIORNI_ARCHIVIO giorni. */
export const eventi: Evento[] = tuttiGliEventi.filter((e) => !e.archiviato);
/** Eventi finiti da più di GIORNI_ARCHIVIO giorni: senza pagina, solo negli elenchi di /archivio/. */
export const archivio: Evento[] = tuttiGliEventi.filter((e) => e.archiviato);

/** Eventi non ancora finiti, dal più vicino. */
export const prossimi = (lista: Evento[] = eventi) => lista.filter((e) => !e.concluso);
/** Eventi conclusi, dal più recente. Restano online come archivio. */
export const passati = (lista: Evento[] = eventi) => lista.filter((e) => e.concluso).reverse();

// Indici per zona, calcolati una volta sola: queste funzioni si chiamano migliaia di volte durante la costruzione.
function indice(lista: Evento[], chiave: (e: Evento) => string): Map<string, Evento[]> {
  const m = new Map<string, Evento[]>();
  for (const e of lista) { const k = chiave(e); const v = m.get(k); if (v) v.push(e); else m.set(k, [e]); }
  return m;
}
const perComune = indice(eventi, (e) => e.comune);
const perProvincia = indice(eventi, (e) => e.provinciaDati.codiceIstat);
const perRegione = indice(eventi, (e) => e.regioneDati.codiceIstat);
const comuniInArchivio = new Set(archivio.map((e) => e.comune));

export const eventiDelComune = (c: Comune) => perComune.get(c.codiceIstat) ?? [];

/** Comuni che hanno una pagina: quelli con almeno un evento (anche passato) o con frazioni descritte. */
export const comuniConPagina = (lista: Comune[]) =>
  lista.filter((c) => c.frazioni.length > 0 || perComune.has(c.codiceIstat) || comuniInArchivio.has(c.codiceIstat));

/** CAP per i dati strutturati: dell'evento, della frazione o del comune (può mancare). */
export const capEvento = (e: Evento) => e.cap ?? e.frazioneDati?.cap ?? e.comuneDati.cap ?? null;
export const eventiDellaFrazione = (c: Comune, f: Frazione) =>
  eventiDelComune(c).filter((e) => e.frazione === f.slug);
export const eventiDellaProvincia = (p: Provincia) => perProvincia.get(p.codiceIstat) ?? [];
export const eventiDellaRegione = (r: Regione) => perRegione.get(r.codiceIstat) ?? [];

/** Regioni e province hanno una pagina solo quando c'è almeno un evento: niente pagine vuote per le 110 province d'Italia. */
export const regioniConEventi = () => regioni.filter((r) => eventiDellaRegione(r).length > 0);
export const provinceConEventi = (r: Regione) => provinceDi(r).filter((p) => eventiDellaProvincia(p).length > 0);

/** "Scauri, Minturno (LT)" oppure "Minturno (LT)" */
export function localita(e: Evento): string {
  const base = `${e.comuneDati.nome} (${e.provinciaDati.sigla})`;
  return e.frazioneDati ? `${e.frazioneDati.nome}, ${base}` : base;
}

export function percorsoLocalita(e: Evento): string {
  return e.frazioneDati ? percorsoFrazione(e.comuneDati, e.frazioneDati) : percorsoComune(e.comuneDati);
}

export function testoPrezzo(e: Pick<Evento, 'prezzo'>): string {
  switch (e.prezzo.tipo) {
    case 'gratuito': return 'Gratuito';
    case 'euro': return `${e.prezzo.importo?.toLocaleString('it-IT', { style: 'currency', currency: 'EUR' })}`;
    case 'offerta': return 'A offerta libera';
    default: return 'Non indicato dalla fonte';
  }
}

/** Testo breve per la meta description (massimo ~155 caratteri). */
export function riassunto(testo: string, max = 155): string {
  if (testo.length <= max) return testo;
  const taglio = testo.slice(0, max - 1);
  return `${taglio.slice(0, taglio.lastIndexOf(' '))}…`;
}

export const ETICHETTA_FONTE: Record<Fonte['tipo'], string> = {
  ufficiale: 'fonte ufficiale',
  stampa: 'giornale locale',
  aggregatore: 'sito di eventi',
  organizzatore: 'chi organizza',
};
