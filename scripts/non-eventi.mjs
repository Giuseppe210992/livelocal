// Titoli che non sono eventi a cui andare: atti del Comune, elenchi, abbonamenti, parcheggi. Li usano l'importazione (li scarta)
// e il rapporto della sera (toglie dal sito quelli già entrati, segnandoli «in-revisione»: non si cancella niente).
// Uso:  node scripts/non-eventi.mjs            → mostra cosa toglierebbe
//       node scripts/non-eventi.mjs --applica  → segna «in-revisione» e sistema gli orari finti (00:00 = ora non indicata)
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

export const NON_EVENTO = /guida completa|^comunicato stampa|^conferenza stampa|^parcheggi|consiglio (comunale|provinciale|metropolitano)|^abbonament|^(avviso|bando|ordinanza|allerta|graduatoria|manifestazione di interesse|gift card|buono regalo)\b|chiusura (degli |della |delle )?(uffici|biblioteca|biblioteche|museo|scuole|strade)|^orari[o]? (di |delle |degli |festiv|apertura)|^calendario eventi( \d{4})?$|corso di formazione insegnanti|variazion[ei] (di |dell['’])?orari|da oggi biglietti|biglietti online$|\b\d+ eventi (gratuiti|da non perdere|imperdibili)\b|raccolta differenziata/i;

// Corsi a lezioni, menù, orari di un locale e serate per guardare la partita al pub: non sono eventi a cui andare un giorno preciso (27/12/2026).
export const NON_EVENTO_BIS = /^men[uù] |^mostr[ae] (presso|di palazzo)\b|^(tutti gli|gli) eventi\b|tutti gli eventi$|^musei aperti\b|^spettacoli musicali e dal vivo$|^corso (di|ci|base|per|d')\b|\baperto dalle\b|^champions night\b|avvio laboratorio|^laboratorio settimanale/i;
// Locali per adulti: fuori dal calendario, che è per tutti (e Google limita i siti che li mescolano al resto).
const ADULTI = /topless|strip-?(tease|club)|lap ?dance|swinger|scambist|sexy ?(disco|toys|shop)|sexydisco/i;
export const perAdulti = (e, url) => ADULTI.test(`${e.titolo} ${e.luogo} ${e.descrizione ?? ''} ${url ?? ''}`);
/** Titoli tutti in maiuscolo («FIORE DI CACTUS» → «Fiore di cactus»). Restano maiuscoli i nomi che la descrizione o il luogo scrivono così, e le sigle. */
export function vocabolario(eventi) { // parola → scritta di solito in minuscolo nelle descrizioni? Se no (o se non si sa) è probabile che sia un nome
  const n = new Map();
  for (const e of eventi) for (const m of String(e.descrizione ?? '').matchAll(/(?<=[^.!?:]\s)[\p{L}]{2,}/gu)) { const k = m[0].toLowerCase(), v = n.get(k) ?? [0, 0]; v[m[0] === k ? 0 : 1]++; n.set(k, v); }
  return (p) => { const v = n.get(p); return !!v && v[0] >= 2 && v[0] >= v[1] * 2; };
}
export function sistemaTitolo(titolo, comune, ...testi) {
  const lettere = [...String(titolo ?? '')].filter((c) => /\p{L}/u.test(c));
  if (lettere.length < 9 || lettere.filter((c) => c === c.toUpperCase()).length < lettere.length * 0.75) return titolo;
  const noti = new Map();
  for (const t of testi) for (const m of String(t ?? '').replace(/\p{Lu}[\p{Lu}\d'’]+(?:[\s'’.,&|-]+\p{Lu}[\p{Lu}\d'’]*)+/gu, ' x ').matchAll(/(?<=[^.!?:]\s|[«“"'’(])\p{Lu}[\p{L}\d]*/gu)) if (!noti.has(m[0].toLowerCase()) || m[0] !== m[0].toUpperCase()) if (m[0] !== m[0].toUpperCase() || m[0].length <= 6) noti.set(m[0].toLowerCase(), m[0]);
  const PICCOLE = new Set(['di', 'a', 'da', 'in', 'con', 'su', 'per', 'tra', 'fra', 'e', 'o', 'il', 'lo', 'la', 'i', 'gli', 'le', 'un', 'una', 'uno', 'del', 'della', 'dei', 'delle', 'dal', 'al', 'alla', 'ai', 'nel', 'nella', 'è', 'che']);
  for (const n of ['Natale', 'Capodanno', 'Befana', 'Pasqua', 'Italia', 'Roma', 'Milano', 'Torino', 'Napoli', 'Christmas']) if (!noti.has(n.toLowerCase())) noti.set(n.toLowerCase(), n);
  let inizio = true;
  return titolo.replace(/[\p{L}\d]+|[^\p{L}\d]+/gu, (p) => {
    if (!/[\p{L}]/u.test(p)) { if (/[.!?:–—|«“"-]/.test(p)) inizio = true; return p; }
    const b = p.toLowerCase();
    let r = PICCOLE.has(b) ? b : noti.get(b) ?? (/^(dj|uk|usa|ii|iii|iv|vi|vii|viii|ix|xx|xxi|tv|cd|lp|ep|nye|vs)$/.test(b) || (b.length > 1 && !/[aeiouyàèéìòù]/.test(b)) ? p : b.length === 1 || comune(b) ? b : b[0].toUpperCase() + b.slice(1));
    if (inizio) r = r[0].toUpperCase() + r.slice(1);
    inizio = false;
    return r;
  });
}

// Frasi in cui il modello parla della pagina invece che dell'evento («La pagina non riporta altri dettagli», «l'orario non è indicato nella fonte»).
const META = /\b(la pagina|la fonte|il testo|il post|la locandina|la scheda) (non )?(riporta|specifica|indica|fornisce|menziona|dice|contiene|elenca)\b|\b(non (sono|è|vengono|viene) (stat[oiae] )?(indicat|fornit|specificat|riportat|precisat)[oiae]|non indicat[oiae] nella (fonte|pagina)|dettagli (aggiuntivi|specifici) non)\b|^nota:|\boffre (?:ai visitatori |al pubblico )?un['’]esperienza\b|\bun evento (?:musicale |culturale )?unico\b/i;
/** Toglie quelle frasi; se resterebbe troppo poco si tiene il testo com'è. */
export function pulisciDescrizione(testo) {
  const t = String(testo ?? '').trim();
  if (!META.test(t)) return t;
  const resto = t.split(/(?<=[.!?])\s+|;\s+/).filter((f) => !META.test(f.trim())).join(' ').trim();
  return resto.length >= 60 ? resto.replace(/[,;:]$/, '').replace(/([^.!?»])$/, '$1.') : t;
}

/** «00:00» quasi sempre vuol dire «ora non scritta»: si tiene solo la data (anche nella fine, che deve avere lo stesso formato). */
export function sistemaOrari(inizio, fine) {
  // «23:59» come fine nello stesso giorno è il riempitivo dei calendari per «fine non indicata».
  if (fine?.endsWith('T23:59') && fine.slice(0, 10) === inizio?.slice(0, 10)) fine = null;
  if (!inizio?.endsWith('T00:00')) return { inizio, fine };
  return { inizio: inizio.slice(0, 10), fine: fine ? fine.slice(0, 10) : fine };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const file = 'src/data/eventi.json';
  const testo = readFileSync(file, 'utf8');
  const eventi = JSON.parse(testo);
  const oggi = new Date().toISOString().slice(0, 10);
  let tolti = 0, orari = 0, testi = 0, titoli = 0;
  const comune = vocabolario(eventi);
  const usate = new Set(eventi.map((e) => e.descrizione));
  for (const e of eventi) {
    if ((e.fine ?? e.inizio).slice(0, 10) < oggi) continue;
    if (e.stato === 'pubblicato' && (NON_EVENTO.test(e.titolo) || NON_EVENTO_BIS.test(e.titolo) || perAdulti(e, e.fonti[0]?.url))) { console.log(`non è un evento: ${e.titolo}`); e.stato = 'in-revisione'; tolti++; }
    const tt = sistemaTitolo(e.titolo, comune, e.descrizione, e.luogo, e.organizzatore);
    if (tt !== e.titolo) { console.log(`titolo: ${e.titolo} → ${tt}`); e.titolo = tt; titoli++; }
    const d = pulisciDescrizione(e.descrizione);
    if (d !== e.descrizione && !usate.has(d)) { usate.add(d); e.descrizione = d; testi++; }
    const o = sistemaOrari(e.inizio, e.fine);
    if (o.inizio !== e.inizio || (o.fine ?? null) !== (e.fine ?? null)) { console.log(`ora non indicata: ${e.titolo} (${e.inizio})`); e.inizio = o.inizio; if (e.fine) e.fine = o.fine === o.inizio ? null : o.fine; orari++; }
  }
  console.log(`${tolti} non eventi, ${orari} orari finti, ${testi} descrizioni ripulite, ${titoli} titoli in minuscolo.`);
  if (process.argv.includes('--applica') && tolti + orari + testi + titoli > 0) writeFileSync(file, JSON.stringify(eventi, null, testo.startsWith('[\n  {\n') ? 2 : undefined) + (testo.endsWith('\n') ? '\n' : ''));
}
