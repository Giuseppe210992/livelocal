// «Eventi vicini»: i prossimi eventi nelle vicinanze, per la pagina di un evento.
// L'elenco dei prossimi eventi e la griglia di ricerca si costruiscono una volta sola per tutta la compilazione.
import { prossimi } from './eventi';
import type { Evento } from './eventi';
import { distanzaKm } from './luoghi';

const CELLA = 0.25; // gradi (circa 25 km)
let griglia: Map<string, Evento[]> | null = null;

function costruisci(): Map<string, Evento[]> {
  const g = new Map<string, Evento[]>();
  for (const e of prossimi()) {
    const k = `${Math.floor(e.lat / CELLA)}:${Math.floor(e.lon / CELLA)}`;
    const v = g.get(k);
    if (v) v.push(e); else g.set(k, [e]);
  }
  return g;
}

/** Fino a `n` prossimi eventi entro `raggioKm`, i più vicini per primi, escluso l'evento stesso e quelli già mostrati. */
export const eventiVicini = (e: Evento, escludi: Set<string>, n = 4, raggioKm = 20) => eventiIntorno(e, new Set([...escludi, e.slug]), n, raggioKm);

/** Come sopra, ma intorno a un punto qualsiasi (un paese, una frazione). */
export function eventiIntorno(e: { lat: number; lon: number }, escludi: Set<string>, n: number, raggioKm: number): { evento: Evento; km: number }[] {
  griglia ??= costruisci();
  const ci = Math.floor(e.lat / CELLA), cj = Math.floor(e.lon / CELLA);
  const trovati: { evento: Evento; km: number }[] = [];
  const titoli = new Set<string>();
  for (let i = ci - 1; i <= ci + 1; i++) {
    for (let j = cj - 1; j <= cj + 1; j++) {
      for (const x of griglia.get(`${i}:${j}`) ?? []) {
        if (escludi.has(x.slug)) continue;
        const km = distanzaKm(e.lat, e.lon, x.lat, x.lon);
        if (km <= raggioKm) trovati.push({ evento: x, km });
      }
    }
  }
  trovati.sort((a, b) => a.km - b.km || a.evento.inizio.localeCompare(b.evento.inizio));
  // niente doppioni di titolo (la stessa rassegna in più giorni)
  return trovati.filter(({ evento }) => !titoli.has(evento.titolo) && !!titoli.add(evento.titolo)).slice(0, n);
}
