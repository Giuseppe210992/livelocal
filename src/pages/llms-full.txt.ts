// llms-full.txt: come llms.txt, con tutti i comuni e tutti gli eventi in programma (vedi src/lib/llms.ts).
import type { APIRoute } from 'astro';
import { testata, comuniPrincipali, elencoEventi } from '../lib/llms';

export const GET: APIRoute = () => new Response(
  [...testata(), '## Comuni con eventi in programma', '', ...comuniPrincipali(Infinity), '', '## Prossimi eventi', '', ...elencoEventi(), ''].join('\n'),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
