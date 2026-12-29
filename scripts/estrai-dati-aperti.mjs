// Giro dei DATI APERTI: eventi pubblicati dagli enti come dati riusabili (licenza CC0 o CC BY), senza IA, senza chiavi e senza costi.
//
// Perché esiste (29/12/2026): molti eventi piccoli si vedono solo su Facebook, che vieta la raccolta automatica (lo dice il suo robots.txt).
// Gli stessi eventi però passano spesso da un registro pubblico: in Lombardia chi fa una sagra su suolo pubblico DEVE comunicarla,
// e i Comuni con il sito OpenCity espongono il calendario con un'API che il loro robots.txt consente in modo esplicito.
//
// Fonti (vedi docs/dati-aperti.md):
//   lombardia  Regione Lombardia, sagre e fiere su area pubblica (CC BY 4.0)
//   altoadige  Open Data Hub Alto Adige, eventi (CC0)
//   emilia     Emilia-Romagna Turismo, eventi (CC BY 4.0)
//   bologna    Comune di Bologna, agenda cultura (CC BY 4.0)
//   wordpress  siti già tra le nostre fonti che usano «The Events Calendar» (calendario aperto di WordPress)
//   opencity   siti dei Comuni con OpenCity: /api/opendata/v2/ (scoperti da soli, a rotazione; elenco in ricerca/comuni-api.json)
//
// Regole del progetto: descrizione scritta da noi con i soli fatti (mai copiata), nessun contatto, nessun nome di persona come organizzatore,
// fonte sempre linkata. Gli eventi passano dal solito importatore (comune, date, doppioni, contatti, non-eventi).
//
// Uso: node scripts/estrai-dati-aperti.mjs [--prova] [--solo lombardia,opencity] [--siti 700] [--file lombardia=/percorso/dati.json]
import { readFileSync, writeFileSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';
import { sistemaTitolo, vocabolario } from './non-eventi.mjs';
import { tipoCorso } from '../src/lib/regole-corsi.mjs';
/** I corsi a più lezioni (yoga, pittura…) prendono la categoria «corso»: l'importatore li mette in src/data/corsi.json, fuori dal calendario. */
const eCorso = (titolo, testo = '') => tipoCorso({ titolo, descrizione: testo }) === 'corso';

const UA = 'LiveLocalBot/1.0 (+https://livelocal.roomandrelax.it/chi-siamo/)';
const OGGI = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
const LIMITE = new Date(Date.now() + 299 * 864e5).toISOString().slice(0, 10); // l'importatore non prende eventi oltre 300 giorni
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) => String(s ?? '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
const giorni = (a, b) => Math.round((Date.parse(b.slice(0, 10)) - Date.parse(a.slice(0, 10))) / 864e5);

// ---------- territorio ----------
const territorio = JSON.parse(readFileSync(new URL('../src/data/territorio.json', import.meta.url), 'utf8'));
const province = new Map(territorio.province.map((p) => [p.codiceIstat, p]));
const perCodice = new Map(territorio.comuni.map((c) => [c.codiceIstat, c]));
const perNome = new Map(); // «nome|SIGLA» → comune (per i comuni bilingui anche solo la parte italiana)
for (const c of territorio.comuni) {
  const sigla = province.get(c.provincia)?.sigla ?? '';
  for (const n of new Set([c.nome, c.nome.split('/')[0]])) perNome.set(`${norm(n)}|${sigla}`, c);
}
const siglaDi = (c) => province.get(c.provincia)?.sigla ?? '';
const nomeBreve = (c) => c.nome.split('/')[0];
const vicino = (c, lat, lon, gradi = 0.3) => Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat - c.lat) < gradi && Math.abs(lon - c.lon) < gradi * 1.3;

// ---------- testo ----------
const ENT = { amp: '&', lt: '', gt: '', quot: '"', apos: "'", nbsp: ' ', rsquo: '’', lsquo: '‘', ldquo: '“', rdquo: '”', ndash: '–', mdash: '—', egrave: 'è', eacute: 'é', agrave: 'à', ograve: 'ò', ugrave: 'ù', igrave: 'ì', hellip: '…' };
// Nei dati della Lombardia apostrofi e trattini arrivano come «¿»: si rimettono al loro posto.
export const pulito = (s) => String(s ?? '').replace(/(\p{L})¿/gu, "$1'").replace(/\s¿\s/g, ' - ').replace(/<[^>]*>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&([a-z]+);/gi, (m, n) => ENT[n.toLowerCase()] ?? ' ')
  .replace(/[<>\u0000-\u001f]/g, ' ').replace(/https?:\/\/\S+|www\.\S+|\S+@\S+/gi, ' ').replace(/\s+/g, ' ').trim();
/** «PIAZZA DE GASPERI» → «Piazza De Gasperi» (solo se tutto maiuscolo). */
export function titolato(s) {
  const t = pulito(s);
  if (!/[A-ZÀ-Ý]/.test(t) || t !== t.toUpperCase()) return t;
  return t.toLowerCase().replace(/(^|[\s'’(/.-])(\p{L})/gu, (_, a, b) => a + b.toUpperCase()).replace(/\s(Di|Del|Della|Dei|Delle|Degli|Da|Dal|E|A|In|Al|Alla|Con|Su|Per|Il|La|Le|I)(?=\s)/g, (m) => m.toLowerCase())
    .replace(/\b(Ii|Iii|Iv|Vi|Vii|Viii|Ix|Xi|Xii|Xiii|Xiv|Xv|Xvi|Xx|Xxii|Xxiii|Xxiv|Xxv)\b/g, (m) => m.toUpperCase());
}
/** «Localita'» → «Località», «Ass.Ne» → «Associazione», «Vittorio Emanuele Ii» → «II». */
const accenti = (s) => s.replace(/\b(Localit|Citt|Universit|Societ|Libert|Comunit|Santit|Trinit|Vitalit|Solidariet)a['’](?=\s|$|[,.])/gi, '$1à').replace(/\bAss(\.?ne|oc\.?ne|oc\.|\.)(?=\s)/gi, 'Associazione').replace(/\bP\.?\s?zza\b\.?/gi, 'Piazza').replace(/\bV\.le\b/gi, 'Viale');
const parola = vocabolario(existsSync('src/data/eventi.json') ? JSON.parse(readFileSync('src/data/eventi.json', 'utf8')) : []);
/** Titolo leggibile: senza maiuscole urlate, trattini in fondo e spazi doppi. */
const titoloBello = (t, ...testi) => {
  let x = accenti(sistemaTitolo(pulito(t).replace(/^stagione[^|]{0,60}\|\s*/i, '').replace(/[\s–|,;:-]+$/, '').replace(/^[\s–|,;:-]+/, ''), parola, ...testi));
  x = x.replace(/\bs\.\s?(?=\p{Lu})/gu, 'S. ').replace(/\b(Ii|Iii|Iv|Vii|Viii|Ix|Xi|Xii|Xiii|Xiv|Xv|Xvi|Xvii|Xviii|Xix|Xx|Xxi|Xxii|Xxiii|Xxiv|Xxv|Xxvi|Xxvii|Xxviii|Xxix|Xxx|Xl|Xli|Xlii|Xliii|Xliv|Xlv)\b/g, (m) => m.toUpperCase());
  if (/^[“"]/.test(x) && !/[”"]/.test(x.slice(1))) x = x.slice(1); // virgoletta aperta e mai chiusa
  return x.trim();
};
/** Via e numero senza CAP né numeri lunghi: un CAP dopo un civico somiglia a un telefono e farebbe scartare l'evento. */
const indirizzoPulito = (s) => accenti(pulito(s)).replace(/\b\d{5,}\b/g, ' ').replace(/\b(italia|italy)\b/gi, ' ').replace(/\s*[-,;]\s*(?=[-,;]|$)/g, ' ').replace(/\s+/g, ' ').replace(/^[\s,;.-]+|[\s,;-]+$/g, '').slice(0, 110);
const ENTE = /\b(pro ?loco|comune|citt[aà]|municipi|amministrazione|provincia|regione|associazion|ass\.|a\.?p\.?s\b|a\.?s\.?d\b|o\.?d\.?v\b|onlus|comitato|parrocchi|oratorio|gruppo|circolo|fondazione|consorzio|confraternita|biblioteca|museo|musei|teatro|compagnia|corpo|banda|coro|orchestra|accademia|unione|polisportiv|alpini|avis|cai|unpli|arci|acli|auser|contrad|rione|societ[aà]|festival|ente|istituto|scuola|centro)\b/i;
/** Solo enti e associazioni: se può essere il nome di una persona (o di una ditta individuale) non si scrive. */
export const organizzatore = (s) => { const t = accenti(titolato(s).replace(/["“”]/g, '')).slice(0, 90); return t && ENTE.test(t) && !/\b(di|dei) [A-ZÀ-Ý]\w+ [A-ZÀ-Ý]\w+ (&|e) c\b/i.test(t) ? t : ''; };

const CATEGORIE = [
  ['sport', /\b(corsa|run|running|maratona|maratonina|trail|torneo|triathlon|hockey|partita|sci|ski|sciat\w*|slittat\w*|slittino|biathlon|pattinaggio|ciaspolat\w*|escursion\w*|camminat\w*|trekking|marcia|gara|campionat\w*|ciclistic\w*|bike|mtb|yoga|tennis|calcio|volley|arrampicata|nordic walking|passeggiata|regata|coppa)\b/],
  ['mercatino', /\b(mercat\w*|markt|market|fiera|fiere|fierucola|hobbist\w*|antiquariato|brocantage|bancarelle|expo)\b/],
  ['visita-guidata', /\b(visit[ae] guidat[ae]|visita al|visita alla|tour guidat\w*|passeggiat[ae] (culturale|guidata)|alla scoperta)\b/],
  ['bambini', /\b(bambin\w*|bimb\w*|famigli\w*|kids|baby|marionett\w*|burattin\w*|fiab[ae]|favol[ae]|ludobus|letture ad alta voce|befana|truccabimbi)\b/],
  ['mostra', /\b(mostr[ae]|esposizion\w*|vernissage|personale di|rassegna fotografica)\b/],
  ['concerto', /\b(concert\w*|coro|corale|choir|orchestra|band|banda musicale|jazz|blues|rock|gospel|live|dj|musica|musicale|musicali|sinfonic\w*|recital|quartetto|trio|quintetto|tribute|tributo|candlelight|festival|opera lirica|organo)\b/],
  ['teatro', /\b(teatr\w*|spettacol\w*|commedia|musical|cabaret|monologo|danza|balletto|circo|stand up|magia|improvvisazione|show)\b/],
  ['festa-religiosa', /\b(patronal\w*|santo patrono|san|santa|santi|sant|processione|madonna|corpus domini|epifania|presep\w*|re magi|novena|via crucis|beata|beato)\b/],
  ['sagra', /\b(sagra|festa|fest|feste|oktoberfest|degustazion\w*|vin[io]|birra|street food|cena|polenta|salamell\w*|gnocch\w*|tortell\w*|carnevale|falò|palio|gusto|sapori|enogastronomic\w*|castagn\w*|notte bianca|natale|capodanno|san silvestro|villaggio)\b/],
  ['conferenza', /\b(conferenz\w*|incontr\w*|presentazione|convegno|seminari\w*|dibattito|talk|lettur\w*|libro|autore|lezione|corso|workshop|laborator\w*|gruppo di lettura|tavola rotonda|forum|cinema|film|proiezione|cineforum|premio letterario)\b/],
];
export function categoria(titolo, tipi = '', base = null) {
  const t = norm(titolo);
  for (const [c, re] of CATEGORIE) if (re.test(t)) return c;
  const u = norm(tipi);
  if (u) for (const [c, re] of CATEGORIE) if (re.test(u)) return c;
  return base;
}
const NOMI_CAT = { corso: 'Corso', mostra: 'Mostra', concerto: 'Concerto', teatro: 'Spettacolo', sagra: 'Festa', 'festa-religiosa': 'Festa della tradizione', mercatino: 'Mercatino o fiera', conferenza: 'Incontro', sport: 'Appuntamento sportivo o all\'aperto', bambini: 'Appuntamento per bambini e famiglie', 'visita-guidata': 'Visita', cerimonia: 'Cerimonia', 'apertura-straordinaria': 'Apertura straordinaria' };

const esteso = (d) => new Date(d.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
const primo = (s) => s.replace(/^((?:\p{L}+ )?)1 /u, '$11° '); // «1 giugno» → «1° giugno»
const dal = (d) => (/-(08|11)$/.test(d.slice(0, 10)) ? 'dall\'' : 'dal ') + primo(breve(d));
const al = (d) => (/-(08|11)$/.test(d.slice(0, 10)) ? 'all\'' : 'al ') + primo(breve(d));
const breve = (d) => new Date(d.slice(0, 10) + 'T12:00:00Z').toLocaleDateString('it-IT', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

/** Descrizione fatta solo di fatti (tipo, comune, date, posto, organizzatore): parole nostre, mai il testo della fonte. */
export function descrizione(e) {
  const c = `${nomeBreve(e.comune)} (${siglaDi(e.comune)})`;
  const piu = e.fine && e.fine.slice(0, 10) !== e.inizio.slice(0, 10);
  const ora = e.inizio.slice(11), fineOra = !piu && e.fine ? e.fine.slice(11) : '';
  const quando = piu ? `${dal(e.inizio)} ${al(e.fine)}` : `${primo(esteso(e.inizio))}${ora ? (fineOra ? `, dalle ${ora} alle ${fineOra}` : `, ore ${ora}`) : ''}`;
  // Il titolo va per primo: il riassunto per i motori di ricerca si ferma a 155 caratteri e senza titolo due eventi dello stesso giorno e paese risultano uguali.
  const tipo = e.tipoTesto ?? NOMI_CAT[e.categoria] ?? 'Evento';
  const frasi = [`«${e.titolo}»${e.edizione ? `, ${e.edizione}ª edizione` : ''}: ${tipo.charAt(0).toLowerCase()}${tipo.slice(1)} a ${c}, ${quando}.`];
  frasi.push(`Dove: ${e.luogo}${e.indirizzo && norm(e.indirizzo) !== norm(e.luogo) && !norm(e.luogo).includes(norm(e.indirizzo)) ? `, ${e.indirizzo}` : ''}.`);
  if (e.organizzatore) frasi.push(`Organizza: ${e.organizzatore}.`);
  for (const f of e.extra ?? []) frasi.push(f);
  return frasi.join(' ').replace(/\s+/g, ' ').slice(0, 690);
}
/** Scheda → blocco di testo per l'importatore. null se manca qualcosa di essenziale. */
export function blocco(e) {
  if (!e || !e.titolo || !e.categoria || !e.comune || !e.luogo || !e.inizio || !e.fonte_url) return null;
  if (e.titolo.length < 4 || !/\p{L}{3}/u.test(e.titolo) || !/\p{L}{3}/u.test(e.luogo)) return null;
  if ((e.fine ?? e.inizio).slice(0, 10) < OGGI || e.inizio.slice(0, 10) > LIMITE) return null;
  const f = (d) => d.replace('T', ' ');
  const righe = {
    titolo: e.titolo.slice(0, 150), categoria: e.categoria, comune: e.comune.nome, provincia: siglaDi(e.comune), luogo: e.luogo.slice(0, 110), indirizzo: e.indirizzo ?? '',
    inizio: f(e.inizio), fine: e.fine ? f(e.fine) : '', descrizione: descrizione(e), prezzo: e.prezzo ?? '', organizzatore: e.organizzatore ?? '',
    fonte_url: e.fonte_url, fonte_nome: e.fonte_nome, fonte_tipo: e.fonte_tipo ?? 'ufficiale',
    ...(vicino(e.comune, e.lat, e.lon) ? { lat: e.lat, lon: e.lon } : {}),
  };
  return Object.entries(righe).filter(([, v]) => v !== '' && v != null).map(([k, v]) => `${k}: ${String(v).replace(/\s+/g, ' ')}`).join('\n');
}
/** Date: un giorno → con l'ora (se è vera); più giorni → solo le date. Periodi lunghi solo per mostre (gli altri sono rassegne o appuntamenti ricorrenti). */
export function periodo(daISO, aISO, cat) {
  const da = daISO?.slice(0, 16), a = aISO?.slice(0, 16);
  if (!da || !/^\d{4}-\d{2}-\d{2}/.test(da)) return null;
  const g = a ? giorni(da, a) : 0;
  if (g < 0) return null;
  const ora = (s) => (s && s.length === 16 && !/T(00:00|23:59)$/.test(s) ? s : null);
  // Serata che finisce dopo mezzanotte: resta un evento di un giorno.
  if (g === 0 || (g === 1 && ora(a) && a.slice(11) <= '06:00')) { const i = ora(da); return i ? { inizio: i, fine: g === 0 && ora(a) && a > i ? a : null } : { inizio: da.slice(0, 10), fine: null }; }
  if (g > (cat === 'mostra' || cat === 'corso' ? 390 : 60)) return null;
  return { inizio: da.slice(0, 10), fine: a.slice(0, 10) };
}

// ---------- rete ----------
const robots = new Map();
async function consentito(url) {
  const u = new URL(url);
  if (!robots.has(u.origin)) {
    let regole = null, attesa = 1500;
    try {
      const r = await fetch(u.origin + '/robots.txt', { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) });
      if (r.status >= 400 && r.status < 500) regole = []; // nessun robots.txt: nessun divieto
      else if (r.ok) {
        regole = []; let attivo = false, inGruppo = false;
        for (const riga of (await r.text()).split(/\r?\n/)) {
          const m = riga.match(/^\s*(user-agent|disallow|allow|crawl-delay)\s*:\s*(.*?)\s*(#.*)?$/i);
          if (!m) continue;
          const k = m[1].toLowerCase();
          if (k === 'user-agent') { const io = m[2] === '*' || /livelocal/i.test(m[2]); attivo = inGruppo ? io : attivo || io; inGruppo = false; continue; }
          inGruppo = true;
          if (!attivo) continue;
          if (k === 'crawl-delay') attesa = Math.max(attesa, Math.min(10, Number(m[2]) || 0) * 1000);
          else if (m[2]) regole.push({ consenti: k === 'allow', lungo: m[2].length, re: new RegExp('^' + m[2].replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$')) });
        }
      }
    } catch { /* irraggiungibile: per prudenza non si legge */ }
    robots.set(u.origin, { regole, attesa });
  }
  const { regole, attesa } = robots.get(u.origin);
  if (!regole) return { si: false, attesa };
  const t = regole.filter((x) => x.re.test(u.pathname + u.search));
  return { si: !t.length || t.reduce((m, x) => (x.lungo > m.lungo || (x.lungo === m.lungo && x.consenti) ? x : m)).consenti, attesa };
}
async function json(url, ms = 60000, tentativi = 3) {
  for (let i = 1; ; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(ms) });
      if (r.ok) return JSON.parse(await r.text());
      if (i >= tentativi || (r.status < 500 && r.status !== 429)) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
    } catch (e) { if (i >= tentativi || (e.status && e.status < 500 && e.status !== 429)) throw e; }
    await pausa(5000 * i);
  }
}

// ---------- 1. Lombardia ----------
export function daLombardia(x) {
  const comune = perCodice.get(String(x.istat ?? '').padStart(6, '0')) ?? perNome.get(`${norm(x.comune)}|${x.prov}`);
  if (!comune) return null;
  const titolo = titoloBello(x.denom, x.comune, comune.nome);
  const fiera = /fiera/i.test(x.tipo ?? '');
  const cat = categoria(titolo, '', fiera ? 'mercatino' : 'sagra');
  const p = periodo(`${x.data_in?.slice(0, 10)}T${x.ora_in ?? '00:00'}`, `${(x.data_fine ?? x.data_in)?.slice(0, 10)}T${x.ora_fine ?? '00:00'}`, cat);
  if (!p) return null;
  const civico = /^\d{1,3}\w?$/.test(x.civico ?? '') ? ` ${x.civico}` : '';
  let via = titolato(x.indirizzo ?? '').replace(/\s*\bSnc\b\.?/i, '');
  if (!/^(via|vie|viale|piazza|piazzale|p\.?zza|piazze|corso|largo|parco|localit|loc\.?|zona|centro|area|campo|oratorio|cascina|intero|vari[ae]?|strad[ae]|contrada|frazione|vicolo|lungo|palazzetto|centri)\b/i.test(via)) via = `${titolato(x.toponimo ?? '')} ${via}`.trim();
  if (/vie del centro|centro storico/i.test(via)) via = 'Centro storico'; else if (/territorio comunale|vie del paese/i.test(via)) via = 'Vie del paese'; else via += civico;
  via = via.replace(/(?<=\S )(Di|Del|Della|Dei|Delle|Degli|Da|Dal|E|Al|Alla)(?= \S)/g, (m) => m.toLowerCase());
  const luogo = indirizzoPulito(/defin/i.test(via) || via.length < 6 ? '' : via);
  if (!luogo) return null;
  let org = organizzatore(x.nome_org);
  if (/^(amministrazione comunale|comune|il comune)$/i.test(org)) org = `Comune di ${comune.nome}`;
  const nEd = Number(x.n_ediz);
  return {
    titolo, categoria: cat, comune, luogo, indirizzo: '', ...p, organizzatore: org, edizione: nEd >= 2 && nEd < 500 && !/\d/.test(titolo) ? nEd : null,
    tipoTesto: fiera ? 'Fiera su area pubblica' : cat === 'sagra' ? 'Sagra su area pubblica' : undefined,
    extra: [...(x.somminis === 'S' ? ['È prevista la vendita di cibi e bevande.'] : []), 'L\'evento è nel calendario ufficiale delle sagre e fiere della Regione Lombardia.'],
    lat: Number(x.geo_y), lon: Number(x.geo_x), fonte_url: /^https:\/\//.test(x.url_programma?.url ?? '') ? x.url_programma.url : 'https://www.dati.lombardia.it/d/hs8z-dcey', fonte_nome: 'Regione Lombardia – sagre e fiere (open data, CC BY 4.0)',
  };
}
async function lombardia() {
  const out = [];
  for (let offset = 0; offset < 10000; offset += 1000) {
    const q = `$limit=1000&$offset=${offset}&$order=data_in,id&$where=${encodeURIComponent(`data_fine >= '${OGGI}' AND data_in <= '${LIMITE}'`)}`;
    const p = await json(`https://www.dati.lombardia.it/resource/hs8z-dcey.json?${q}`);
    out.push(...p);
    if (p.length < 1000) break;
  }
  return out;
}

// ---------- 2. Alto Adige ----------
export function daAltoAdige(x) {
  const g = (k) => x[k] ?? k.split('.').reduce((o, p) => o?.[p], x); // l'API può rispondere con i campi «a punti» o annidati
  if (g('LicenseInfo.License') !== 'CC0' || g('LicenseInfo.ClosedData')) return null;
  const titolo = titoloBello(String(g('Detail.it.Title') ?? '').replace(/\s+-\s+(IT|DE)$/, ''));
  const nome = norm(g('LocationInfo.MunicipalityInfo.Name.it'));
  const comune = perNome.get(`${nome}|BZ`);
  if (!comune || !titolo) return null;
  const corso = eCorso(titolo);
  if (/\b(skipass|noleggio|abbonament)/i.test(titolo) || (!corso && /\b(corso|kurs|lezion)/i.test(titolo))) return null;
  const cat = corso ? 'corso' : categoria(titolo);
  if (!cat) return null;
  // Date singole: fino a 6 → la prossima; molte e consecutive → periodo; molte e sparse → appuntamento ricorrente, fuori.
  const date = [...new Set((g('EventDatesBegin') ?? []).map((d) => d.slice(0, 10)))].sort();
  const da = g('DateBegin'), a = g('DateEnd'), hh = da?.slice(11, 16), ff = a?.slice(11, 16);
  const future = date.filter((d) => d >= OGGI);
  let p;
  if (date.length > 1) {
    const tutte = giorni(date[0], date.at(-1)) + 1 === date.length;
    if (corso) p = future.length ? { inizio: future[0], fine: future.length > 1 ? date.at(-1) : null } : null;
    else if (tutte && date.length > 1 && (cat === 'mostra' || date.length <= 60)) p = { inizio: date[0], fine: date.at(-1) };
    else if (date.length <= 6 && future.length) p = periodo(`${future[0]}T${hh}`, `${future[0]}T${ff}`, cat);
    else return null;
  } else p = periodo(`${da?.slice(0, 10)}T${hh}`, `${a?.slice(0, 10)}T${ff}`, cat);
  if (!p) return null;
  const via = indirizzoPulito(g('ContactInfos.it.Address')), posto = indirizzoPulito(g('EventAdditionalInfos.it.Location') || g('ContactInfos.it.CompanyName') || '');
  const luogo = posto || via;
  if (!luogo || /^(varie|diverse|\.+|online)\b/i.test(luogo) || /^[\dA-Z]{4}\+/.test(luogo)) return null;
  const altre = date.length > 1 && (corso || !p.fine) ? future.length - 1 : 0;
  const url = g('ContactInfos.it.Url');
  return {
    titolo, categoria: cat, comune, luogo, indirizzo: posto ? via : '', ...p, organizzatore: organizzatore(g('OrganizerInfos.it.CompanyName')),
    extra: [...(altre > 0 ? [`Si ripete in ${altre === 1 ? 'un\'altra data' : `altre ${altre} date`}.`] : []), 'L\'appuntamento è nel calendario turistico provinciale dell\'Alto Adige.'],
    lat: Number(g('Latitude')), lon: Number(g('Longitude')),
    fonte_url: /^https?:\/\/[\w.-]+\.\w{2,}(\/\S*)?$/.test(url ?? '') && !/facebook|instagram/.test(url) ? url : `https://tourism.opendatahub.com/v1/Event/${x.Id}`, fonte_nome: 'Open Data Hub Alto Adige (CC0)',
  };
}
const CAMPI_ODH = 'Id,Detail.it.Title,DateBegin,DateEnd,EventDatesBegin,Latitude,Longitude,LocationInfo.MunicipalityInfo.Name.it,LicenseInfo.License,LicenseInfo.ClosedData,ContactInfos.it.CompanyName,ContactInfos.it.Address,ContactInfos.it.Url,EventAdditionalInfos.it.Location,OrganizerInfos.it.CompanyName';
async function altoadige() {
  const out = [];
  for (let n = 1; n <= 20; n++) {
    const p = await json(`https://tourism.opendatahub.com/v1/Event?pagesize=500&pagenumber=${n}&active=true&odhactive=true&begindate=${OGGI}&enddate=${LIMITE}&fields=${CAMPI_ODH}`, 120000);
    out.push(...(p.Items ?? []));
    if (n >= (p.TotalPages ?? 1)) break;
    await pausa(1500);
  }
  return out;
}

// ---------- 3. Emilia-Romagna ----------
const PROV_ER = { Piacenza: 'PC', Parma: 'PR', "Reggio nell'Emilia": 'RE', 'Reggio Emilia': 'RE', Modena: 'MO', Bologna: 'BO', Ferrara: 'FE', Ravenna: 'RA', 'Forlì-Cesena': 'FC', Rimini: 'RN' };
export function daEmilia(x) {
  if (x.scaduto || x.status !== 1 || x.lang !== 'it') return null;
  const citta = new Set((x.locations ?? []).map((l) => l.city));
  if (citta.size !== 1) return null; // evento diffuso in più comuni: non c'è un posto solo da indicare
  const l = x.locations[0], comune = perNome.get(`${norm(l.city)}|${PROV_ER[l.province] ?? ''}`);
  if (!comune) return null;
  const titolo = titoloBello(x.title), cat = categoria(titolo, (x.category ?? []).map((c) => c.name).join(' '), 'sagra');
  const p = periodo(x.dates?.from?.replace(/\//g, '-'), x.dates?.to?.replace(/\//g, '-'), cat);
  const via = indirizzoPulito(`${l.address ?? ''} ${l.number ?? ''}`), posto = indirizzoPulito(l.title);
  if (!p || !(posto || via)) return null;
  return { titolo, categoria: cat, comune, luogo: posto || via, indirizzo: posto ? via : '', ...p, extra: ['L\'evento è segnalato dalle redazioni turistiche locali dell\'Emilia-Romagna.'],
    lat: Number(l.lat), lon: Number(l.lng), fonte_url: String(x.permalink).replace(/^https?:\/\/[^/]+/, 'https://www.visitemiliaromagna.com'), fonte_nome: 'Emilia-Romagna Turismo (open data, CC BY 4.0)' };
}
async function emilia() {
  // Il servizio si sta spostando di indirizzo (avviso di APT Servizi, dicembre 2026): si prova prima quello definitivo, poi quello di passaggio.
  for (const host of ['https://www.visitemiliaromagna.com', 'https://stage.emiliaromagnaturismo.it']) {
    try {
      const out = [];
      for (let n = 1; n <= 20; n++) { const p = await json(`${host}/opendata/v1/events?limit=100&from=${OGGI}&page=${n}`); if (!Array.isArray(p.data)) throw new Error('formato diverso'); out.push(...p.data); if (n >= (p.meta?.last_page ?? 1)) break; await pausa(1500); }
      return out;
    } catch (e) { console.log(`  Emilia-Romagna, ${host}: ${e.message}`); }
  }
  return [];
}

// ---------- 4. Bologna ----------
const comuniBO = territorio.comuni.filter((c) => c.provincia === '037').sort((a, b) => b.nome.length - a.nome.length);
export function daBologna(x) {
  if (x.online === 'SI' || !x.address) return null;
  const ind = norm(x.address.replace(/\(?\b(BO|Bo)\b\)?/g, ' ')), coda = ind.split(' ').slice(-6).join(' ');
  const comune = comuniBO.find((c) => c.nome !== 'Bologna' && ` ${coda} `.includes(` ${norm(c.nome)} `)) ?? (ind.includes('bologna') ? comuniBO.find((c) => c.nome === 'Bologna') : null);
  if (!comune) return null;
  const titolo = titoloBello(x.title, x.description);
  const corso = eCorso(titolo, pulito(x.description));
  const daTitolo = categoria(titolo), tema = { musica: 'concerto', spettacoli: 'teatro', mostre: 'mostra', 'visite-guidate': 'visita-guidata', laboratori: 'conferenza', cinema: 'conferenza', incontri: 'conferenza' }[x.categories_1];
  const cat = corso ? 'corso' : tema === 'conferenza' && /bambin|famigli|\d+ (a|ai) \d+ anni/i.test(`${x.title} ${x.description}`) ? 'bambini' : ['bambini', 'mercatino', 'mostra'].includes(daTitolo) && tema !== 'concerto' ? daTitolo : tema ?? categoria(titolo, `${x.categories_1 ?? ''} ${x.categories_2 ?? ''} ${pulito(x.description).slice(0, 200)}`);
  if (!cat) return null;
  const date = String(x.date_multiple ?? '').split(',').map((d) => d.trim().slice(0, 10)).filter((d) => /^\d{4}/.test(d)).sort();
  const consecutive = date.length < 2 || giorni(date[0], date.at(-1)) + 1 <= new Set(date).size + 2;
  if (!corso && date.length && !consecutive && giorni(date[0], date.at(-1)) > 21) return null; // incontri ripetuti nei mesi
  const p = periodo(x.start, x.end ?? date.at(-1) ?? x.start, cat);
  if (!p) return null;
  const via = indirizzoPulito(x.address.replace(/[-–(]?\s*\b\d{5}\b.*$/, '')).replace(/\s*[-–,]?\s*Bologna$/i, '');
  const posto = pulito(x.description).split(/\s[|–-]\s|\.\s/).map((s) => s.trim()).find((s) => /^(teatro|museo|biblioteca|cinema|auditorium|palazzo|villa|casa|arena|oratorio|chiesa|centro|galleria|salaborsa|mambo|mast|unipol|estragon|locomotiv|cantina)\b/i.test(s) && s.length < 70)?.replace(/\s*[-–]?\s*\bstagione\b.*$/i, '').replace(/\bmambo\b/i, 'MAMbo');
  if (!posto && !via) return null;
  return { titolo, categoria: cat, comune, luogo: posto || via, indirizzo: posto ? via : '', ...p, extra: ['L\'appuntamento è nell\'agenda culturale della Città di Bologna.'],
    lat: x.coordinate?.lat, lon: x.coordinate?.lon, fonte_url: x.url, fonte_nome: 'Bologna Agenda Cultura (open data, CC BY 4.0)' };
}
async function bologna() {
  const out = [];
  for (let offset = 0; offset < 5000; offset += 100) {
    const p = await json(`https://opendata.comune.bologna.it/api/explore/v2.1/catalog/datasets/eventi-bologna-agenda-cultura/records?limit=100&offset=${offset}&order_by=start,id&where=${encodeURIComponent(`(start >= date'${OGGI}' or end >= date'${OGGI}') and start <= date'${LIMITE}'`)}`);
    out.push(...(p.results ?? []));
    if (out.length >= (p.total_count ?? 0) || !(p.results ?? []).length) break;
    await pausa(800);
  }
  return out;
}

// ---------- 5. Comuni con OpenCity ----------
const TIPI_FUORI = /politic|consiglio|corteo|sciopero|riunione|webinar|hackathon|vendita di fine stagione|scuola estiva|comizio/i;
const nomeIt = (n) => (typeof n === 'string' ? n : n?.['ita-IT'] ?? Object.values(n ?? {})[0]) ?? '';
export function daOpenCity(h, comuneSito, origine) {
  const D = h.data?.['ita-IT'] ?? Object.values(h.data ?? {})[0];
  if (!D) return null;
  const t = D.time_interval?.input ?? {};
  const tipi = [...(D.has_public_event_typology ?? []), ...(D.virtual_has_public_event_typology ?? []).map((v) => v.name)].map(String);
  const titolo = titoloBello(D.event_title ?? nomeIt(h.metadata?.name));
  if (!titolo || TIPI_FUORI.test(tipi.join(' ')) || /consiglio comunale|commissione|consulta |mercato settimanale|chiusur|sportello|(winter|summer) camp|centro estivo/i.test(titolo)) return null;
  const corso = eCorso(titolo, pulito(D.event_abstract));
  const cat = corso ? 'corso' : categoria(titolo, `${tipi.join(' ')} ${pulito(D.event_abstract).slice(0, 160)}`);
  if (!cat) return null;
  let da = t.startDateTime?.slice(0, 16), a = t.endDateTime?.slice(0, 16);
  if (!da) return null;
  if (String(t.freq) !== 'none' && t.until) { // appuntamento che si ripete: solo se ogni giorno (freq 3) e per poco
    const g = giorni(da, t.until.slice(0, 10));
    if (corso ? g >= 0 : String(t.freq) === '3' && Number(t.interval ?? 1) === 1 && g >= 0 && g <= 60) a = `${t.until.slice(0, 10)}T00:00`; else return null;
  }
  const p = periodo(da, a, cat);
  if (!p) return null;
  const v = D.virtual_takes_place_in?.[0], r = D.takes_place_in?.[0], geo = D.geo ?? {};
  const indOriginale = String(v?.address || geo.address || '');
  const lat = Number(v?.latitude || geo.latitude || h.extradata?.['ita-IT']?.geo?.[0]?.latitude), lon = Number(v?.longitude || geo.longitude || h.extradata?.['ita-IT']?.geo?.[0]?.longitude);
  // L'evento può essere in un comune vicino: lo dice l'indirizzo dopo il CAP («… 38068 Rovereto»).
  let comune = comuneSito;
  const dopoCap = indOriginale.match(/\b\d{5}\b\s*,?\s*([^\d,()]+)/)?.[1];
  if (dopoCap) { const altro = perNome.get(`${norm(dopoCap.replace(/\b(italia|italy|[A-Z]{2})\b/gi, ' '))}|${siglaDi(comuneSito)}`); if (altro) comune = altro; }
  if (Number.isFinite(lat) && lat > 30 && !vicino(comune, lat, lon, 0.2)) return null; // punto lontano dal paese: comune incerto
  const via = indirizzoPulito(indOriginale.replace(/\b\d{5}\b.*$/, ''));
  const posto = indirizzoPulito(nomeIt(v?.name) || nomeIt(r?.name));
  if (!posto && !via) return null;
  const alias = h.extradata?.['ita-IT']?.urlAlias;
  const gratis = /\b(gratuit[oa]|ingresso libero|entrata libera)\b/i.test(pulito(D.cost_notes)) || (D.virtual_has_offer?.length === 1 && /^gratuit/i.test(String(D.virtual_has_offer[0]?.name)));
  return { titolo, categoria: cat, comune, luogo: posto || via, indirizzo: posto ? via : '', ...p, prezzo: gratis ? 'gratuito' : '', organizzatore: organizzatore(D.organizer_text || nomeIt(D.organizer?.[0]?.name) || nomeIt(D.virtual_organizer?.[0]?.name)),
    extra: [`L'appuntamento è nel calendario pubblicato dal Comune di ${nomeBreve(comuneSito)}.`], lat, lon,
    fonte_url: alias ? new URL(alias, origine).toString() : `${origine}/api/opendata/v2/content/read/${h.metadata.id}`, fonte_nome: `Comune di ${nomeBreve(comuneSito)}` };
}
const FILE_API = 'ricerca/comuni-api.json'; // codice ISTAT → {tipo, base, ultima, eventi}
/** Prova un sito di Comune: se ha OpenCity legge gli eventi dei prossimi mesi. */
async function leggiOpenCity(base) {
  const origine = new URL(base).origin;
  const q = (offset) => `${origine}/api/opendata/v2/content/search/${encodeURIComponent(`classes [event] and calendar[time_interval] = ['${OGGI}','${LIMITE}'] limit 50 offset ${offset}`)}`;
  const c = await consentito(q(0));
  if (!c.si) return { esito: 'non-consentito' };
  const out = [];
  for (let offset = 0; offset < 600; offset += 50) {
    await pausa(c.attesa);
    const p = await json(q(offset), 45000, offset ? 2 : 1);
    if (!Array.isArray(p.searchHits)) return { esito: 'altro' };
    out.push(...p.searchHits);
    if (out.length >= (p.totalCount ?? 0) || !p.searchHits.length) break;
  }
  return { esito: 'ok', eventi: out, origine };
}
async function opencity(quanti) {
  const api = existsSync(FILE_API) ? JSON.parse(readFileSync(FILE_API, 'utf8')) : { _nota: 'Comuni il cui sito espone il calendario come dati aperti (OpenCity). Generato da scripts/estrai-dati-aperti.mjs: non modificare a mano.', comuni: {} };
  const siti = JSON.parse(readFileSync('ricerca/comuni-siti.json', 'utf8'));
  const pagine = existsSync('ricerca/comuni-pagine.json') ? JSON.parse(readFileSync('ricerca/comuni-pagine.json', 'utf8')) : {};
  const abitanti = existsSync('ricerca/comuni-abitanti.json') ? JSON.parse(readFileSync('ricerca/comuni-abitanti.json', 'utf8')) : {};
  // Agende separate dal sito del Comune (OpenAgenda): si leggono sempre.
  const agende = { '022205': 'https://eventi.comune.trento.it', '024116': 'https://eventi.comune.vicenza.it' };
  const giorniDa = (d) => (Date.now() - Date.parse(d || '2000-01-01')) / 864e5;
  const base = (cod) => agende[cod] ?? pagine[cod]?.url ?? siti[cod]?.[0]?.replace(/^http:/, 'https:');
  const dovuto = (cod) => { const s = api.comuni[cod]; return !s || giorniDa(s.ultima) >= (s.tipo === 'opencity' ? 1 : s.tipo === 'errore' ? 10 : 60); };
  // Prima i Comuni già riconosciuti, poi quelli con un indirizzo tipico di OpenCity («/Vivere-il-comune/Eventi»), poi i più grandi.
  const tipico = (cod) => /\/Vivere-il-[Cc]omune\/Eventi/.test(pagine[cod]?.url ?? '') || !!agende[cod];
  const coda = [...new Set([...Object.keys(siti), ...Object.keys(pagine)])].filter((cod) => perCodice.has(cod) && base(cod) && dovuto(cod))
    .sort((a, b) => Number(api.comuni[b]?.tipo === 'opencity') - Number(api.comuni[a]?.tipo === 'opencity') || Number(tipico(b)) - Number(tipico(a)) || (abitanti[b] ?? 0) - (abitanti[a] ?? 0)).slice(0, quanti);
  const schede = []; let i = 0, nuovi = 0;
  const scadenza = Date.now() + Number(process.env.OPENCITY_MINUTI || 35) * 60000;
  async function lavora() {
    while (i < coda.length && Date.now() < scadenza) {
      const cod = coda[i++], c = perCodice.get(cod);
      try {
        const r = await leggiOpenCity(base(cod));
        if (r.esito === 'ok') {
          const buone = r.eventi.map((h) => daOpenCity(h, c, r.origine)).filter(Boolean);
          schede.push(...buone);
          if (api.comuni[cod]?.tipo !== 'opencity') nuovi++;
          api.comuni[cod] = { tipo: 'opencity', base: r.origine, ultima: OGGI, letti: r.eventi.length, utili: buone.length };
          if (r.eventi.length) console.log(`  ${c.nome}: ${r.eventi.length} eventi nel calendario, ${buone.length} utili`);
        } else if (api.comuni[cod]?.tipo !== 'opencity') api.comuni[cod] = { tipo: r.esito, ultima: OGGI };
      } catch (e) {
        const altro = e.status && e.status < 500; // 404 e simili: il sito non ha questa API
        if (api.comuni[cod]?.tipo === 'opencity') console.log(`  ${c.nome}: ${String(e.message).slice(0, 60)}`);
        else api.comuni[cod] = { tipo: altro ? 'altro' : 'errore', ultima: OGGI };
      }
    }
  }
  await Promise.all(Array.from({ length: Number(process.env.OPENCITY_PARALLELI || 12) }, () => lavora()));
  const noti = Object.values(api.comuni).filter((x) => x.tipo === 'opencity').length;
  console.log(`  OpenCity: ${i} siti provati, ${nuovi} nuovi Comuni con dati aperti, ${noti} in tutto (${Object.keys(api.comuni).length} siti controllati finora).`);
  api.comuni = Object.fromEntries(Object.entries(api.comuni).sort());
  return { schede, salva: () => scriviApi(api) };
}

// ---------- 6. Siti WordPress con «The Events Calendar» (teatri, Pro Loco, portali locali) ----------
// Il programma più usato per i calendari su WordPress pubblica gli eventi anche come dati: /wp-json/tribe/events/v1/events.
// Si provano solo i siti che sono GIÀ tra le nostre fonti, e solo se il loro robots.txt lo consente.
const perSoloNome = new Map(); // nome → comune, null se il nome è di più comuni
for (const c of territorio.comuni) for (const n of new Set([c.nome, c.nome.split('/')[0]])) { const k = norm(n); perSoloNome.set(k, perSoloNome.has(k) && perSoloNome.get(k) !== c ? null : c); }
export function daTribe(x, sito) {
  if (x.status !== 'publish' || x.is_virtual || x.hide_from_listings) return null;
  const v = Array.isArray(x.venue) ? x.venue[0] : x.venue;
  const titolo = titoloBello(x.title), tipi = (x.categories ?? []).map((c) => c.name).join(' ');
  if (!v?.venue || !titolo || /consiglio comunale|webinar|corso di formazione/i.test(titolo)) return null;
  const citta = norm(pulito(v.city)), sigla = String(v.province ?? '').trim().toUpperCase();
  // Comune scritto nella scheda; se manca, quello abituale del sito (solo se il sito parla quasi sempre dello stesso comune).
  const comune = citta ? perNome.get(`${citta}|${sigla}`) ?? perSoloNome.get(citta) ?? (sito.comune && citta === norm(nomeBreve(sito.comune)) ? sito.comune : null) : sito.comune;
  if (!comune) return null;
  const cat = eCorso(titolo, pulito(x.excerpt || x.description)) ? 'corso' : categoria(titolo, `${tipi} ${pulito(x.excerpt || x.description).slice(0, 160)}`);
  if (!cat) return null;
  const p = periodo(x.start_date?.replace(' ', 'T').slice(0, x.all_day ? 10 : 16), x.end_date?.replace(' ', 'T').slice(0, x.all_day ? 10 : 16), cat);
  if (!p) return null;
  const luogo = indirizzoPulito(v.venue), via = indirizzoPulito(v.address);
  const org = organizzatore((Array.isArray(x.organizer) ? x.organizer[0] : x.organizer)?.organizer ?? '');
  const costo = pulito(x.cost);
  return { titolo, categoria: cat, comune, luogo, indirizzo: via, ...p, organizzatore: org, prezzo: /^(gratuit\w*|gratis|free|ingresso libero)$/i.test(costo) ? 'gratuito' : /^€?\s?\d+([.,]\d+)?\s?€?$/.test(costo) && Number(costo.replace(/[^\d.,]/g, '').replace(',', '.')) > 0 ? `${costo.replace(/[^\d.,]/g, '')} euro` : '',
    lat: Number(v.geo_lat), lon: Number(v.geo_lng), fonte_url: String(x.url).split('?')[0], fonte_nome: sito.nome, fonte_tipo: sito.tipo };
}
async function wordpress(quanti) {
  const api = existsSync(FILE_API) ? JSON.parse(readFileSync(FILE_API, 'utf8')) : { comuni: {} };
  api.siti ??= {};
  const eventi = JSON.parse(readFileSync('src/data/eventi.json', 'utf8'));
  const siti = new Map(); // host → quanti eventi per comune, nome e tipo della fonte
  for (const e of eventi) for (const f of e.fonti) {
    let u; try { u = new URL(f.url); } catch { continue; }
    if (/facebook|instagram|eventbrite|cheventi|ticketone|vivaticket|today\.it|google|youtube|opendatahub|servizirl/.test(u.hostname)) continue;
    const s = siti.get(u.hostname) ?? siti.set(u.hostname, { host: u.hostname, n: 0, comuni: new Map(), nome: f.nome.replace(/^Ricerca web:.*/, u.hostname.replace(/^www\./, '')), tipo: f.tipo }).get(u.hostname);
    s.n++; s.comuni.set(e.comune, (s.comuni.get(e.comune) ?? 0) + 1);
  }
  const giorniDa = (d) => (Date.now() - Date.parse(d || '2000-01-01')) / 864e5;
  const dovuto = (h) => { const x = api.siti[h]; return !x || giorniDa(x.ultima) >= (x.tipo === 'tribe' ? 1 : x.tipo === 'errore' ? 10 : 60); };
  const coda = [...siti.values()].filter((s) => dovuto(s.host)).sort((a, b) => Number(api.siti[b.host]?.tipo === 'tribe') - Number(api.siti[a.host]?.tipo === 'tribe') || b.n - a.n).slice(0, quanti);
  const schede = []; let i = 0; const scadenza = Date.now() + 15 * 60000;
  async function lavora() {
    while (i < coda.length && Date.now() < scadenza) {
      const s = coda[i++], [cod, n] = [...s.comuni].sort((a, b) => b[1] - a[1])[0];
      s.comune = n >= 3 && n / s.n >= 0.85 ? perCodice.get(cod) : null;
      const base = `https://${s.host}/wp-json/tribe/events/v1/events?per_page=50&start_date=${OGGI}&end_date=${LIMITE}`;
      try {
        const c = await consentito(base);
        if (!c.si) { api.siti[s.host] = { tipo: 'non-consentito', ultima: OGGI }; continue; }
        const tutti = [];
        for (let n2 = 1; n2 <= 6; n2++) { await pausa(c.attesa); const p = await json(`${base}&page=${n2}`, 30000, 1); if (!Array.isArray(p.events)) throw Object.assign(new Error('altro'), { status: 404 }); tutti.push(...p.events); if (n2 >= (p.total_pages ?? 1)) break; }
        const buone = tutti.map((x) => { try { return daTribe(x, s); } catch { return null; } }).filter(Boolean);
        schede.push(...buone); api.siti[s.host] = { tipo: 'tribe', ultima: OGGI, letti: tutti.length, utili: buone.length };
        if (tutti.length) console.log(`  ${s.host}: ${tutti.length} eventi nel calendario, ${buone.length} utili`);
      } catch (e) { if (api.siti[s.host]?.tipo !== 'tribe') api.siti[s.host] = { tipo: e.status && e.status < 500 || e instanceof SyntaxError ? 'altro' : 'errore', ultima: OGGI }; }
    }
  }
  await Promise.all(Array.from({ length: 12 }, () => lavora()));
  console.log(`  WordPress: ${i} siti provati, ${Object.values(api.siti).filter((x) => x.tipo === 'tribe').length} con il calendario aperto.`);
  api.siti = Object.fromEntries(Object.entries(api.siti).sort());
  return { schede, salva: () => scriviApi(api) };
}
const scriviApi = (api) => writeFileSync(FILE_API, JSON.stringify(api, null, 0).replace(/\},"/g, '},\n"') + '\n');

// ---------- giro ----------
const FONTI = { lombardia: [lombardia, daLombardia], altoadige: [altoadige, daAltoAdige], emilia: [emilia, daEmilia], bologna: [bologna, daBologna] };
if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const args = process.argv.slice(2), prova = args.includes('--prova');
  const val = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
  const daFile = Object.fromEntries((val('--file') ?? '').split(',').filter(Boolean).map((x) => x.split('=')));
  const solo = val('--solo')?.split(',') ?? (Object.keys(daFile).length ? Object.keys(daFile) : [...Object.keys(FONTI), 'opencity', 'wordpress']);
  const timbro = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
  const blocchi = new Set(), righe = []; let riuscite = 0;
  for (const nome of solo) {
    try {
      let schede, letti;
      if (nome === 'opencity') { const r = await opencity(Number(val('--siti') ?? process.env.OPENCITY_SITI ?? 700)); schede = r.schede; letti = schede.length; if (!prova) r.salva(); }
      else if (nome === 'wordpress') { const r = await wordpress(Number(val('--wordpress') ?? 600)); schede = r.schede; letti = schede.length; if (!prova) r.salva(); }
      else { const [leggi, converti] = FONTI[nome]; const dati = daFile[nome] ? JSON.parse(readFileSync(daFile[nome], 'utf8')) : await leggi(); letti = dati.length; schede = dati.map((x) => { try { return converti(x); } catch { return null; } }).filter(Boolean); }
      const b = schede.map(blocco).filter(Boolean);
      b.forEach((x) => blocchi.add(x)); riuscite++;
      righe.push(`${nome}: ${letti} letti, ${b.length} utilizzabili`);
    } catch (e) { righe.push(`${nome}: NON LETTA (${String(e.message).slice(0, 120)})`); }
    console.log(righe.at(-1));
  }
  if (blocchi.size) {
    mkdirSync('ricerca/consegne', { recursive: true });
    const f = `ricerca/consegne/auto-dati-aperti-${timbro}.txt`;
    writeFileSync(f, [...blocchi].join('\n\n') + '\n');
    const r = spawnSync('node', ['scripts/importa-consegna.mjs', ...(prova ? ['--prova'] : []), f], { stdio: 'inherit' });
    if (existsSync(f)) rmSync(f); // in prova, o se non c'era niente di nuovo
    if (r.status) process.exitCode = r.status;
  }
  console.log(`Dati aperti: ${righe.join(' · ')}`);
  if (!riuscite) process.exitCode = 1;
}
