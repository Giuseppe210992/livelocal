// Immagini di anteprima delle pagine di elenco (vedi src/lib/anteprime.ts).
import type { APIRoute } from 'astro';
import { ANTEPRIME } from '../../lib/anteprime';
import type { Anteprima } from '../../lib/anteprime';
import { immaginePagina } from '../../lib/immagine';

export function getStaticPaths() {
  return [...ANTEPRIME].map(([percorso, a]) => ({ params: { pagina: percorso.replace(/^\/|\/$/g, '') }, props: { a } }));
}
export const GET: APIRoute = async ({ props }) =>
  new Response(await immaginePagina((props as { a: Anteprima }).a), { headers: { 'Content-Type': 'image/png' } });
