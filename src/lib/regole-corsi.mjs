// Regole condivise dal sito (src/lib/corsi.ts) e dagli script di raccolta (scripts/): che cosa è un corso e di che tema è.
// Un corso a più lezioni (yoga, pittura, scrittura…) non è un evento a cui andare un giorno preciso: sta in src/data/corsi.json e in /corsi/, non nel calendario.
// Un laboratorio di un giorno solo resta un evento e compare anche in /corsi/.

const MATERIE = 'yoga|pilates|ginnastica|meditazione|pittura|disegno|acquerello|acquarello|illustrazione|fumetto|incisione|mosaico|scultura|ceramica|cucito|sartoria|maglia|uncinetto|ricamo|falegnameria|restauro|scrittura|lettura|calligrafia|poesia|canto|musica|chitarra|pianoforte|violino|batteria|ballo|ballo liscio|danza|tango|salsa|teatro|recitazione|improvvisazione|dizione|fotografia|videomaking|video|cucina|pasticceria|panificazione|degustazione|inglese|francese|spagnolo|tedesco|italiano|lingua|arabo|cinese|giapponese|lis|informatica|computer|digitale|smartphone|coding|robotica|giardinaggio|orto|potatura|apicoltura|erboristeria|scacchi|difesa personale|primo soccorso|storia dell.arte|filosofia';
// Vie, sfilate e modi di dire: «Corso Italia», «corso mascherato», «lavori in corso».
const NON_CORSO = /\bcorso (vittorio|umberto|garibaldi|italia|roma|cavour|mazzini|matteotti|europa|trieste|trento|venezia|francia|principe|regina|re|san|santa|della repubblica|repubblica|buenos|sempione|magenta|libertà|marconi|dante|mascherat|fiorit|dei (carri|fiori)|di (carnevale|gala))|\bin corso\b|corpo di ballo/i;
// Formazione di mestiere e obbligatoria: qui interessano i corsi aperti a tutti.
const DI_MESTIERE = /\b(rspp|rls|haccp|ecm|muletto|patentin\w*|abilitant\w*|crediti formativi|concors[oi] pubblic\w*|dress code|business|manager\w*|start ?up|marketing|e-?commerce)\b|formazione (insegnanti|docenti|obbligatoria|professionale|intensiv\w*)|sicurezza sul lavoro|formazione insegnanti|corso di formazione|\b(insegnant[ei]|istruttor[ei]|teacher training)\b/i;
// Cure non riconosciute e gruppi spirituali: il sito non li promuove. Titoli in un'altra lingua: rivolti a turisti stranieri.
const FUORI = /\b(pranoterap\w*|reiki|gnosi|guarigion\w*|costellazioni familiari|channeling|theta ?healing|medicina tradizionale|risveglio|trabajo|deut?sch|français)\b/i;
const BENESSERE = /\b(yoga|pilates|kundalini|tai ?chi|qi ?gong)\b/i;
const VACANZA = /\b(festival|raduno|ritiro|retreat|capodanno|vacanza|giornata mondiale|international day)\b|\bmuse[oi]\b|megamuseo/i;
const NUMERO = '(?:\\d{1,2}|tre|quattro|cinque|sei|sette|otto|nove|dieci|dodici)';
const PIU_LEZIONI = new RegExp(`\\b${NUMERO} (?:lezioni|incontri|appuntamenti|settimane)\\b|\\bciclo di (?:lezioni|incontri)\\b|\\bprima lezione\\b|\\b(?:ogni|tutti i|tutte le) (?:luned|marted|mercoled|gioved|venerd|sabat|domenic)`, 'i');

const giorniTra = (a, b) => (Date.parse(String(b).slice(0, 10)) - Date.parse(String(a).slice(0, 10))) / 864e5;

/** 'corso' = più lezioni: va in corsi.json. 'laboratorio' = un giorno solo: resta nel calendario e si mostra anche in /corsi/. null = altro. */
export function tipoCorso({ titolo, descrizione = '', categoria = '', inizio = '', fine = '' }) {
  const t = String(titolo ?? '').normalize('NFKC'), d = String(descrizione ?? '').normalize('NFKC');
  if (!t || DI_MESTIERE.test(t) || FUORI.test(t)) return null;
  // Detto «corso» da un modello o da una fonte: il titolo deve comunque parlare di un corso o di una materia (29/12/2026: mostre e feste di Natale finite tra i corsi).
  if (categoria === 'corso') {
    if (/^(mostra|concerto|spettacolo|presentazione|festa|saggio|giochi)\b|\bnatale\b/i.test(t.trim())) return null;
    return /\b(cors[oi]|laborator\w*|workshop|lezion\w*|masterclass|introduzione|principianti|incontri)\b/i.test(t) || TEMI_CORSI.some((x) => x.re.test(t)) ? 'corso' : null;
  }
  const lungo = !!fine && giorniTra(inizio, fine) >= 6;
  if (/^(mostra|concerto|spettacolo|presentazione|open day|festa|saggio)\b/i.test(t.trim())) return null;
  if (BENESSERE.test(t) && !VACANZA.test(t)) return 'corso';
  const senzaVie = t.replace(new RegExp(NON_CORSO.source, 'gi'), ' ');
  if (/(^|[:–—|«"“(-]\s*)\P{L}*(mini[- ]?|nuov[oi] |ripartono i |al via (il|i) )?cors[oi]\b/iu.test(senzaVie)) return 'corso';
  if (new RegExp(`\\b(cors[oi]|lezioni) (\\p{L}+ )?(di|d['’]) ?(${MATERIE})\\b`, 'iu').test(senzaVie)) return 'corso';
  const conMateria = new RegExp(`\\b(${MATERIE})\\b`, 'i').test(t);
  // Laboratori veri: la parola apre il titolo o segue un segno («Fare teatro – Lezione di prova»), oppure c'è scritta la materia. Fuori film, visite e attività di museo che «hanno anche un laboratorio».
  const laboratorio = /(^|[:–—|-]\s*)\P{L}*(laboratori[oi]?|workshop|masterclass|atelier (di|d['’])|stage (di|d['’])|(prima )?lezione)\b/iu.test(t) || (conMateria && /\b(laboratorio|workshop|masterclass)\b/i.test(t));
  if (/\bmuse[oi]\b|\bproiezione\b|\bvisita\b/i.test(t)) return null;
  if (!laboratorio || /\b(befana|epifania|natal\w*|elfi|babbo|carneval\w*|pasqu\w*|halloween)\b/i.test(t)) return null;
  if (/\b(annuale|permanente|settimanale)\b/i.test(t) || (lungo && !/mostra/i.test(categoria)) || PIU_LEZIONI.test(d)) return 'corso';
  // Un laboratorio di un giorno senza una materia precisa (giochi, creatività per bambini, spettacoli) è un evento e basta.
  return conMateria || ['conferenza', 'sport', 'apertura-straordinaria', 'cerimonia'].includes(categoria) ? 'laboratorio' : null;
}

/** Temi di /corsi/, nell'ordine in cui si mostrano. «cerca» = parole usate dalla ricerca automatica (scripts/estrai-eventi-ia.mjs --corsi). */
export const TEMI_CORSI = [
  { slug: 'benessere', nome: 'Yoga e benessere', cerca: 'yoga pilates ginnastica dolce', re: /\b(yoga|pilates|kundalini|hatha|tai ?chi|qi ?gong|meditazion\w*|mindfulness|ginnastic\w*|posturale|respirazion\w*|rilassament\w*|massagg\w*|benessere|training autogeno)\b/i },
  { slug: 'pittura', nome: 'Pittura e disegno', cerca: 'pittura disegno acquerello', re: /\b(pittur\w*|dipinger\w*|disegn\w*|acquerell\w*|acquarell\w*|illustra\w*|fumett\w*|incision\w*|mosaic\w*|scultur\w*|pastell\w*|ritratt\w*|affresc\w*|serigrafi\w*|icon[ae])\b/i },
  { slug: 'artigianato', nome: 'Artigianato e manualità', cerca: 'ceramica cucito uncinetto', re: /\b(ceramic\w*|argill\w*|tornio|cucit\w*|sartori\w*|magli[ae]|uncinetto|ricam\w*|macram\w*|legno|falegnam\w*|intagli\w*|vetro|gioiell\w*|cuoio|restaur\w*|rilegatur\w*|feltr\w*|intrecci\w*|cest[ie]\w*|candel\w*|sapon\w*|origami|timbri|manualit\w*|fai da te)\b/i },
  { slug: 'scrittura', nome: 'Scrittura e lettura', cerca: 'scrittura creativa lettura', re: /\b(scrittur\w*|scriver\w*|poesi\w*|narrativ\w*|narrazion\w*|giornalis\w*|calligrafi\w*|lettur\w*|storytelling|sceneggiatur\w*)\b/i },
  { slug: 'musica', nome: 'Musica e canto', cerca: 'canto chitarra musica', re: /\b(music\w*|cant[oi]|canta\w*|corale|chitarr\w*|pianofort\w*|violin\w*|batteri\w*|percussion\w*|tambur\w*|sintetizzator\w*|ukulele|fisarmonic\w*|dj|vocal\w*)\b/i },
  { slug: 'ballo', nome: 'Ballo e danza', cerca: 'ballo liscio danza', re: /\b(ball[oia]\w*|danz\w*|tango|salsa|bachata|swing|liscio|hip ?hop|pizzica|taranta|flamenco|country)\b/i },
  { slug: 'teatro', nome: 'Teatro e voce', cerca: 'teatro recitazione dizione', re: /\b(teatr\w*|recitazion\w*|improvvisazion\w*|dizione|clown\w*|public speaking|burattin\w*|marionett\w*|magia)\b/i },
  { slug: 'foto-video', nome: 'Foto e video', cerca: 'fotografia video', re: /\b(fotografi\w*|foto|videomak\w*|video|cinema\w*|reel|montaggio)\b/i },
  { slug: 'cucina', nome: 'Cucina e gusto', cerca: 'cucina pasticceria', re: /\b(cucin\w*|pasticc\w*|panificazion\w*|pane|pizz\w*|vino|vini|sommelier|degustazion\w*|birr\w*|biscott\w*|dolci|pasta fresca|lievitati)\b/i },
  { slug: 'lingue', nome: 'Lingue', cerca: 'inglese spagnolo lingua', re: /\b(ingles\w*|english|spagnol\w*|frances\w*|tedesc\w*|italiano per stranieri|lingu[ae]|arabo|cinese|giapponese|russo|portoghese|lis|esperanto|dialett\w*)\b/i },
  { slug: 'digitale', nome: 'Computer e digitale', cerca: 'computer smartphone digitale', re: /\b(digital\w*|tecnologi\w*|computer|pc|coder\w*|scratch|informatic\w*|smartphone|tablet|coding|programmazion\w*|robotic\w*|excel|spid|intelligenza artificiale|stampa 3d|internet|podcast)\b/i },
  { slug: 'natura', nome: 'Natura e orto', cerca: 'orto giardinaggio potatura', re: /\b(ort[oi]|giardin\w*|potatur\w*|innest\w*|apicoltur\w*|api|erbe|erboris\w*|fungh\w*|botanic\w*|compost\w*|escursionis\w*|astronomi\w*|birdwatching|agricoltur\w*|agroforestry|natura)\b/i },
  { slug: 'sport', nome: 'Sport e giochi', cerca: 'scacchi difesa personale nordic walking', re: /\b(scacch\w*|burraco|giochi da tavolo|difesa personale|autodifesa|nuoto|acquagym|arrampicat\w*|tennis|padel|sci|vela|canoa|kayak|scherma|judo|karate|nordic walking|running|corsa|pattinaggio|arti marziali|tiro con l'arco|zumba|fitness)\b/i },
  { slug: 'cultura', nome: 'Cultura e crescita', cerca: 'università della terza età storia dell\'arte', re: /\b(storia|filosofi\w*|arte|psicolog\w*|universit\w*|genitor\w*|educazion\w*|primo soccorso|disostruzione|blsd?|volontari\w*|terza et\w*|archeologi\w*|scienz\w*|memoria|comunicazione)\b/i },
];
export const ALTRO_TEMA = { slug: 'altro', nome: 'Altri corsi' };
/** Tema dal titolo; se il titolo non lo dice, dalle prime righe della descrizione. */
export function temaCorso(titolo, descrizione = '') {
  const cerca = (t) => TEMI_CORSI.find((x) => x.re.test(String(t).normalize('NFKC')))?.slug;
  return cerca(titolo) ?? cerca(String(descrizione).slice(0, 260)) ?? ALTRO_TEMA.slug;
}
export const PER_BAMBINI = /\b(bambin\w*|bimb\w*|ragazz\w*|kids|famigli\w*|scuola (primaria|dell'infanzia)|\d{1,2} ?[-–] ?1?\d anni)\b/i;
/** Stagione in corso («2026/2027»): da agosto quella che comincia, prima quella che finisce. Molti corsi di paese durano tutta la stagione e non hanno una data di inizio vicina. */
export const stagioneDi = (giorno) => { const a = Number(giorno.slice(0, 4)), m = Number(giorno.slice(5, 7)); return m >= 8 ? `${a}/${a + 1}` : `${a - 1}/${a}`; };
/** La pagina parla di questa stagione? («2026/2027», «2026-27», «2026 – 2027») */
export const parlaDellaStagione = (testo, stagione) => { const [a, b] = stagione.split('/'); return new RegExp(`\\b${a}\\s*[/–—-]\\s*(${b}|${b.slice(2)})\\b`).test(String(testo).normalize('NFKC')); };
/** Fino a quando un corso si mostra: fino all'ultima lezione; fino a maggio se è di stagione; per due settimane dalla prima se la fine non è scritta (di solito ci si iscrive ancora). */
export const visibileFino = (inizio, fine, stagione) => (stagione ? `${stagione.slice(5)}-05-31` : fine ? String(fine).slice(0, 10) : new Date(Date.parse(String(inizio).slice(0, 10)) + 14 * 864e5).toISOString().slice(0, 10));
