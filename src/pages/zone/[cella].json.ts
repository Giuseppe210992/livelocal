// Eventi dei prossimi 30 giorni divisi in riquadri di un grado di latitudine e longitudine: li usa il riquadro da incorporare
// (/incorpora/) per scaricare solo la zona che serve (pochi KB) invece di tutta l'Italia.
// Riga: [percorso, titolo, inizio, fine, luogo, comune, sigla, lat, lon, gratuito]. Mai contatti privati.
import type { APIRoute } from 'astro';
import { prossimi } from '../../lib/eventi';
import { comuni } from '../../lib/luoghi';

const cella = (lat: number, lon: number) => `${Math.floor(lat)}_${Math.floor(lon)}`;
const limite = Date.now() + 30 * 86400000;
const perCella = new Map<string, unknown[]>();
// Tutte le celle con almeno un comune (e quelle accanto) esistono anche se vuote: così il riquadro non trova mai un file mancante.
for (const c of comuni) for (const a of [-1, 0, 1]) for (const b of [-1, 0, 1]) { const k = cella(c.lat + a, c.lon + b); if (!perCella.has(k)) perCella.set(k, []); }
for (const e of prossimi()) {
  if (e.inizioIstante.getTime() > limite || e.stato === 'annullato') continue;
  const k = cella(e.lat, e.lon);
  if (!perCella.has(k)) perCella.set(k, []);
  perCella.get(k)!.push([e.percorso, e.titolo, e.inizio, e.fine ?? '', e.luogo, e.comuneDati.nome, e.provinciaDati.sigla, Number(e.lat.toFixed(4)), Number(e.lon.toFixed(4)), e.prezzo.tipo === 'gratuito' ? 1 : 0]);
}
export const getStaticPaths = () => [...perCella].map(([k, e]) => ({ params: { cella: k }, props: { e } }));
export const GET: APIRoute = ({ props }) => new Response(JSON.stringify({ e: (props as { e: unknown[] }).e }), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
