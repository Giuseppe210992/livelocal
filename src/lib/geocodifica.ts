// Coordinate esatte dei luoghi degli eventi, trovate cercando l'indirizzo (o il nome del luogo) con Nominatim / OpenStreetMap.
// Il file ricerca/geocodifica.json lo riempie scripts/geocodifica.mjs (Action «Geocodifica i luoghi degli eventi»), non si modifica a mano.
// © contributori di OpenStreetMap, ODbL.
import { readFileSync, existsSync } from 'node:fs';

/** Chiave del luogo: nome, indirizzo e comune senza accenti né punteggiatura. Deve restare uguale a quella di scripts/geocodifica.mjs. */
export const chiaveLuogo = (luogo: string | null | undefined, indirizzo: string | null | undefined, comune: string): string => {
  const n = (t: string | null | undefined) => (t ?? '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
  return `${n(luogo)}|${n(indirizzo)}|${comune}`;
};

interface Voce { lat: number; lon: number }
function carica(): Record<string, Voce | null> {
  const file = 'ricerca/geocodifica.json';
  return existsSync(file) ? (JSON.parse(readFileSync(file, 'utf8')).luoghi ?? {}) : {};
}
const cache = carica();

/** Coordinate già trovate per questo luogo, oppure null. */
export function cercaGeocodificata(luogo: string | null | undefined, indirizzo: string | null | undefined, comune: string): { lat: number; lon: number } | null {
  const v = cache[chiaveLuogo(luogo, indirizzo, comune)];
  return v ? { lat: v.lat, lon: v.lon } : null;
}
