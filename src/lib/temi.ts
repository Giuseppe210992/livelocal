// Pagine di raccolta per tema (Capodanno, Befana, Natale, mercatini, concerti…): elencano gli eventi dei prossimi 60 giorni.
// Servono a chi cerca un tipo di evento con settimane di anticipo (Google Trends: «mercatini di natale» cresce da ottobre).
// Le pagine esistono sempre (gli indirizzi non cambiano mai), ma si accendono da sole: compaiono nei menu, nella mappa del sito
// e nell'indice dei motori di ricerca solo quando hanno almeno MINIMO_TEMA eventi. Fuori stagione restano online con «noindex».
import { eventi } from './eventi';
import type { Evento } from './eventi';
import { haOrario } from './date';

export const GIORNI_TEMA = 60;
export const MINIMO_TEMA = 12;

const testo = (e: Evento) => `${e.titolo} ${e.descrizione}`;
const giorno = (e: Evento) => e.inizio.slice(5, 10); // MM-GG
const NATALE = /\bnatale\b|natalizi|presepe|presepi|presepio|luminarie|befana|epifania|avvento|capodanno/i;
const CAPODANNO = /capodanno|san silvestro|cenone|veglion|fine anno|nuovo anno|new year|mezzanotte|\b2027\b.*(brindisi|festa)|brindisi/i;
const BEFANA = /befan|epifania|re magi|corteo dei magi/i;
const IN_PIAZZA = /piazza|lungomare|lungolago|fuochi|pirotecnic|centro storico|corso |largo /i;
// L'anno di Capodanno di cui parla la pagina: da marzo in poi è quello successivo.
const adesso = new Date();
const ANNO_CAPODANNO = adesso.getMonth() >= 2 ? adesso.getFullYear() + 1 : adesso.getFullYear();

export interface Tema {
  percorso: string;
  nome: string;         // «Eventi di Natale»
  h1: string;
  breve: string;        // frase per il titolo e la descrizione
  intro: string;        // testo scritto da noi
  filtro: (e: Evento) => boolean;
  stagione?: boolean;   // legato a un periodo dell'anno: quando è acceso va in evidenza in home
  prima?: (e: Evento) => number; // ordine dentro ogni regione: prima i numeri più bassi, poi per data
}

export const TEMI: Tema[] = [
  { percorso: '/capodanno/', nome: `Capodanno ${ANNO_CAPODANNO}`, h1: `Capodanno ${ANNO_CAPODANNO}: cosa fare in Italia`, breve: 'concerti in piazza, feste e fuochi del 31 dicembre',
    intro: 'Concerti in piazza, feste, veglioni e fuochi della notte del 31 dicembre, più i concerti del 1° gennaio. Prima gli appuntamenti all\'aperto, poi locali e teatri.',
    stagione: true,
    filtro: (e) => !/\bmercato (settimanale|di|cittadino)/i.test(e.titolo) && ((giorno(e) === '12-31' && (CAPODANNO.test(testo(e)) || (haOrario(e.inizio) && e.inizio.slice(11, 13) >= '19')))
      || (giorno(e) === '01-01' && (CAPODANNO.test(testo(e)) || e.categoria === 'concerto'))),
    prima: (e) => (giorno(e) === '01-01' ? 2 : 0) + (IN_PIAZZA.test(`${e.titolo} ${e.luogo}`) ? 0 : 1) },
  { percorso: '/befana/', nome: 'Befana', h1: 'Befana ed Epifania: gli eventi del 5 e 6 gennaio', breve: 'feste, calze, cortei dei Magi e presepi viventi',
    intro: 'Arrivo della Befana, distribuzione delle calze, cortei dei Magi, presepi viventi e falò tra il 3 e il 6 gennaio.',
    stagione: true,
    filtro: (e) => ['01-02', '01-03', '01-04', '01-05', '01-06', '01-07'].includes(giorno(e)) && BEFANA.test(testo(e)) },
  { percorso: '/natale/', nome: 'Eventi di Natale', h1: 'Eventi di Natale in Italia', breve: 'mercatini, concerti, presepi e luminarie',
    intro: 'Mercatini, concerti, presepi viventi, luminarie e appuntamenti delle feste, fino all\'Epifania. Gli eventi sono divisi per regione.',
    stagione: true,
    filtro: (e) => NATALE.test(testo(e)) },
  { percorso: '/carnevale/', nome: 'Carnevale', h1: 'Carnevale in Italia: sfilate, carri e feste', breve: 'sfilate, carri allegorici e feste in maschera',
    intro: 'Sfilate dei carri, feste in maschera e appuntamenti di Carnevale, divisi per regione.',
    stagione: true,
    filtro: (e) => /carneval|carri allegorici|martedì grasso|giovedì grasso/i.test(testo(e)) },
  { percorso: '/pasqua/', nome: 'Pasqua', h1: 'Eventi di Pasqua e Pasquetta in Italia', breve: 'riti, processioni, feste e gite di Pasquetta',
    intro: 'Riti della Settimana Santa, processioni, feste e appuntamenti di Pasqua e Pasquetta, divisi per regione.',
    stagione: true,
    filtro: (e) => /\bpasqua\b|pasquett|pasquali|settimana santa|via crucis|venerdì santo/i.test(testo(e)) },
  { percorso: '/categoria/bambini/', nome: 'Per bambini', h1: 'Eventi per bambini in Italia', breve: 'spettacoli, laboratori e feste per famiglie',
    intro: 'Spettacoli, laboratori, letture e feste per bambini e famiglie, divisi per regione.',
    filtro: (e) => e.categoria === 'bambini' },
  { percorso: '/categoria/concerto/', nome: 'Concerti', h1: 'Concerti in Italia', breve: 'concerti, musica dal vivo e festival',
    intro: 'Concerti nei teatri, nelle piazze, nelle chiese e nei locali, divisi per regione.',
    filtro: (e) => e.categoria === 'concerto' },
  { percorso: '/categoria/mostra/', nome: 'Mostre', h1: 'Mostre in Italia', breve: 'mostre d\'arte, fotografia e storia',
    intro: 'Mostre d\'arte, di fotografia e di storia aperte ora o in arrivo, divise per regione. Prima quelle che chiudono prima.',
    filtro: (e) => e.categoria === 'mostra', prima: (e) => e.fineIstante.getTime() / 86400000 },
  { percorso: '/categoria/mercatino/', nome: 'Mercatini', h1: 'Mercatini in Italia', breve: 'mercatini e fiere',
    intro: 'Mercatini dell\'artigianato, dell\'antiquariato, di Natale e fiere di paese nei prossimi giorni, divisi per regione.',
    filtro: (e) => e.categoria === 'mercatino' },
  { percorso: '/categoria/sagra/', nome: 'Sagre e gusto', h1: 'Sagre e gusto in Italia', breve: 'sagre, feste del gusto e prodotti tipici',
    intro: 'Sagre, feste di paese e appuntamenti con i prodotti tipici, divisi per regione.',
    filtro: (e) => e.categoria === 'sagra' },
];

const calcolati = new Map<string, Evento[]>();
/** Eventi del tema non ancora finiti che iniziano entro GIORNI_TEMA giorni, in ordine di data (o nell'ordine scelto dal tema). */
export function eventiDelTema(t: Tema): Evento[] {
  let lista = calcolati.get(t.percorso);
  if (!lista) {
    const limite = Date.now() + GIORNI_TEMA * 86400000;
    const prima = t.prima ?? (() => 0);
    lista = eventi.filter((e) => !e.concluso && e.stato !== 'annullato' && e.inizioIstante.getTime() <= limite && t.filtro(e))
      .sort((a, b) => prima(a) - prima(b) || a.inizioIstante.getTime() - b.inizioIstante.getTime());
    calcolati.set(t.percorso, lista);
  }
  return lista;
}
/** Temi «accesi»: con abbastanza eventi da meritare un link, un posto nella mappa del sito e l'indice dei motori di ricerca. */
export const temiAttivi = (): Tema[] => TEMI.filter((t) => eventiDelTema(t).length >= MINIMO_TEMA);
export const temiDiStagione = (): Tema[] => temiAttivi().filter((t) => t.stagione);
