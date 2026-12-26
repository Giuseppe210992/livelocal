// Titoli che non sono eventi a cui andare: atti del Comune, elenchi, abbonamenti, parcheggi. Li usano l'importazione (li scarta)
// e il rapporto della sera (toglie dal sito quelli già entrati, segnandoli «in-revisione»: non si cancella niente).
// Uso:  node scripts/non-eventi.mjs            → mostra cosa toglierebbe
//       node scripts/non-eventi.mjs --applica  → segna «in-revisione» e sistema gli orari finti (00:00 = ora non indicata)
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const NON_EVENTO = /guida completa|^comunicato stampa|^conferenza stampa|^parcheggi|consiglio (comunale|provinciale|metropolitano)|^abbonament|^(avviso|bando|ordinanza|allerta|graduatoria|manifestazione di interesse|gift card|buono regalo)\b|chiusura (degli )?uffici|^calendario eventi( \d{4})?$|corso di formazione insegnanti|raccolta differenziata/i;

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
  let tolti = 0, orari = 0;
  for (const e of eventi) {
    if ((e.fine ?? e.inizio).slice(0, 10) < oggi) continue;
    if (e.stato === 'pubblicato' && NON_EVENTO.test(e.titolo)) { console.log(`non è un evento: ${e.titolo}`); e.stato = 'in-revisione'; tolti++; }
    const o = sistemaOrari(e.inizio, e.fine);
    if (o.inizio !== e.inizio) { console.log(`ora non indicata: ${e.titolo} (${e.inizio})`); e.inizio = o.inizio; if (e.fine) { if (o.fine === o.inizio) e.fine = null; else e.fine = o.fine; } orari++; }
  }
  console.log(`${tolti} non eventi, ${orari} orari finti.`);
  if (process.argv.includes('--applica') && tolti + orari > 0) writeFileSync(file, JSON.stringify(eventi, null, testo.startsWith('[\n  {\n') ? 2 : undefined) + (testo.endsWith('\n') ? '\n' : ''));
}
