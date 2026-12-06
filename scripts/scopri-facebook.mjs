// Scoperta delle pagine Facebook pubbliche di Comuni, Pro Loco e locali.
//
// Il sito ufficiale di un Comune o di un locale ha quasi sempre i link ai social nel piè di pagina.
// Qui leggiamo la pagina iniziale (una richiesta per sito, con pause e un nome chiaro) e raccogliamo i link
// a PAGINE Facebook (mai profili di persone, gruppi, eventi o condivisioni). L'elenco finisce in
// ricerca/facebook-pagine.json e serve a leggere i post pubblici con uno strumento esterno (Apify).
//
// Lavora a pezzi: cursori nel file, un gruppo di comuni e di locali per lancio.
// Prova in locale: node scripts/scopri-facebook.mjs --prova-html file.html

import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const FILE = 'ricerca/facebook-pagine.json';
const PER_LANCIO = Number(process.env.FB_PER_LANCIO || 2000);
const PARALLELE = Number(process.env.FB_PARALLELE || 8);
const TIMEOUT_MS = 8000;
const GIORNI_TRA_GIRI = 45;
const UA = 'LiveLocalBot/1.0 (+https://livelocal.roomandrelax.it; calendario eventi gratuito)';
const RISERVATI = new Set(['sharer', 'sharer.php', 'share.php', 'share', 'plugins', 'tr', 'dialog', 'login', 'login.php', 'groups', 'events', 'hashtag', 'policies', 'privacy', 'help', 'legal', 'terms', 'about', 'watch', 'reel', 'reels', 'photo', 'photo.php', 'photos', 'video', 'videos', 'story.php', 'permalink.php', 'public', 'marketplace', 'gaming', 'business', 'ads', 'facebook', 'fb', 'l.php', 'pages', 'people', 'profile.php', 'v2.0', 'v3.0', 'v18.0', 'home.php', 'search', 'places', 'recover', 'stories', 'flx', 'sharer.php', 'oauth', 'messages', 'dialog', 'embed', 'security', 'notes', 'download', 'mobile', 'campaign', 'fundraisers', 'cookie', 'cookies', 'whatsapp', 'instagram']);

/** Estrae i nomi delle pagine Facebook da una pagina web. */
export function estraiPagine(html) {
  const trovate = [];
  const aggiungi = (nome, tipo) => { if (nome && !trovate.some((t) => t.nome === nome)) trovate.push({ nome, tipo }); };
  for (const m of html.matchAll(/(?:https?:)?\/\/(?:www\.|m\.|it-it\.)?facebook\.com\/([^"'\s<>?#]+)/gi)) {
    let p;
    try { p = decodeURIComponent(m[1]).replace(/\/+$/, ''); } catch { continue; }
    const parti = p.split('/');
    const primo = parti[0].toLowerCase();
    if (primo === 'pages' && parti.length >= 3 && /^\d+$/.test(parti[parti.length - 1])) { aggiungi(`pages/${parti[1]}/${parti[parti.length - 1]}`, 'pagina'); continue; }
    if (primo === 'people') continue; // profili di persone
    if (RISERVATI.has(primo) || /\.(php|js|css|png|jpe?g|gif|svg|ico)$/i.test(primo) || primo.length < 3 || /^\d{1,8}$/.test(primo)) continue;
    if (parti[1] && ['posts', 'photos', 'videos', 'events', 'about', 'photos_by'].includes(parti[1].toLowerCase()) === false && parti.length > 1) { /* sottopagina: si tiene solo il nome */ }
    aggiungi(parti[0], 'pagina');
  }
  return trovate.slice(0, 3); // pochi per sito: i primi sono di solito quelli dell'ente
}

if (process.argv[2] === '--prova-html') {
  console.log(JSON.stringify(estraiPagine(readFileSync(process.argv[3], 'utf8'))));
  process.exit(0);
}

const dati = existsSync(FILE) ? JSON.parse(readFileSync(FILE, 'utf8')) : {};
dati.pagine ??= {};
dati.stato ??= { comuni: { cursore: 0, completatoIl: null }, locali: { cursore: 0, completatoIl: null } };
const salva = () => writeFileSync(FILE, JSON.stringify(dati, null, 1) + '\n');

async function leggi(url) {
  try {
    const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html' }, redirect: 'follow', signal: AbortSignal.timeout(TIMEOUT_MS) });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('text/html')) return null;
    return (await r.text()).slice(0, 1_500_000);
  } catch { return null; }
}

// Elenco dei siti da guardare: prima i comuni grandi, poi i locali con sito.
const abitanti = existsSync('ricerca/comuni-abitanti.json') ? JSON.parse(readFileSync('ricerca/comuni-abitanti.json', 'utf8')) : {};
const siti = JSON.parse(readFileSync('ricerca/comuni-siti.json', 'utf8'));
const comuni = Object.keys(siti).filter((k) => siti[k]?.[0]).sort((a, b) => (abitanti[b] ?? 0) - (abitanti[a] ?? 0) || a.localeCompare(b));
const locali = JSON.parse(readFileSync('ricerca/locali.json', 'utf8'));
const listaLocali = (Array.isArray(locali) ? locali : locali.locali ?? Object.values(locali)).filter((l) => l.sito && /^https?:/.test(l.sito));

const gruppi = [
  { chiave: 'comuni', lista: comuni, quanti: Math.ceil(PER_LANCIO / 2), url: (k) => siti[k][0], id: (k) => k, origine: 'comune' },
  { chiave: 'locali', lista: listaLocali, quanti: Math.floor(PER_LANCIO / 2), url: (l) => l.sito, id: (l) => l.id, origine: 'locale' },
];

for (const g of gruppi) {
  const st = dati.stato[g.chiave];
  if (st.cursore >= g.lista.length) {
    if (st.completatoIl && (Date.now() - new Date(st.completatoIl)) / 86400000 < GIORNI_TRA_GIRI && !process.env.FORZA) { console.log(`${g.chiave}: giro completo da meno di ${GIORNI_TRA_GIRI} giorni, salto.`); continue; }
    st.cursore = 0;
  }
  const lotto = g.lista.slice(st.cursore, st.cursore + g.quanti);
  let i = 0, risposto = 0, nuove = 0;
  async function lavora() {
    while (i < lotto.length) {
      const x = lotto[i++];
      const html = await leggi(g.url(x));
      if (!html) continue;
      risposto++;
      for (const p of estraiPagine(html)) {
        const chiave = p.nome.toLowerCase();
        if (dati.pagine[chiave]) continue;
        dati.pagine[chiave] = { url: `https://www.facebook.com/${p.nome}`, origine: g.origine, codice: g.id(x), ...(g.origine === 'locale' ? { nome: x.nome, comune: x.comune } : { comune: x }), sito: g.url(x), trovata: new Date().toISOString().slice(0, 10) };
        nuove++;
      }
      await new Promise((r) => setTimeout(r, 150));
    }
  }
  await Promise.all(Array.from({ length: PARALLELE }, lavora));
  st.cursore += lotto.length;
  if (st.cursore >= g.lista.length) st.completatoIl = new Date().toISOString();
  console.log(`${g.chiave}: ${lotto.length} siti provati, ${risposto} hanno risposto, ${nuove} pagine nuove (cursore ${st.cursore}/${g.lista.length}).`);
}
dati.totale = Object.keys(dati.pagine).length;
console.log(`Pagine Facebook note: ${dati.totale}`);
salva();
