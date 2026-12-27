// Pagine «stabili» da far indicizzare (14/12/2026): tutte le regioni, più le province e i comuni elencati in src/data/pagine-stabili.json.
// Perché: una scheda evento vive pochi giorni, mentre Google visita il sito poche volte al giorno e spesso arriva quando
// l'evento è già finito. Le pagine di regione, provincia e comune hanno un indirizzo che non cambia, si aggiornano più volte al giorno
// e rispondono alle ricerche più comuni («eventi a Piacenza», «cosa fare in provincia di Latina»).
import { FASE, SOLO_CITTA_SCELTE, paginaIndicizzabile } from './indicizzazione';
import { comuni, province, percorsoRegione, percorsoProvincia, percorsoComune, percorsoFrazione } from './luoghi';
import { eventiDellaProvincia, regioniConEventi } from './eventi';
import { TEMI, temiAttivi } from './temi';
import stabili from '../data/pagine-stabili.json';
import scelte from '../data/citta-scelte.json';

// Elenco FISSO dal 26/12/2026. Prima contava gli eventi dei 30 giorni a ogni costruzione: con quelle soglie i comuni proposti
// passavano da circa 230 (inizio dicembre) a 60 (26/12) e, con gli eventi noti oggi, a una quindicina il 10/1, con pagine che diventano «noindex» prima ancora che Google le legga.
const provinceFisse = new Set(stabili.province.map((p) => p.codice));
const comuniFissi = new Set(stabili.comuni.map((c) => c.codice));
const PROVINCIA_PILOTA = '059'; // Latina

// Località del Golfo sempre proposte a Google, anche nei periodi con pochi eventi: sono le pagine su cui puntiamo di più e un indirizzo che
// entra ed esce dall'indice non si afferma mai. Non sono mai vuote, perché mostrano anche gli eventi vicini (VicinoAlPaese.astro).
// Scauri mancava: la sua pagina aveva «noindex» e su Google «eventi scauri» non poteva portare a noi (verificato il 26/12/2026).
export const COMUNI_PILOTA = ['Minturno', 'Formia', 'Gaeta'];
export const FRAZIONI_PILOTA = ['scauri', 'marina-di-minturno'];
const pilota = comuni.filter((c) => c.provincia === PROVINCIA_PILOTA);
const FISSE = [
  ...pilota.filter((c) => COMUNI_PILOTA.includes(c.nome)).map(percorsoComune),
  ...pilota.flatMap((c) => c.frazioni.filter((f) => FRAZIONI_PILOTA.includes(f.slug)).map((f) => percorsoFrazione(c, f))),
];

/** Pagine di zona «curate» (elenco completo): anteprime per WhatsApp e collegamenti dalla home. Non tutte si propongono a Google: vedi HUB. */
export const ZONE_CURATE: Set<string> = new Set(FASE < 2 ? [] : [
  ...regioniConEventi().map(percorsoRegione),
  ...province.filter((p) => provinceFisse.has(p.codiceIstat) && eventiDellaProvincia(p).length > 0).map(percorsoProvincia),
  ...comuni.filter((c) => comuniFissi.has(c.codiceIstat)).map(percorsoComune),
  ...FISSE,
]);

// Dal 27/12/2026 (decisione di Giuseppe) si propongono a Google solo le città su cui si punta, elencate in src/data/citta-scelte.json,
// più le frazioni del Golfo: poche pagine ma complete. Per rafforzare il sito si aggiunge una città alla volta in quel file.
// Per tornare all'elenco largo basta "soloCittaScelte": false in src/data/indicizzazione.json.
const codiciScelti = new Set(scelte.citta.map((c) => c.codice));
/** Indirizzi delle pagine di zona indicizzabili (vuoto in fase 1). */
export const HUB: Set<string> = SOLO_CITTA_SCELTE && FASE === 2
  ? new Set([...comuni.filter((c) => codiciScelti.has(c.codiceIstat)).map(percorsoComune), ...FISSE])
  : ZONE_CURATE;

const temi = new Set(TEMI.map((t) => t.percorso));
const accesi = new Set(temiAttivi().map((t) => t.percorso));
/** Pagina non-evento da far indicizzare: principali della fase, raccolta per tema accesa, oppure pagina stabile con abbastanza eventi. */
export const indicizzabile = (percorso: string) => (temi.has(percorso) ? accesi.has(percorso) : paginaIndicizzabile(percorso) || HUB.has(percorso));
/** rel per i link interni: «nofollow» verso le pagine con «noindex», così Google non mette in coda migliaia di indirizzi che poi scarterebbe. */
export const relInterno = (percorso: string) => (indicizzabile(percorso) ? undefined : 'nofollow');
