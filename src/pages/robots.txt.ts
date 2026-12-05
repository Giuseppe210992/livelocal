// robots.txt: il sito è aperto a motori di ricerca e assistenti AI.
import type { APIRoute } from 'astro';
import { urlAssoluto } from '../lib/sito';

// I calendari dei singoli eventi (.ics) non sono pagine: Google li contava come «non indicizzate».
// Il file generale /eventi.ics resta consentito. Una regola più lunga di «Allow: /» prevale.
const NO_ICS = 'Disallow: /evento/*/evento.ics$';

const ROBOT = ['Googlebot', 'Bingbot', 'GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'PerplexityBot', 'Google-Extended', 'Applebot'];

export const GET: APIRoute = () => {
  const corpo = [
    '# LiveLocal: calendario pubblico degli eventi. Lettura consentita a tutti.',
    ...ROBOT.flatMap((r) => [`User-agent: ${r}`, 'Allow: /', NO_ICS, '']),
    'User-agent: *',
    'Allow: /',
    NO_ICS,
    '',
    `Sitemap: ${urlAssoluto('/sitemap.xml')}`,
    '',
  ].join('\n');
  return new Response(corpo, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
