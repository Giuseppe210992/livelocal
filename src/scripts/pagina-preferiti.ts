// Pagina «I tuoi preferiti»: legge gli eventi salvati nel telefono, li cerca nell'indice /ricerca.json
// e permette di scaricare un calendario (.ics) con tutti. Nulla viene inviato a nessuno.
import { leggiPreferiti, scriviPreferiti, avviso } from './interazioni';
import { cuore } from './cuore';

type Riga = [string, string, string, string, string, string, string, number, number, number, string, string];
const radice = document.querySelector<HTMLElement>('[data-preferiti]');
if (radice) avvia(radice);

const html = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const quando = (r: Riga) => {
  const [g, o] = [r[3].slice(0, 10), r[3].slice(11, 16)];
  const f = (r[4] || '').slice(0, 10);
  const nome = (d: string) => `${Number(d.slice(8))} ${MESI[Number(d.slice(5, 7)) - 1]}`;
  return (f && f !== g ? `${nome(g)} – ${nome(f)}` : nome(g)) + (o ? `, ore ${o}` : '');
};

/** Calendario .ics (orari «flottanti»: valgono nell'ora locale di chi lo apre). */
function creaIcs(righe: Riga[], base: string): string {
  const tondo = (d: string) => d.replace(/[-:]/g, '').replace('T', 'T');
  const esc = (t: string) => t.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');
  const adesso = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+Z$/, 'Z');
  const piega = (l: string) => (l.length <= 74 ? l : l.match(/.{1,73}/g)!.join('\r\n '));
  const righeIcs = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LiveLocal//Preferiti//IT', 'CALSCALE:GREGORIAN', 'X-WR-CALNAME:I miei preferiti LiveLocal'];
  for (const r of righe) {
    const url = new URL(base + r[0].replace(/^\//, ''), location.origin).toString();
    righeIcs.push('BEGIN:VEVENT', `UID:${r[0].replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "")}@livelocal`, `DTSTAMP:${adesso}`, `SUMMARY:${esc(r[1])}`, `LOCATION:${esc(`${r[10]}, ${r[5]} (${r[6]})`)}`, `URL:${url}`);
    const inizio = r[3], fine = r[4];
    if (inizio.length === 10) {
      const ultimo = new Date(Date.parse((fine || inizio).slice(0, 10)) + 86400000).toISOString().slice(0, 10);
      righeIcs.push(`DTSTART;VALUE=DATE:${inizio.replace(/-/g, '')}`, `DTEND;VALUE=DATE:${ultimo.replace(/-/g, '')}`);
    } else {
      righeIcs.push(`DTSTART:${tondo(inizio)}00`);
      if (fine.length > 10) righeIcs.push(`DTEND:${tondo(fine)}00`);
    }
    righeIcs.push('END:VEVENT');
  }
  righeIcs.push('END:VCALENDAR');
  return righeIcs.map(piega).join('\r\n') + '\r\n';
}

async function avvia(el: HTMLElement) {
  const lista = el.querySelector<HTMLUListElement>('[data-lista]')!;
  const stato = el.querySelector<HTMLElement>('[data-stato]')!;
  const azioni = el.querySelector<HTMLElement>('[data-azioni]')!;
  const base = el.dataset.base ?? '/';
  let dati: { cat: Record<string, string>; e: Riga[] } | null = null;

  async function disegna() {
    const salvati = leggiPreferiti();
    if (!salvati.length) {
      lista.innerHTML = ''; azioni.hidden = true;
      stato.hidden = false; stato.textContent = 'Non hai ancora salvato nessun evento. Tocca il cuore su un evento per ritrovarlo qui.';
      return;
    }
    if (!dati) {
      try { dati = await (await fetch(el.dataset.ricerca!)).json(); }
      catch { stato.hidden = false; stato.textContent = 'Non riesco a caricare gli eventi: controlla la connessione e riprova.'; return; }
    }
    const perPercorso = new Map(dati!.e.map((r) => [base + r[0].replace(/^\//, ''), r]));
    const trovati = salvati.map((k) => perPercorso.get(k)).filter((r): r is Riga => !!r).sort((a, b) => a[3].localeCompare(b[3]));
    const persi = salvati.filter((k) => !perPercorso.has(k));
    stato.hidden = true;
    lista.innerHTML = trovati.map((r) => `<li class="scheda" data-cat="${r[2]}"><div class="data" aria-hidden="true"><span class="data__giorno">${Number(r[3].slice(8, 10))}</span><span class="data__mese">${MESI[Number(r[3].slice(5, 7)) - 1]}</span></div>
<div><span class="scheda__categoria">${html(dati!.cat[r[2]] ?? r[2])}</span>
<h3 class="scheda__titolo"><a href="${base}${r[0].replace(/^\//, '')}">${html(r[1])}</a></h3>
<p class="scheda__info">${quando(r)} · ${html(r[10])}, ${html(r[5])} (${r[6]})</p></div>${cuore(base + r[0].replace(/^\//, ''), r[1])}</li>`).join('')
      + persi.map((k) => `<li class="scheda scheda--conclusa"><div><span class="scheda__categoria">Concluso o non più in programma</span><p class="scheda__info"><a href="${html(k)}">Apri la pagina</a> · <button type="button" class="collegamento" data-togli="${html(k)}">Toglila dall'elenco</button></p></div></li>`).join('');
    azioni.hidden = trovati.length === 0;
  }

  // Togliere un cuore qui fa sparire subito la scheda.
  document.addEventListener('click', (ev) => {
    const t = (ev.target as HTMLElement).closest<HTMLElement>('[data-togli]');
    if (t) { scriviPreferiti(leggiPreferiti().filter((x) => x !== t.dataset.togli)); void disegna(); }
  });
  window.addEventListener('storage', () => void disegna());
  lista.addEventListener('click', (ev) => { if ((ev.target as HTMLElement).closest('[data-preferito]')) setTimeout(() => void disegna(), 0); });

  el.querySelector('[data-svuota]')!.addEventListener('click', () => {
    if (confirm('Vuoi togliere tutti gli eventi dai preferiti?')) { scriviPreferiti([]); void disegna(); }
  });
  el.querySelector('[data-calendario]')!.addEventListener('click', () => {
    if (!dati) return;
    const perPercorso = new Map(dati.e.map((r) => [base + r[0].replace(/^\//, ''), r]));
    const righe = leggiPreferiti().map((k) => perPercorso.get(k)).filter((r): r is Riga => !!r);
    if (!righe.length) return;
    const blob = new Blob([creaIcs(righe, base)], { type: 'text/calendar;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'preferiti-livelocal.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    avviso(`Calendario con ${righe.length} ${righe.length === 1 ? 'evento' : 'eventi'} scaricato`);
  });
  await disegna();
}
