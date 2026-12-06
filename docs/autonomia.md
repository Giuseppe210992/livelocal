# LiveLocal senza Claude

Obiettivo (richiesta di Giuseppe del 6/12/2026): il sito deve andare avanti da solo con FreeLLMAPI e le Action di GitHub, anche staccando Claude.

## Cosa gira già da solo (GitHub Actions, nessun token di Claude)

| Lavoro | Action | Quando |
|---|---|---|
| Eventi dalle pagine note | `estrai-eventi.yml` | 4 volte al giorno |
| Eventi dei comuni da 5.000 abitanti | `estrai-comuni.yml` | ogni 3 ore |
| Eventi di locali **e degli account Instagram di enti e Pro Loco** (dal 6/12) | `estrai-locali.yml` | ogni 3 ore |
| Portali e ricerca web gratuita | `estrai-ricerca.yml` | ogni ~6 ore |
| Luoghi da visitare | `estrai-luoghi.yml` | secondo `ORE_LUOGHI` |
| Posizione esatta dei luoghi (Nominatim) | `geocodifica.yml` | ogni 3 ore |
| Link Instagram e scoperta di nuovi profili | `controlla-instagram.yml` | ogni ora |
| Pubblicazione + IndexNow | `pubblica.yml` | a ogni modifica e ogni ora |
| Controllo del sito online | `controlla-online.yml` | dopo ogni pubblicazione e ogni giorno |
| **Rapporto serale + avvisi di scadenza** (dal 6/12) | `rapporto.yml` | ogni sera, 20:13 circa |

Il rapporto arriva come commento sull'avviso GitHub «Rapporto giornaliero LiveLocal», quindi per email. Sostituisce il riepilogo serale che mandava Claude.

## Cosa resta a Giuseppe (pochi minuti, dal telefono)

- **Rinnovare il token di Meta** entro il **2 gennaio 2027**. 14 giorni prima si apre un avviso con la guida.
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
