// Permette di «installare» il sito sul telefono (Chrome: menu → Aggiungi a schermata Home) con la sua icona e le scorciatoie.
import type { APIRoute } from 'astro';
import { SITO, href } from '../lib/sito';

export const GET: APIRoute = () => new Response(JSON.stringify({
  name: `${SITO.nome} · ${SITO.slogan}`, short_name: SITO.nome, description: SITO.descrizione, lang: 'it', id: href('/'),
  start_url: href('/'), scope: href('/'), display: 'standalone', background_color: '#faf7f2', theme_color: '#0b5e8a', categories: ['events', 'travel', 'entertainment'],
  icons: [
    { src: href('/icone/icona-192.png'), sizes: '192x192', type: 'image/png' },
    { src: href('/icone/icona-512.png'), sizes: '512x512', type: 'image/png' },
    { src: href('/icone/icona-piena-512.png'), sizes: '512x512', type: 'image/png', purpose: 'maskable' },
  ],
  shortcuts: [
    { name: 'Eventi di oggi', url: href('/?quando=oggi') },
    { name: 'Questo weekend', url: href('/?quando=weekend') },
    { name: 'Mappa degli eventi', url: href('/mappa/') },
    { name: 'I miei preferiti', url: href('/preferiti/') },
  ],
}), { headers: { 'Content-Type': 'application/manifest+json; charset=utf-8' } });
