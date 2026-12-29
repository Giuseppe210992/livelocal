// Aggiunge pagine-elenco a ricerca/fonti-automatiche.json (quelle che il robot rilegge ogni giorno).
// Righe: url | nome | ufficiale/organizzatore | dettagli=si/no | pdf=si/no | nota (la nota non si salva)
//   node scripts/aggiungi-fonti.mjs [--prova] file.txt [altri file]
import { readFileSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2), prova = args.includes('--prova');
const FILE = 'ricerca/fonti-automatiche.json', grezzo = readFileSync(FILE, 'utf8'), dati = JSON.parse(grezzo);
const chiave = (u) => { const x = new URL(u); return (x.hostname.replace(/^www\./, '') + x.pathname.replace(/\/+$/, '') + x.search).toLowerCase(); };
const escluse = new Set(Object.values(JSON.parse(readFileSync('ricerca/pagine-escluse.json', 'utf8'))).flat().map((x) => { try { return chiave(x?.url ?? x); } catch { return ''; } }));
const note = new Set(dati.fonti.map((f) => chiave(f.url)));
let ok = 0; const scarti = [];
for (const f of args.filter((a) => !a.startsWith('--'))) for (const riga of readFileSync(f, 'utf8').split('\n')) {
  if (!riga.trim() || /^\s*#/.test(riga)) continue;
  const [url, nome, tipo, ...altro] = riga.split('|').map((x) => x.trim()), opz = altro.join(' ').toLowerCase();
  let k; try { k = chiave(url); } catch { scarti.push(`indirizzo non valido: ${riga.slice(0, 80)}`); continue; }
  if (!/^https?:/.test(url) || !nome) { scarti.push(`riga incompleta: ${riga.slice(0, 80)}`); continue; }
  if (/(^|\.)(facebook|instagram|tiktok|google|eventbrite|ticketone|youtube)\./i.test(new URL(url).hostname)) { scarti.push(`sito non ammesso: ${url}`); continue; }
  if (escluse.has(k)) { scarti.push(`esclusa: ${url}`); continue; }
  if (note.has(k)) { scarti.push(`già presente: ${url}`); continue; }
  note.add(k); ok++;
  dati.fonti.push({ url, nome: nome.slice(0, 80), tipo: ['ufficiale', 'organizzatore', 'stampa', 'aggregatore'].find((t) => new RegExp(t, 'i').test(tipo ?? '')) ?? 'organizzatore', dettagli: /dettagli\s*=\s*s[iì]/.test(opz), ...(/pdf\s*=\s*s[iì]/.test(opz) ? { pdf: true } : {}) });
}
if (scarti.length) console.log(scarti.map((s) => '  ' + s).join('\n'));
console.log(`${ok} fonti nuove, ${scarti.length} saltate, in tutto ${dati.fonti.length}${prova ? ' (prova: niente scritto)' : ''}.`);
if (!prova && ok) writeFileSync(FILE, JSON.stringify(dati, null, /^\{\n "/.test(grezzo) ? 1 : 2) + (grezzo.endsWith('\n') ? '\n' : ''));
