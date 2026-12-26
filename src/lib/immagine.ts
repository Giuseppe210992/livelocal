// Immagine per ogni evento (1200x630): serve per l'anteprima su WhatsApp e social e per i risultati di Google.
// Si disegna in fase di costruzione con satori (testo -> SVG) e resvg (SVG -> PNG). Font: Inter (licenza OFL).
import { existsSync, mkdirSync, readFileSync, utimesSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import type { Evento } from './eventi';
import { quandoEsteso, maiuscola } from './date';
import { SITE_URL } from './sito';

const cartellaFont = join(process.cwd(), 'node_modules', '@fontsource', 'inter', 'files');
const font = (peso: 400 | 700 | 800) => readFileSync(join(cartellaFont, `inter-latin-${peso}-normal.woff`));
let caricati: { name: string; data: Buffer; weight: 400 | 700 | 800; style: 'normal' }[] | null = null;
const fonts = () => (caricati ??= ([400, 700, 800] as const).map((peso) => ({ name: 'Inter', data: font(peso), weight: peso, style: 'normal' as const })));

const el = (type: string, style: Record<string, unknown>, children?: unknown) => ({ type, props: { style, children } });

export async function immagineEvento(e: Evento): Promise<Buffer> {
  const titolo = e.titolo;
  const grandezza = titolo.length > 70 ? 50 : titolo.length > 45 ? 60 : 72;
  const luogo = [e.luogo, e.frazioneDati?.nome, `${e.comuneDati.nome} (${e.provinciaDati.sigla})`].filter((v, i, a) => v && a.indexOf(v) === i).join(', ');
  const dominio = SITE_URL.replace(/^https?:\/\//, '');

  const albero = el('div', { width: '1200px', height: '630px', display: 'flex', flexDirection: 'column', background: '#faf7f2', color: '#1b2430', fontFamily: 'Inter' }, [
    el('div', { display: 'flex', flexDirection: 'column', flex: 1, padding: '56px 72px 24px 72px' }, [
      el('div', { display: 'flex', fontSize: 28, fontWeight: 800, color: '#c85d1e', letterSpacing: 2, textTransform: 'uppercase' }, e.categoriaDati.nome + (e.etichettaStato ? `  ·  ${e.etichettaStato}` : '')),
      el('div', { display: 'flex', flex: 1, alignItems: 'center' }, el('div', { display: 'flex', fontSize: grandezza, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1, lineClamp: 3 }, titolo)),
      el('div', { display: 'flex', fontSize: 34, fontWeight: 700, color: '#0b5e8a' }, maiuscola(quandoEsteso(e.inizio, e.fine))),
      el('div', { display: 'flex', fontSize: 30, fontWeight: 400, color: '#5a6472', marginTop: 8, lineClamp: 2 }, luogo),
    ]),
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#0b5e8a', color: '#ffffff', padding: '0 72px', height: 84 }, [
      el('div', { display: 'flex', fontSize: 36, fontWeight: 800 }, [el('span', {}, 'Live'), el('span', { color: '#ffd2b3' }, 'Local')]),
      el('div', { display: 'flex', fontSize: 26, fontWeight: 400 }, dominio),
    ]),
  ]);

  return disegna(albero);
}

// Disegnare un'immagine costa circa 50 millesimi di secondo e sono migliaia: era l'80% del tempo di costruzione del sito (26/12/2026).
// - CACHE_IMMAGINI=<cartella>: le immagini già fatte si riprendono da lì (il nome dipende dal contenuto: se l'evento cambia, si ridisegna);
// - SENZA_IMMAGINI=1: nei giri di ricerca, dove il sito si costruisce solo per controllarlo, si salta il disegno.
const CARTELLA = process.env.CACHE_IMMAGINI ?? '';
const SENZA = process.env.SENZA_IMMAGINI === '1';
const VUOTA = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64');
if (CARTELLA) mkdirSync(CARTELLA, { recursive: true });

async function disegna(albero: unknown): Promise<Buffer> {
  if (SENZA) return VUOTA;
  if (!CARTELLA) return disegnaDavvero(albero);
  const file = join(CARTELLA, `${createHash('sha1').update(JSON.stringify(albero)).digest('hex')}.png`);
  if (existsSync(file)) { const ora = new Date(); utimesSync(file, ora, ora); return readFileSync(file); }
  const png = await disegnaDavvero(albero);
  writeFileSync(file, png);
  return png;
}

async function disegnaDavvero(albero: unknown): Promise<Buffer> {
  const svg = await satori(albero as never, { width: 1200, height: 630, fonts: fonts() });
  return new Resvg(svg, { fitTo: { mode: 'width', value: 1200 } }).render().asPng();
}

/** Anteprima di una pagina di elenco («Eventi a Napoli», «Capodanno 2027»): fondo blu, per distinguerla da quella di un singolo evento. */
export async function immaginePagina(a: { sopra: string; titolo: string; sotto: string }): Promise<Buffer> {
  const grandezza = a.titolo.length > 40 ? 76 : a.titolo.length > 26 ? 92 : 112;
  return disegna(el('div', { width: '1200px', height: '630px', display: 'flex', flexDirection: 'column', background: '#0b5e8a', color: '#ffffff', fontFamily: 'Inter' }, [
    el('div', { display: 'flex', flexDirection: 'column', flex: 1, padding: '60px 72px 24px 72px' }, [
      el('div', { display: 'flex', fontSize: 30, fontWeight: 800, color: '#ffd2b3', letterSpacing: 2, textTransform: 'uppercase' }, a.sopra),
      el('div', { display: 'flex', flex: 1, alignItems: 'center' }, el('div', { display: 'flex', fontSize: grandezza, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, lineClamp: 3 }, a.titolo)),
      el('div', { display: 'flex', fontSize: 38, fontWeight: 700 }, maiuscola(a.sotto)),
    ]),
    el('div', { display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: '#faf7f2', color: '#0b5e8a', padding: '0 72px', height: 84 }, [
      el('div', { display: 'flex', fontSize: 36, fontWeight: 800 }, [el('span', {}, 'Live'), el('span', { color: '#c85d1e' }, 'Local')]),
      el('div', { display: 'flex', fontSize: 26, fontWeight: 400, color: '#5a6472' }, SITE_URL.replace(/^https?:\/\//, '')),
    ]),
  ]));
}
