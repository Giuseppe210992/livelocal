// Regia di LiveLocal: decide quale giro di ricerca far partire e quando ripubblicare il sito.
//
// Perché esiste (26/12/2026): GitHub salta gran parte delle partenze programmate (in 4 giorni il sito era stato pubblicato 17 volte invece
// di circa 100) e otto giri diversi si contendevano la stessa coda, cancellandosi a vicenda. Ora l'orologio non conta più:
// ogni volta che la regia si sveglia guarda DA QUANTO TEMPO ogni giro non lavora e fa partire quello più in ritardo.
// Si sveglia (vedi .github/workflows/regia.yml) ogni 10 minuti quando GitHub lo concede, e ogni volta che un altro flusso finisce.
//
// Impostazioni (variabili del repository, modificabili dalla chat): ATTIVO, ORE_LOCALI, ORE_COMUNI, ORE_FONTI, ORE_PORTALI, ORE_BIGLIETTI,
// ORE_BIGLIETTERIE, ORE_LUOGHI, ORE_FACEBOOK, ORE_CITTA, ORE_DATI_APERTI, ORE_SOCIAL, ORE_CORSI, ORE_INSTAGRAM, più «quanti per giro». ATTIVO=false ferma le ricerche ma non la pubblicazione del sito.
// Prova senza avviare niente:  REGIA_PROVA=1 GITHUB_TOKEN=… GITHUB_REPOSITORY=Giuseppe210992/livelocal node scripts/regia.mjs

const REPO = process.env.GITHUB_REPOSITORY || 'Giuseppe210992/livelocal';
const PROVA = process.env.REGIA_PROVA === '1';
const VARS = JSON.parse(process.env.VARS || '{}') ?? {};
const ORA = Date.now();
const v = (nome, base) => (VARS[nome] ?? '') !== '' ? VARS[nome] : base;

// Ore predefinite in base a quanto rende ogni giro (eventi nuovi per giro, 16-26/12): locali 28, siti di biglietti 35, portali 15, comuni 15, fonti 5, Facebook 3.
const GIRI = [
  // Le città su cui si punta (src/data/citta-scelte.json): una volta al giorno e con la precedenza su tutti gli altri giri. 20 ore e non 24, così l'orario non scivola in avanti.
  { nome: 'città scelte', file: 'estrai-citta.yml', ore: v('ORE_CITTA', 20), prima: true, inputs: { prova: 'false' } },
  { nome: 'locali', file: 'estrai-locali.yml', ore: v('ORE_LOCALI', 3), inputs: { prova: 'false', quanti: v('LOCALI_PER_GIRO', '100') } },
  { nome: 'comuni', file: 'estrai-comuni.yml', ore: v('ORE_COMUNI', 4), inputs: { prova: 'false', quanti: v('COMUNI_PER_GIRO', '240') } },
  { nome: 'portali', file: 'estrai-ricerca.yml', ore: v('ORE_PORTALI', 6), inputs: { prova: 'false', modo: 'portali', comuni: v('COMUNI_PORTALI_PER_GIRO', '40') } },
  { nome: 'biglietti', file: 'estrai-biglietti.yml', ore: v('ORE_BIGLIETTI', 8), inputs: { prova: 'false', comuni: v('COMUNI_BIGLIETTI_PER_GIRO', '40') } },
  { nome: 'fonti', file: 'estrai-eventi.yml', ore: v('ORE_FONTI', 8), inputs: { prova: 'false', max: v('FONTI_PER_GIRO', '60') } },
  { nome: 'luoghi', file: 'estrai-luoghi.yml', ore: v('ORE_LUOGHI', 8), inputs: { prova: 'false', quanti: v('LUOGHI_PER_GIRO', '60') } },
  { nome: 'biglietterie', file: 'estrai-biglietterie.yml', ore: v('ORE_BIGLIETTERIE', 12), inputs: { prova: 'false', comuni: v('COMUNI_BIGLIETTERIE', '40') } },
  // Dati aperti di Regioni e Comuni (docs/dati-aperti.md): senza IA e senza costi, circa 700 eventi al primo giro.
  { nome: 'dati aperti', file: 'estrai-dati-aperti.yml', ore: v('ORE_DATI_APERTI', 12), inputs: { prova: 'false', siti: v('SITI_DATI_APERTI', '2500') } },
  // Post pubblici di Facebook e Instagram dall'indice dei motori di ricerca (senza aprire Facebook). Senza il segreto TINYFISH_API_KEY finisce subito.
  { nome: 'social', file: 'estrai-social.yml', ore: v('ORE_SOCIAL', 8), inputs: { prova: 'false', comuni: v('COMUNI_SOCIAL_PER_GIRO', '70') } },
  // Corsi e laboratori per /corsi/ (docs/corsi.md): cambiano piano, basta una volta al giorno.
  { nome: 'corsi', file: 'estrai-corsi.yml', ore: v('ORE_CORSI', 24), inputs: { prova: 'false', comuni: v('COMUNI_CORSI_PER_GIRO', '40') } },
  { nome: 'facebook', file: 'leggi-facebook.yml', ore: v('ORE_FACEBOOK', 24), inputs: { pagine: v('FB_PAGINE', '8') } },
];
// Giri fuori dalla coda delle ricerche (non scrivono in eventi.json).
const LIBERI = [
  { nome: 'geocodifica', file: 'geocodifica.yml', ore: 6, inputs: { prova: 'false' } },
  { nome: 'instagram', file: 'controlla-instagram.yml', ore: v('ORE_INSTAGRAM', 2), inputs: {} }, // il suo orario (ogni ora) GitHub lo salta quasi sempre: 1 volta in 9 ore il 29/12/2026
];
const IN_CODA = 2;                 // al massimo un giro in corso e uno pronto a seguirlo
const MINUTI_TRA_PUBBLICAZIONI = 25;
const ORE_MASSIME_SENZA_PUBBLICARE = 3; // «Concluso» e «già in corso» restano giusti anche se non arriva niente di nuovo
// File che cambiano il sito: se cambia solo altro (per esempio i link di Instagram da leggere) non serve ripubblicare.
const TOCCA_IL_SITO = /^(src\/|public\/|astro\.config|package(-lock)?\.json|scripts\/controlla\.mjs|ricerca\/(geocodifica|luoghi-elenco|luoghi-europa|luoghi-osm|luoghi-link-morti)\.json)/;

async function api(percorso, opzioni = {}) {
  for (let giro = 1; ; giro++) {
    const r = await fetch(`https://api.github.com/repos/${REPO}${percorso}`, {
      ...opzioni,
      headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', ...(opzioni.body ? { 'Content-Type': 'application/json' } : {}) },
      signal: AbortSignal.timeout(30000),
    }).catch((e) => ({ ok: false, status: 0, text: async () => e.message }));
    if (r.ok) return r.status === 204 ? null : JSON.parse((await r.text()) || 'null');
    if (giro >= 3 || (r.status >= 400 && r.status < 500 && r.status !== 429)) throw new Error(`${percorso}: ${r.status} ${(await r.text()).slice(0, 200)}`);
    await pausa(giro * 4000);
  }
}
const pausa = (ms) => new Promise((ok) => setTimeout(ok, ms));
const corse = async (file, n = 20) => (await api(`/actions/workflows/${file}/runs?per_page=${n}`)).workflow_runs ?? [];
// Il giro che ha appena richiamato la regia sta chiudendo: non conta più come «in corso».
const DA = process.env.REGIA_DA || '';
const attiva = (c) => c.status !== 'completed' && String(c.id) !== DA;
const inizio = (c) => Date.parse(c.run_started_at ?? c.created_at);
const dataRoma = (ms) => new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome' }).format(new Date(ms));
/** Un giro conta se ha lavorato davvero: gli annullati no, e nemmeno le vecchie partenze programmate che si fermavano subito («non tocca a me»). */
const vera = (c) => c.conclusion !== 'cancelled' && (c.event === 'workflow_dispatch' || c.status !== 'completed' || Date.parse(c.updated_at) - inizio(c) > 120000);

async function avvia(file, inputs, motivo) {
  console.log(`${PROVA ? '[prova] ' : ''}→ parte ${file} (${motivo}) ${JSON.stringify(inputs)}`);
  if (PROVA) return;
  const prima = new Set((await corse(file, 5)).map((c) => c.id));
  await api(`/actions/workflows/${file}/dispatches`, { method: 'POST', body: JSON.stringify({ ref: 'main', inputs }) });
  // Si aspetta che compaia nell'elenco: così la regia successiva la vede e non ne avvia una seconda uguale.
  for (let i = 0; i < 8; i++) { await pausa(4000); if ((await corse(file, 5)).some((c) => !prima.has(c.id))) return; }
  console.log('  (non ancora visibile nell\'elenco di GitHub)');
}

function ritardo(giro, lista) {
  const ultima = lista.filter(vera).map(inizio).sort((a, b) => b - a)[0];
  const ore = ultima ? (ORA - ultima) / 3600000 : Infinity;
  return { ore, rapporto: ore / Number(giro.ore) };
}
const scritto = (ore) => (Number.isFinite(ore) ? `${ore.toFixed(1)} ore fa` : 'mai');

async function ricerche() {
  if (String(VARS.ATTIVO).toLowerCase() === 'false') { console.log('Ricerche sospese (ATTIVO=false).'); return; }
  const stato = await Promise.all(GIRI.map(async (g) => ({ g, lista: await corse(g.file) })));
  let occupati = stato.reduce((n, s) => n + s.lista.filter(attiva).length, 0);
  const righe = stato.map((s) => ({ ...s, ...ritardo(s.g, s.lista), attivo: s.lista.some(attiva) })).sort((a, b) => Number(!!b.g.prima && b.rapporto >= 0.95) - Number(!!a.g.prima && a.rapporto >= 0.95) || b.rapporto - a.rapporto);
  for (const r of righe) console.log(`${r.g.nome.padEnd(13)} ultimo ${scritto(r.ore).padEnd(12)} ogni ${r.g.ore} ore${r.attivo ? ' · in corso o in coda' : r.rapporto >= 1 ? ' · tocca a lui' : ''}`);
  for (const r of righe) {
    if (occupati >= IN_CODA) break;
    if (r.attivo || r.rapporto < 0.95) continue;
    await avvia(r.g.file, r.g.inputs, `ultimo giro ${scritto(r.ore)}`);
    occupati++;
  }
  for (const g of LIBERI) {
    const lista = await corse(g.file);
    const r = ritardo(g, lista);
    if (!lista.some(attiva) && r.rapporto >= 0.95) await avvia(g.file, g.inputs, `ultimo giro ${scritto(r.ore)}`);
  }
}

async function pubblicazione() {
  const lista = await corse('pubblica.yml', 30);
  if (lista.some(attiva)) { console.log('Sito: pubblicazione già in corso.'); return; }
  // La pubblicazione che ha appena richiamato la regia non risulta ancora «riuscita» nell'elenco, ma è in chiusura.
  const riuscita = lista.find((c) => c.conclusion === 'success' || (String(c.id) === DA && c.status !== 'completed'));
  const minuti = lista.length ? (ORA - inizio(lista[0])) / 60000 : Infinity; // anche se fallita: così un errore non si ripete a raffica
  const testa = (await api('/commits/main')).sha;
  const base = riuscita?.head_sha ?? '';
  let motivo = '';
  if (!riuscita) motivo = 'nessuna pubblicazione riuscita di recente';
  else if (dataRoma(inizio(riuscita)) !== dataRoma(ORA)) motivo = 'è cambiato il giorno: «Oggi» e «Domani» vanno rifatti';
  else if ((ORA - inizio(riuscita)) / 3600000 >= ORE_MASSIME_SENZA_PUBBLICARE) motivo = `ultima pubblicazione più di ${ORE_MASSIME_SENZA_PUBBLICARE} ore fa`;
  else if (testa !== base) {
    const c = await api(`/compare/${base}...${testa}`).catch(() => null);
    const file = c?.files?.map((f) => f.filename) ?? null;
    if (!file || file.length >= 300 || file.some((f) => TOCCA_IL_SITO.test(f))) motivo = 'dati nuovi da mettere online';
  }
  console.log(`Sito: ultima pubblicazione riuscita ${riuscita ? scritto((ORA - inizio(riuscita)) / 3600000) : 'mai'}${motivo ? ` · ${motivo}` : ' · niente da fare'}`);
  if (!motivo) return;
  const cambioGiorno = lista.length > 0 && dataRoma(inizio(lista[0])) !== dataRoma(ORA);
  if (minuti < MINUTI_TRA_PUBBLICAZIONI && !cambioGiorno) { console.log(`  aspetto: l'ultima è di ${Math.round(minuti)} minuti fa.`); return; }
  await avvia('pubblica.yml', { base }, motivo);
}

let errori = 0;
for (const [nome, passo] of [['pubblicazione', pubblicazione], ['ricerche', ricerche]]) {
  try { await passo(); } catch (e) { errori++; console.log(`ERRORE in ${nome}: ${e.message}`); }
}
process.exit(errori ? 1 : 0);
