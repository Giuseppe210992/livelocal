# LiveLocal senza Claude

Obiettivo (richiesta di Giuseppe del 6/12/2026): il sito deve andare avanti da solo con FreeLLMAPI e le Action di GitHub, anche staccando Claude.

## Cosa gira già da solo (GitHub Actions, nessun token di Claude)

Dal 26/12/2026 comanda la **Regia** (`regia.yml` + `scripts/regia.mjs`). Prima ogni ricerca aveva il suo orario, ma GitHub ne saltava la maggior parte
e i giri si cancellavano a vicenda (quello dei locali era fermo da 44 ore). Ora la Regia guarda da quanto tempo ogni giro non lavora e fa partire
quello più in ritardo; ogni giro, quando finisce, la richiama. Le ricerche stanno in una fila unica e nessuna viene più cancellata.

| Lavoro | Action | Ogni quanto (impostazione) |
|---|---|---|
| Eventi di locali e degli account Instagram di enti e Pro Loco | `estrai-locali.yml` | 3 ore (`ORE_LOCALI`) |
| Eventi dei comuni da 5.000 abitanti | `estrai-comuni.yml` | 4 ore (`ORE_COMUNI`) |
| Portali di eventi | `estrai-ricerca.yml` | 6 ore (`ORE_PORTALI`) |
| Siti di biglietti, con la ricerca web | `estrai-biglietti.yml` | 8 ore (`ORE_BIGLIETTI`) |
| Eventi dalle pagine note | `estrai-eventi.yml` | 8 ore (`ORE_FONTI`) |
| Luoghi da visitare | `estrai-luoghi.yml` | 8 ore (`ORE_LUOGHI`) |
| Biglietterie (Eventbrite) | `estrai-biglietterie.yml` | 12 ore (`ORE_BIGLIETTERIE`) |
| Pagine Facebook (Apify) | `leggi-facebook.yml` | 24 ore (`ORE_FACEBOOK`) |
| **Dati aperti** di Regioni e Comuni (senza IA) | `estrai-dati-aperti.yml` | 12 ore (`ORE_DATI_APERTI`) |
| **Social**: post pubblici dall'indice dei motori di ricerca (serve `TINYFISH_API_KEY`) | `estrai-social.yml` | 8 ore (`ORE_SOCIAL`) |
| **Corsi e laboratori** per `/corsi/` (serve `TINYFISH_API_KEY`) | `estrai-corsi.yml` | 24 ore (`ORE_CORSI`) |
| Posizione esatta dei luoghi (Nominatim) | `geocodifica.yml` | 6 ore |
| **Pubblicazione** + avviso ai motori di ricerca | `pubblica.yml` | quando ci sono dati nuovi (al massimo ogni 25 minuti), **subito dopo mezzanotte**, e comunque ogni 3 ore |
| Controllo del sito online | `controlla-online.yml` | dopo ogni pubblicazione e ogni giorno |
| Link Instagram e scoperta di nuovi profili (anche dai nomi delle pagine Facebook) | `controlla-instagram.yml` | 2 ore (`ORE_INSTAGRAM`), avviato dalla Regia |
| Rapporto serale, avvisi di scadenza, doppioni e pulizia | `rapporto.yml` | ogni sera, 20:13 circa |

Le frequenze scritte sopra sono quelle predefinite: valgono solo se la variabile del repository non dice altro. `ATTIVO=false` ferma le ricerche, non la pubblicazione.
**Per vedere cosa sta facendo**: GitHub → Actions → «Regia» → ultima esecuzione: c'è l'elenco dei giri con «ultimo X ore fa». Con «Run workflow» e la casella «Solo prova» dice cosa farebbe senza avviare niente.

Il rapporto arriva come commento sull'avviso GitHub «Rapporto giornaliero LiveLocal», quindi per email. Sostituisce il riepilogo serale che mandava Claude.

## Cosa resta a Giuseppe (pochi minuti, dal telefono)

- **Token di Meta**: dal 26 dicembre 2026 non scade più, niente da rinnovare (vedi `docs/rinnovo-token-meta.md`).
- **Rinnovare il token del Worker** entro il **7 febbraio 2027**. Anche per questo arriva l'avviso.
- Aggiornare la data in `ricerca/scadenze.json` dopo ogni rinnovo.
- Guardare il rapporto serale: se compare una «Action fallita» per più giorni di fila, aprirla su GitHub.

## Cosa faceva Claude e chi lo fa ora

| Prima (Claude) | Ora |
|---|---|
| Leggere a mano i post Instagram degli enti | `estrai-locali.yml` legge i post con l'API di Meta, controllo severo su data, luogo e comune scritti nel post |
| Riempire le province vuote | `estrai-comuni.yml` + `estrai-ricerca.yml` |
| Riepilogo serale per email | `rapporto.yml` |
| Ricordare la scadenza del token di Meta | `rapporto.yml` (avviso 14 giorni prima) |
| Aggiornare `docs/copertura.md` e `docs/fonti.md` | `rapporto.yml` |
| Controllo a campione degli errori | regole automatiche: prezzo «gratuito» o importo solo se scritti nella pagina, organizzatore non preso da un indirizzo email |

## Come staccare Claude

1. Lasciare girare le Action per qualche giorno e controllare i rapporti serali.
2. Fermare le due attività programmate di Claude: «LiveLocal – giro orario della ricerca» (`trig_01SxzEGSiVztXDa9yf9sCBXE`) e «LiveLocal – ricerca eventi» (`trig_019yZWr1NBF4CcwD4nWiAhwD`). Si fermano dalla loro sessione dedicata, oppure da claude.ai → Attività programmate.
3. Le Action pubblicano con il token del repository, quindi **funzionano anche se scolleghi l'account GitHub da Claude**.
