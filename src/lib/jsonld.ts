// Dati strutturati schema.org (JSON-LD) per Google e per gli assistenti AI.
// Riferimento: https://developers.google.com/search/docs/appearance/structured-data/event

import type { Evento } from './eventi';
import { capEvento } from './eventi';
import { isoConFuso, haOrario, senzaFineFinta } from './date';
import { SITO, urlAssoluto } from './sito';

const STATO_SCHEMA = {
  programmato: 'https://schema.org/EventScheduled',
  annullato: 'https://schema.org/EventCancelled',
  rinviato: 'https://schema.org/EventPostponed',
  spostato: 'https://schema.org/EventRescheduled',
};

export function statoSchema(e: Evento): string {
  if (e.stato === 'annullato') return STATO_SCHEMA.annullato;
  if (e.stato === 'rinviato') return STATO_SCHEMA.rinviato;
  if (e.inizioPrecedente) return STATO_SCHEMA.spostato;
  return STATO_SCHEMA.programmato;
}

export function jsonLdEvento(e: Evento) {
  const url = urlAssoluto(e.percorso);
  const via = e.frazioneDati && !e.indirizzo.includes(e.frazioneDati.nome)
    ? `${e.indirizzo}, ${e.frazioneDati.nome}`
    : e.indirizzo;

  const dati: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    '@id': `${url}#evento`,
    name: e.titolo,
    description: e.descrizione,
    url,
    image: [urlAssoluto(e.conImmagine ? `${e.percorso}immagine.png` : '/condivisione.png')],
    inLanguage: SITO.lingua,
    startDate: isoConFuso(e.inizio),
    // Fine: quella indicata; se l'evento è di un solo giorno senza orario finisce lo stesso giorno.
    // Con un orario di inizio e nessuna fine non si inventa nulla.
    ...(e.fine ? { endDate: isoConFuso(senzaFineFinta(e.fine)) } : !haOrario(e.inizio) ? { endDate: isoConFuso(e.inizio) } : {}),
    eventStatus: statoSchema(e),
    ...(e.inizioPrecedente ? { previousStartDate: isoConFuso(e.inizioPrecedente) } : {}),
    eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
    location: {
      '@type': 'Place',
      name: e.luogo,
      address: {
        '@type': 'PostalAddress',
        streetAddress: via,
        addressLocality: e.comuneDati.nome,
        ...(capEvento(e) ? { postalCode: capEvento(e) } : {}),
        addressRegion: e.provinciaDati.sigla,
        addressCountry: 'IT',
      },
      geo: { '@type': 'GeoCoordinates', latitude: e.lat, longitude: e.lon },
    },
  };

  if (e.prezzo.tipo === 'gratuito') {
    dati.isAccessibleForFree = true;
    dati.offers = { '@type': 'Offer', price: 0, priceCurrency: 'EUR', url, availability: 'https://schema.org/InStock' };
  } else if (e.prezzo.tipo === 'euro' && typeof e.prezzo.importo === 'number') {
    dati.offers = { '@type': 'Offer', price: e.prezzo.importo, priceCurrency: 'EUR', url: e.prenotazione?.startsWith('http') ? e.prenotazione : url, availability: 'https://schema.org/InStock' };
  }

  if (e.organizzatore) {
    const organizer: Record<string, unknown> = { '@type': 'Organization', name: e.organizzatore };
    const sitoOrg = sitoOrganizzatore(e);
    if (sitoOrg) organizer.url = sitoOrg;
    dati.organizer = organizer;
  }

  return dati;
}

export function jsonLdBriciole(voci: { nome: string; percorso: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: voci.map((v, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: v.nome,
      item: urlAssoluto(v.percorso),
    })),
  };
}

/** Chi pubblica il sito (pagina «Chi siamo» e home). Solo dati già pubblici: nome del gestore, promotore, account ufficiale. */
export function jsonLdOrganizzazione() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': urlAssoluto('/#organizzazione'),
    name: SITO.nome,
    url: urlAssoluto('/'),
    description: SITO.descrizione,
    founder: { '@type': 'Person', name: 'Giuseppe Di Buccio' },
    sponsor: { '@type': 'Organization', name: SITO.promotore.nome, url: SITO.promotore.url },
    sameAs: ['https://www.instagram.com/livelocal21/'],
    publishingPrinciples: urlAssoluto('/chi-siamo/'),
  };
}

export function jsonLdSito() {
  return {
    publisher: { '@id': urlAssoluto('/#organizzazione') },
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITO.nome,
    // Nomi con cui ci cercano: «livelocal» da solo è usato da molti siti stranieri (verificato il 26/12/2026).
    alternateName: ['LiveLocal eventi', 'LiveLocal Italia', new URL(urlAssoluto('/')).hostname],
    url: urlAssoluto('/'),
    inLanguage: SITO.lingua,
    description: SITO.descrizione,
  };
}

/**
 * Sito dell'organizzatore, solo quando lo sappiamo davvero (mai inventato):
 * - eventi del Ministero della Cultura → cultura.gov.it
 * - fonte di tipo "organizzatore": la home del suo sito, oppure la sua pagina Facebook
 *   (dai post di Instagram non si ricava l'account in modo sicuro, quindi niente).
 */
function sitoOrganizzatore(e: Evento): string | null {
  if (e.organizzatore?.startsWith('Ministero della Cultura')) return 'https://cultura.gov.it/';
  for (const f of e.fonti) {
    if (f.tipo !== 'organizzatore') continue;
    let u: URL;
    try { u = new URL(f.url); } catch { continue; }
    const host = u.hostname.replace(/^www\./, '');
    if (host === 'facebook.com') {
      const pagina = u.pathname.split('/').filter(Boolean)[0];
      if (pagina && !['groups', 'events', 'profile.php', 'share', 'p'].includes(pagina)) return `https://www.facebook.com/${pagina}/`;
      continue;
    }
    if (host === 'instagram.com') continue;
    return `${u.protocol}//${u.host}/`;
  }
  return null;
}

/** Luogo da visitare: museo, area archeologica, castello… (schema.org Museum / TouristAttraction). */
export function jsonLdLuogo(l: import('./luoghiDaVisitare').LuogoDaVisitare) {
  const url = urlAssoluto(l.percorso);
  const museo = /^museo/i.test(l.tipo) || /museo/i.test(l.nome);
  return {
    '@context': 'https://schema.org',
    '@type': museo ? ['Museum', 'TouristAttraction'] : 'TouristAttraction',
    '@id': `${url}#luogo`,
    name: l.nome,
    description: l.descrizione,
    url,
    sameAs: [l.sito],
    inLanguage: SITO.lingua,
    publicAccess: true,
    address: { '@type': 'PostalAddress', streetAddress: l.indirizzo, addressLocality: l.comuneDati.nome, addressRegion: l.provinciaDati.sigla, addressCountry: 'IT' },
    ...(l.coordinateApprossimate ? {} : { geo: { '@type': 'GeoCoordinates', latitude: l.lat, longitude: l.lon } }),
    ...(l.gratuito === true ? { isAccessibleForFree: true } : {}),
  };
}
