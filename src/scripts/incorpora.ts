// Riquadro da incorporare: legge i parametri dell'indirizzo, scarica solo le celle vicine (/zone/<lat>_<lon>.json) e disegna l'elenco.
type Riga = [string, string, string, string, string, string, string, number, number, number];
const radice = document.querySelector<HTMLElement>('[data-riq]');
if (radice) void avvia(radice);

async function avvia(r: HTMLElement) {
  const base = r.dataset.base ?? '/';
  const p = new URLSearchParams(location.search);
  const num = (k: string, d: number, min: number, max: number) => { const v = Number(p.get(k)); return p.get(k) && Number.isFinite(v) ? Math.min(max, Math.max(min, v)) : d; };
  const lat = num('lat', 41.2665, 35, 48), lon = num('lon', 13.7439, 6, 19), raggio = num('r', 25, 5, 50), quanti = Math.round(num('n', 6, 3, 12));
  const nome = (p.get('nome') ?? 'Minturno').slice(0, 60);
  r.querySelector<HTMLElement>('[data-titolo]')!.textContent = `Eventi vicino a ${nome}`;
  const link = new URLSearchParams({ lat: lat.toFixed(4), lon: lon.toFixed(4), dove: nome });
  if ([10, 50].includes(raggio)) link.set('r', String(raggio));
  r.querySelector<HTMLAnchorElement>('[data-tutti]')!.href = `${base}?${link}`;

  const km = (a: number, b: number) => { const g = Math.PI / 180, dx = (b - lon) * g * Math.cos(((lat + a) / 2) * g), dy = (a - lat) * g; return Math.sqrt(dx * dx + dy * dy) * 6371; };
  const dLat = raggio / 111, dLon = raggio / (111 * Math.cos((lat * Math.PI) / 180));
  const celle: string[] = [];
  for (let y = Math.floor(lat - dLat); y <= Math.floor(lat + dLat); y++) for (let x = Math.floor(lon - dLon); x <= Math.floor(lon + dLon); x++) celle.push(`${y}_${x}`);
  const pezzi = await Promise.all(celle.map((c) => fetch(`${base}zone/${c}.json`).then((x) => (x.ok ? x.json() : { e: [] })).catch(() => null)));

  const lista = r.querySelector<HTMLElement>('[data-lista]')!;
  lista.replaceChildren();
  const riga = (testo: string) => { const li = document.createElement('li'), s = document.createElement('small'); s.textContent = testo; s.style.display = 'block'; s.style.padding = '10px 0'; li.append(s); lista.append(li); };
  if (pezzi.every((x) => x === null)) { riga('Non riesco a caricare gli eventi: riprova tra poco.'); return; }
  const oggi = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Rome', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const tutti = pezzi.flatMap((x) => (x?.e ?? []) as Riga[])
    .filter((e) => (e[3] || e[2]).slice(0, 10) >= oggi && km(e[7], e[8]) <= raggio)
    // prima gli eventi che devono ancora iniziare, poi le mostre già aperte
    .sort((a, b) => Number(a[2].slice(0, 10) < oggi) - Number(b[2].slice(0, 10) < oggi) || a[2].localeCompare(b[2]));
  if (!tutti.length) { riga(`Nessun evento in programma entro ${raggio} km nei prossimi 30 giorni.`); return; }
  const f = (iso: string, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('it-IT', { timeZone: 'UTC', ...o }).format(new Date(`${iso.slice(0, 10)}T12:00:00Z`));
  for (const e of tutti.slice(0, quanti)) {
    const li = document.createElement('li'), a = document.createElement('a'), g = document.createElement('span'), n = document.createElement('strong'), testo = document.createElement('span'), t = document.createElement('b'), s = document.createElement('small');
    const inCorso = e[2].slice(0, 10) < oggi, data = inCorso ? e[3] : e[2];
    a.href = base + e[0].replace(/^\//, ''); a.target = '_blank'; a.rel = 'noopener';
    g.className = 'g'; n.textContent = f(data, { day: 'numeric' }); g.append(inCorso ? 'fino al' : f(data, { weekday: 'short' }), n, f(data, { month: 'short' }));
    t.textContent = e[1];
    s.textContent = [e[2].length > 10 && !inCorso ? `ore ${e[2].slice(11, 16)}` : '', e[4], `${e[5]} (${e[6]})`, e[9] ? 'gratis' : ''].filter(Boolean).join(' · ');
    testo.append(t, s); a.append(g, testo); li.append(a); lista.append(li);
  }
}
