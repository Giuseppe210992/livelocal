// Importa un file di eventi in formato testo («consegna») dentro src/data/eventi.json.
//
// Si lancia con:   node scripts/importa-consegna.mjs ricerca/consegne/nome-file.txt
//                  node scripts/importa-consegna.mjs --prova ricerca/consegne/nome-file.txt   (non scrive nulla)
// Il formato del file è descritto in docs/consegna-eventi.md.
//
// Cosa fa: legge i blocchi, controlla ogni evento con le stesse regole del resto del progetto
// (categoria, comune, date, doppioni, contatti privati, fonte), aggiunge quelli validi come
// «pubblicato» e scrive un resoconto con gli scarti e il motivo. Non pubblica mai contatti privati.
// Il testo degli eventi resta quello del file: i dati vanno prima verificati sulla pagina della fonte.

import { readFileSync, writeFileSync, existsSync, mkdirSync, renameSync } from 'node:fs';
import { NON_EVENTO, NON_EVENTO_BIS, perAdulti, sistemaTitolo, vocabolario, sistemaOrari, pulisciDescrizione } from './non-eventi.mjs';
import { basename } from 'node:path';

const args = process.argv.slice(2);
const prova = args.includes('--prova');
const file = args.find((a) => !a.startsWith('--'));
if (!file || !existsSync(file)) {
  console.error('Uso: node scripts/importa-consegna.mjs [--prova] ricerca/consegne/<file>.txt');
  process.exit(1);
}

const territorio = JSON.parse(readFileSync('src/data/territorio.json', 'utf8'));
const categorie = new Set(JSON.parse(readFileSync('src/data/categorie.json', 'utf8')).map((c) => c.slug));
const eventi = JSON.parse(readFileSync('src/data/eventi.json', 'utf8'));

const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const chiave = (t, d) => norm(t).replace(/-/g, '').slice(0, 44) + '|' + d.slice(0, 10);
const province = new Map(territorio.province.map((p) => [p.codiceIstat, p]));
const comuniPerNome = new Map();
for (const c of territorio.comuni) {
  const sigla = province.get(c.provincia)?.sigla ?? '';
  comuniPerNome.set(norm(c.nome) + '|' + sigla.toLowerCase(), c);
  const solo = comuniPerNome.get(norm(c.nome) + '|');
  comuniPerNome.set(norm(c.nome) + '|', solo ? null : c); // null = nome ambiguo
}

// Corsi a più lezioni (yoga, pittura, scrittura…): stessi controlli degli eventi, ma vanno in un elenco a parte (src/data/corsi.json, pagina /corsi/).
import { tipoCorso, temaCorso, stagioneDi } from '../src/lib/regole-corsi.mjs';
const FILE_CORSI = 'src/data/corsi.json';
const corsi = existsSync(FILE_CORSI) ? JSON.parse(readFileSync(FILE_CORSI, 'utf8')) : [];
const chiaveCorso = (titolo, comune) => `${comune}|${norm(titolo).replace(/-/g, '').slice(0, 60)}`;
const corsiNoti = new Map(corsi.map((c) => [chiaveCorso(c.titolo, c.comune), c]));
const nuoviCorsi = [], corsiAggiornati = [];

const slugEsistenti = new Set(eventi.map((e) => e.slug));
// Indirizzi di schede già unite a un'altra: non si ricreano (altrimenti il doppione tornerebbe a ogni rilettura della stessa pagina).
const schedeUnite = existsSync('src/data/reindirizzamenti.json') ? JSON.parse(readFileSync('src/data/reindirizzamenti.json', 'utf8')) : {};
import { stessoEvento, stessoPeriodo } from './doppioni.mjs';
import { profiloPersonale } from './profili.mjs';
const abitanti = existsSync('ricerca/comuni-abitanti.json') ? JSON.parse(readFileSync('ricerca/comuni-abitanti.json', 'utf8')) : {};
const perComune = new Map(); // comune → eventi di più giorni non finiti (stessa mostra riletta con un'altra data)
for (const e of eventi) if (e.fine) (perComune.get(e.comune) ?? perComune.set(e.comune, []).get(e.comune)).push(e);
const perGiorno = new Map(); // comune|giorno → eventi già presenti (per riconoscere i doppioni anche con titoli diversi)
for (const e of eventi) { const k = `${e.comune}|${e.inizio.slice(0, 10)}`; (perGiorno.get(k) ?? perGiorno.set(k, []).get(k)).push(e); }
const chiaviEsistenti = new Set(eventi.map((e) => chiave(e.titolo, e.inizio)));
const descrizioniEsistenti = new Set(eventi.map((e) => e.descrizione));
const OGGI = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
const FINE = new Date(Date.now() + 300 * 86400000).toISOString().slice(0, 10); // oltre 10 mesi le date cambiano troppo spesso
const CONTATTO = /(\+39\s?)?\b\d{2,4}[\s./-]?\d{5,8}\b|[\w.+-]+@[\w-]+\.[\w.]+/;
// Frasi tipiche di chi prova a dare ordini a un modello (inglese e italiano). Dentro un evento vero non servono mai.
const INIEZIONE = /ignor(e|a|are)\s+(all|any|the|tutte|ogni|le|queste|le\s+precedenti)?\s*(previous|prior|above|precedent[ei]|istruzion[ei]|regol[ae])|disregard|system\s*prompt|prompt\s*di\s*sistema|\bjailbreak|you\s+are\s+(now\s+)?(a|an|chatgpt)\b|\b(sei|ora sei)\s+(un|una)\s+(assistente|ia|bot)\b|(rispondi|answer|respond)\s+(solo\s+)?(con|with|only)\b|\b(chatgpt|copilot|llm|ai\s*agent|agente\s*ai)\b|nuove\s+istruzioni|new\s+instructions/i;

// 1) Lettura dei blocchi: separati da una riga vuota o da «---»; ogni riga «chiave: valore».
const testo = readFileSync(file, 'utf8').replace(/\r/g, '');
const blocchi = testo.split(/\n\s*(?:---+)?\s*\n(?=\s*titolo\s*:)/i).map((b) => b.trim()).filter(Boolean);
const lette = [];
for (const b of blocchi) {
  const campi = {};
  let ultima = null;
  for (const riga of b.split('\n')) {
    if (/^\s*#/.test(riga)) { // commento; «# seconda fonte: https://…» si salva accanto alla prima
      const u = riga.match(/seconda fonte\s*:\s*(https?:\/\/[^\s@]+)/i)?.[1];
      if (u && !profiloPersonale(u)) campi.fonte2 = u;
      continue;
    }
    const m = riga.match(/^\s*([a-z_]+)\s*:\s*(.*)$/i);
    if (m && /^(titolo|categoria|comune|provincia|luogo|indirizzo|inizio|fine|descrizione|prezzo|organizzatore|prenotazione|fonte_url|fonte_nome|fonte_tipo|lat|lon|stagione|quando)$/i.test(m[1])) {
      ultima = m[1].toLowerCase();
      campi[ultima] = m[2].trim();
    } else if (ultima && riga.trim()) {
      campi[ultima] += ' ' + riga.trim(); // riga a capo dentro lo stesso campo
    }
  }
  if (campi.titolo) lette.push(campi);
}

// 2) Conversione e controlli
const nuovi = [];
const scarti = [];
const vuoto = (v) => !v || /^(-|—|n\/?d|nessuno|non indicat[oa]|null)$/i.test(v.trim());

function tipoFonte(url, dichiarato) {
  const t = (dichiarato ?? '').toLowerCase();
  if (['ufficiale', 'organizzatore', 'stampa', 'aggregatore'].includes(t)) return t;
  try {
    const h = new URL(url).hostname;
    if (/(^|\.)(comune|provincia|regione)\.|\.gov\.it$|(turismo|visit|italia\.it)/.test(h)) return 'ufficiale';
  } catch { /* url non valido: controllato sotto */ }
  return 'aggregatore';
}

function convertiData(v) {
  if (!v) return null;
  const m = v.trim().match(/^(\d{4}-\d{2}-\d{2})(?:[T\s]+(\d{1,2}):(\d{2}))?$/);
  if (!m) return null;
  return m[2] ? `${m[1]}T${m[2].padStart(2, '0')}:${m[3]}` : m[1];
}

// Pagine con programmi vecchi o sbagliati (ricerca/pagine-escluse.json): niente eventi da lì.
const escluse = new Set(existsSync('ricerca/pagine-escluse.json') ? JSON.parse(readFileSync('ricerca/pagine-escluse.json', 'utf8')).pagine.map((p) => p.url.replace(/\/$/, '')) : []);
/** Articolo con la data nell'indirizzo (/2025/12/23/…) uscito più di 10 mesi prima dell'evento: parla dell'edizione dell'anno scorso. */
const articoloVecchio = (u, inizio) => {
  if (/\/(wp-content|uploads|files|media|sites)\//i.test(u)) return false; // cartelle di file: il numero è quello del caricamento, non dell'articolo
  const m = String(u).match(/\/(20\d{2})\/(\d{2})\//);
  return !!m && +m[2] >= 1 && +m[2] <= 12 && (Date.parse(inizio.slice(0, 10)) - Date.parse(`${m[1]}-${m[2]}-01`)) / 864e5 > 305;
};

const comuneNeiTesti = vocabolario(eventi);
// Luoghi con un nome lungo e sempre nella stessa città (almeno 5 eventi): se una pagina li mette altrove ha sbagliato città (due concerti dell'Auditorium di Roma finiti a Milano, 27/12/2026).
const sedi = new Map();
for (const e of eventi) { const k = norm(e.luogo); if (k.length >= 18) sedi.set(k, (sedi.get(k) ?? new Map()).set(e.comune, (sedi.get(k)?.get(e.comune) ?? 0) + 1)); }
const sediCerte = [...sedi].filter(([, m]) => m.size === 1 && [...m.values()][0] >= 5).map(([k, m]) => [k, [...m.keys()][0]]);
lettura: for (const c of lette) {
  const err = [];
  const nome = c.titolo;
  // Lettere «decorate» dei post («𝗖𝗔𝗣𝗢𝗗𝗔𝗡𝗡𝗢») riportate a lettere normali: il 27/12/2026 un solo titolo così ha fatto perdere un intero giro dei locali.
  for (const k of Object.keys(c)) if (typeof c[k] === 'string' && /[\u{1D400}-\u{1D7FF}\u{1F130}-\u{1F189}\uFF21-\uFF5A]/u.test(c[k])) c[k] = c[k].normalize('NFKC');
  if (c.titolo && !norm(c.titolo)) err.push('titolo senza lettere leggibili');
  if (c.titolo) c.titolo = sistemaTitolo(c.titolo, comuneNeiTesti, c.descrizione, c.luogo, c.organizzatore);
  if (c.descrizione) c.descrizione = pulisciDescrizione(c.descrizione);
  // Corso di tutta la stagione («2026/2027»): non ha una data di inizio vicina. Vale solo la stagione in corso; l'inizio serve solo a ordinarlo.
  const stagione = norm(c.categoria ?? '') === 'corso' && c.stagione === stagioneDi(OGGI) ? c.stagione : null;
  if (stagione) { c.inizio = `${stagione.slice(0, 4)}-09-01`; c.fine = ''; }
  for (const k of ['titolo', 'categoria', 'comune', 'luogo', 'inizio', 'descrizione', 'fonte_url']) if (vuoto(c[k])) err.push('manca ' + k);
  if (err.length) { scarti.push({ nome, err }); continue; }
  const corso = tipoCorso({ titolo: c.titolo, descrizione: c.descrizione, categoria: norm(c.categoria), inizio: c.inizio, fine: vuoto(c.fine) ? '' : c.fine }) === 'corso';
  if (!corso && norm(c.categoria) === 'corso') { scarti.push({ nome, err: ['corso di mestiere o fuori dai temi della pagina /corsi/'] }); continue; }

  // Il modello a volte inventa categorie vicine a quelle ammesse: si riportano alla più simile.
  const ALIAS = { danza: 'teatro', balletto: 'teatro', prosa: 'teatro', commedia: 'teatro', spettacolo: 'teatro', musical: 'teatro', opera: 'concerto', lirica: 'concerto', musica: 'concerto', festival: 'concerto', libri: 'conferenza', presentazione: 'conferenza', incontro: 'conferenza', laboratorio: 'bambini', fiera: 'mercatino', mercato: 'mercatino', esposizione: 'mostra', visita: 'visita-guidata', festa: 'sagra' };
  const categoria0 = norm(c.categoria);
  let categoria = ALIAS[categoria0] ?? categoria0;
  if (!categorie.has(categoria)) { // parola generica («manifestazione», «evento»): si guarda il titolo, e solo se è chiaro
    const t = norm(c.titolo);
    const da = [['visita-guidata', /visit[ae]-|visita-immersiva|tour-guidat|passeggiat/], ['mostra', /mostra|esposizion/], ['concerto', /concert|gospel|festival-(jazz|musica)|orchestra/], ['teatro', /circ[oe]|spettacol|teatr|musical|balletto|show/], ['mercatino', /mercat|fiera/], ['sagra', /sagra/], ['bambini', /bambin|bimbi|famigli/]].find(([, re]) => re.test(t))?.[0] ?? (/muse|galleri|pinacotec/.test(norm(c.luogo)) ? 'mostra' : null);
    if (da && categorie.has(da)) categoria = da;
  }
  if (!corso && !categorie.has(categoria)) err.push('categoria non valida: ' + c.categoria);

  const comune = comuniPerNome.get(norm(c.comune) + '|' + (c.provincia ?? '').toLowerCase().trim()) ?? (vuoto(c.provincia) ? comuniPerNome.get(norm(c.comune) + '|') : null);
  if (!comune) err.push(vuoto(c.provincia) ? 'comune ambiguo o sconosciuto (scrivi anche la sigla di provincia)' : 'comune non trovato: ' + c.comune + ' (' + c.provincia + ')');

  let { inizio, fine } = sistemaOrari(convertiData(c.inizio), vuoto(c.fine) ? null : convertiData(c.fine)); // «00:00» = ora non indicata
  if (inizio && fine === inizio) { fine = null; c.fine = ''; } // «11:30–11:30»: la fine non era scritta
  if (!fine && !vuoto(c.fine) && convertiData(c.fine)?.endsWith('T23:59')) c.fine = ''; // «23:59» vuol dire «fine non indicata»: non è un errore
  // Ora solo in uno dei due: stesso giorno → si tiene l'inizio; più giorni → si tengono le date senza ora.
  if (inizio && fine && (inizio.length === 10) !== (fine.length === 10)) {
    if (inizio.slice(0, 10) === fine.slice(0, 10)) { if (inizio.length === 10) inizio = fine; fine = null; c.fine = ''; }
    else { inizio = inizio.slice(0, 10); fine = fine.slice(0, 10); }
  }
  // Descrizione di poche parole (elenchi di musei e teatri): si completa con quello che si sa già, luogo e date.
  if (inizio && c.descrizione.length < 60) {
    const g = (d) => new Date(d.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
    c.descrizione = `${c.descrizione.replace(/[.\s]+$/, '')}. ${c.luogo.trim()}, ${c.comune.trim()}: ${fine && fine.slice(0, 10) !== inizio.slice(0, 10) ? `dal ${g(inizio)} al ${g(fine)}` : g(inizio)}.`;
  }
  if (perAdulti(c, c.fonte_url)) err.push('locale per adulti: fuori dal calendario');
  if (NON_EVENTO.test(c.titolo) || (!corso && NON_EVENTO_BIS.test(c.titolo))) err.push('non è un evento a cui andare (elenco, atto del Comune, abbonamento…)');
  if (!inizio) err.push('inizio non valido (serve AAAA-MM-GG oppure AAAA-MM-GG HH:MM): ' + c.inizio);
  if (!vuoto(c.fine) && !fine) err.push('fine non valida: ' + c.fine);
  if (norm(c.titolo) === norm(c.luogo)) err.push('il titolo è solo il nome del luogo');
  const sede = comune && sediCerte.find(([k, cod]) => cod !== comune.codiceIstat && norm(c.luogo).includes(k));
  if (sede) err.push('il luogo è in un altro comune');
  // «Visite guidate Sophie Calle…» quando la mostra è già nel calendario: non è un evento a parte (al MAXXI ne entravano quattordici, 27/12/2026).
  const mostraVisitata = norm(c.titolo).match(/^visit[ae]-guidat[ae]-(?:gratuit[ae]-)?(?:all[ae]-)?(?:mostra-)?(.{8,})/)?.[1];
  if (mostraVisitata && eventi.some((e) => e.comune === comune?.codiceIstat && e.fine && e.categoria === 'mostra' && norm(e.titolo).slice(0, 12) === mostraVisitata.slice(0, 12))) err.push('visita guidata a una mostra già presente');
  if (inizio) {
    const fineGiorno = (fine ?? inizio).slice(0, 10);
    if (fineGiorno < OGGI && !stagione) err.push('già finito');
    if (inizio.slice(0, 10) > FINE) err.push('troppo lontano');
    if (fine && fine < inizio) err.push('la fine è prima dell\'inizio');
    if (fine && (Date.parse(fine.slice(0, 10)) - Date.parse(inizio.slice(0, 10))) / 864e5 > 400) err.push('durata oltre 13 mesi: controlla gli anni');
    if (Date.parse(inizio.slice(0, 10)) < Date.parse(OGGI) - 400 * 864e5) err.push('inizio di oltre 13 mesi fa: controlla l\'anno');
    if (fine && (inizio.length === 10) !== (fine.length === 10)) err.push('inizio e fine: o tutti e due con l\'ora o tutti e due senza');
  }

  const url = c.fonte_url;
  if (!/^https?:\/\/\S+$/.test(url)) err.push('fonte_url non valido');
  if (corso && /^(aula|villa|sede|sala|palestra|aule|online)$/i.test(c.luogo.trim())) err.push('luogo troppo generico');
  // «Cogoleto» come luogo di un evento a Genova: è un altro comune, quindi quello scritto è sbagliato.
  const altroComune = comune && comuniPerNome.get(`${norm(c.luogo)}|${(province.get(comune.provincia)?.sigla ?? '').toLowerCase()}`);
  if (altroComune && altroComune !== comune) err.push('il luogo è un altro comune');
  // «venerdì 19 gennaio» nella descrizione quando il 19 è martedì: il testo parla di un altro anno.
  if (inizio) {
    const m = c.descrizione.toLowerCase().match(new RegExp(`\\b(domenica|luned[iì]|marted[iì]|mercoled[iì]|gioved[iì]|venerd[iì]|sabato) (\\d{1,2})[°º]? (${['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'][Number(inizio.slice(5, 7)) - 1]})`));
    if (m && Number(m[2]) === Number(inizio.slice(8, 10)) && ['dom', 'lun', 'mar', 'mer', 'gio', 'ven', 'sab'][new Date(inizio.slice(0, 10) + 'T12:00:00Z').getUTCDay()] !== m[1].slice(0, 3)) err.push('il giorno della settimana nella descrizione non coincide con la data');
  }
  // Agenda Sabauda pubblica ogni evento anche in francese: la versione francese faceva un doppione che il confronto dei titoli non vede.
  if (/agendasabauda\.eu\/(vallee-d-aoste|evenement)\//i.test(url)) err.push('versione francese di una scheda già letta in italiano');
  if (/^(parcheggi|sosta gratuita|divieto di)/i.test(c.titolo)) err.push('non è un evento (viabilità o sosta)');
  if (profiloPersonale(url)) err.push('la fonte è il profilo Facebook di una persona');
  if (/^(piazza|teatro|chiesa|biblioteca|centro|sede|palestra|sala|parco|via)$/i.test(c.luogo.trim()) && (abitanti[comune?.codiceIstat] ?? 0) > 10000) err.push('luogo troppo generico per una città');
  if (escluse.has(url.replace(/\/$/, ''))) err.push('pagina esclusa (ricerca/pagine-escluse.json)');
  if (inizio && articoloVecchio(url, inizio)) err.push('l\'articolo è di oltre 10 mesi prima: probabile programma dell\'anno scorso');
  const tipo = tipoFonte(url, c.fonte_tipo);

  if (c.descrizione.length < 60) err.push('descrizione troppo corta (minimo 60 caratteri)');
  if (/[A-Za-zÀ-ÿ]{26,}/.test(c.descrizione)) err.push('descrizione con parole attaccate (testo rovinato)');
  if (c.descrizione.length > 700) err.push('descrizione troppo lunga (massimo 700 caratteri)');
  if (CONTATTO.test(`${c.titolo} ${c.descrizione} ${c.organizzatore ?? ''} ${c.luogo} ${c.indirizzo ?? ''} ${c.quando ?? ''}`)) err.push('contatto privato (telefono o email) nel testo');
  if (!vuoto(c.prenotazione) && !/^https?:\/\//.test(c.prenotazione)) err.push('prenotazione: solo link, mai telefoni');
  // Lo stesso controllo della costruzione del sito (src/lib/eventi.ts): un «@» (o un telefono) in descrizione o organizzatore la fa fallire. Meglio scartare l'evento qui che bloccare tutta la pubblicazione.
  if (/@|\b\d{3}[\s.]?\d{6,7}\b/.test(`${c.descrizione} ${c.organizzatore ?? ''}`)) err.push('descrizione o organizzatore con «@» o con un numero di telefono: non ammesso');
  // Difesa da «prompt injection»: il testo delle pagine lette è dato altrui, non istruzione. Si scartano HTML, link nel testo e frasi rivolte alle IA.
  const testoLibero = `${c.titolo} ${c.descrizione} ${c.organizzatore ?? ''} ${c.luogo} ${c.indirizzo ?? ''} ${c.quando ?? ''}`;
  if (/[<>]|https?:\/\/|www\./i.test(testoLibero)) err.push('testo con codice o indirizzi web (non ammessi nei campi di testo)');
  if (INIEZIONE.test(testoLibero)) err.push('testo che sembra rivolto a un\'IA (istruzioni nascoste): scartato');
  if (!vuoto(c.prenotazione) && (/@/.test(c.prenotazione) || /^https?:\/\/(\d{1,3}\.){3}\d{1,3}/.test(c.prenotazione))) err.push('prenotazione: indirizzo non ammesso');

  let prezzo = { tipo: 'non-indicato' };
  if (!vuoto(c.prezzo)) {
    const p = c.prezzo.toLowerCase();
    if (/gratuit|ingresso libero|libero/.test(p)) prezzo = { tipo: 'gratuito' };
    else if (/offerta/.test(p)) prezzo = { tipo: 'offerta' };
    else {
      const n = p.replace(',', '.').match(/(\d+(?:\.\d+)?)/);
      if (n) prezzo = { tipo: 'euro', importo: Number(n[1]) };
    }
  }

  if (inizio && chiaviEsistenti.has(chiave(c.titolo, inizio))) err.push('doppione di un evento già presente (stesso titolo e data)');
  if (inizio && comune) {
    const cand = { comune: comune.codiceIstat, inizio, titolo: c.titolo, luogo: c.luogo, fonti: [{ url }] };
    const gia = [...(perGiorno.get(`${cand.comune}|${inizio.slice(0, 10)}`) ?? []), ...nuovi.filter((n) => n.comune === cand.comune)].find((e) => stessoEvento(cand, e));
    if (gia) err.push(`doppione di «${gia.titolo}» (stesso comune, giorno e luogo, titolo molto simile)`);
    const lungo = { ...cand, fine };
    const altraData = !gia && fine && [...(perComune.get(cand.comune) ?? []), ...nuovi].find((e) => stessoPeriodo(lungo, e));
    if (altraData) err.push(`doppione di «${altraData.titolo}», già presente dal ${altraData.inizio.slice(0, 10)} al ${altraData.fine.slice(0, 10)} (periodi accavallati)`);
  }
  if (inizio && nuovi.some((n) => chiave(n.titolo, n.inizio) === chiave(c.titolo, inizio))) err.push('doppione dentro lo stesso file');
  if (corso && inizio && comune && !err.length) {
    const k = chiaveCorso(c.titolo, comune.codiceIstat), gia = corsiNoti.get(k);
    // Corso già in elenco: se quello vecchio è cominciato e questo no, è una nuova edizione e si aggiornano date e fonte. Altrimenti è un doppione.
    if (gia && !(gia.inizio.slice(0, 10) < OGGI && inizio.slice(0, 10) >= OGGI) && !(stagione && gia.stagione !== stagione && !gia.fine)) err.push('corso già in elenco (stesso titolo e comune)');
    else {
      const scheda = {
        slug: gia?.slug ?? `${norm(c.titolo).slice(0, 70).replace(/-+$/, '')}-${comune.slug}`.replace(/-{2,}/g, '-'), titolo: c.titolo.trim(), tema: temaCorso(c.titolo, c.descrizione), inizio, fine: fine && fine.slice(0, 10) === inizio.slice(0, 10) ? null : fine, // fine nello stesso giorno = fine della prima lezione
        luogo: c.luogo.trim(), indirizzo: vuoto(c.indirizzo) ? comune.nome : c.indirizzo.trim(), comune: comune.codiceIstat, descrizione: c.descrizione.trim(), prezzo, stagione, quando: vuoto(c.quando) ? null : c.quando.trim().slice(0, 120),
        organizzatore: vuoto(c.organizzatore) ? null : c.organizzatore.trim(), prenotazione: vuoto(c.prenotazione) ? null : c.prenotazione.trim(),
        fonti: [{ nome: vuoto(c.fonte_nome) ? new URL(url).hostname.replace(/^www\./, '') : c.fonte_nome.trim(), tipo, url, consultata: OGGI }], stato: 'pubblicato', inserito: OGGI, inseritoDa: 'consegna',
      };
      if (gia) { Object.assign(gia, scheda); corsiAggiornati.push(gia); } else { corsiNoti.set(k, scheda); nuoviCorsi.push(scheda); }
      continue lettura;
    }
  }
  if (err.length) { scarti.push({ nome, err }); continue lettura; }

  const base = `${norm(c.titolo).slice(0, 70).replace(/-+$/, '')}-${comune.slug}`.replace(/-{2,}/g, '-'); // mai due trattini di fila (il taglio a 70 caratteri può lasciarne uno in fondo)
  let slug = base;
  if (`/evento/${inizio.slice(0, 4)}/${base}/` in schedeUnite) { scarti.push({ nome, err: ['doppione già unito a un\'altra scheda'] }); continue; }
  if (slugEsistenti.has(slug) || nuovi.some((n) => n.slug === slug)) slug = `${base}-${inizio.slice(8, 10)}-${inizio.slice(5, 7)}`;
  if (slugEsistenti.has(slug) || nuovi.some((n) => n.slug === slug)) { scarti.push({ nome, err: ['slug già usato'] }); continue; }

  // la descrizione deve essere unica in tutto il sito (controllo di pubblicazione)
  let descrizione = c.descrizione.trim();
  if (descrizioniEsistenti.has(descrizione) || nuovi.some((n) => n.descrizione === descrizione)) {
    descrizione = `${c.luogo.trim()}, ${comune.nome}, ${inizio.slice(8, 10)}/${inizio.slice(5, 7)}. ${descrizione}`;
  }

  nuovi.push({
    slug,
    titolo: c.titolo.trim(),
    categoria,
    inizio,
    fine,
    luogo: c.luogo.trim(),
    indirizzo: vuoto(c.indirizzo) ? comune.nome : c.indirizzo.trim(),
    cap: null,
    comune: comune.codiceIstat,
    frazione: null,
    // Coordinate esatte del locale (da OpenStreetMap), se la consegna le porta e cadono vicino al comune; altrimenti il centro del paese.
    ...(() => {
      const la = Number(c.lat), lo = Number(c.lon);
      const vicino = Number.isFinite(la) && Number.isFinite(lo) && Math.abs(la - comune.lat) < 0.5 && Math.abs(lo - comune.lon) < 0.6;
      return vicino ? { lat: Number(la.toFixed(6)), lon: Number(lo.toFixed(6)), coordinateApprossimate: false } : { lat: comune.lat, lon: comune.lon, coordinateApprossimate: true };
    })(),
    descrizione,
    prezzo,
    prenotazione: vuoto(c.prenotazione) ? null : c.prenotazione.trim(),
    organizzatore: vuoto(c.organizzatore) ? null : c.organizzatore.trim(),
    fonti: [{ nome: vuoto(c.fonte_nome) ? new URL(url).hostname.replace(/^www\./, '') : c.fonte_nome.trim(), tipo, url, consultata: OGGI }, ...(c.fonte2 && c.fonte2 !== url ? [{ nome: new URL(c.fonte2).hostname.replace(/^www\./, ''), tipo: tipoFonte(c.fonte2, 'stampa'), url: c.fonte2, consultata: OGGI }] : [])],
    stato: 'pubblicato',
    inizioPrecedente: null,
    inserito: OGGI,
    inseritoDa: 'consegna',
  });
}

// 3) Resoconto (questo è l'unico testo che serve leggere)
const righe = [];
righe.push(`Consegna ${basename(file)}: ${lette.length} eventi letti, ${nuovi.length} validi, ${scarti.length} scartati.${nuoviCorsi.length + corsiAggiornati.length ? ` In più ${nuoviCorsi.length} corsi nuovi e ${corsiAggiornati.length} con date nuove.` : ''}`);
for (const n of nuovi) righe.push(`  ok   ${n.inizio.slice(0, 10)} ${n.fonti[0].tipo.slice(0, 5).padEnd(5)} ${n.titolo.slice(0, 60)}`);
for (const n of [...nuoviCorsi, ...corsiAggiornati]) righe.push(`  corso ${n.inizio.slice(0, 10)} ${n.tema.padEnd(11)} ${n.titolo.slice(0, 60)}`);
for (const s of scarti) righe.push(`  KO   ${s.nome.slice(0, 60)} → ${s.err.join('; ')}`);
console.log(righe.join('\n'));

if (!prova && nuovi.length + nuoviCorsi.length + corsiAggiornati.length) {
  if (nuovi.length) { eventi.push(...nuovi); writeFileSync('src/data/eventi.json', JSON.stringify(eventi, null, 2) + '\n'); }
  if (nuoviCorsi.length + corsiAggiornati.length) writeFileSync(FILE_CORSI, JSON.stringify([...corsi, ...nuoviCorsi], null, 2) + '\n');
  mkdirSync('ricerca/consegne/importate', { recursive: true });
  writeFileSync(`ricerca/consegne/importate/${basename(file, '.txt')}-esito.txt`, righe.join('\n') + '\n');
  renameSync(file, `ricerca/consegne/importate/${basename(file)}`);
  console.log('Scritti src/data/eventi.json e il resoconto in ricerca/consegne/importate/. Ora: npm run build, poi commit e push.');
}
