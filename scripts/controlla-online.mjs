// Controlla il sito VERO, online, dopo ogni pubblicazione (e una volta al giorno).
// Se qualcosa manca esce con errore: l'azione di GitHub risulta fallita e Giuseppe riceve l'email.
//
//   node scripts/controlla-online.mjs                      (controlla https://livelocal.roomandrelax.it)
//   SITO=http://127.0.0.1:4322 node scripts/controlla-online.mjs   (prova su un altro indirizzo)
//
// Cosa controlla:
//  1. le pagine principali rispondono (200);
//  2. la home ha la mappa degli eventi e non è fuori indice (noindex);
//  3. i dati della mappa (/mappa-eventi.json) sono validi e abbastanza completi;
//  4. nei prossimi 7 giorni ci sono abbastanza eventi nelle regioni grandi e nella provincia di Latina (zona pilota).
// Le soglie sono qui sotto: si cambiano a mano. Dopo una pubblicazione il sito può metterci un minuto ad aggiornarsi:
// il controllo si ripete fino a 4 volte, a distanza di 45 secondi, prima di dichiararsi fallito.
import { readFileSync } from 'node:fs';

const SITO = (process.env.SITO || 'https://livelocal.roomandrelax.it').replace(/\/$/, '');
const TENTATIVI = Number(process.env.TENTATIVI ?? 4);
const ATTESA_MS = Number(process.env.ATTESA_MS ?? 45000);

// Soglie: eventi minimi nei prossimi 7 giorni.
const MINIMO_ITALIA = 300;
const MINIMO_REGIONE = { Lombardia: 15, Lazio: 15, Campania: 15, Toscana: 15, Veneto: 15, 'Emilia-Romagna': 15, Piemonte: 15, Puglia: 5, Sicilia: 5, Liguria: 5, Marche: 5 };
const MINIMO_PROVINCIA = { LT: 3 }; // Latina: zona pilota (Minturno)
const MINIMO_DATI_MAPPA = 1000;     // eventi nel file della mappa

const PAGINE = ['/', '/oggi/', '/domani/', '/weekend/', '/capodanno/', '/befana/', '/natale/', '/categoria/concerto/', '/categoria/bambini/', '/categoria/mercatino/', '/categoria/sagra/', '/mappa/', '/luoghi/', '/chi-siamo/', '/organizzatori/', '/locandina/', '/incorpora/', '/zone/41_13.json', '/llms.txt', '/manifest.webmanifest', '/sitemap.xml', '/robots.txt'];

const territorio = JSON.parse(readFileSync('src/data/territorio.json', 'utf8'));
const regioneDi = new Map(territorio.regioni.map((r) => [r.codiceIstat, r.nome]));
const regionePerSigla = new Map(territorio.province.map((p) => [p.sigla, regioneDi.get(p.regione)]));

const oggiRoma = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
const piuGiorni = (iso, n) => { const [a, m, g] = iso.split('-').map(Number); return new Date(Date.UTC(a, m - 1, g + n)).toISOString().slice(0, 10); };

async function leggi(percorso) {
  const r = await fetch(SITO + percorso, { headers: { 'Cache-Control': 'no-cache', 'User-Agent': 'LiveLocal-controllo/1.0' }, redirect: 'follow' });
  return { stato: r.status, testo: r.ok ? await r.text() : '' };
}

async function controlla() {
  const errori = [];
  const note = [];

  // 1. pagine principali
  const pagine = {};
  for (const p of PAGINE) {
    try {
      pagine[p] = await leggi(p);
      if (pagine[p].stato !== 200) errori.push(`${p} risponde ${pagine[p].stato} invece di 200`);
    } catch (e) { errori.push(`${p} non si apre (${e.message})`); }
  }

  // 2. home
  const home = pagine['/']?.testo ?? '';
  if (home) {
    if (!/class="[^"]*\bmappa-home\b/.test(home) || !/id="mappa"/.test(home)) errori.push('la home non ha la mappa degli eventi');
    if (/<meta[^>]+name="robots"[^>]+noindex/i.test(home)) errori.push('la home è segnata noindex: Google non la indicizzerebbe');
  }

  // 3. dati della mappa
  let dati = [];
  try {
    const r = await leggi('/mappa-eventi.json');
    dati = JSON.parse(r.testo).eventi ?? [];
  } catch (e) { errori.push(`i dati della mappa non sono leggibili (${e.message})`); }
  if (dati.length < MINIMO_DATI_MAPPA) errori.push(`la mappa ha solo ${dati.length} eventi (minimo ${MINIMO_DATI_MAPPA})`);
  const senzaPosto = dati.filter((e) => !Number.isFinite(e.lat) || !Number.isFinite(e.lon)).length;
  if (senzaPosto > 0) errori.push(`${senzaPosto} eventi della mappa non hanno le coordinate`);

  // 4. eventi dei prossimi 7 giorni
  const da = oggiRoma(), a = piuGiorni(da, 6);
  const inFinestra = dati.filter((e) => e.stato !== 'annullato' && e.giornoInizio <= a && e.giornoFine >= da);
  note.push(`eventi dal ${da} al ${a}: ${inFinestra.length}`);
  if (inFinestra.length < MINIMO_ITALIA) errori.push(`nei prossimi 7 giorni ci sono solo ${inFinestra.length} eventi in Italia (minimo ${MINIMO_ITALIA})`);
  const perRegione = {}, perProvincia = {};
  for (const e of inFinestra) {
    const sigla = /\(([A-Z]{2})\)\s*$/.exec(e.localita ?? '')?.[1];
    if (!sigla) continue;
    perProvincia[sigla] = (perProvincia[sigla] ?? 0) + 1;
    const reg = regionePerSigla.get(sigla);
    if (reg) perRegione[reg] = (perRegione[reg] ?? 0) + 1;
  }
  for (const [reg, min] of Object.entries(MINIMO_REGIONE)) {
    const n = perRegione[reg] ?? 0;
    if (n < min) errori.push(`${reg}: ${n} eventi nei prossimi 7 giorni (minimo ${min})`);
  }
  for (const [sig, min] of Object.entries(MINIMO_PROVINCIA)) {
    const n = perProvincia[sig] ?? 0;
    if (n < min) errori.push(`provincia ${sig}: ${n} eventi nei prossimi 7 giorni (minimo ${min})`);
  }
  note.push('per regione: ' + Object.entries(perRegione).sort((x, y) => y[1] - x[1]).map(([k, v]) => `${k} ${v}`).join(', '));
  return { errori, note };
}

let esito;
for (let i = 1; i <= TENTATIVI; i++) {
  esito = await controlla();
  console.log(`Tentativo ${i}/${TENTATIVI}: ${esito.errori.length ? 'problemi' : 'tutto a posto'}`);
  if (!esito.errori.length) break;
  if (i < TENTATIVI) { console.log('  ' + esito.errori.join('\n  ')); console.log(`  Riprovo tra ${ATTESA_MS / 1000} secondi (il sito può essere ancora in aggiornamento)…`); await new Promise((r) => setTimeout(r, ATTESA_MS)); }
}
console.log(esito.note.join('\n'));
if (esito.errori.length) {
  console.error(`\nCONTROLLO ONLINE FALLITO (${SITO}):\n- ` + esito.errori.join('\n- '));
  process.exit(1);
}
console.log(`\nControllo online riuscito (${SITO}).`);
