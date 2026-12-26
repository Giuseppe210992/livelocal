// Locandina A4 con QR del paese scelto: si disegna tutta nel telefono di chi la crea, nessun dato viene inviato.
// Invita a cercare «livelocal eventi <paese>»: il nome da solo è usato da molti siti stranieri, con «eventi + paese» si trova il nostro.
import qrcode from 'qrcode-generator';

type Luogo = [string, string, string, number, number]; // codice, nome (per le frazioni «Scauri, Minturno»), sigla, lat, lon
const L = 2480, H = 3508; // A4 a 300 punti per pollice
const COLORI = { sfondo: '#faf7f2', testo: '#1b2430', tenue: '#5a6472', mare: '#0b5e8a', sole: '#c85d1e', bordo: '#e7e1d7', bianco: '#ffffff' };
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';

const norma = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s*\([a-z]{2}\)\s*$/, '').trim();
const paeseDi = (l: Luogo) => l[1].split(',')[0].trim();

/** Scrive un testo centrato, rimpicciolendolo finché ci sta. Restituisce la grandezza usata. */
function centrato(c: CanvasRenderingContext2D, testo: string, y: number, grandezza: number, peso: number, colore: string, larghezza = L - 320): number {
  let g = grandezza;
  c.textAlign = 'center'; c.fillStyle = colore;
  do { c.font = `${peso} ${g}px ${FONT}`; g -= 4; } while (c.measureText(testo).width > larghezza && g > 40);
  c.fillText(testo, L / 2, y);
  return g + 4;
}

function rettangolo(c: CanvasRenderingContext2D, x: number, y: number, l: number, h: number, r: number) {
  c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + l, y, x + l, y + h, r); c.arcTo(x + l, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + l, y, r); c.closePath();
}

export function disegna(tela: HTMLCanvasElement, paese: string, indirizzo: string, dominio: string, firma: string) {
  tela.width = L; tela.height = H;
  const c = tela.getContext('2d')!;
  c.fillStyle = COLORI.sfondo; c.fillRect(0, 0, L, H);
  c.textBaseline = 'alphabetic';

  centrato(c, 'Cosa si fa a', 470, 200, 700, COLORI.testo);
  centrato(c, `${paese}?`, 790, 340, 800, COLORI.sole);
  centrato(c, 'Concerti, sagre, mostre e feste vicino a te', 950, 96, 500, COLORI.tenue);

  // Codice QR: correzione d'errore «M», resta leggibile anche con qualche piega o macchia.
  const qr = qrcode(0, 'M'); qr.addData(indirizzo); qr.make();
  const n = qr.getModuleCount(), lato = Math.floor(1120 / (n + 8)), tutto = lato * (n + 8), x0 = Math.round((L - tutto) / 2), y0 = 1050;
  c.fillStyle = COLORI.bianco; rettangolo(c, x0, y0, tutto, tutto, 48); c.fill();
  c.strokeStyle = COLORI.bordo; c.lineWidth = 6; c.stroke();
  c.fillStyle = '#000000';
  for (let r = 0; r < n; r++) for (let k = 0; k < n; k++) if (qr.isDark(r, k)) c.fillRect(x0 + (k + 4) * lato, y0 + (r + 4) * lato, lato, lato);
  centrato(c, 'Inquadra il codice con la fotocamera', 2330, 100, 700, COLORI.testo);

  // Finta casella di ricerca: è la frase che le persone devono ricordare.
  centrato(c, 'oppure cerca su Google', 2510, 84, 500, COLORI.tenue);
  const yb = 2570, hb = 230, xb = 220, lb = L - 440;
  c.fillStyle = COLORI.bianco; rettangolo(c, xb, yb, lb, hb, hb / 2); c.fill();
  c.strokeStyle = COLORI.mare; c.lineWidth = 10; c.stroke();
  const frase = `livelocal eventi ${paese.toLowerCase()}`;
  c.lineWidth = 16; c.lineCap = 'round'; c.beginPath(); c.arc(xb + 140, yb + 102, 42, 0, Math.PI * 2); c.moveTo(xb + 172, yb + 134); c.lineTo(xb + 204, yb + 166); c.stroke();
  let g = 116; c.textAlign = 'left'; c.fillStyle = COLORI.testo;
  do { c.font = `700 ${g}px ${FONT}`; g -= 4; } while (c.measureText(frase).width > lb - 360 && g > 40);
  c.fillText(frase, xb + 260, yb + hb / 2 + g * 0.36);

  if (firma) centrato(c, `Te lo segnala: ${firma}`, 3010, 90, 700, COLORI.mare);

  c.fillStyle = COLORI.mare; c.fillRect(0, H - 380, L, 380);
  c.textAlign = 'left'; c.font = `800 150px ${FONT}`; c.fillStyle = COLORI.bianco; c.fillText('Live', 180, H - 185);
  const l1 = c.measureText('Live').width; c.fillStyle = '#ffd2b3'; c.fillText('Local', 180 + l1, H - 185);
  c.fillStyle = COLORI.bianco; c.font = `500 66px ${FONT}`; c.fillText('Gratis, senza registrazione', 180, H - 90);
  c.textAlign = 'right'; c.font = `600 66px ${FONT}`; c.fillText(dominio, L - 180, H - 90);
}

const modulo = document.querySelector<HTMLFormElement>('[data-locandina]');
if (modulo) {
  const q = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;
  const campo = q<HTMLInputElement>('[data-comune]'), firma = q<HTMLInputElement>('[data-firma]'), elenco = q<HTMLDataListElement>('#loc-comuni');
  const vista = q<HTMLImageElement>('[data-vista]'), stato = q<HTMLElement>('[data-stato]'), scarica = q<HTMLAnchorElement>('[data-scarica]');
  const invia = q<HTMLButtonElement>('[data-invia]'), stampa = q<HTMLButtonElement>('[data-stampa]');
  const tela = document.createElement('canvas');
  const sito = modulo.dataset.sito!, dominio = sito.replace(/^https?:\/\//, '').replace(/\/$/, '');
  let luoghi: Luogo[] = [], file: File | null = null, indirizzoFile = '', giro = 0;

  const carica = async () => { if (!luoghi.length) luoghi = (await (await fetch(modulo.dataset.comuni!)).json()).luoghi; };
  const trova = (testo: string) => {
    const sigla = testo.match(/\(([A-Za-z]{2})\)\s*$/)?.[1]?.toUpperCase(), t = norma(testo);
    const buoni = luoghi.filter((l) => !sigla || l[2] === sigla);
    return buoni.find((l) => norma(l[1]) === t) ?? buoni.find((l) => norma(paeseDi(l)) === t);
  };
  const suggerisci = async () => {
    await carica();
    const t = norma(campo.value);
    elenco.replaceChildren(...(t.length < 2 ? [] : luoghi.filter((l) => norma(l[1]).startsWith(t)).slice(0, 12)).map((l) => { const o = document.createElement('option'); o.value = `${l[1]} (${l[2]})`; return o; }));
  };
  const aggiorna = async () => {
    const mio = ++giro;
    try { await carica(); } catch { stato.textContent = 'Non riesco a caricare l\'elenco dei comuni: controlla la connessione e riprova.'; return; }
    const l = trova(campo.value);
    if (!l) { stato.textContent = 'Scegli il paese dall\'elenco dei suggerimenti.'; return; }
    const paese = paeseDi(l);
    const p = new URLSearchParams({ lat: l[3].toFixed(3), lon: l[4].toFixed(3), dove: paese });
    disegna(tela, paese, `${sito}?${p}`, dominio, firma.value.trim().slice(0, 40));
    const blob = await new Promise<Blob | null>((ok) => tela.toBlob(ok, 'image/png'));
    if (!blob || mio !== giro) return;
    const nome = `locandina-livelocal-${norma(paese).replace(/[^a-z0-9]+/g, '-')}.png`;
    file = new File([blob], nome, { type: 'image/png' });
    if (indirizzoFile) URL.revokeObjectURL(indirizzoFile);
    indirizzoFile = URL.createObjectURL(blob);
    vista.src = indirizzoFile; vista.alt = `Locandina A4 con il codice QR degli eventi vicino a ${paese}`; vista.hidden = false;
    scarica.href = indirizzoFile; scarica.download = nome;
    invia.hidden = !navigator.canShare?.({ files: [file] });
    stato.textContent = `Pronta per ${paese}.`;
  };

  const chiesto = new URLSearchParams(location.search).get('comune');
  if (chiesto) campo.value = chiesto;
  campo.addEventListener('focus', () => campo.select());
  campo.addEventListener('input', () => { void suggerisci(); });
  campo.addEventListener('change', () => { void aggiorna(); });
  firma.addEventListener('change', () => { void aggiorna(); });
  modulo.addEventListener('submit', (e) => { e.preventDefault(); void aggiorna(); });
  stampa.addEventListener('click', () => { if (!vista.hidden) window.print(); });
  invia.addEventListener('click', async () => { if (file) { try { await navigator.share({ files: [file] }); } catch { /* chiuso da chi condivide */ } } });
  void aggiorna();
}
