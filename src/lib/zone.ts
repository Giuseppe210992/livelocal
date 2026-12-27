// Testi e dati comuni alle pagine di un paese o di una frazione, costruiti solo dagli eventi veri: niente frasi generiche uguali per tutti.
import { prossimi } from './eventi';
import type { Evento } from './eventi';
import { dataSemplice } from './date';
import { eventiDei, oggiData } from './giorni';
import { urlAssoluto } from './sito';

/** Eventi non finiti: prima quelli che devono ancora iniziare (così «il prossimo» è davvero il prossimo), poi quelli già in corso. */
export function futuriOrdinati(lista: Evento[]): Evento[] {
  const f = prossimi(lista), oggi = oggiData();
  return [...f.filter((e) => e.inizio.slice(0, 10) >= oggi), ...f.filter((e) => e.inizio.slice(0, 10) < oggi)];
}

/** «Sono in programma 5 eventi a Scauri, 2 anche oggi. Il prossimo è …» */
export function introZona(nome: string, lista: Evento[]): string {
  const futuri = futuriOrdinati(lista);
  if (futuri.length === 0) return `Per ora non ci sono eventi in programma a ${nome}.`;
  const slug = new Set(futuri.map((e) => e.slug));
  const oggi = eventiOggi().filter((e) => slug.has(e.slug)).length;
  if (futuri.length >= 25) { // città grandi: conta che cosa si trova, non quale evento viene per primo in ordine di ora
    const conta = (cat: string) => futuri.filter((e) => e.categoria === cat).length;
    const parti = ([['mostra', 'mostre'], ['concerto', 'concerti'], ['teatro', 'spettacoli a teatro'], ['bambini', 'appuntamenti per bambini'], ['mercatino', 'mercatini']] as const).map(([c, n]) => ({ n, q: conta(c) })).filter((x) => x.q >= 2).map((x) => `${x.q} ${x.n}`);
    const gratis = futuri.filter((e) => e.prezzo.tipo === 'gratuito').length;
    return `Sono in programma ${futuri.length} eventi a ${nome}${oggi > 0 ? `, ${oggi} anche oggi` : ''}: ${parti.length > 1 ? `${parti.slice(0, -1).join(', ')} e ${parti.at(-1)}` : parti[0] ?? 'di ogni tipo'}.${gratis > 2 ? ` ${gratis} sono gratuiti.` : ''} Ogni scheda ha date, luogo e la fonte da cui viene.`;
  }
  const luoghi = [...new Set(futuri.map((e) => e.luogo).filter((l) => l && !/^centro storico$/i.test(l)))].slice(0, 3);
  const quanti = futuri.length === 1 ? 'È in programma 1 evento' : `Sono in programma ${futuri.length} eventi`;
  const primo = futuri[0].inizio.slice(0, 10) >= oggiData() ? `Il prossimo è «${futuri[0].titolo}» (${dataSemplice(futuri[0].inizio)}).` : `È già in corso «${futuri[0].titolo}».`;
  const dove = luoghi.length > 0 ? ` Si svolgono, tra l'altro, in questi luoghi: ${luoghi.join(', ')}.` : '';
  return `${quanti} a ${nome}${oggi > 0 && oggi < futuri.length ? `, ${oggi} anche oggi` : ''}. ${primo}${dove}`;
}
let diOggi: Evento[] | null = null; // calcolati una volta sola: le pagine sono migliaia
const eventiOggi = () => (diOggi ??= eventiDei([oggiData()]));

/** Elenco per i motori di ricerca (schema.org ItemList): solo schede proposte a Google, oppure null se non ce ne sono. */
export function elencoLd(nome: string, lista: Evento[]) {
  const futuri = futuriOrdinati(lista).filter((e) => e.indicizzabile);
  if (futuri.length === 0) return null;
  return {
    '@context': 'https://schema.org', '@type': 'ItemList', name: `Prossimi eventi a ${nome}`,
    numberOfItems: Math.min(futuri.length, 10),
    itemListElement: futuri.slice(0, 10).map((e, i) => ({ '@type': 'ListItem', position: i + 1, url: urlAssoluto(e.percorso), name: e.titolo })),
  };
}
