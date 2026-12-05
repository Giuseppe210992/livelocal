// Pulsante «cuore» (salva tra i preferiti): HTML per le schede disegnate da JavaScript.
// Il comportamento (salvare, mostrare lo stato) sta in interazioni.ts; qui c'è solo il codice del pulsante.
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] as string));

export const ICONA_CUORE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.4-9.3C1.3 8 3.1 4.9 6.3 4.9c2 0 3.2 1.1 3.7 2.2.5-1.1 1.7-2.2 3.7-2.2 3.2 0 5 3.1 3.7 6.3-1.9 4.7-9.4 9.3-9.4 9.3Z"/></svg>';

/** chiave = indirizzo della pagina dell'evento (con la base del sito), titolo = nome dell'evento. */
export function cuore(chiave: string, titolo: string): string {
  return `<button type="button" class="cuore" data-preferito="${esc(chiave)}" data-titolo="${esc(titolo)}" aria-pressed="false" aria-label="Salva tra i preferiti: ${esc(titolo)}">${ICONA_CUORE}</button>`;
}
