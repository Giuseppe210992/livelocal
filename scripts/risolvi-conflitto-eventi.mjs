// Serve alle GitHub Action di estrazione automatica (FreeLLMAPI) quando, durante il salvataggio, qualcun altro
// (la ricerca automatica, l'importazione di Claude, il controllo Instagram) ha cambiato gli stessi file nel frattempo.
//
// Durante un «git pull --rebase» fermo per conflitto, per ciascun file in conflitto:
//   - src/data/eventi.json            parte dalla versione online e aggiunge solo gli eventi di QUESTO giro
//                                     (inseritoDa = consegna) che non ci sono già. «Di questo giro» = assenti anche dalla versione
//                                     di partenza: una scheda tolta o unita online nel frattempo NON deve tornare (26/12/2026);
//   - ricerca/comuni-progresso.json   unisce i comuni: vale la versione più recente per ogni comune;
//   - ricerca/automazione-stato.json  unisce le fonti: vale la nostra riga per le fonti lavorate in questo giro.
// Poi il rebase può continuare. Non perde mai dati altrui e non duplica i nostri.
// Se ci sono conflitti su altri file, esce con errore (la Action ferma il rebase e riprova).

import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const sh = (c) => execSync(c, { encoding: 'utf8', maxBuffer: 300 * 1024 * 1024 });
const leggi = (stadio, f) => JSON.parse(sh(`git show :${stadio}:${f}`)); // 1 = versione di partenza, 2 = versione online («ours» nel rebase), 3 = la nostra
const scrivi = (f, o, sp = 2) => writeFileSync(f, JSON.stringify(o, null, sp) + '\n');

const risolutori = {
  'src/data/eventi.json': (f) => {
    const online = leggi(2, f), nostra = leggi(3, f);
    const slug = new Set(online.map((e) => e.slug));
    const chiavi = new Set(online.map((e) => `${e.titolo}|${e.inizio}`));
    let partenza = [];
    try { partenza = leggi(1, f); } catch { /* senza versione di partenza: si ragiona solo su quella online */ }
    const prima = new Set(partenza.map((e) => e.slug));
    const nuovi = nostra.filter((e) => e.inseritoDa === 'consegna' && !prima.has(e.slug) && !slug.has(e.slug) && !chiavi.has(`${e.titolo}|${e.inizio}`));
    scrivi(f, [...online, ...nuovi], 2);
    return `${online.length} eventi online + ${nuovi.length} nuovi`;
  },
  // Corsi: quelli online più i nostri nuovi; se lo stesso corso è cambiato da entrambe le parti vale la versione inserita più di recente.
  'src/data/corsi.json': (f) => {
    const unito = new Map(leggi(2, f).map((c) => [c.slug, c]));
    for (const c of leggi(3, f)) { const o = unito.get(c.slug); if (!o || String(c.inserito) > String(o.inserito)) unito.set(c.slug, c); }
    scrivi(f, [...unito.values()], 2);
    return `${unito.size} corsi`;
  },
  'ricerca/comuni-progresso.json': (f) => {
    const online = leggi(2, f), nostra = leggi(3, f);
    const fatti = { ...online.fatti };
    for (const [k, v] of Object.entries(nostra.fatti ?? {})) if (!fatti[k] || String(v.data) >= String(fatti[k].data)) fatti[k] = v;
    scrivi(f, { ...online, fatti }, 1);
    return `${Object.keys(fatti).length} comuni`;
  },
  'ricerca/locali.json': (f) => { writeFileSync(f, execSync(`git show :2:${f}`, { encoding: 'utf8', maxBuffer: 300 * 1024 * 1024 })); return 'versione online'; },
  'ricerca/locali-stato.json': (f) => { const online = leggi(2, f), nostra = leggi(3, f); const unito = { ...online }; for (const [k, v] of Object.entries(nostra)) if (!unito[k] || String(v.ultima) >= String(unito[k].ultima)) unito[k] = v; scrivi(f, unito, 0); return `${Object.keys(unito).length} locali`; },
  'ricerca/portali-stato.json': (f) => { const online = leggi(2, f), nostra = leggi(3, f); const unito = { ...online }; for (const [k, v] of Object.entries(nostra)) if (!unito[k] || String(v.ultima) >= String(unito[k].ultima)) unito[k] = v; scrivi(f, unito, 0); return `${Object.keys(unito).length} comuni (portali)`; },
  'ricerca/ricerca-stato.json': (f) => { const online = leggi(2, f), nostra = leggi(3, f); const unito = { ...online }; for (const [k, v] of Object.entries(nostra)) if (!unito[k] || String(v.ultima) >= String(unito[k].ultima)) unito[k] = v; scrivi(f, unito, 0); return `${Object.keys(unito).length} comuni (ricerca)`; },
  'ricerca/giornali.json': (f) => {
    const online = leggi(2, f), nostra = leggi(3, f);
    const perSito = new Map(online.giornali.map((g) => [g.sito, g]));
    for (const g of nostra.giornali ?? []) { const o = perSito.get(g.sito); if (!o || String(g.controllato ?? '') >= String(o.controllato ?? '')) perSito.set(g.sito, g); }
    scrivi(f, { ...online, elencoDel: [online.elencoDel, nostra.elencoDel].filter(Boolean).sort().pop() ?? null, giornali: [...perSito.values()] }, 0);
    return `${perSito.size} giornali`;
  },
  'src/data/luoghi-da-visitare.json': (f) => {
    const online = leggi(2, f), nostra = leggi(3, f);
    const perSlug = new Map(online.luoghi.map((l) => [l.slug, l]));
    for (const l of nostra.luoghi ?? []) { const o = perSlug.get(l.slug); if (l.inseritoDa === 'automatico' && (!o || (o.inseritoDa === 'automatico' && String(l.verificato) >= String(o.verificato)))) perSlug.set(l.slug, l); }
    const lista = [...perSlug.values()].sort((a, b) => a.slug.localeCompare(b.slug));
    writeFileSync(f, `{"_nota":${JSON.stringify(online._nota ?? '')},"luoghi":[\n${lista.map((l) => JSON.stringify(l)).join(',\n')}\n]}\n`);
    return `${lista.length} luoghi`;
  },
  'ricerca/luoghi-osm.json': (f) => { writeFileSync(f, execSync(`git show :2:${f}`, { encoding: 'utf8', maxBuffer: 300 * 1024 * 1024 })); return 'versione online'; },
  'ricerca/luoghi-europa.json': (f) => { writeFileSync(f, execSync(`git show :2:${f}`, { encoding: 'utf8', maxBuffer: 300 * 1024 * 1024 })); return 'versione online'; },
  'ricerca/luoghi-elenco.json': (f) => { writeFileSync(f, execSync(`git show :2:${f}`, { encoding: 'utf8', maxBuffer: 300 * 1024 * 1024 })); return 'versione online'; },
  'ricerca/luoghi-stato.json': (f) => { const online = leggi(2, f), nostra = leggi(3, f); const unito = { ...online }; for (const [k, v] of Object.entries(nostra)) if (!unito[k] || String(v.ultima) >= String(unito[k].ultima)) unito[k] = v; scrivi(f, unito, 0); return `${Object.keys(unito).length} luoghi`; },
  'ricerca/comuni-abitanti.json': (f) => { scrivi(f, leggi(2, f), 0); return 'versione online'; },
  'ricerca/comuni-pagine.json': (f) => {
    const online = leggi(2, f), nostra = leggi(3, f);
    scrivi(f, { ...online, ...nostra }, 0);
    return `${Object.keys({ ...online, ...nostra }).length} pagine`;
  },
  'ricerca/automazione-stato.json': (f) => {
    const online = leggi(2, f), nostra = leggi(3, f);
    scrivi(f, { ...online, fonti: { ...online.fonti, ...nostra.fonti } }, 1);
    return `${Object.keys({ ...online.fonti, ...nostra.fonti }).length} fonti`;
  },
};

const inConflitto = sh('git diff --name-only --diff-filter=U').split('\n').filter(Boolean);
const sconosciuti = inConflitto.filter((f) => !risolutori[f]);
if (sconosciuti.length) { console.error('Conflitto su file che non so unire:', sconosciuti.join(', ')); process.exit(1); }
for (const f of inConflitto) console.log(`Conflitto risolto in ${f}: ${risolutori[f](f)}`);
