// Lettura dei post pubblici recenti di alcune pagine Facebook (Comuni, Pro Loco, locali) con Apify (attore ufficiale
// apify/facebook-posts-scraper). Solo PAGINE di enti e locali, mai profili di persone (vedi ricerca/facebook-pagine.json).
//
// Spesa tenuta bassa e sotto controllo: poche pagine per lancio (a rotazione, le meno recenti per prime), 3 post per pagina,
// solo post degli ultimi 10 giorni, un tetto di spesa per lancio e un tetto di post al mese (ricerca/facebook-stato.json).
// Il piano gratuito di Apify dà 5 $ al mese, circa 1.000 post: il tetto predefinito è 800 post (4 $).
//
// Scrive i post in FB_USCITA (file temporaneo, NON salvato nel repository); li legge poi `estrai-eventi-ia.mjs --facebook`.
// Le locandine in sola immagine si leggono con Tesseract (installato dall'Action).
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const TOKEN = process.env.APIFY_TOKEN;
const USCITA = process.env.FB_USCITA || `${tmpdir()}/facebook-post.json`;
const PAGINE_PER_LANCIO = Number(process.env.FB_PAGINE || 8);
const POST_PER_PAGINA = Number(process.env.FB_POST || 3);
const TETTO_POST_MESE = Number(process.env.FB_POST_MESE || 800);
const TETTO_USD_LANCIO = Number(process.env.FB_TETTO_USD || 0.25);
const GIORNI_MAX = Number(process.env.FB_GIORNI || 10);
const FILE_STATO = 'ricerca/facebook-stato.json';
const OGGI = new Date().toISOString().slice(0, 10);
const MESE = OGGI.slice(0, 7);

const stato = existsSync(FILE_STATO) ? JSON.parse(readFileSync(FILE_STATO, 'utf8')) : {};
if (stato.mese !== MESE) { stato.mese = MESE; stato.postMese = 0; stato.spesaStimataUsd = 0; }
stato.pagine ??= {};
const salva = () => writeFileSync(FILE_STATO, JSON.stringify(stato, null, 1) + '\n');

if (!TOKEN) { console.log('Manca il segreto APIFY_TOKEN: niente da fare.'); writeFileSync(USCITA, '[]'); process.exit(0); }
if (stato.postMese >= TETTO_POST_MESE) { console.log(`Tetto del mese raggiunto (${stato.postMese}/${TETTO_POST_MESE} post): si riprende il mese prossimo.`); writeFileSync(USCITA, '[]'); process.exit(0); }

// Scelta delle pagine: prima quelle indicate a mano, poi quelle vicine a Minturno (Latina, Frosinone, Caserta, Benevento), poi le altre.
const note = JSON.parse(readFileSync('ricerca/facebook-pagine.json', 'utf8')).pagine;
const prioritarie = existsSync('ricerca/facebook-prioritarie.json') ? JSON.parse(readFileSync('ricerca/facebook-prioritarie.json', 'utf8')).pagine : [];
const vicine = ['059', '060', '061', '062'];
const abitanti = existsSync('ricerca/comuni-abitanti.json') ? JSON.parse(readFileSync('ricerca/comuni-abitanti.json', 'utf8')) : {};
const elenco = new Map();
for (const p of prioritarie) elenco.set(p.toLowerCase(), { nome: p, livello: 0, comune: note[p.toLowerCase()]?.comune ?? null, origine: note[p.toLowerCase()]?.origine ?? 'organizzatore' });
for (const [k, v] of Object.entries(note)) {
  if (elenco.has(k)) continue;
  const cod = String(v.comune ?? '');
  elenco.set(k, { nome: v.url.replace('https://www.facebook.com/', ''), livello: vicine.includes(cod.slice(0, 3)) ? 1 : 2, comune: v.comune, origine: v.origine, pop: abitanti[cod] ?? 0 });
}
const scelte = [...elenco.entries()]
  .sort(([ka, a], [kb, b]) => a.livello - b.livello || (stato.pagine[ka]?.ultima ?? '').localeCompare(stato.pagine[kb]?.ultima ?? '') || (b.pop ?? 0) - (a.pop ?? 0))
  .slice(0, PAGINE_PER_LANCIO);
console.log(`Pagine di questo lancio: ${scelte.map(([, p]) => p.nome).join(', ')}`);

const url = `https://api.apify.com/v2/acts/apify~facebook-posts-scraper/run-sync-get-dataset-items?maxTotalChargeUsd=${TETTO_USD_LANCIO}&timeout=280`;
// Le pagine prioritarie (che pubblicano molto, come la Pro Loco di Telese) si leggono più a fondo: 6 post invece di 3.
const POST_PRIORITARIE = Number(process.env.FB_POST_PRIORITARIE || 6);
const dati = [];
for (const [gruppo, limite] of [[scelte.filter(([, p]) => p.livello === 0), POST_PRIORITARIE], [scelte.filter(([, p]) => p.livello !== 0), POST_PER_PAGINA]]) {
  if (!gruppo.length) continue;
  const r = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ startUrls: gruppo.map(([, p]) => ({ url: p.nome.startsWith('http') ? p.nome : `https://www.facebook.com/${p.nome}` })), resultsLimit: limite }),
    signal: AbortSignal.timeout(295000),
  });
  if (!r.ok) { console.log('Apify ha risposto HTTP', r.status, (await r.text()).slice(0, 300)); continue; }
  dati.push(...(await r.json()));
}
if (!dati.length) { writeFileSync(USCITA, '[]'); process.exit(0); }
stato.postMese += dati.length;
stato.spesaStimataUsd = Math.round((stato.spesaStimataUsd + dati.length * 0.005) * 1000) / 1000;
for (const [k] of scelte) stato.pagine[k] = { ultima: OGGI };
console.log(`Post ricevuti: ${dati.length}. Questo mese: ${stato.postMese}/${TETTO_POST_MESE} post, circa ${stato.spesaStimataUsd} $.`);

const normale = (s) => String(s ?? '').normalize('NFKC').replace(/[ \t]+/g, ' ').replace(/\n{3,}/g, '\n\n').trim(); // le lettere «in grassetto» Unicode diventano lettere normali
const trovaImmagini = (x, out = []) => {
  if (typeof x === 'string') { if (/^https:\/\/[^ ]*(fbcdn|scontent)[^ ]*/.test(x) && /\.(jpe?g|png|webp)|[?&]stp=|_nc_/.test(x)) out.push(x); }
  else if (Array.isArray(x)) x.forEach((y) => trovaImmagini(y, out));
  else if (x && typeof x === 'object') Object.values(x).forEach((y) => trovaImmagini(y, out));
  return out;
};
let ocrOk = true;
async function leggiImmagine(u) {
  if (!ocrOk) return '';
  const file = `${tmpdir()}/fb-${process.pid}-${Math.random().toString(36).slice(2)}.img`;
  try {
    const res = await fetch(u, { headers: { 'User-Agent': 'LiveLocalBot/1.0 (+https://livelocal.roomandrelax.it)' }, signal: AbortSignal.timeout(25000) });
    if (!res.ok) return '';
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 3000 || buf.length > 8_000_000) return '';
    writeFileSync(file, buf);
    const o = spawnSync('tesseract', [file, 'stdout', '-l', 'ita', '--psm', '11'], { encoding: 'utf8', timeout: 60000 });
    if (o.error?.code === 'ENOENT') { ocrOk = false; console.log('Tesseract non installato: le locandine non si leggono.'); return ''; }
    return normale(o.stdout);
  } catch { return ''; } finally { try { unlinkSync(file); } catch { /* già tolto */ } }
}

const limite = Date.now() - GIORNI_MAX * 86400000;
const perPagina = new Map();
for (const p of dati) {
  const t = new Date(p.time ?? p.timestamp ?? 0).getTime();
  if (!t || t < limite) continue;
  const nome = String(p.inputUrl ?? p.facebookUrl ?? '').replace(/\/+$/, '').split('/').pop().toLowerCase() || String(p.pageName ?? '').toLowerCase();
  let testo = normale(p.text ?? p.message);
  if (testo.length < 120) {
    const imm = trovaImmagini(p.media).slice(0, 1);
    for (const u of imm) { const ocr = await leggiImmagine(u); if (ocr.length > 30) testo = `${testo}\n[Testo letto dalla locandina]\n${ocr}`.trim(); }
  }
  if (testo.length < 25) continue;
  (perPagina.get(nome) ?? perPagina.set(nome, []).get(nome)).push({ url: p.url ?? p.topLevelUrl, data: new Date(t).toISOString().slice(0, 10), testo: testo.slice(0, 3000) });
}
const uscita = [...perPagina.entries()].map(([nome, posts]) => {
  const info = elenco.get(nome) ?? scelte.find(([k]) => nome.includes(k) || k.includes(nome))?.[1] ?? {};
  return { pagina: nome, origine: info.origine ?? 'organizzatore', comune: info.comune ?? null, posts };
});
writeFileSync(USCITA, JSON.stringify(uscita));
console.log(`Pagine con post recenti utili: ${uscita.length} (${uscita.reduce((n, p) => n + p.posts.length, 0)} post).`);
salva();
