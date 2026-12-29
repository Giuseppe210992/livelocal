// Corsi e laboratori (pagina /corsi/): sezione a parte dal calendario, chiesta da Giuseppe il 29/12/2026.
// Due origini: src/data/corsi.json (corsi a più lezioni, raccolti dagli stessi giri degli eventi) e i laboratori di un giorno già nel calendario.
// Non c'è una pagina per ogni corso: la scheda rimanda alla fonte. Così il sito non cresce di altre migliaia di pagine (vedi src/lib/indicizzazione.ts).
import grezzi from '../data/corsi.json';
import { prossimi } from './eventi';
import type { Fonte, TipoPrezzo } from './eventi';
import { comune as trovaComune, provincia, regione, regioni } from './luoghi';
import type { Comune, Provincia, Regione } from './luoghi';
import { oggiData } from './giorni';
import { tipoCorso, temaCorso, visibileFino, PER_BAMBINI, TEMI_CORSI, ALTRO_TEMA } from './regole-corsi.mjs';

export interface CorsoGrezzo {
  slug: string; titolo: string; tema: string; inizio: string; fine: string | null; luogo: string; indirizzo: string; comune: string;
  stagione?: string | null; // «2026/2027»: corso attivo tutta la stagione, senza una data di inizio vicina (in quel caso «inizio» serve solo all'ordine)
  quando?: string | null;   // giorni e orari in parole: «ogni martedì, 18–20»
  descrizione: string; prezzo: { tipo: TipoPrezzo; importo?: number }; organizzatore: string | null; prenotazione?: string | null; fonti: Fonte[]; stato: 'pubblicato' | 'in-revisione'; inserito: string;
}
export interface Corso extends Omit<CorsoGrezzo, 'stato' | 'slug'> {
  id: string; temaNome: string; bambini: boolean; giornata: boolean; iniziato: boolean;
  comuneDati: Comune; provinciaDati: Provincia; regioneDati: Regione;
  percorso: string | null; // pagina dell'evento, solo per i laboratori di un giorno
}

export const TEMI = [...TEMI_CORSI.map(({ slug, nome }) => ({ slug, nome })), ALTRO_TEMA];
const nomeTema = new Map(TEMI.map((t) => [t.slug, t.nome]));
const oggi = oggiData();
const semplice = (s: string) => s.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, ' ').trim();

function completa(c: Omit<CorsoGrezzo, 'stato'>, extra: { giornata: boolean; percorso: string | null }): Corso {
  const comuneDati = trovaComune(c.comune);
  if (!comuneDati) throw new Error(`[corsi.json] «${c.titolo}»: comune con codice ISTAT ${c.comune} non presente in territorio.json`);
  if (/@|\b\d{3}[\s.]?\d{6,7}\b/.test(`${c.descrizione} ${c.organizzatore ?? ''}`)) throw new Error(`[corsi.json] «${c.titolo}»: la descrizione o l'organizzatore sembrano contenere un contatto privato`);
  if (!c.fonti?.length) throw new Error(`[corsi.json] «${c.titolo}»: serve almeno una fonte`);
  const provinciaDati = provincia(comuneDati.provincia);
  const { slug, ...resto } = c;
  return { ...resto, id: slug, temaNome: nomeTema.get(c.tema) ?? ALTRO_TEMA.nome, bambini: PER_BAMBINI.test(`${c.titolo} ${c.descrizione}`), iniziato: !c.stagione && c.inizio.slice(0, 10) < oggi, comuneDati, provinciaDati, regioneDati: regione(provinciaDati.regione), ...extra };
}

const daEventi = prossimi().filter((e) => e.stato === 'pubblicato' && tipoCorso(e))
  .map((e) => completa({ slug: e.slug, titolo: e.titolo, tema: temaCorso(e.titolo, e.descrizione), inizio: e.inizio, fine: e.fine, luogo: e.luogo, indirizzo: e.indirizzo, comune: e.comune, descrizione: e.descrizione, prezzo: e.prezzo, organizzatore: e.organizzatore, prenotazione: e.prenotazione, fonti: e.fonti, inserito: e.inserito }, { giornata: tipoCorso(e) === 'laboratorio', percorso: e.percorso }));
const daCorsi = (grezzi as unknown as CorsoGrezzo[]).filter((c) => c.stato === 'pubblicato' && visibileFino(c.inizio, c.fine, c.stagione) >= oggi).map(({ stato: _, ...c }) => completa(c, { giornata: false, percorso: null }));

// Stesso titolo nello stesso comune = stesso corso con più date: si tiene la prossima.
const unici = new Map<string, Corso>();
const ordine = (c: Corso) => (c.stagione ? 1 : c.iniziato ? 2 : 0);
for (const c of [...daCorsi, ...daEventi].sort((a, b) => ordine(a) - ordine(b) || a.inizio.localeCompare(b.inizio))) {
  const k = `${c.comune}|${semplice(c.titolo)}`;
  if (!unici.has(k)) unici.set(k, c);
}
/** Prima quelli che devono iniziare, per data; poi quelli di tutta la stagione; in fondo quelli già iniziati. */
export const corsi: Corso[] = [...unici.values()];
export const corsiDellaRegione = (r: Regione) => corsi.filter((c) => c.regioneDati.codiceIstat === r.codiceIstat);
export const corsiDelComune = (c: Comune) => corsi.filter((x) => x.comune === c.codiceIstat);
export const percorsoCorsi = (r?: Regione) => (r ? `/corsi/${r.slug}/` : '/corsi/');
/** Tutte le regioni, dalla più ricca: le pagine esistono sempre, anche vuote, così gli indirizzi non cambiano mai. */
export const regioniCorsi = () => regioni.map((r) => ({ regione: r, quanti: corsiDellaRegione(r).length })).sort((a, b) => b.quanti - a.quanti || a.regione.nome.localeCompare(b.regione.nome));
