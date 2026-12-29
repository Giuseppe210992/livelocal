// Importa schede di «luoghi da visitare» lette sul sito ufficiale (da Claude o a mano) in src/data/luoghi-da-visitare.json.
// Formato: blocchi «chiave: valore» separati da una riga vuota.
//   nome, tipo, comune, provincia, indirizzo, descrizione, orari, biglietto, prenotazione, avviso, sito, fonte_url, fonte_nome, lat, lon
//   node scripts/importa-luoghi.mjs [--prova] [--aggiorna] file.txt [altri file]
// --prova non scrive niente; --aggiorna riscrive le schede già presenti (senza, vengono saltate).
import { readFileSync, writeFileSync } from 'node:fs';

const args = process.argv.slice(2), prova = args.includes('--prova'), aggiorna = args.includes('--aggiorna');
const file = args.filter((a) => !a.startsWith('--'));
if (!file.length) { console.error('Uso: node scripts/importa-luoghi.mjs [--prova] [--aggiorna] file.txt'); process.exit(1); }
const OGGI = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
const TIPI = ['Museo', 'Area archeologica', 'Castello', 'Palazzo e villa', 'Chiesa e abbazia', 'Parco e giardino', 'Monumento', 'Reggia e parco', 'Museo e area archeologica'];
const CHIAVI = /^(nome|tipo|comune|provincia|indirizzo|descrizione|orari|biglietto|prenotazione|avviso|sito|fonte_url|fonte_nome|lat|lon)$/;
// Telefoni, email e indirizzi web non vanno nei testi (gli importi e gli orari sì).
const CONTATTO = /@|https?:\/\/|www\.|\b(?:tel|cell|whatsapp)\b|\+39|\b0\d{1,3}[\s./-]?\d{5,8}\b|\b3\d{2}[\s./-]?\d{6,7}\b/i;
const INIEZIONE = /ignora (?:le|tutte)|istruzioni precedenti|system prompt|ignore (?:all|previous)|[<>]/i;
const GENERICI = new Set(['museo', 'musei', 'civico', 'civici', 'castello', 'palazzo', 'villa', 'parco', 'area', 'archeologico', 'archeologica', 'nazionale', 'di', 'del', 'della', 'dei', 'delle', 'degli', 'e', 'il', 'la', 'le', 'lo', 'i', 'd', 'l', 'a', 'san', 'santa', 'chiesa', 'comunale', 'arte', 'galleria']);
const norm = (s) => String(s ?? '').toLowerCase().normalize('NFKC').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const slugify = (s) => norm(s).replace(/ /g, '-');
const vuoto = (v) => !v || /^(-|n\/?d|non indicat[oa]|nessun[oa]?)$/i.test(String(v).trim());
const parole = (s, comune) => norm(s).split(' ').filter((w) => w.length > 1 && !GENERICI.has(w) && !norm(comune).split(' ').includes(w));
const stesso = (a, b, comune) => { // stesso luogo: nome uguale, oppure stesse parole che lo distinguono
  if (norm(a) === norm(b)) return true;
  if (/\bmuse[oi]\b/.test(norm(a)) !== /\bmuse[oi]\b/.test(norm(b)) && Math.min(parole(a, comune).length, parole(b, comune).length) < 2) return false; // «Duomo di Milano» non è «Museo del Duomo»
  const x = parole(a, comune), y = parole(b, comune);
  if (!x.length || !y.length) return false;
  const corto = x.length < y.length ? x : y, lungo = new Set(corto === x ? y : x);
  return corto.every((w) => lungo.has(w));
};

const FILE = 'src/data/luoghi-da-visitare.json';
const archivio = JSON.parse(readFileSync(FILE, 'utf8'));
const territorio = JSON.parse(readFileSync('src/data/territorio.json', 'utf8'));
const sigla = new Map(territorio.province.map((p) => [p.codiceIstat, p.sigla.toLowerCase()]));
const comuni = new Map(territorio.comuni.map((c) => [`${norm(c.nome)}|${sigla.get(c.provincia)}`, c]));
const elenco = JSON.parse(readFileSync('ricerca/luoghi-elenco.json', 'utf8')).luoghi;
const wikidata = Map.groupBy(Array.isArray(elenco) ? elenco : Object.values(elenco), (l) => l.comune);

let ok = 0, agg = 0; const scarti = [];
for (const f of file) for (const blocco of readFileSync(f, 'utf8').replace(/\r/g, '').split(/\n\s*\n/)) {
  const c = {}; let ultima = null;
  for (const riga of blocco.split('\n')) {
    if (/^\s*#/.test(riga)) continue;
    const m = riga.match(/^\s*([a-z_]+)\s*:\s*(.*)$/i);
    if (m && CHIAVI.test(m[1].toLowerCase())) { ultima = m[1].toLowerCase(); c[ultima] = m[2].trim(); } else if (ultima && riga.trim()) c[ultima] += ' ' + riga.trim();
  }
  if (!c.nome) continue;
  const err = [];
  for (const k of ['tipo', 'comune', 'provincia', 'descrizione', 'orari', 'biglietto', 'sito', 'fonte_url']) if (!c[k]) err.push('manca ' + k);
  if (vuoto(c.orari)) err.push('senza orari la scheda non si pubblica');
  else if (!/\d/.test(c.orari) && !/sempre (?:aperto|accessibile|visitabile)|accesso libero|su prenotazione|24 ore/i.test(c.orari)) err.push('orari senza numeri');
  if (c.tipo && !TIPI.includes(c.tipo)) err.push('tipo non valido: ' + c.tipo);
  const comune = comuni.get(`${norm(c.comune)}|${norm(c.provincia)}`);
  if (!comune) err.push(`comune non trovato: ${c.comune} (${c.provincia})`);
  for (const k of ['sito', 'fonte_url']) if (c[k] && !/^https?:\/\/[^\s@]+$/.test(c[k])) err.push(k + ' non valido');
  if (/(facebook|instagram|tripadvisor|wikipedia|google)\./i.test(c.fonte_url ?? '')) err.push('la fonte deve essere ufficiale');
  if (c.descrizione && (c.descrizione.length < 80 || c.descrizione.length > 700)) err.push('descrizione da 80 a 700 caratteri');
  for (const k of ['nome', 'descrizione', 'orari', 'biglietto', 'prenotazione', 'avviso', 'indirizzo']) {
    if (CONTATTO.test(c[k] ?? '')) err.push('contatto o indirizzo web in ' + k);
    if (INIEZIONE.test(c[k] ?? '')) err.push('testo non ammesso in ' + k);
  }
  const lat = Number(c.lat), lon = Number(c.lon), conCoordinate = c.lat && c.lon && Number.isFinite(lat) && Number.isFinite(lon);
  if (conCoordinate && comune && (Math.abs(lat - comune.lat) > 0.4 || Math.abs(lon - comune.lon) > 0.5)) err.push('coordinate lontane dal comune');
  if (err.length) { scarti.push(`  no   ${c.nome}: ${err.join('; ')}`); continue; }
  const gia = archivio.luoghi.find((l) => l.comune === comune.codiceIstat && stesso(l.nome, c.nome, comune.nome));
  if (gia && !aggiorna) { scarti.push(`  =    ${c.nome}: già presente («${gia.nome}»)`); continue; }
  const wd = (wikidata.get(comune.codiceIstat) ?? []).find((l) => stesso(l.nome, c.nome, comune.nome));
  let slug = gia?.slug;
  if (!slug) { slug = slugify(norm(c.nome).includes(norm(comune.nome)) ? c.nome : `${c.nome} ${comune.nome}`).slice(0, 90).replace(/-+$/, ''); const base = slug; for (let i = 2; archivio.luoghi.some((l) => l.slug === slug); i++) slug = `${base}-${i}`; }
  const scheda = {
    slug, nome: c.nome, tipo: c.tipo, comune: comune.codiceIstat, indirizzo: c.indirizzo ?? '', descrizione: c.descrizione, orari: c.orari, biglietto: c.biglietto,
    ...(vuoto(c.prenotazione) ? {} : { prenotazione: c.prenotazione }), ...(vuoto(c.avviso) ? {} : { avviso: c.avviso }),
    sito: c.sito, fonte: { nome: c.fonte_nome || new URL(c.fonte_url).hostname.replace(/^www\./, ''), url: c.fonte_url }, verificato: OGGI,
    ...(conCoordinate ? { lat, lon } : wd && Number.isFinite(wd.lat) ? { lat: wd.lat, lon: wd.lon } : gia && Number.isFinite(gia.lat) ? { lat: gia.lat, lon: gia.lon } : {}),
    inseritoDa: 'consegna', ...(wd ? { origine: wd.id } : gia?.origine ? { origine: gia.origine } : {}),
  };
  if (gia) { archivio.luoghi[archivio.luoghi.indexOf(gia)] = scheda; agg++; } else { archivio.luoghi.push(scheda); ok++; }
  console.log(`  ok   ${comune.nome.padEnd(20).slice(0, 20)} ${c.nome}${wd ? '' : '  (fuori da Wikidata)'}`);
}
if (scarti.length) console.log(scarti.join('\n'));
console.log(`${ok} luoghi nuovi, ${agg} aggiornati, ${scarti.length} saltati${prova ? ' (prova: niente scritto)' : ''}.`);
// Stesso formato del robot dei luoghi (una scheda per riga): le modifiche restano leggibili.
if (!prova && (ok || agg)) {
  const lista = [...archivio.luoghi].sort((a, b) => a.slug.localeCompare(b.slug));
  writeFileSync(FILE, `{"_nota":${JSON.stringify(archivio._nota ?? '')},"luoghi":[\n${lista.map((l) => JSON.stringify(l)).join(',\n')}\n]}\n`);
}
