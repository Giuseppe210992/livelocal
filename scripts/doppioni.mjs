// Riconoscimento dei doppioni tra eventi (usato dall'importazione e da unisci-doppioni.mjs).
// Due schede sono lo stesso evento se: stesso comune, stesso giorno di inizio, titoli quasi uguali
// (le parole di uno stanno quasi tutte nell'altro) e luogo compatibile.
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
export function luoghiCompatibili(l1, l2) {
  const a = parole(l1), b = parole(l2);
  if (a.size === 0 || b.size === 0) return true; // luogo mancante o solo «centro storico»: non basta a distinguere
  const generico = (s) => s.size === 1 && ['centro', 'storico', 'citta', 'comune'].includes([...s][0]);
  if (generico(a) || generico(b)) return true;
  return contenimento(a, b) >= 0.5;
}
// Se tutti e due hanno l'ora e distano almeno 2 ore sono repliche diverse (es. spettacolo delle 17 e delle 21), non un doppione.
function orariDiversi(x, y) {
  const a = String(x.inizio), b = String(y.inizio);
  if (a.length < 16 || b.length < 16) return false;
  return Math.abs(Date.parse(a.slice(0, 16)) - Date.parse(b.slice(0, 16))) >= 2 * 3600e3;
}

/** true se i due eventi (oggetti con titolo, comune, inizio, luogo) sono lo stesso evento. */
export function stessoEvento(x, y) {
  return x.comune === y.comune
    && String(x.inizio).slice(0, 10) === String(y.inizio).slice(0, 10)
    && titoliSimili(x.titolo, y.titolo)
    && !orariDiversi(x, y)
    && luoghiCompatibili(x.luogo, y.luogo);
}
