// Pagine di raccolta per tema (Natale, mercatini, sagre): elencano gli eventi dei prossimi 60 giorni.
// Servono a chi cerca un tipo di evento con settimane di anticipo (Google Trends: «mercatini di natale» cresce da ottobre),
// mentre i singoli eventi lontani restano con «noindex» (src/lib/indicizzazione.ts).
import { eventi } from './eventi';
import type { Evento } from './eventi';

export const GIORNI_TEMA = 60;
const NATALE = /\bnatale\b|natalizi|presepe|presepi|presepio|luminarie|befana|epifania|avvento|capodanno/i;

export interface Tema {
  percorso: string;
  nome: string;         // «Eventi di Natale»
  h1: string;
  breve: string;        // frase per il titolo e la descrizione
  intro: string;        // testo scritto da noi
  filtro: (e: Evento) => boolean;
}

export const TEMI: Tema[] = [
  { percorso: '/natale/', nome: 'Eventi di Natale', h1: 'Eventi di Natale in Italia', breve: 'mercatini, concerti, presepi e luminarie',
    intro: 'Mercatini, concerti, presepi viventi, luminarie e appuntamenti delle feste, fino all\'Epifania. Gli eventi sono divisi per regione.',
    filtro: (e) => NATALE.test(`${e.titolo} ${e.descrizione}`) },
  { percorso: '/categoria/mercatino/', nome: 'Mercatini', h1: 'Mercatini in Italia', breve: 'mercatini e fiere',
    intro: 'Mercatini dell\'artigianato, dell\'antiquariato, di Natale e fiere di paese nei prossimi giorni, divisi per regione.',
    filtro: (e) => e.categoria === 'mercatino' },
  { percorso: '/categoria/sagra/', nome: 'Sagre e gusto', h1: 'Sagre e gusto in Italia', breve: 'sagre, feste del gusto e prodotti tipici',
    intro: 'Sagre, feste di paese e appuntamenti con i prodotti tipici, divisi per regione.',
    filtro: (e) => e.categoria === 'sagra' },
];

/** Eventi del tema non ancora finiti che iniziano entro GIORNI_TEMA giorni, in ordine di data. */
export function eventiDelTema(t: Tema): Evento[] {
  const limite = Date.now() + GIORNI_TEMA * 86400000;
  return eventi.filter((e) => !e.concluso && e.inizioIstante.getTime() <= limite && t.filtro(e)).sort((a, b) => a.inizioIstante.getTime() - b.inizioIstante.getTime());
}
