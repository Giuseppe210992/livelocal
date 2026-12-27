// Titoli che non sono eventi a cui andare: atti del Comune, elenchi, abbonamenti, parcheggi. Li usano l'importazione (li scarta)
// e il rapporto della sera (toglie dal sito quelli già entrati, segnandoli «in-revisione»: non si cancella niente).
// Uso:  node scripts/non-eventi.mjs            → mostra cosa toglierebbe
//       node scripts/non-eventi.mjs --applica  → segna «in-revisione» e sistema gli orari finti (00:00 = ora non indicata)
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const NON_EVENTO = /guida completa|^comunicato stampa|^conferenza stampa|^parcheggi|consiglio (comunale|provinciale|metropolitano)|^abbonament|^(avviso|bando|ordinanza|allerta|graduatoria|manifestazione di interesse|gift card|buono regalo)\b|chiusura (degli )?uffici|^calendario eventi( \d{4})?$|corso di formazione insegnanti|raccolta differenziata/i;

// Frasi in cui il modello parla della pagina invece che dell'evento («La pagina non riporta altri dettagli», «l'orario non è indicato nella fonte»).
const META = /\b(la pagina|la fonte|il testo|il post|la locandina|la scheda) (non )?(riporta|specifica|indica|fornisce|menziona|dice|contiene|elenca)\b|\b(non (sono|è|vengono|viene) (stat[oiae] )?(indicat|fornit|specificat|riportat|precisat)[oiae]|non indicat[oiae] nella (fonte|pagina)|dettagli (aggiuntivi|specifici) non)\b|^nota:/i;
/** Toglie quelle frasi; se resterebbe troppo poco si tiene il testo com'è. */
export function pulisciDescrizione(testo) {
  const t = String(testo ?? '').trim();
  if (!META.test(t)) return t;
  const resto = t.split(/(?<=[.!?])\s+|;\s+/).filter((f) => !META.test(f.trim())).join(' ').trim();
  return resto.length >= 60 ? resto.replace(/[,;:]$/, '').replace(/([^.!?»])$/, '$1.') : t;
}

/** «00:00» quasi sempre vuol dire «ora non scritta»: si tiene solo la data (anche nella fine, che deve avere lo stesso formato). */
export function sistemaOrari(inizio, fine) {
  if (!inizio?.endsWith('T00:00')) return { inizio, fine };
  return { inizio: inizio.slice(0, 10), fine: fine ? fine.slice(0, 10) : fine };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const file = 'src/data/eventi.json';
  const testo = readFileSync(file, 'utf8');
  const eventi = JSON.parse(testo);
  const oggi = new Date().toISOString().slice(0, 10);
  let tolti = 0, orari = 0, testi = 0;
  const usate = new Set(eventi.map((e) => e.descrizione));
  for (const e of eventi) {
    if ((e.fine ?? e.inizio).slice(0, 10) < oggi) continue;
    if (e.stato === 'pubblicato' && NON_EVENTO.test(e.titolo)) { console.log(`non è un evento: ${e.titolo}`); e.stato = 'in-revisione'; tolti++; }
    const d = pulisciDescrizione(e.descrizione);
    if (d !== e.descrizione && !usate.has(d)) { usate.add(d); e.descrizione = d; testi++; }
    const o = sistemaOrari(e.inizio, e.fine);
    if (o.inizio !== e.inizio) { console.log(`ora non indicata: ${e.titolo} (${e.inizio})`); e.inizio = o.inizio; if (e.fine) { if (o.fine === o.inizio) e.fine = null; else e.fine = o.fine; } orari++; }
  }
  console.log(`${tolti} non eventi, ${orari} orari finti, ${testi} descrizioni ripulite.`);
  if (process.argv.includes('--applica') && tolti + orari + testi > 0) writeFileSync(file, JSON.stringify(eventi, null, testo.startsWith('[\n  {\n') ? 2 : undefined) + (testo.endsWith('\n') ? '\n' : ''));
}
