// Rapporto giornaliero di LiveLocal, senza Claude: quanti eventi, cosa è entrato nelle ultime 24 ore, posizioni esatte,
// Action fallite e scadenze vicine. Lo usa l'Action «Rapporto giornaliero» (rapporto.yml), che lo pubblica come commento
// su un avviso GitHub (arriva per email a Giuseppe) e apre un avviso a parte quando una scadenza è a meno di 14 giorni.
// Uso: node scripts/rapporto.mjs   → scrive rapporto.md e scadenze-vicine.json
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs';

const oggi = new Date();
const giorno = (d) => d.toISOString().slice(0, 10);
const ieri = new Date(oggi.getTime() - 864e5);
const ev = JSON.parse(readFileSync('src/data/eventi.json', 'utf8'));
const lista = Array.isArray(ev) ? ev : ev.eventi;
const pubblicati = lista.filter((e) => e.stato === 'pubblicato');
const inProgramma = pubblicati.filter((e) => (e.fine || e.inizio).slice(0, 10) >= giorno(oggi));
const territorio = JSON.parse(readFileSync('src/data/territorio.json', 'utf8'));
const provDi = new Map(territorio.comuni.map((c) => [c.codiceIstat, c.provincia]));
const province = new Set(inProgramma.map((e) => provDi.get(e.comune)).filter(Boolean));

// Posizioni esatte: dal file della geocodifica (Nominatim) più quelle già esatte nei dati.
const geo = existsSync('ricerca/geocodifica.json') ? JSON.parse(readFileSync('ricerca/geocodifica.json', 'utf8')).luoghi ?? {} : {};
const n = (t) => (t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const esatte = inProgramma.filter((e) => !e.coordinateApprossimate || geo[`${n(e.luogo)}|${n(e.indirizzo)}|${e.comune}`]).length;

// Eventi entrati nelle ultime 24 ore: dai resoconti delle importazioni automatiche.
let letti = 0, validi = 0, scartati = 0, giri = 0;
const dir = 'ricerca/consegne/importate';
for (const f of existsSync(dir) ? readdirSync(dir) : []) {
  const m = f.match(/(\d{4}-\d{2}-\d{2})/);
  if (!m || !f.endsWith('-esito.txt') || m[1] < giorno(ieri)) continue;
  const t = readFileSync(`${dir}/${f}`, 'utf8').match(/(\d+) eventi letti, (\d+) validi, (\d+) scartati/);
  if (t) { giri++; letti += +t[1]; validi += +t[2]; scartati += +t[3]; }
}

// Action fallite nelle ultime 24 ore (serve GITHUB_TOKEN e GITHUB_REPOSITORY, presenti nelle Action).
let fallite = [];
if (process.env.GITHUB_TOKEN && process.env.GITHUB_REPOSITORY) {
  try {
    const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions/runs?per_page=100&created=>=${ieri.toISOString()}`, { headers: { Authorization: `Bearer ${process.env.GITHUB_TOKEN}`, Accept: 'application/vnd.github+json' } });
    const j = await r.json();
    const conta = new Map();
    for (const w of j.workflow_runs ?? []) if (w.conclusion === 'failure') conta.set(w.name, (conta.get(w.name) ?? 0) + 1);
    fallite = [...conta.entries()];
  } catch (err) { fallite = [[`(non riesco a leggere le Action: ${err.message})`, 0]]; }
}

// Scadenze.
const scad = existsSync('ricerca/scadenze.json') ? JSON.parse(readFileSync('ricerca/scadenze.json', 'utf8')).scadenze ?? [] : [];
const conGiorni = scad.map((s) => ({ ...s, giorni: Math.ceil((Date.parse(s.data) - oggi.getTime()) / 864e5) }));
const vicine = conGiorni.filter((s) => s.giorni <= 14);
writeFileSync('scadenze-vicine.json', JSON.stringify(vicine));

const pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
const righe = [
  `## Rapporto del ${oggi.toLocaleDateString('it-IT', { timeZone: 'Europe/Rome', day: 'numeric', month: 'long', year: 'numeric' })}`,
  '',
  `- **Eventi in programma:** ${inProgramma.length.toLocaleString('it-IT')} (pubblicati in tutto: ${pubblicati.length.toLocaleString('it-IT')})`,
  `- **Province con eventi in programma:** ${province.size} su ${territorio.province.length}`,
  `- **Ultime 24 ore:** ${giri} giri automatici, ${letti.toLocaleString('it-IT')} eventi letti, **${validi.toLocaleString('it-IT')} nuovi**, ${scartati.toLocaleString('it-IT')} scartati (soprattutto doppioni)`,
  `- **Posizione esatta:** ${pct(esatte, inProgramma.length)}% degli eventi in programma`,
  `- **Action fallite nelle ultime 24 ore:** ${fallite.length ? fallite.map(([k, v]) => `${k}${v ? ` (${v})` : ''}`).join(', ') : 'nessuna'}`,
  '',
  '**Scadenze**',
  ...conGiorni.map((s) => `- ${s.giorni <= 14 ? '⚠️ ' : ''}${s.nome}: ${s.data} (${s.giorni >= 0 ? `tra ${s.giorni} giorni` : 'SCADUTA'})`),
  '',
  ...(existsSync('ricerca/search-console.md') ? readFileSync('ricerca/search-console.md','utf8').split('\n') : []),
  '_Generato automaticamente da scripts/rapporto.mjs. Se un numero ti sembra strano, apri Actions su GitHub._',
];
writeFileSync('rapporto.md', righe.join('\n') + '\n');
console.log(righe.join('\n'));
