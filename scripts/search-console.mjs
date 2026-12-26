// Legge da Google Search Console (API ufficiale, SOLA LETTURA) clic, impressioni e pagine indicizzate, e scrive ricerca/search-console.md,
// che il rapporto serale (scripts/rapporto.mjs) aggiunge in fondo. Senza il segreto GSC_CHIAVE non fa nulla e non dà errore.
// Segreto GSC_CHIAVE = file JSON dell'account di servizio (solo in GitHub → Settings → Secrets). Guida: docs/search-console.md
import { writeFileSync, existsSync } from 'node:fs';
import { createSign } from 'node:crypto';

const chiaveJson = process.env.GSC_CHIAVE;
if (!chiaveJson) { console.log('Search Console: segreto GSC_CHIAVE assente, salto.'); process.exit(0); }
const SITO = process.env.GSC_SITO || 'https://livelocal.roomandrelax.it/';
const k = JSON.parse(chiaveJson);
const b64 = (o) => Buffer.from(typeof o === 'string' ? o : JSON.stringify(o)).toString('base64url');
const ora = Math.floor(Date.now() / 1000);
const corpo = b64({ alg: 'RS256', typ: 'JWT' }) + '.' + b64({ iss: k.client_email, scope: 'https://www.googleapis.com/auth/webmasters.readonly', aud: 'https://oauth2.googleapis.com/token', iat: ora, exp: ora + 3000 });
const firma = createSign('RSA-SHA256').update(corpo).sign(k.private_key, 'base64url');
const t = await fetch('https://oauth2.googleapis.com/token', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams({ grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer', assertion: corpo + '.' + firma }) });
const tj = await t.json();
if (!tj.access_token) { console.log('Search Console: accesso rifiutato (' + (tj.error_description || tj.error) + ')'); process.exit(0); }
const H = { Authorization: 'Bearer ' + tj.access_token, 'Content-Type': 'application/json' };
const gg = (n) => new Date(Date.now() - n * 864e5).toISOString().slice(0, 10);
const chiedi = async (body) => (await (await fetch(`https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(SITO)}/searchAnalytics/query`, { method: 'POST', headers: H, body: JSON.stringify(body) })).json());
const righe = ['', '**Google Search Console (ultimi 7 giorni, i dati hanno 2-3 giorni di ritardo)**'];
try {
  const tot = await chiedi({ startDate: gg(9), endDate: gg(3) });
  const r = tot.rows?.[0];
  if (r) righe.push(`- Clic: ${r.clicks}, impressioni: ${r.impressions}, posizione media: ${r.position.toFixed(1)}`);
  else righe.push(tot.error ? `- Errore: ${tot.error.message}` : '- Nessun dato in questo periodo');
  // Ricerche del nome: è il numero che dice se le persone ci cercano davvero (locandine, video, passaparola).
  const nome = async (da, a) => {
    const x = await chiedi({ startDate: gg(da), endDate: gg(a), dimensionFilterGroups: [{ filters: [{ dimension: 'query', operator: 'includingRegex', expression: 'live ?local' }] }] });
    return x.error ? null : (x.rows?.[0] ?? { clicks: 0, impressions: 0 });
  };
  const ora28 = await nome(30, 3), prima28 = await nome(58, 31);
  if (ora28 && prima28) righe.push(`- **Chi cerca «livelocal» (28 giorni):** ${ora28.impressions} ricerche viste e ${ora28.clicks} clic; nei 28 giorni prima ${prima28.impressions} e ${prima28.clicks}`);
  const pag = await chiedi({ startDate: gg(9), endDate: gg(3), dimensions: ['page'], rowLimit: 5 });
  for (const p of pag.rows ?? []) righe.push(`- ${p.keys[0].replace(SITO, '/')}: ${p.clicks} clic, ${p.impressions} impressioni`);
  // Controllo di indicizzazione su un campione di pagine (API «URL Inspection»): quante risultano su Google.
  const mappa = await (await fetch(SITO + 'sitemap-eventi.xml')).text();
  const urls = [...mappa.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  const campione = urls.filter((_, i) => i % Math.max(1, Math.floor(urls.length / 20)) === 0).slice(0, 20);
  let su = 0, provati = 0; const stati = {};
  for (const u of campione) {
    const r2 = await (await fetch('https://searchconsole.googleapis.com/v1/urlInspection/index:inspect', { method: 'POST', headers: H, body: JSON.stringify({ inspectionUrl: u, siteUrl: SITO, languageCode: 'it' }) })).json();
    const v = r2.inspectionResult?.indexStatusResult; if (!v) continue;
    provati++; if (/^PASS$/.test(v.verdict)) su++;
    stati[v.coverageState] = (stati[v.coverageState] ?? 0) + 1;
  }
  if (provati) { righe.push(`- Campione di ${provati} pagine evento della sitemap: ${su} indicizzate su Google`); for (const [s, n] of Object.entries(stati)) righe.push(`  - ${s}: ${n}`); }
} catch (e) { righe.push('- Errore nella lettura: ' + e.message); }
writeFileSync('ricerca/search-console.md', righe.join('\n') + '\n');
console.log(righe.join('\n'));
