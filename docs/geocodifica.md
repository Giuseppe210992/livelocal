# Posizione esatta dei luoghi degli eventi

**Problema:** il 90% degli eventi (circa 14.700 su 16.300) ha solo la posizione «centro del paese», anche quando l'indirizzo o il locale sono noti.

**Soluzione:** `scripts/geocodifica.mjs` (Action `geocodifica.yml`, ogni 3 ore, 450 luoghi per giro) cerca con Nominatim (OpenStreetMap):
1. l'indirizzo, se sembra una via o una piazza;
2. altrimenti il nome del luogo con il comune.

Il risultato si accetta solo se non è un'area amministrativa (paese, quartiere), se l'indirizzo trovato nomina il comune giusto e se cade entro 25 km dal centro del comune. Gli esiti restano in `ricerca/geocodifica.json` (i fallimenti si ritentano dopo 60 giorni). Il sito li usa in `src/lib/eventi.ts` (`arricchisci`): prima OpenStreetMap per nome, poi questo file.

**Regole di Nominatim rispettate:** al massimo 1 richiesta al secondo, User-Agent che identifica l'applicazione, nessun dato personale. Non usa Claude né FreeLLMAPI.

**Prova a mano:** Actions → «Geocodifica i luoghi degli eventi» → Run workflow → «Solo prova». Da terminale: `node scripts/geocodifica.mjs --prova --max=20 --comune=059014`.

**Limite:** un indirizzo di una via lunga dà il punto della via, non il civico. Dove non si trova nulla l'evento resta «posizione indicativa».
