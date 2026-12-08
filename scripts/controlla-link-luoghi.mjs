// Controlla che i «siti ufficiali» dei luoghi (elenco Wikidata) rispondano ancora.
// Considera MORTO solo un indirizzo con errore 404/410 o con dominio inesistente: timeout, 403 e 5xx NON bastano
// (molti siti dei musei bloccano i programmi automatici, e togliere un link buono sarebbe peggio).
// Scrive ricerca/luoghi-link-morti.json; il sito, per i morti, rimanda alla scheda di Wikidata.
// Uso: node scripts/controlla-link-luoghi.mjs [--prova]   (variabile LINK_PER_GIRO: quanti indirizzi, default tutti)
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const prova = process.argv.includes('--prova');
const elenco = JSON.parse(readFileSync('ricerca/luoghi-elenco.json', 'utf8')).luoghi ?? [];
const fileMorti = 'ricerca/luoghi-link-morti.json';
const vecchi = existsSync(fileMorti) ? JSON.parse(readFileSync(fileMorti, 'utf8')).morti ?? [] : [];
const url = [...new Set(elenco.map((l) => l.sito).filter((u) => /^https?:\/\//.test(u || '')))];
const max = Number(process.env.LINK_PER_GIRO) || url.length;
// Prima i vecchi morti (per vedere se sono tornati), poi gli altri.
const prioritari = new Set(vecchi.map((m) => m.url));
const coda = [...url.filter((u) => prioritari.has(u)), ...url.filter((u) => !prioritari.has(u))].slice(0, max);

// Secondo controllo DNS, indipendente dal resolver della macchina: un dominio è «inesistente» solo se
// Google e Cloudflare rispondono entrambi NXDOMAIN (Status 3). Se non rispondono o dicono altro, il link resta.
const dnsLog = new Map(); // primi esempi, per leggere nel registro come è andata
async function statoDns(host) {
  const indirizzi = [`https://dns.google/resolve?name=${encodeURIComponent(host)}&type=A`, `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=A`];
  return Promise.all(indirizzi.map(async (a) => {
    try {
      const r = await fetch(a, { headers: { accept: 'application/dns-json' }, signal: AbortSignal.timeout(10000) });
      return (await r.json()).Status ?? null;
    } catch { return null; }
  }));
}

async function prova1(u) {
  for (const metodo of ['HEAD', 'GET']) {
    try {
      const r = await fetch(u, { method: metodo, redirect: 'follow', signal: AbortSignal.timeout(20000), headers: { 'user-agent': 'Mozilla/5.0 (compatible; LiveLocalLinkCheck/1.0; +https://livelocal.roomandrelax.it)' } });
      if (r.status === 404 || r.status === 410) { if (metodo === 'GET') return `HTTP ${r.status}`; continue; }
      return null; // risponde (anche con 403 o 5xx): il link resta
    } catch (e) {
      const causa = String(e?.cause?.code || e?.code || '');
      if (causa === 'ENOTFOUND') {
        const host = new URL(u).hostname;
        const [google, cloudflare] = await statoDns(host);
        const confermato = google === 3 && cloudflare === 3;
        if (dnsLog.size < 15) dnsLog.set(host, `Google=${google} Cloudflare=${cloudflare} → ${confermato ? 'confermato' : 'NON confermato (il link resta)'}`);
        return confermato ? 'dominio inesistente (confermato da Google e Cloudflare)' : null;
      }
      if (metodo === 'GET') return null; // timeout o altro: non basta per dirlo morto
    }
  }
  return null;
}

const morti = new Map();
let i = 0, fatti = 0;
async function lavora() {
  while (i < coda.length) {
    const u = coda[i++];
    const motivo = await prova1(u);
    if (motivo) morti.set(u, motivo);
    if (++fatti % 200 === 0) console.log(`${fatti}/${coda.length} controllati, ${morti.size} morti`);
  }
}
await Promise.all(Array.from({ length: 20 }, lavora));

// Chi non è stato ricontrollato in questo giro resta com'era.
const controllati = new Set(coda);
const oggi = new Date().toISOString().slice(0, 10);
const risultato = [...morti].map(([u, motivo]) => ({ url: u, motivo: `${motivo} (controllo automatico ${oggi})` }));
for (const m of vecchi) if (!controllati.has(m.url)) risultato.push(m);
console.log(`MORTI=${risultato.length} CONTROLLATI=${coda.length}`);
for (const [host, esito] of dnsLog) console.log(`DNS ${host}: ${esito}`);
// Freno, due condizioni (se scatta una delle due NON si scrive il file: i link buoni non devono sparire dal sito):
//  1) in questo giro risulta morto più del 30% degli indirizzi controllati (fino ad ora ~20%: sotto il 30% è normale);
//  2) la quota di morti sale di più di 10 punti rispetto alla volta precedente (è il segno tipico di un guasto).
const SOGLIA = 0.30, SALTO = 0.10;
const quota = coda.length ? morti.size / coda.length : 0;
const prima = existsSync(fileMorti) ? JSON.parse(readFileSync(fileMorti, 'utf8')).ultimo_giro : null;
console.log(`QUOTA_MORTI=${(quota * 100).toFixed(1)}% (soglia ${SOGLIA * 100}%)` + (prima ? `; volta precedente ${(prima.quota * 100).toFixed(1)}% del ${prima.data}` : '; nessuna volta precedente'));
const motiviFreno = [];
if (quota > SOGLIA) motiviFreno.push(`più del ${SOGLIA * 100}% di morti (${morti.size} su ${coda.length})`);
if (prima && quota - prima.quota > SALTO) motiviFreno.push(`la quota è salita di più di ${SALTO * 100} punti rispetto al ${prima.data} (${(prima.quota * 100).toFixed(1)}% → ${(quota * 100).toFixed(1)}%)`);
const frenata = motiviFreno.length > 0;
if (frenata) console.error(`FRENO: ${motiviFreno.join('; ')}. Il file non viene scritto.`);
if (prova) { console.log(risultato.slice(0, 40)); if (frenata) console.log('(Il freno sarebbe scattato.)'); process.exit(0); }
if (frenata) process.exit(1);
writeFileSync(fileMorti, JSON.stringify({ _nota: "Siti ufficiali dell'elenco Wikidata che non rispondono più. Lo aggiorna scripts/controlla-link-luoghi.mjs (Action «Controlla i link dei luoghi»). Il sito, al posto di questi indirizzi, mostra la scheda di Wikidata.", aggiornato: oggi, ultimo_giro: { data: oggi, controllati: coda.length, morti: morti.size, quota: Number(quota.toFixed(4)) }, morti: risultato }, null, 2) + '\n');
