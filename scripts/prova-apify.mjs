// Prova di lettura dei post pubblici di alcune pagine Facebook con Apify (attore ufficiale apify/facebook-posts-scraper).
// Non salva i post: stampa nel registro dell'Action un riassunto (testo accorciato, data, numero di immagini) e il costo.
// Uso: PAGINE="proloco.telesia,comunedicassino" POST_PER_PAGINA=5 TETTO_USD=1 APIFY_TOKEN=... node scripts/prova-apify.mjs
const TOKEN = process.env.APIFY_TOKEN;
if (!TOKEN) { console.log('Manca il segreto APIFY_TOKEN.'); process.exit(1); }
const pagine = (process.env.PAGINE || '').split(',').map((s) => s.trim()).filter(Boolean);
const limite = Number(process.env.POST_PER_PAGINA || 5);
const tetto = Number(process.env.TETTO_USD || 1);
const url = `https://api.apify.com/v2/acts/apify~facebook-posts-scraper/run-sync-get-dataset-items?maxTotalChargeUsd=${tetto}&timeout=280`;
const r = await fetch(url, {
  method: 'POST',
  headers: { Authorization: `Bearer ${TOKEN}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ startUrls: pagine.map((p) => ({ url: p.startsWith('http') ? p : `https://www.facebook.com/${p}` })), resultsLimit: limite }),
  signal: AbortSignal.timeout(290000),
});
console.log('HTTP', r.status);
const testo = await r.text();
if (!r.ok) { console.log(testo.slice(0, 800)); process.exit(1); }
const dati = JSON.parse(testo);
console.log('Post ricevuti:', dati.length, '— costo stimato (5 $/1000):', (dati.length * 0.005).toFixed(3), '$');
if (dati[0]) console.log('Campi del primo post:', Object.keys(dati[0]).join(', '));
for (const p of dati) {
  const immagini = (p.media ?? []).filter((m) => m.photo_image || m.image || m.thumbnail).length;
  console.log(JSON.stringify({ pagina: p.pageName ?? p.user?.name ?? '?', data: p.time ?? p.timestamp ?? p.date, url: p.url ?? p.topLevelUrl, immagini, testo: String(p.text ?? p.message ?? '').replace(/\s+/g, ' ').slice(0, 260) }));
}
