// Quanto del sito si fa indicizzare ai motori di ricerca (Google ha tolto le pagine dall'indice il 12/11/2026
// dopo una crescita troppo rapida: si riparte a fasi). Si cambia solo il numero in src/data/indicizzazione.json.
//   Fase 1: solo le pagine principali (PAGINE_PRINCIPALI).
//   Fase 2: in più le schede evento migliori (filtroQualita in src/lib/eventi.ts), in corso o che iniziano entro 60 giorni, e le pagine
//           di regione, provincia e comune con più eventi (src/lib/hub.ts).
//   Fase 3: anche tutte le altre pagine non-evento; per gli eventi vale lo stesso filtro della fase 2.
// Le pagine fuori fase restano online e raggiungibili, ma hanno «noindex» e non stanno nella mappa del sito.
import dati from '../data/indicizzazione.json';

export const FASE: number = dati.fase;
/** In fase 2: solo le pagine e le schede delle città di src/data/citta-scelte.json (27/12/2026). */
export const SOLO_CITTA_SCELTE: boolean = dati.soloCittaScelte;
// «Chi siamo» è nella fase 1 perché dice chi gestisce il sito e come si controllano i dati: è un segnale di fiducia.
export const PAGINE_PRINCIPALI = ['/', '/oggi/', '/domani/', '/weekend/', '/luoghi/', '/chi-siamo/', '/organizzatori/'];
// Le raccolte per tema (Capodanno, Natale, concerti…) entrano nell'indice da sole quando hanno abbastanza eventi: vedi src/lib/temi.ts e hub.ts.
/**
 * Giorni di anticipo con cui un evento entra nell'indice (0 = nessun evento).
 * Fino al 22/12/2026 la fase 2 usava 7 giorni: troppo pochi, perché Google visita poche pagine al giorno e arrivava a evento finito.
 * Ora l'anticipo è lungo e a limitare il numero di pagine è la qualità della scheda, non la data.
 */
export const GIORNI_INDICE = FASE >= 2 ? 60 : 0;

/** Pagine che non sono eventi: indicizzabili se principali, o dalla fase 3 in poi (tranne quelle tecniche). */
export function paginaIndicizzabile(percorso: string): boolean {
  if (PAGINE_PRINCIPALI.includes(percorso)) return true;
  if (FASE < 3) return false;
  return !['/privacy/', '/segnala/', '/segnala/modulo/', '/sponsor/'].includes(percorso);
}
