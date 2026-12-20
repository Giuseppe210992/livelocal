// Giro delle biglietterie e dei siti di eventi: legge le pagine PUBBLICHE «eventi a <città>» (per ora Eventbrite, che nel suo robots.txt le consente)
// e ne ricava gli eventi dai dati strutturati schema.org/Event della pagina (nessun modello di IA: niente invenzioni).
// Regole del progetto: si rispetta robots.txt, una pagina per comune ogni 2 giorni, pausa tra le richieste, descrizione scritta da noi
// (mai copiata), fonte sempre linkata. Gli eventi vanno nel solito importatore (controlli: comune, date, doppioni, contatti).
// Uso: node scripts/estrai-biglietterie.mjs [quanti comuni=40] [--prova] [--solo 037006,058091]
// Per aggiungere un sito basta una voce in SITI (url del comune + come leggere). Altri siti (TicketOne, Vivaticket…): vedi docs/biglietterie.md.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';

const UA = 'LiveLocalBot/1.0 (+https://livelocal.roomandrelax.it/chi-siamo/)';
const args = process.argv.slice(2);
const prova = args.includes('--prova');
const quanti = Number(args.find((a) => /^\d+$/.test(a)) ?? 40);
const iSolo = args.indexOf('--solo');
const solo = iSolo >= 0 ? new Set(args[iSolo + 1].split(',')) : null;
const OGGI = new Date().toISOString().slice(0, 10);
const pausa = (ms) => new Promise((r) => setTimeout(r, ms));
const norm = (s) => String(s ?? '').normalize('NFKD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

const SITI = [{ nome: 'Eventbrite', host: 'https://www.eventbrite.it', url: (c) => `https://www.eventbrite.it/d/italy--${c.slug}/events/` }];

// ---- robots.txt (stessa logica semplice del resto del progetto: vale il modello più lungo) ----
const robots = new Map();
async function consentito(url) {
  const u = new URL(url);
  if (!robots.has(u.origin)) {
    const regole = [];
    try {
      const r = await fetch(u.origin + '/robots.txt', { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(10000) });
      if (r.ok) {
        let attivo = false;
        for (const riga of (await r.text()).split(/\r?\n/)) {
          const m = riga.match(/^\s*(user-agent|disallow|allow)\s*:\s*(.*?)\s*(#.*)?$/i);
          if (!m) continue;
          const k = m[1].toLowerCase();
          if (k === 'user-agent') attivo = m[2] === '*' || /livelocal/i.test(m[2]);
          else if (attivo && m[2]) regole.push({ consenti: k === 'allow', p: m[2] });
        }
      } else { robots.set(u.origin, null); return false; } // robots illeggibile: per prudenza non si legge
    } catch { robots.set(u.origin, null); return false; }
    robots.set(u.origin, regole.map((x) => ({ consenti: x.consenti, lungo: x.p.length, re: new RegExp('^' + x.p.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*').replace(/\\\$$/, '$')) })));
  }
  const reg = robots.get(u.origin);
  if (reg === null) return false;
  const t = reg.filter((x) => x.re.test(u.pathname + u.search));
  if (!t.length) return true;
  return t.reduce((m, x) => (x.lungo > m.lungo || (x.lungo === m.lungo && x.consenti) ? x : m)).consenti;
}

// ---- lettura dei dati strutturati ----
export function eventiDaHtml(html) {
  const out = [];
  for (const m of html.matchAll(/<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)) {
    let j; try { j = JSON.parse(m[1]); } catch { continue; }
    const visita = (n) => {
      if (Array.isArray(n)) return n.forEach(visita);
      if (!n || typeof n !== 'object') return;
      if (n['@type'] === 'Event' || (Array.isArray(n['@type']) && n['@type'].includes('Event'))) out.push(n);
      for (const v of Object.values(n)) if (v && typeof v === 'object') visita(v);
    };
    visita(j);
  }
  return out;
}
const CATEGORIE = [
  ['bambini', /bambin|famigli|kids|baby|favol|marionett/], ['teatro', /teatro|spettacolo teatrale|commedia|musical|cabaret|stand.?up|monologo/],
  ['mostra', /mostra|esposizione|vernissage|fotograf/], ['sagra', /sagra|degustazion|food|vino|birra|street food/], ['mercatino', /mercatin|market|fiera/],
  ['conferenza', /conferenza|workshop|corso|seminar|talk|presentazione|incontro|masterclass/], ['sport', /corsa|maratona|torneo|trekking|camminata|yoga|calcio|basket/],
  ['concerto', /concert|live|dj set|dj|festival|party|serata|music|jazz|rock|opera|orchestra|capodanno|club|aperitivo/],
];
const categoria = (t, d) => { const s = norm(t + ' ' + d); for (const [c, re] of CATEGORIE) if (re.test(s)) return c; return null; };
const giorno = (s) => /^\d{4}-\d{2}-\d{2}/.test(String(s ?? '')) ? String(s).slice(0, 10) : null;
const ora = (s) => (/T(\d{2}:\d{2})/.exec(String(s ?? '')) ?? [])[1];

export function aBlocco(e, c, prov, sito) {
  const titolo = String(e.name ?? '').replace(/\s+/g, ' ').trim();
  const inizio = giorno(e.startDate); if (!titolo || !inizio || inizio < OGGI) return null;
  if (e.eventAttendanceMode && !/Offline|Mixed/i.test(e.eventAttendanceMode)) return null; // solo eventi in un luogo fisico
  if (/cancel|postpone/i.test(String(e.eventStatus ?? ''))) return null;
  const luogo = e.location?.name ? String(e.location.name).trim() : '';
  const ind = e.location?.address ?? {};
  if (!luogo || norm(ind.addressLocality) !== norm(c.nome)) return null; // il luogo deve essere in questo comune
  // Esperienze turistiche, trasferimenti e corsi ripetuti ogni giorno non sono eventi del territorio.
  if (/food tour|audio tour|walking tour|guided tour|pullman|transfer|navetta|foodies|sips and bites|hidden flavors|must.see|cooking class|escape room/i.test(titolo) || titolo.length > 110) return null;
  const cat = categoria(titolo, e.description ?? ''); if (!cat) return null;
  const hh = ora(e.startDate), ff = giorno(e.endDate);
  const quando = hh ? ` alle ${hh}` : '';
  const descr = `${titolo}: appuntamento in programma il ${inizio.split('-').reverse().join('/')}${quando} presso ${luogo} a ${c.nome}. Informazioni, orari aggiornati e biglietti sulla pagina dell'evento su ${sito.nome}.`;
  return [
    `titolo: ${titolo}`, `categoria: ${cat}`, `comune: ${c.nome}`, `provincia: ${prov.sigla}`, `luogo: ${luogo}`,
    `indirizzo: ${[ind.streetAddress, ind.postalCode].filter(Boolean).join(', ')}`,
    `inizio: ${inizio}${hh ? ' ' + hh : ''}`, ...(ff && ff > inizio ? [`fine: ${ff}`] : []),
    `descrizione: ${descr}`, `prezzo: non indicato`, `organizzatore: `, `fonte_url: ${String(e.url ?? '').split('?')[0]}`, `fonte_nome: ${sito.nome}`, `fonte_tipo: aggregatore`,
    ...(e.location?.geo?.latitude ? [`lat: ${e.location.geo.latitude}`, `lon: ${e.location.geo.longitude}`] : []),
  ].join('\n');
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const territorio = JSON.parse(readFileSync('src/data/territorio.json', 'utf8'));
  const prov = new Map(territorio.province.map((p) => [p.codiceIstat, p]));
  const abitanti = existsSync('ricerca/comuni-abitanti.json') ? JSON.parse(readFileSync('ricerca/comuni-abitanti.json', 'utf8')) : {};
  const fStato = 'ricerca/biglietterie-stato.json';
  const stato = existsSync(fStato) ? JSON.parse(readFileSync(fStato, 'utf8')) : {};
  const giorniDa = (d) => (Date.now() - new Date(d || '2000-01-01').getTime()) / 864e5;
  const dovuto = (c, s) => { const x = stato[`${s.nome}|${c.codiceIstat}`]; return !x || giorniDa(x.ultima) >= (x.esito === 'assente' ? 30 : 2); };
  const blocchi = []; const righe = []; let fatti = 0;
  for (const sito of SITI) {
    const coda = territorio.comuni.filter((c) => (solo ? solo.has(c.codiceIstat) : (abitanti[c.codiceIstat] ?? 0) >= 10000 && dovuto(c, sito)))
      .sort((a, b) => Number(!!stato[`${sito.nome}|${a.codiceIstat}`]) - Number(!!stato[`${sito.nome}|${b.codiceIstat}`]) || (abitanti[b.codiceIstat] ?? 0) - (abitanti[a.codiceIstat] ?? 0)).slice(0, quanti);
    for (const c of coda) {
      const p = prov.get(c.provincia), url = sito.url(c), k = `${sito.nome}|${c.codiceIstat}`;
      if (!(await consentito(url))) { righe.push(`vietato da robots.txt: ${url}`); stato[k] = { ultima: OGGI, esito: 'vietato' }; continue; }
      try {
        const r = await fetch(url, { headers: { 'User-Agent': UA, 'Accept-Language': 'it' }, signal: AbortSignal.timeout(25000) });
        if (r.status === 404) { stato[k] = { ultima: OGGI, esito: 'assente' }; continue; }
        if (!r.ok) { righe.push(`${c.nome}: HTTP ${r.status}`); if (r.status === 429 || r.status === 403) { righe.push('Il sito chiede di rallentare: mi fermo.'); break; } continue; }
        const tutti = eventiDaHtml(await r.text()), buoni = [];
        for (const e of tutti) { const b = aBlocco(e, c, p, sito); if (b) buoni.push(b); }
        blocchi.push(...buoni); fatti++;
        stato[k] = { ultima: OGGI, esito: 'ok', letti: tutti.length, utili: buoni.length };
        righe.push(`${c.nome}: ${tutti.length} eventi nella pagina, ${buoni.length} utili`);
      } catch (e) { righe.push(`${c.nome}: errore ${String(e.message).slice(0, 60)}`); }
      await pausa(2500);
    }
  }
  console.log(righe.join('\n'));
  console.log(`Biglietterie: ${fatti} pagine lette, ${blocchi.length} eventi candidati.`);
  if (!prova) writeFileSync(fStato, JSON.stringify(stato, null, 1));
  if (blocchi.length) {
    mkdirSync('ricerca/consegne', { recursive: true });
    const f = `ricerca/consegne/auto-biglietterie-${new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '')}.txt`;
    writeFileSync(f, blocchi.join('\n\n') + '\n');
    const r = spawnSync('node', ['scripts/importa-consegna.mjs', ...(prova ? ['--prova'] : []), f], { stdio: 'inherit' });
    if (prova) spawnSync('rm', ['-f', f]);
    if (r.status) process.exitCode = r.status;
  }
}
