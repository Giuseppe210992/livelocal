// Unisce gli eventi doppi di src/data/eventi.json.
//   node scripts/unisci-doppioni.mjs            → prova: elenca i gruppi, non cambia nulla
//   con --attivi guarda solo gli eventi non ancora finiti
//   node scripts/unisci-doppioni.mjs --applica  → unisce le schede e scrive src/data/reindirizzamenti.json
// Di ogni gruppo resta la scheda più completa; le fonti delle altre si aggiungono a quella che resta.
// Gli indirizzi delle schede tolte NON si perdono: il sito li reindirizza a quella che resta (reindirizzamenti.json).
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { stessoEvento, stessoPeriodo, luogoGenerico } from './doppioni.mjs';

const APPLICA = process.argv.includes('--applica');
const OGGI = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
const SOLO_ATTIVI = process.argv.includes('--attivi');
const FILE = 'src/data/eventi.json';
const RED = 'src/data/reindirizzamenti.json';
const eventi = JSON.parse(readFileSync(FILE, 'utf8'));

// gruppi (componenti connesse) tra eventi dello stesso comune e dello stesso giorno
const perGiorno = new Map();
eventi.forEach((e, i) => { if (SOLO_ATTIVI && (e.fine ?? e.inizio).slice(0, 10) < OGGI) return; const k = `${e.comune}|${e.inizio.slice(0, 10)}`; (perGiorno.get(k) ?? perGiorno.set(k, []).get(k)).push(i); });
const padre = eventi.map((_, i) => i);
const radice = (i) => (padre[i] === i ? i : (padre[i] = radice(padre[i])));
for (const idx of perGiorno.values()) for (let a = 0; a < idx.length; a++) for (let b = a + 1; b < idx.length; b++) if (stessoEvento(eventi[idx[a]], eventi[idx[b]])) padre[radice(idx[a])] = radice(idx[b]);
// Mostre, mercatini e rassegne di più giorni lette con date di inizio diverse: si confrontano tra tutti quelli dello stesso comune.
const lunghi = new Map();
eventi.forEach((e, i) => { if (e.stato !== 'in-revisione' && e.fine && e.fine.slice(0, 10) >= OGGI && e.fine.slice(0, 10) !== e.inizio.slice(0, 10)) lunghi.set(e.comune, [...(lunghi.get(e.comune) ?? []), i]); });
for (const idx of lunghi.values()) for (let a = 0; a < idx.length; a++) for (let b = a + 1; b < idx.length; b++) if (stessoPeriodo(eventi[idx[a]], eventi[idx[b]])) padre[radice(idx[a])] = radice(idx[b]);
const gruppi = new Map();
eventi.forEach((_, i) => { const r = radice(i); (gruppi.get(r) ?? gruppi.set(r, []).get(r)).push(i); });
const doppi = [...gruppi.values()].filter((g) => g.length > 1);

const peso = (e) =>
  (e.coordinateApprossimate === false ? 3 : 0)
  + (luogoGenerico(e.luogo, e.comune) ? 0 : 3)
  + e.fonti.filter((f) => f.tipo === 'ufficiale' || f.tipo === 'organizzatore').length * 2
  + e.fonti.length
  + Math.min(e.descrizione.length, 500) / 250
  + (e.prezzo && e.prezzo.tipo !== 'non-indicato' ? 1 : 0)
  + (e.organizzatore ? 1 : 0)
  + (e.stato === 'pubblicato' ? 1 : 0);

const daTogliere = new Set();
const reindirizza = existsSync(RED) ? JSON.parse(readFileSync(RED, 'utf8')) : {};
const percorso = (e) => `/evento/${e.inizio.slice(0, 4)}/${e.slug}/`;
let unite = 0;
for (const g of doppi) {
  const lista = g.map((i) => eventi[i]).sort((a, b) => peso(b) - peso(a) || String(a.inserito).localeCompare(String(b.inserito)) || a.slug.length - b.slug.length);
  const tieni = lista[0];
  for (const altro of lista.slice(1)) {
    for (const f of altro.fonti) if (!tieni.fonti.some((x) => x.url === f.url)) tieni.fonti.push(f);
    if (!tieni.fine && altro.fine && (tieni.inizio.length === altro.fine.length || tieni.inizio.length === 10)) { /* la fine si copia solo se coerente con l'inizio */
      if ((tieni.inizio.length === 10) === (altro.fine.length === 10)) tieni.fine = altro.fine;
    }
    if (tieni.prezzo?.tipo === 'non-indicato' && altro.prezzo && altro.prezzo.tipo !== 'non-indicato') tieni.prezzo = altro.prezzo;
    for (const campo of ['organizzatore', 'prenotazione', 'indirizzo', 'cap']) if (!tieni[campo] && altro[campo]) tieni[campo] = altro[campo];
    reindirizza[percorso(altro)] = percorso(tieni);
    daTogliere.add(altro.slug + '|' + altro.inizio);
    unite++;
  }
}
console.log(`Gruppi di doppioni: ${doppi.length}. Schede da unire (togliere): ${unite}.`);
if (!APPLICA) {
  for (const g of doppi.slice(0, 200)) console.log(' - ' + g.map((i) => `${eventi[i].titolo.slice(0, 60)} @${eventi[i].luogo.slice(0, 30)} ${eventi[i].inizio} [${eventi[i].fonti.length}f]`).join('  ==  '));
  console.log('Prova: nessun file modificato. Con --applica unisce e scrive ' + RED + '.');
} else {
  const nuovi = eventi.filter((e) => !daTogliere.has(e.slug + '|' + e.inizio));
  writeFileSync(FILE, JSON.stringify(nuovi, null, 2) + '\n');
  // un vecchio rimando a una scheda appena tolta va dritto alla scheda che resta
  for (const k in reindirizza) { let v = reindirizza[k]; for (let n = 0; reindirizza[v] && n < 9; n++) v = reindirizza[v]; if (v === k) delete reindirizza[k]; else reindirizza[k] = v; }
  writeFileSync(RED, JSON.stringify(Object.fromEntries(Object.entries(reindirizza).sort()), null, 1) + '\n');
  console.log(`Fatto: ${eventi.length} → ${nuovi.length} eventi; ${Object.keys(reindirizza).length} reindirizzamenti in ${RED}.`);
}
