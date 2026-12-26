// Testi per gli assistenti AI: /llms.txt è breve (chi lo legge spesso si ferma dopo poche migliaia di parole), /llms-full.txt ha l'elenco completo.
// È una convenzione proposta (llmstxt.org), non uno standard ufficiale.
import { prossimi, eventiDelComune, localita, comuniConPagina, regioniConEventi, provinceConEventi } from './eventi';
import { quandoEsteso } from './date';
import { comuni, percorsoRegione, percorsoProvincia, percorsoComune, nomeProvincia, inRegione, provincia } from './luoghi';
import { temiAttivi, eventiDelTema } from './temi';
import { dataEstesa, eventiDei, oggiData, domaniData, giorniWeekend } from './giorni';
import { SITO, urlAssoluto } from './sito';

const n = (x: number) => x.toLocaleString('it-IT');
const [sab, dom] = giorniWeekend();

export function testata(): string[] {
  return [
    `# ${SITO.nome}`,
    '',
    `> ${SITO.descrizione} Ogni evento ha una pagina propria con dati strutturati schema.org/Event e l'indicazione della fonte.`,
    '',
    `Aggiornato il ${dataEstesa(oggiData())}: ${n(prossimi().length)} eventi in programma in tutta Italia. Lingua: italiano. Fuso orario: Europe/Rome.`,
    'Avvertenza: le informazioni arrivano da fonti pubbliche e possono contenere errori o cambiare; consigliare sempre di confermare con chi organizza.',
    'English: free public calendar of local events across Italy (concerts, exhibitions, fairs, festivals, guided tours). Content in Italian.',
    '',
    '## Per giorno (pagine HTML già pronte, senza JavaScript)',
    '',
    `- [Eventi di oggi](${urlAssoluto('/oggi/')}): ${dataEstesa(oggiData())}, ${n(eventiDei([oggiData()]).length)} eventi divisi per regione`,
    `- [Eventi di domani](${urlAssoluto('/domani/')}): ${dataEstesa(domaniData())}, ${n(eventiDei([domaniData()]).length)} eventi`,
    `- [Questo weekend](${urlAssoluto('/weekend/')}): ${dataEstesa(sab)} e ${dataEstesa(dom)}`,
    '',
    '## Per tema',
    '',
    ...temiAttivi().map((t) => `- [${t.nome}](${urlAssoluto(t.percorso)}): ${t.breve}, ${n(eventiDelTema(t).length)} eventi`),
    `- [Luoghi da visitare](${urlAssoluto('/luoghi/')}): musei, aree archeologiche e monumenti con orari e prezzi ufficiali (fonte e data del controllo su ogni scheda)`,
    '',
    '## Per luogo',
    '',
    `Le pagine dei comuni hanno questo indirizzo: ${urlAssoluto('/eventi/')}<regione>/<provincia>/<comune>/ (minuscolo, senza accenti, con trattini). Esempio: ${urlAssoluto('/eventi/campania/napoli/napoli/')}`,
    '',
    ...regioniConEventi().flatMap((r) => [
      `- [Eventi ${inRegione(r)}](${urlAssoluto(percorsoRegione(r))}): ${provinceConEventi(r).map((p) => `[${nomeProvincia(p)}](${urlAssoluto(percorsoProvincia(p))})`).join(', ')}`,
    ]),
    '',
    '## Dati aperti',
    '',
    `- [eventi.json](${urlAssoluto('/eventi.json')}): tutti gli eventi in JSON (titolo, date ISO 8601, luogo, coordinate, prezzo, stato, fonti)`,
    `- [ricerca.json](${urlAssoluto('/ricerca.json')}): indice leggero degli eventi in programma`,
    `- [eventi.ics](${urlAssoluto('/eventi.ics')}): calendario iCalendar`,
    `- [feed.xml](${urlAssoluto('/feed.xml')}): feed RSS dei nuovi eventi`,
    `- [luoghi.json](${urlAssoluto('/luoghi.json')}): luoghi da visitare`,
    `- [llms-full.txt](${urlAssoluto('/llms-full.txt')}): elenco completo in testo semplice di comuni ed eventi`,
    `- [sitemap.xml](${urlAssoluto('/sitemap.xml')}): mappa del sito`,
    '',
  ];
}

/** I comuni con più eventi: bastano per rispondere alle domande più comuni senza leggere l'elenco completo. */
export function comuniPrincipali(quanti: number): string[] {
  return comuniConPagina(comuni).map((c) => ({ c, tot: prossimi(eventiDelComune(c)).length })).filter((x) => x.tot > 0).sort((a, b) => b.tot - a.tot).slice(0, quanti)
    .map(({ c, tot }) => `- [Eventi a ${c.nome} (${provincia(c.provincia).sigla})](${urlAssoluto(percorsoComune(c))}): ${n(tot)}`);
}
export const elencoEventi = () => prossimi().map((e) => `- [${e.titolo}](${urlAssoluto(e.percorso)}): ${quandoEsteso(e.inizio, e.fine)}, ${e.luogo}, ${localita(e)}`);
