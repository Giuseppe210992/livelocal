// Rinnova da solo il token lungo di Meta (META_TOKEN) quando mancano meno di 25 giorni alla scadenza.
// Usa il «segreto dell'app» (META_APP_ID + META_APP_SECRET) per scambiare il token attuale con uno nuovo (fb_exchange_token).
// Il nuovo token viene scritto in un file (non nei log) e l'Action lo salva nel segreto META_TOKEN; la data va in ricerca/scadenze.json.
// Esce con errore (GitHub manda un'email) se qualcosa non torna. Guida: docs/rinnovo-token-meta.md
import { readFileSync, writeFileSync, appendFileSync } from 'node:fs';

const { META_TOKEN: vecchio, META_APP_ID: id, META_APP_SECRET: segreto, FORZA } = process.env;
const G = 'https://graph.facebook.com/v21.0';
const uscita = (m, codice = 0) => { console.log(m); if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, m + '\n'); process.exit(codice); };
if (!vecchio || !id || !segreto) uscita('Mancano META_TOKEN, META_APP_ID o META_APP_SECRET tra i segreti: il rinnovo automatico non è attivo (vedi docs/rinnovo-token-meta.md).');

const ispeziona = async (t) => {
  const r = await (await fetch(`${G}/debug_token?input_token=${encodeURIComponent(t)}&access_token=${id}|${segreto}`)).json();
  if (r.error) throw new Error('debug_token: ' + r.error.message);
  return r.data;
};
const giorni = (ts) => (ts === 0 ? Infinity : (ts * 1000 - Date.now()) / 864e5);
try {
  const d = await ispeziona(vecchio);
  if (!d.is_valid) uscita('Il token attuale NON è più valido: va rifatto a mano (docs/collegamento-facebook-instagram.md, «Rinnovo»).', 1);
  const g = giorni(d.expires_at);
  console.log(`Il token attuale scade tra ${g === Infinity ? 'mai' : Math.round(g) + ' giorni'}.`);
  if (g > 25 && !FORZA) uscita(`Token ancora valido per ${Math.round(g)} giorni: niente da fare.`);
  const r = await (await fetch(`${G}/oauth/access_token?grant_type=fb_exchange_token&client_id=${id}&client_secret=${segreto}&fb_exchange_token=${encodeURIComponent(vecchio)}`)).json();
  if (!r.access_token) throw new Error('scambio rifiutato: ' + (r.error?.message ?? JSON.stringify(r)).slice(0, 200));
  const n = await ispeziona(r.access_token);
  const gn = giorni(n.expires_at);
  if (!n.is_valid || !(gn > g + 5)) throw new Error(`il token nuovo non dura più del vecchio (${Math.round(gn)} contro ${Math.round(g)} giorni): non lo salvo`);
  const data = new Date(n.expires_at * 1000).toISOString().slice(0, 10);
  writeFileSync('.token-nuovo', r.access_token);
  const f = 'ricerca/scadenze.json';
  const s = JSON.parse(readFileSync(f, 'utf8'));
  const voce = s.scadenze.find((x) => /META_TOKEN/.test(x.nome));
  if (voce) voce.data = data;
  writeFileSync(f, JSON.stringify(s, null, 2) + '\n');
  appendFileSync(process.env.GITHUB_OUTPUT ?? '/dev/null', `scade=${data}\n`);
  uscita(`Token nuovo pronto: scade il ${data} (tra ${Math.round(gn)} giorni).`);
} catch (e) { uscita('Rinnovo non riuscito: ' + e.message + ' — va rifatto a mano (docs/collegamento-facebook-instagram.md).', 1); }
