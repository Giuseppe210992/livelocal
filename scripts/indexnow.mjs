// Avvisa i motori di ricerca (Bing, Yandex e altri che usano IndexNow) quando una pagina è nuova o cambiata.
// Così le pagine di LiveLocal entrano nell'indice in ore invece che in settimane: è da lì che pescano anche
// le ricerche delle IA (per esempio ChatGPT usa l'indice di Bing). Google non usa IndexNow: per lui c'è la sitemap.
//
// Si lancia dal workflow «Pubblica il sito», dopo la pubblicazione.
//  - BASE_SHA = versione online prima di questa: si inviano solo gli eventi nuovi o cambiati e le pagine di zona che li contengono;
//  - senza BASE_SHA (partenza di riserva o lancio a mano): si confronta con l'ultimo commit di più di 3 ore e un quarto fa;
//  - INDEXNOW_TUTTO=1: invia tutte le pagine delle mappe del sito, una tantum.
// Si inviano SOLO le pagine presenti nelle mappe del sito appena costruite (SITEMAP_DIR, predefinito dist): le altre hanno «noindex»
// e proporle a Bing è controproducente (fino al 26/12/2026 si mandavano anche quelle).
// Il file con la chiave è in public/<chiave>.txt: è pubblico per costruzione, non è un segreto.
// Prova senza inviare niente:  npm run build && INDEXNOW_PROVA=1 BASE_SHA=<commit> node scripts/indexnow.mjs

import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';

const SITO = (process.env.SITE_URL || 'https://livelocal.roomandrelax.it').replace(/\/$/, '');
const HOST = new URL(SITO).host;
const DIR = process.env.SITEMAP_DIR || 'dist';
const CHIAVE = readdirSync('public').map((f) => f.match(/^([0-9a-f]{32})\.txt$/)?.[1]).find(Boolean);
if (!CHIAVE) { console.log('IndexNow: nessun file chiave in public/, salto.'); process.exit(0); }

// Percorsi presenti nelle mappe del sito, divisi per mappa.
const mappe = new Map();
for (const f of existsSync(DIR) ? readdirSync(DIR).filter((f) => /^sitemap-.+\.xml$/.test(f)) : []) {
  mappe.set(f, [...readFileSync(`${DIR}/${f}`, 'utf8').matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname));
}
const ammessi = new Set([...mappe.values()].flat());
if (!ammessi.size) { console.log(`IndexNow: nessuna mappa del sito in ${DIR}/, non invio niente.`); process.exit(0); }
const principali = mappe.get('sitemap-principali.xml') ?? [];

const git = (...a) => execFileSync('git', a, { encoding: 'utf8', maxBuffer: 400 * 1024 * 1024 });
let base = process.env.BASE_SHA;
if (!base || /^0+$/.test(base)) { try { base = git('rev-list', '-n1', '--before=195 minutes ago', 'HEAD').trim(); } catch { base = ''; } }

const daInviare = new Set();
if (process.env.INDEXNOW_TUTTO || !base) {
  ammessi.forEach((p) => daInviare.add(p));
} else {
  const leggi = (testo) => new Map(JSON.parse(testo).filter((e) => e.stato !== 'in-revisione').map((e) => [`/evento/${e.inizio.slice(0, 4)}/${e.slug}/`, e]));
  const ora = leggi(readFileSync('src/data/eventi.json', 'utf8'));
  let prima = null;
  try { prima = leggi(git('show', `${base}:src/data/eventi.json`)); } catch { console.log('IndexNow: versione precedente non leggibile, avviso solo per le pagine principali.'); }
  if (prima) {
    const t = JSON.parse(readFileSync('src/data/territorio.json', 'utf8'));
    const per = (lista) => new Map(lista.map((x) => [x.codiceIstat, x]));
    const comuni = per(t.comuni), province = per(t.province), regioni = per(t.regioni);
    for (const [p, e] of ora) {
      if (JSON.stringify(prima.get(p)) === JSON.stringify(e)) continue;
      daInviare.add(p);
      // Le pagine di zona che contengono l'evento sono cambiate anche loro.
      const c = comuni.get(e.comune), pr = province.get(c?.provincia), r = regioni.get(pr?.regione);
      if (r) for (const z of [`/eventi/${r.slug}/`, `/eventi/${r.slug}/${pr.slug}/`, `/eventi/${r.slug}/${pr.slug}/${c.slug}/`]) daInviare.add(z);
    }
  }
  let sitoCambiato = false;
  try { sitoCambiato = git('diff', '--name-only', base, 'HEAD').split('\n').some((f) => /^src\/(pages|layouts|components|lib)\//.test(f)); } catch { /* si ignora */ }
  if (daInviare.size || sitoCambiato) principali.forEach((p) => daInviare.add(p));
}
const url = [...daInviare].filter((p) => ammessi.has(p)).map((p) => SITO + p);
console.log(`IndexNow: ${url.length} indirizzi da inviare (${daInviare.size - url.length} cambiati ma fuori dalle mappe del sito, non inviati).`);
if (process.env.INDEXNOW_PROVA) { console.log(url.slice(0, 40).join('\n')); process.exit(0); }

for (let i = 0; i < url.length; i += 5000) {
  const gruppo = url.slice(i, i + 5000);
  const r = await fetch('https://api.indexnow.org/IndexNow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'User-Agent': 'LiveLocalBot/1.0 (+https://livelocal.roomandrelax.it)' },
    body: JSON.stringify({ host: HOST, key: CHIAVE, keyLocation: `${SITO}/${CHIAVE}.txt`, urlList: gruppo }),
  });
  console.log(`IndexNow: risposta ${r.status} per ${gruppo.length} indirizzi (200 e 202 = accettato).`);
}
