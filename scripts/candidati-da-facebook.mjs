// Dalle pagine Facebook degli enti ai loro profili Instagram.
//
// Facebook vieta la raccolta automatica (robots.txt e regole di Meta), ma quasi tutti i Comuni e le Pro Loco pubblicano la stessa locandina
// anche su Instagram, e Instagram ha un'API ufficiale e gratuita (Business Discovery) che abbiamo già. Molti usano lo stesso nome
// nei due social: qui si prendono i nomi delle pagine di ricerca/facebook-pagine.json e si mettono tra i «candidati» di
// ricerca/instagram-nuovi.json. Poi controlla-instagram.mjs li prova con l'API e tiene solo quelli che esistono e si presentano come enti
// (nome o biografia): un omonimo che non è un ente viene scartato da solo.
//
// Nessuna richiesta a Facebook. Uso: node scripts/candidati-da-facebook.mjs
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const FILE_USCITA = 'ricerca/instagram-nuovi.json';
const leggi = (f, base) => (existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : base);
const pagine = leggi('ricerca/facebook-pagine.json', {}).pagine ?? {};
const uscita = leggi(FILE_USCITA, {});
uscita.candidati ??= {}; uscita.account ??= {}; uscita.scartati ??= [];
const noti = new Set([...(leggi('ricerca/instagram-account.json', {}).account ?? []).map((n) => n.toLowerCase()), ...Object.keys(uscita.account), ...Object.keys(uscita.candidati), ...uscita.scartati]);
const abitanti = leggi('ricerca/comuni-abitanti.json', {});
// Pagine che i siti dei Comuni linkano ma che non sono dell'ente: fornitori del sito, ministeri, social stessi.
const NON_ENTI = /^(meta|google|twitter|agid|halley|maggiolieditore|wordpress|joomla|designers|governo|palazzochigi|ministero|inps|agenziaentrate|poste)/;

const nuovi = Object.entries(pagine)
  .filter(([h, p]) => p.origine === 'comune' && /^(?=.*[a-z])[a-z0-9._]{4,30}$/.test(h) && !h.endsWith('.') && !NON_ENTI.test(h) && !noti.has(h))
  .sort(([, a], [, b]) => (abitanti[b.comune] ?? 0) - (abitanti[a.comune] ?? 0));
for (const [h, p] of nuovi) uscita.candidati[h] = { visto: new Date().toISOString().slice(0, 10), fonte: 'pagina-facebook', comune: p.comune };
if (nuovi.length) writeFileSync(FILE_USCITA, JSON.stringify(uscita, null, 2) + '\n');
console.log(`Dalle pagine Facebook: ${nuovi.length} nomi nuovi da provare su Instagram (${Object.keys(uscita.candidati).length} candidati in attesa).`);
