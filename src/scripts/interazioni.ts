// Funzioni comuni a tutte le pagine: preferiti (cuore) e condivisione.
// Tutto resta nel telefono: i preferiti si salvano in localStorage, senza account e senza inviare nulla a nessuno.
document.documentElement.classList.add('js');

const CHIAVE = 'livelocal:preferiti';

export function leggiPreferiti(): string[] {
  try {
    const v = JSON.parse(localStorage.getItem(CHIAVE) ?? '[]');
    return Array.isArray(v) ? v.filter((x): x is string => typeof x === 'string') : [];
  } catch { return []; }
}
export function scriviPreferiti(lista: string[]): void {
  try { localStorage.setItem(CHIAVE, JSON.stringify([...new Set(lista)])); } catch { /* memoria bloccata: la pagina funziona lo stesso */ }
  aggiornaTutto();
}

/** Avviso breve in basso, letto anche dagli assistenti vocali. */
let avvisoEl: HTMLElement | null = null, avvisoTimer = 0;
export function avviso(testo: string): void {
  if (!avvisoEl) {
    avvisoEl = document.createElement('div');
    avvisoEl.className = 'avviso-breve';
    avvisoEl.setAttribute('role', 'status');
    document.body.appendChild(avvisoEl);
  }
  avvisoEl.textContent = testo;
  avvisoEl.classList.add('avviso-breve--visibile');
  clearTimeout(avvisoTimer);
  avvisoTimer = window.setTimeout(() => avvisoEl?.classList.remove('avviso-breve--visibile'), 2600);
}

function sincronizza(radice: ParentNode = document): void {
  const salvati = new Set(leggiPreferiti());
  radice.querySelectorAll<HTMLElement>('[data-preferito]').forEach((b) => {
    const on = salvati.has(b.dataset.preferito ?? '');
    b.setAttribute('aria-pressed', String(on));
    const titolo = b.dataset.titolo ?? '';
    if (b.classList.contains('cuore')) b.setAttribute('aria-label', `${on ? 'Togli dai preferiti' : 'Salva tra i preferiti'}: ${titolo}`);
    const testo = b.querySelector<HTMLElement>('[data-testo-cuore]');
    if (testo && b.dataset.testoOn && b.dataset.testoOff) testo.textContent = on ? b.dataset.testoOn : b.dataset.testoOff;
  });
}
function contatori(): void {
  const n = leggiPreferiti().length;
  document.querySelectorAll<HTMLElement>('[data-conta-preferiti]').forEach((c) => { c.textContent = String(n); c.hidden = n === 0; });
}
function aggiornaTutto(): void { sincronizza(); contatori(); }

document.addEventListener('click', (ev) => {
  const t = ev.target as HTMLElement;
  const cuore = t.closest<HTMLElement>('[data-preferito]');
  if (cuore) {
    ev.preventDefault();
    const chiave = cuore.dataset.preferito ?? '';
    const lista = leggiPreferiti();
    const c = lista.includes(chiave);
    scriviPreferiti(c ? lista.filter((x) => x !== chiave) : [...lista, chiave]);
    avviso(c ? 'Tolto dai preferiti' : 'Salvato nei preferiti: lo ritrovi dal cuore in alto');
    return;
  }
  const condividi = t.closest<HTMLElement>('[data-condividi]');
  if (condividi) {
    ev.preventDefault();
    const dati = { title: condividi.dataset.titolo ?? document.title, text: condividi.dataset.testo ?? '', url: condividi.dataset.url ?? location.href };
    if (navigator.share) { navigator.share(dati).catch(() => { /* chiuso dall'utente */ }); return; }
    const copia = navigator.clipboard?.writeText(dati.url);
    if (copia) copia.then(() => avviso('Collegamento copiato: incollalo dove vuoi'), () => avviso(dati.url));
    else avviso(dati.url);
  }
});

// Le schede disegnate più tardi (ricerca, mappa) ricevono lo stato giusto appena compaiono.
new MutationObserver((mutazioni) => {
  for (const m of mutazioni) for (const n of m.addedNodes) if (n instanceof HTMLElement && (n.matches('[data-preferito]') || n.querySelector('[data-preferito]'))) { sincronizza(); return; }
}).observe(document.body, { childList: true, subtree: true });

// Se i preferiti cambiano in un'altra scheda del browser, questa si aggiorna.
window.addEventListener('storage', (e) => { if (e.key === CHIAVE) aggiornaTutto(); });
aggiornaTutto();
