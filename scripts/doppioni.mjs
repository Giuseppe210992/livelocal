// Riconoscimento dei doppioni tra eventi (usato dall'importazione e da unisci-doppioni.mjs).
// Due schede sono lo stesso evento se: stesso comune, stesso giorno di inizio, titoli quasi uguali
// (le parole di uno stanno quasi tutte nell'altro) e luogo compatibile.
// Inoltre (26/12/2026): due mostre o villaggi di più giorni con lo stesso titolo e periodi che si accavallano sono lo stesso evento
// anche se il giorno di inizio è diverso: rileggendo un elenco, il modello a volte prende la data di oggi o quella dell'evento vicino.
import { readFileSync } from 'node:fs';
let nomi; // codice ISTAT → parole del nome del comune (il luogo «Salerno» per un evento a Salerno non dice nulla)
const nomeComune = (codice) => {
  nomi ??= new Map(JSON.parse(readFileSync(new URL('../src/data/territorio.json', import.meta.url), 'utf8')).comuni.map((c) => [c.codiceIstat, parole(c.nome)]));
  return nomi.get(codice) ?? new Set();
};
const STOP = new Set(['di', 'del', 'della', 'dello', 'dei', 'delle', 'degli', 'da', 'a', 'al', 'alla', 'alle', 'ai', 'il', 'lo', 'la', 'le', 'i', 'gli', 'in', 'nel', 'nella', 'e', 'ed', 'per', 'con', 'su', 'un', 'una', 'the', 'of']);
const pulisci = (s) => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
export const parole = (s) => new Set(pulisci(s).split(' ').filter((p) => p.length > 1 && !STOP.has(p)));
function contenimento(a, b) {
  if (a.size === 0 || b.size === 0) return 0;
  let comuni = 0;
  for (const p of a) if (b.has(p)) comuni++;
  return comuni / Math.min(a.size, b.size);
}
export function titoliSimili(t1, t2) {
  const a = parole(t1), b = parole(t2);
  if (Math.min(a.size, b.size) < 2) return pulisci(t1) === pulisci(t2); // un titolo di una parola sola: solo se identico
  return contenimento(a, b) >= 0.8;
}
const GENERICO = ['centro', 'storico', 'citta', 'comune', 'vie', 'piazze', 'vari', 'luoghi'];
/** true se il luogo non dice dove andare: vuoto, «centro storico» o solo il nome del comune (anche con la sigla: «Fasano (BR)»). */
export function luogoGenerico(luogo, comune) {
  const del = comune ? nomeComune(comune) : new Set();
  return [...parole(String(luogo ?? '').replace(/\([A-Z]{2}\)/g, ''))].every((p) => GENERICO.includes(p) || del.has(p));
}
export function luoghiCompatibili(l1, l2, comune) {
  if (luogoGenerico(l1, comune) || luogoGenerico(l2, comune)) return true; // non basta a distinguere
  const a = parole(l1), b = parole(l2);
  if ([...a].join('') === [...b].join('')) return true; // «PalaTerni» e «Pala Terni»
  return contenimento(a, b) >= 0.5;
}
// Se tutti e due hanno l'ora e distano almeno 2 ore sono repliche diverse (es. spettacolo delle 17 e delle 21), non un doppione.
function orariDiversi(x, y) {
  const a = String(x.inizio), b = String(y.inizio);
  if (a.length < 16 || b.length < 16) return false;
  return Math.abs(Date.parse(a.slice(0, 16)) - Date.parse(b.slice(0, 16))) >= 2 * 3600e3;
}

const giorno = (d) => String(d ?? '').slice(0, 10);
const giorni = (a, b) => (Date.parse(giorno(b)) - Date.parse(giorno(a))) / 864e5;
const inPiuGiorni = (e) => e.fine && giorni(e.inizio, e.fine) >= 3;
/** Titoli uguali nei due sensi (non basta che uno contenga l'altro: «Natale a Piacenza» e «Natale nei teatri di Piacenza» sono due cose). */
function titoliUguali(t1, t2) {
  const a = parole(t1), b = parole(t2);
  let comuni = 0;
  for (const p of a) if (b.has(p)) comuni++;
  return pulisci(t1) === pulisci(t2) || (Math.min(a.size, b.size) >= 2 && comuni / Math.max(a.size, b.size) >= 0.8);
}
/** Due periodi lunghi nello stesso identico posto e un titolo tutto dentro l'altro (almeno 2 parole): «Festa di Piazza Navona» e «Festa di Piazza Navona - Mercatino dell'Epifania». */
function rassegnaUguale(x, y) {
  if (giorni(x.inizio, x.fine) < 7 || giorni(y.inizio, y.fine) < 7 || Math.abs(giorni(x.inizio, y.inizio)) > 10 || luogoGenerico(x.luogo, x.comune) || pulisci(x.luogo) !== pulisci(y.luogo)) return false;
  const radici = (t) => new Set([...parole(t)].filter((p) => !/^\d+$/.test(p)).map((p) => p.slice(0, 7))); // senza l'anno; «natalizia» = «natalizie»
  const a = radici(x.titolo), b = radici(y.titolo);
  return Math.min(a.size, b.size) >= 2 && [...a].filter((p) => b.has(p)).length === Math.min(a.size, b.size);
}
/** Stesso titolo, stesso comune, periodi di più giorni che si accavallano (almeno metà del più corto): è lo stesso evento letto con un'altra data. */
export function stessoPeriodo(x, y) {
  if (x.comune !== y.comune || !inPiuGiorni(x) || !inPiuGiorni(y) || !(titoliUguali(x.titolo, y.titolo) || rassegnaUguale(x, y))) return false;
  const da = giorno(x.inizio) > giorno(y.inizio) ? x.inizio : y.inizio;
  const a = giorno(x.fine) < giorno(y.fine) ? x.fine : y.fine;
  return giorni(da, a) >= Math.min(giorni(x.inizio, x.fine), giorni(y.inizio, y.fine)) / 2 && luoghiCompatibili(x.luogo, y.luogo, x.comune);
}

/** Stesso minuto e stesso posto preciso: basta che un titolo stia tutto nell'altro («Biancaneve» e «Biancaneve - Teatro Garibaldi»)
 *  o, se la pagina di origine è la stessa, che abbiano 2 parole in comune («Capodanno: Paolo Belli» e «Concerto di Capodanno Paolo Belli»). */
function stessoMinutoEPosto(x, y) {
  if (String(x.inizio).length < 16 || String(x.inizio).slice(0, 16) !== String(y.inizio).slice(0, 16)) return false;
  if (luogoGenerico(x.luogo, x.comune) || luogoGenerico(y.luogo, y.comune) || !luoghiCompatibili(x.luogo, y.luogo, x.comune)) return false;
  const a = parole(x.titolo), b = parole(y.titolo);
  let comuni = 0;
  for (const p of a) if (b.has(p)) comuni++;
  const stessaPagina = (x.fonti ?? []).some((f) => (y.fonti ?? []).some((g) => g.url === f.url));
  return (comuni > 0 && comuni === Math.min(a.size, b.size)) || (stessaPagina && comuni >= 2);
}

/** true se i due eventi (oggetti con titolo, comune, inizio, luogo) sono lo stesso evento. */
export function stessoEvento(x, y) {
  if (x.comune === y.comune && stessoMinutoEPosto(x, y)) return true;
  if (x.comune !== y.comune || giorno(x.inizio) !== giorno(y.inizio) || !titoliSimili(x.titolo, y.titolo) || orariDiversi(x, y)) return false;
  if (luoghiCompatibili(x.luogo, y.luogo, x.comune)) return true;
  // Luoghi scritti in modo diverso (una via e un teatro) ma stesso minuto e almeno 3 parole uguali nel titolo: è lo stesso evento.
  return String(x.inizio).length >= 16 && String(x.inizio).slice(0, 16) === String(y.inizio).slice(0, 16)
    && Math.min(parole(x.titolo).size, parole(y.titolo).size) >= 3;
}
