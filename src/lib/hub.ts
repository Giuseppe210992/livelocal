// Pagine «stabili» da far indicizzare (14/12/2026): regioni, province e comuni con abbastanza eventi nei prossimi 30 giorni.
// Perché: una scheda evento vive pochi giorni, mentre Google visita il sito poche volte al giorno e spesso arriva quando
// l'evento è già finito. Le pagine di regione, provincia e comune hanno un indirizzo che non cambia, si aggiornano più volte al giorno
// e rispondono alle ricerche più comuni («eventi a Piacenza», «cosa fare in provincia di Latina»).
import { FASE, paginaIndicizzabile } from './indicizzazione';
import { comuni, province, regioni, percorsoRegione, percorsoProvincia, percorsoComune, percorsoFrazione } from './luoghi';
import { eventi } from './eventi';
import { TEMI, temiAttivi } from './temi';

const GIORNI_HUB = 30;
// Soglie alzate il 22/12/2026 (erano 5 e 3): meno pagine, ma con abbastanza eventi da essere utili a chi le apre.
export const MINIMO_COMUNE = 15;
export const MINIMO_PROVINCIA = 10;
// Zona pilota (provincia di Latina): qui bastano meno eventi, perché è la zona seguita da vicino.
const PROVINCIA_PILOTA = '059';
const MINIMO_COMUNE_PILOTA = 5;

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

const limite = Date.now() + GIORNI_HUB * 86400000;
const vicini = eventi.filter((e) => !e.concluso && e.inizioIstante.getTime() <= limite);
const conta = (chiave: (e: (typeof vicini)[number]) => string) => {
  const m = new Map<string, number>();
  for (const e of vicini) m.set(chiave(e), (m.get(chiave(e)) ?? 0) + 1);
  return m;
};
const perComune = conta((e) => e.comune);
const perProvincia = conta((e) => e.provinciaDati.codiceIstat);
const perRegione = conta((e) => e.regioneDati.codiceIstat);

/** Indirizzi delle pagine stabili indicizzabili (vuoto in fase 1). */
export const HUB: Set<string> = new Set(FASE < 2 ? [] : [
  ...regioni.filter((r) => (perRegione.get(r.codiceIstat) ?? 0) > 0).map(percorsoRegione),
  ...province.filter((p) => (perProvincia.get(p.codiceIstat) ?? 0) >= MINIMO_PROVINCIA).map(percorsoProvincia),
  ...comuni.filter((c) => (perComune.get(c.codiceIstat) ?? 0) >= (c.provincia === PROVINCIA_PILOTA ? MINIMO_COMUNE_PILOTA : MINIMO_COMUNE)).map(percorsoComune),
  ...FISSE,
]);

const temi = new Set(TEMI.map((t) => t.percorso));
const accesi = new Set(temiAttivi().map((t) => t.percorso));
/** Pagina non-evento da far indicizzare: principali della fase, raccolta per tema accesa, oppure pagina stabile con abbastanza eventi. */
export const indicizzabile = (percorso: string) => (temi.has(percorso) ? accesi.has(percorso) : paginaIndicizzabile(percorso) || HUB.has(percorso));
