// Controllo contro le date «scivolate»: negli elenchi (calendari, programmi di teatri) il modello a volte dà a un evento la data
// di quello accanto. La citazione esiste davvero nella pagina, quindi il controllo delle citazioni non se ne accorge (26/12/2026:
// calendario di Bologna e Teatro Manzoni, con agnes-2.5-flash e anche con agnes-3.0-flash).
// Come funziona: si guarda da che parte del titolo la pagina scrive le date (prima o dopo). Se quasi tutti gli eventi della pagina
// hanno la data dalla stessa parte, chi ce l'ha solo dall'altra ha preso la data del vicino e si scarta. Se la pagina non ha una
// disposizione chiara, o gli eventi sono pochi, non si scarta niente.
const MESI = ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'];
const LUNGHI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const pulisci = (s) => ' ' + String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
const RE_DATA = new RegExp(`(?<= )(\\d{1,2}) (${LUNGHI.join('|')}|sett|${MESI.join('|')})(?= )(?: 20\\d\\d(?= ))?`, 'g');

/** Gruppi di date vicine («dal 21 dic 2026 al 6 gen 2027» è un gruppo solo). */
function gruppi(t) {
  const out = [];
  for (const m of t.matchAll(RE_DATA)) {
    const d = { da: m.index, a: m.index + m[0].length };
    const u = out.at(-1);
    if (u && d.da - u.a <= 12) u.a = d.a; else out.push(d);
  }
  return out.map((g) => ({ ...g, testo: ' ' + t.slice(Math.max(0, g.da - 8), g.a) + ' ' })); // 8 caratteri prima: «1-15 dicembre»
}
function contiene(gruppo, iso) {
  if (!gruppo) return false;
  const [, mese, giorno] = iso.match(/^\d{4}-(\d{2})-(\d{2})/) ?? [];
  if (!mese) return false;
  return new RegExp(` 0?${Number(giorno)} `).test(gruppo.testo) && gruppo.testo.includes(` ${MESI[Number(mese) - 1]}`);
}

/** Eventi (con titolo, inizio, fonte_url) che hanno preso la data di un altro. testoDi(url) restituisce il testo della pagina. */
export function dateScivolate(eventi, testoDi) {
  const fuori = new Set();
  const perPagina = Map.groupBy(eventi, (e) => String(e.fonte_url ?? ''));
  for (const [url, lista] of perPagina) {
    const testo = testoDi(url);
    if (!testo || lista.length < 4) continue;
    const t = pulisci(testo), date = gruppi(t);
    const soloPrima = [], soloDopo = [];
    for (const e of lista) {
      const titolo = pulisci(e.titolo);
      if (titolo.length < 6) continue;
      let prima = false, dopo = false;
      for (let i = t.indexOf(titolo); i >= 0; i = t.indexOf(titolo, i + 1)) {
        const fine = i + titolo.length - 1;
        prima ||= contiene(date.findLast((g) => g.a <= i + 1), String(e.inizio));
        dopo ||= contiene(date.find((g) => g.da >= fine), String(e.inizio));
      }
      if (prima && !dopo) soloPrima.push(e);
      if (dopo && !prima) soloDopo.push(e);
    }
    const [tanti, pochi] = soloPrima.length >= soloDopo.length ? [soloPrima, soloDopo] : [soloDopo, soloPrima];
    if (tanti.length >= 3 && tanti.length >= pochi.length * 2) pochi.forEach((e) => fuori.add(e));
  }
  return fuori;
}
