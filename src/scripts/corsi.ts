// Filtri della pagina /corsi/: tutto nel telefono, nessuna richiesta di rete. Si può aprire già filtrata: ?tema=benessere, ?cerca=formia.
const radice = document.querySelector<HTMLElement>('[data-corsi]');
if (radice) {
  const pulito = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const schede = [...radice.querySelectorAll<HTMLElement>('[data-corso]')];
  const gruppi = [...radice.querySelectorAll<HTMLElement>('[data-corsi-gruppo]')];
  const temi = [...radice.querySelectorAll<HTMLButtonElement>('[data-corsi-tema]')];
  const gratis = radice.querySelector<HTMLButtonElement>('[data-corsi-gratis]')!;
  const testo = radice.querySelector<HTMLInputElement>('[data-corsi-testo]')!;
  const stato = radice.querySelector<HTMLElement>('[data-corsi-stato]')!;
  const vuoto = radice.querySelector<HTMLElement>('[data-corsi-vuoto]')!;
  let tema = '';
  const applica = () => {
    const parole = pulito(testo.value).split(/\s+/).filter(Boolean);
    const soloGratis = gratis.getAttribute('aria-pressed') === 'true';
    let n = 0;
    for (const s of schede) {
      const si = (!tema || s.dataset.tema === tema) && (!soloGratis || s.dataset.gratis === '1') && parole.every((p) => s.dataset.cerca!.includes(p));
      s.hidden = !si;
      if (si) n++;
    }
    for (const g of gruppi) g.hidden = !g.querySelector('[data-corso]:not([hidden])');
    stato.textContent = `${n.toLocaleString('it-IT')} ${n === 1 ? 'corso' : 'corsi'}`;
    vuoto.hidden = n > 0;
  };
  const scegli = (slug: string) => { tema = slug; for (const b of temi) b.setAttribute('aria-pressed', String(b.dataset.corsiTema === slug)); applica(); };
  for (const b of temi) b.addEventListener('click', () => scegli(b.dataset.corsiTema!));
  gratis.addEventListener('click', () => { gratis.setAttribute('aria-pressed', String(gratis.getAttribute('aria-pressed') !== 'true')); applica(); });
  testo.addEventListener('input', applica);
  radice.querySelector('[data-corsi-form]')!.addEventListener('submit', (e) => { e.preventDefault(); testo.blur(); });
  const parametri = new URLSearchParams(location.search);
  const daIndirizzo = parametri.get('tema');
  if (parametri.get('cerca')) { testo.value = parametri.get('cerca')!.slice(0, 60); applica(); }
  if (daIndirizzo && temi.some((b) => b.dataset.corsiTema === daIndirizzo)) scegli(daIndirizzo);
}
