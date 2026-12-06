// Trova la posizione esatta dei luoghi degli eventi (oggi il 90% è solo «centro del paese»).
// Per ogni coppia (luogo, indirizzo, comune) ancora approssimata cerca con Nominatim (OpenStreetMap):
//   1) l'indirizzo, se sembra una via o una piazza; 2) il nome del luogo. Accetta il risultato solo se:
//   - non è un'area amministrativa (paese, città, quartiere): sarebbe di nuovo il centro del paese;
//   - cade nel comune giusto (l'indirizzo del risultato nomina il comune) ed entro 25 km dal centro del comune.
// Risultati e fallimenti restano in ricerca/geocodifica.json (i fallimenti si ritentano dopo 60 giorni).
// Regole di Nominatim: al massimo 1 richiesta al secondo, User-Agent che identifica l'applicazione, niente tracciamento.
// Uso: node scripts/geocodifica.mjs [--prova] [--max=N]. Non usa Claude né modelli: solo OpenStreetMap.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const FILE = 'ricerca/geocodifica.json';
const URL_BASE = process.env.NOMINATIM_URL || 'https://nominatim.openstreetmap.org/search';
const UA = 'LiveLocal-Geocoder/1.0 (+https://livelocal.roomandrelax.it)';
const prova = process.argv.includes('--prova');
const MAX = Number((process.argv.find((a) => a.startsWith('--max=')) || '').slice(6)) || Number(process.env.GEO_PER_GIRO) || 450;
const BUDGET_MS = (Number(process.env.BUDGET_MINUTI) || 25) * 60 * 1000;
const PAUSA_MS = Number(process.env.PAUSA_MS ?? 1100);
const SOLO = (process.argv.find((a) => a.startsWith('--comune=')) || '').slice(9); // per le prove: un solo comune (codice ISTAT)
const RITENTA_GIORNI = 60;
const RAGGIO_KM = 25;

const norm = (t) => (t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const chiave = (luogo, indirizzo, comune) => `${norm(luogo)}|${norm(indirizzo)}|${comune}`; // uguale a src/lib/geocodifica.ts
const km = (a, b, c, d) => { const p = Math.PI / 180, x = Math.sin((c - a) * p / 2) ** 2 + Math.cos(a * p) * Math.cos(c * p) * Math.sin((d - b) * p / 2) ** 2; return 12742 * Math.asin(Math.sqrt(x)); };
const dormi = (ms) => new Promise((r) => setTimeout(r, ms));

const eventi = JSON.parse(readFileSync('src/data/eventi.json', 'utf8'));
const lista = Array.isArray(eventi) ? eventi : eventi.eventi;
const comuni = new Map(JSON.parse(readFileSync('src/data/territorio.json', 'utf8')).comuni.map((c) => [c.codiceIstat, c]));
const frazioni = existsSync('src/data/frazioni.json') ? JSON.parse(readFileSync('src/data/frazioni.json', 'utf8')) : [];
const nomiFrazioni = new Set((Array.isArray(frazioni) ? frazioni : frazioni.frazioni ?? []).map((f) => norm(f.nome)));

const archivio = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : { _nota: 'Posizioni esatte dei luoghi degli eventi da Nominatim (© contributori di OpenStreetMap, ODbL): generato da scripts/geocodifica.mjs, non modificare a mano.', luoghi: {}, tentativi: {} };
archivio.luoghi ??= {}; archivio.tentativi ??= {};

// Coppie da cercare: prima quelle degli eventi non ancora finiti, poi le altre.
const oggi = new Date().toISOString().slice(0, 10);
const coppie = new Map();
for (const e of lista) {
  if (!e.coordinateApprossimate || e.stato === 'annullato' || (SOLO && e.comune !== SOLO)) continue;
  const k = chiave(e.luogo, e.indirizzo, e.comune);
  const futuro = (e.fine || e.inizio).slice(0, 10) >= oggi;
  const c = coppie.get(k) ?? { luogo: e.luogo, indirizzo: e.indirizzo, comune: e.comune, futuro: false, eventi: 0 };
  c.futuro ||= futuro; c.eventi++; coppie.set(k, c);
}
const adesso = Date.now();
const daFare = [...coppie.entries()]
  .filter(([k]) => !(k in archivio.luoghi) || (archivio.luoghi[k] === null && adesso - Date.parse(archivio.tentativi[k] || 0) > RITENTA_GIORNI * 864e5))
  .sort(([, a], [, b]) => Number(b.futuro) - Number(a.futuro) || b.eventi - a.eventi);
console.log(`Coppie approssimate: ${coppie.size}; già provate: ${coppie.size - daFare.length}; da fare: ${daFare.length}; in questo giro al massimo ${MAX}.`);

const sembraVia = (t) => /^(via|viale|viuzza|vicolo|piazza|piazzale|piazzetta|corso|largo|strada|str\.|lungomare|lungotevere|località|loc\.|contrada|c\.da|borgo|salita|rampa|calata|banchina|molo|litoranea)\b/i.test((t ?? '').trim()) || /\d/.test(t ?? '');
const TIPI_AMMINISTRATIVI = new Set(['administrative', 'city', 'town', 'village', 'hamlet', 'suburb', 'municipality', 'county', 'state', 'region', 'neighbourhood', 'quarter', 'city_block', 'locality', 'isolated_dwelling', 'borough', 'province', 'postcode']);

async function cerca(q) {
  const url = `${URL_BASE}?format=jsonv2&addressdetails=1&limit=3&countrycodes=it&accept-language=it&q=${encodeURIComponent(q)}`;
  const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' } });
  if (r.status === 429 || r.status >= 500) throw Object.assign(new Error(`HTTP ${r.status}`), { fermati: true });
  if (!r.ok) return [];
  return r.json();
}

function scegli(risultati, comune, centro) {
  for (const r of risultati) {
    if (r.category === 'boundary' || r.class === 'boundary' || TIPI_AMMINISTRATIVI.has(r.type)) continue;
    const lat = Number(r.lat), lon = Number(r.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) continue;
    if (km(centro.lat, centro.lon, lat, lon) > RAGGIO_KM) continue;
    const a = r.address ?? {};
    const nomi = [a.city, a.town, a.village, a.municipality, a.hamlet, a.suburb, a.city_district, a.county].filter(Boolean).map(norm);
    const nomeComune = norm(comune.nome);
    if (!nomi.some((n) => n === nomeComune || n.includes(nomeComune) || nomeComune.includes(n) || nomiFrazioni.has(n))) continue;
    return { lat: Number(lat.toFixed(6)), lon: Number(lon.toFixed(6)), tipo: `${r.category ?? r.class}/${r.type}` };
  }
  return null;
}

const inizio = Date.now();
let trovati = 0, nulla = 0, provati = 0;
for (const [k, c] of daFare) {
  if (provati >= MAX || Date.now() - inizio > BUDGET_MS) break;
  const comune = comuni.get(c.comune);
  if (!comune) { archivio.luoghi[k] = null; continue; }
  const ricerche = [];
  if (c.indirizzo && norm(c.indirizzo) !== norm(c.luogo) && sembraVia(c.indirizzo)) ricerche.push(`${c.indirizzo}, ${comune.nome}`);
  if (c.luogo) ricerche.push(`${c.luogo}, ${comune.nome}`);
  let esito = null;
  try {
    for (const q of ricerche) {
      const ris = await cerca(q); await dormi(PAUSA_MS);
      esito = scegli(ris, comune, comune);
      if (esito) { esito.q = q; break; }
    }
  } catch (err) {
    if (err.fermati) { console.log(`Nominatim chiede di rallentare (${err.message}): mi fermo.`); break; }
    console.log(`Errore di rete: ${err.message}`); await dormi(3000); continue;
  }
  provati++;
  archivio.tentativi[k] = new Date().toISOString().slice(0, 10);
  if (esito) { archivio.luoghi[k] = { lat: esito.lat, lon: esito.lon }; trovati++; if (prova) console.log(`  OK   ${c.luogo} · ${c.indirizzo} · ${comune.nome} → ${esito.lat},${esito.lon} (${esito.tipo})`); }
  else { archivio.luoghi[k] = null; nulla++; if (prova) console.log(`  --   ${c.luogo} · ${c.indirizzo} · ${comune.nome}`); }
}
console.log(`Giro finito: provati ${provati}, trovati ${trovati}, senza esito ${nulla}.`);
console.log(`RIMASTI=${Math.max(0, daFare.length - provati)} PROVATI=${provati}`);
if (!prova) {
  archivio.aggiornato = new Date().toISOString().slice(0, 10);
  writeFileSync(FILE, JSON.stringify(archivio));
}
