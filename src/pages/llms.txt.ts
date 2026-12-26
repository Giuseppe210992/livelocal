// llms.txt: spiega agli assistenti AI cosa c'è nel sito e dove sono i dati (versione breve, vedi src/lib/llms.ts).
import type { APIRoute } from 'astro';
import { testata, comuniPrincipali } from '../lib/llms';

export const GET: APIRoute = () => new Response(
  [...testata(), '## Comuni con più eventi in programma', '', ...comuniPrincipali(150), ''].join('\n'),
  { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
);
