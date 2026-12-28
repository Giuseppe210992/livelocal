// Controllo anti-invenzione delle descrizioni (28/12/2026). Per il concerto di Capodanno al Circo Massimo il modello aveva scritto una scaletta
// sbagliata (Loredana Bertè, Rocco Hunt): i nomi si controllavano solo nei titoli. Qui ogni frase della descrizione che contiene un nome proprio
// o un numero che la pagina non scrive si toglie. Nelle pagine con molti eventi il nome deve anche stare vicino al titolo di quell'evento.
// Usato da estrai-eventi-ia.mjs (a ogni lettura e con --verifica). Nessuna richiesta al modello.
const norm = (s) => String(s ?? '').normalize('NFKC').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`´]/g, "'").replace(/\s+/g, ' ').trim();
// Parole con la maiuscola che si possono usare anche se la pagina non le scrive: non sono fatti.
const COMUNI = new Set(('italia italiana europa natale capodanno epifania befana pasqua carnevale ferragosto immacolata santo stefano san silvestro vigilia comune citta regione provincia teatro museo chiesa '
  + 'piazza castello centro medioevo rinascimento barocco novecento ottocento settecento seicento cinquecento quattrocento trecento duecento duemila anni novanta ottanta settanta sessanta cinquanta '
  + 'lunedi martedi mercoledi giovedi venerdi sabato domenica gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre '
  + 'associazione festival mostra concerto spettacolo rassegna storia arte musica cultura paese corpo arena nativita serata orchestra banda').split(' '));
const sillabe = (d) => String(d).replace(/\b(S|SS|St|Sant|Mons|Dott|Prof|Ing|Avv|M|Don|Via|Ss|ecc|es|n|art|a|d|C|p|m)\.\s/g, '$1.\u0001'); // le abbreviazioni non chiudono la frase
export const frasi = (d) => sillabe(d).split(/(?<=[.!?…]["»”]?)\s+(?=["«“]?[\p{Lu}\d])/u).map((s) => s.replaceAll('\u0001', ' ').trim()).filter(Boolean);

/** Nomi propri e numeri di una frase che non si trovano nel testo `t` (già normalizzato). */
function assenti(frase, t, noto, vicino) {
  const out = [];
  for (const m of frase.matchAll(/\d+(?:[.,:]\d+)*/g)) {
    const n = m[0], forme = [n, n.replace(/[.:]/g, ','), n.replace(/[,:]/g, '.'), n.replace(/[.,]/g, ':'), n.replace(/[.:,]00$/, ''), n.replace(/[.,:]/g, '')];
    if (!forme.some((f) => t.includes(f) || noto.includes(f))) out.push(n);
  }
  // La prima parola di una frase non si controlla (è spesso un verbo: «Intervengono Francesco…»); i numeri romani («XIX Maggio») nemmeno.
  for (const m of frase.matchAll(/(?<![\p{L}\d])\p{Lu}[\p{L}]{2,}/gu)) {
    const inizio = /^["«“(\s]*$/.test(frase.slice(0, m.index)) || /[:«“"]\s*$/.test(frase.slice(0, m.index));
    if (inizio || /^[IVXLCDM]+$/.test(m[0])) continue;
    const p = norm(m[0]);
    if (COMUNI.has(p) || noto.includes(p)) continue;
    const radice = p.length >= 6 ? p.slice(0, -1) : p; // «Romani» e «romano»
    if (!t.includes(radice)) out.push(m[0]);
    else if (vicino && !vicino(radice)) out.push(m[0] + ' (lontano dal titolo)');
  }
  return out;
}
/** Restituisce { testo, tolte }: la descrizione senza le frasi che la pagina non conferma, e il motivo di ogni frase tolta.
 *  evento: titolo, luogo, indirizzo, comune, organizzatore, inizio, fine. moltiEventi: la pagina elenca più appuntamenti. */
export function soloFattiDellaPagina(descrizione, pagina, evento, moltiEventi = false) {
  const t = norm(pagina);
  const g = (d) => { const m = String(d ?? '').match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/); return m ? `${m[1]} ${m[2]} ${Number(m[2])} ${Number(m[3])} ${m[3]} ${m[4] ? `${Number(m[4])} ${m[4]}:${m[5]} ${Number(m[4])}:${m[5]} ${m[4]}.${m[5]} ${Number(m[4])}.${m[5]}` : ''}` : ''; };
  const noto = norm([evento.titolo, evento.luogo, evento.indirizzo, evento.comune, evento.provincia, evento.organizzatore, g(evento.inizio), g(evento.fine)].join(' '));
  let vicino = null;
  if (moltiEventi) {
    const parole = [...new Set(norm(evento.titolo).split(/[^a-z0-9]+/).filter((p) => p.length >= 5))].sort((a, b) => b.length - a.length).slice(0, 4);
    const punti = parole.flatMap((p) => { const v = []; for (let i = t.indexOf(p); i >= 0 && v.length < 30; i = t.indexOf(p, i + 1)) v.push(i); return v; });
    if (punti.length) vicino = (p) => { for (let i = t.indexOf(p); i >= 0; i = t.indexOf(p, i + 1)) if (punti.some((x) => Math.abs(x - i) < 1500)) return true; return false; };
  }
  const tenute = [], tolte = [];
  for (const f of frasi(descrizione)) { const a = assenti(f, t, noto, vicino); if (a.length) tolte.push({ frase: f, motivo: a.join(', ') }); else tenute.push(f); }
  return { testo: tenute.join(' '), tolte };
}
