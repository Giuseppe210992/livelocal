// Testi delle immagini di anteprima (WhatsApp, Instagram, Google) delle pagine di elenco: giorni, temi, regioni, province e comuni.
// Ogni pagina ha la sua immagine con il nome della zona e il numero di eventi, invece di quella uguale per tutto il sito.
// Le immagini si disegnano durante la costruzione (src/pages/anteprima/[...pagina].png.ts).
import { ZONE_CURATE as HUB } from './hub';
import { TEMI, eventiDelTema } from './temi';
import { dataEstesa, eventiDei, giorniWeekend, oggiData, domaniData } from './giorni';
import { regioni, province, comuni, inRegione, inProvincia, percorsoRegione, percorsoProvincia, percorsoComune } from './luoghi';
import { eventiDellaRegione, eventiDellaProvincia, eventiDelComune, prossimi } from './eventi';

export interface Anteprima { sopra: string; titolo: string; sotto: string }
const quanti = (n: number) => (n === 1 ? '1 evento in programma' : `${n.toLocaleString('it-IT')} eventi in programma`);
const weekend = giorniWeekend();
const voci: [string, Anteprima][] = [
  ['/oggi/', { sopra: 'Oggi in Italia', titolo: 'Cosa fare oggi', sotto: `${dataEstesa(oggiData())} · ${eventiDei([oggiData()]).length.toLocaleString('it-IT')} eventi` }],
  ['/domani/', { sopra: 'Domani in Italia', titolo: 'Cosa fare domani', sotto: `${dataEstesa(domaniData())} · ${eventiDei([domaniData()]).length.toLocaleString('it-IT')} eventi` }],
  ['/weekend/', { sopra: 'Questo weekend in Italia', titolo: 'Cosa fare nel weekend', sotto: `${dataEstesa(weekend[0]).replace(/ \d{4}$/, '')} e ${dataEstesa(weekend[1])}` }],
  ...TEMI.filter((t) => eventiDelTema(t).length > 0).map((t): [string, Anteprima] => [t.percorso, { sopra: 'Eventi in tutta Italia', titolo: t.h1, sotto: `${quanti(eventiDelTema(t).length)}, divisi per regione` }]),
  ...regioni.filter((r) => HUB.has(percorsoRegione(r))).map((r): [string, Anteprima] => [percorsoRegione(r), { sopra: 'Regione', titolo: `Eventi ${inRegione(r)}`, sotto: quanti(prossimi(eventiDellaRegione(r)).length) }]),
  ...province.filter((p) => HUB.has(percorsoProvincia(p))).map((p): [string, Anteprima] => [percorsoProvincia(p), { sopra: 'Cosa fare', titolo: `Eventi ${inProvincia(p)}`, sotto: quanti(prossimi(eventiDellaProvincia(p)).length) }]),
  ...comuni.filter((c) => HUB.has(percorsoComune(c))).map((c): [string, Anteprima] => [percorsoComune(c), { sopra: 'Cosa fare', titolo: `Eventi a ${c.nome}`, sotto: quanti(prossimi(eventiDelComune(c)).length) }]),
];
export const ANTEPRIME: Map<string, Anteprima> = new Map(voci);
/** Indirizzo dell'immagine di anteprima di una pagina di elenco, se ne ha una sua. */
export const percorsoAnteprima = (percorso: string): string | null => (ANTEPRIME.has(percorso) ? `/anteprima${percorso.replace(/\/$/, '')}.png` : null);
