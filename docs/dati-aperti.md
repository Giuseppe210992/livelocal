# Più eventi senza forzare Facebook

Scritto il 29/12/2026 (richiesta di Giuseppe: «fai il possibile per trovare più eventi, aggirando legalmente i blocchi di Facebook, gratis»).

## Perché Facebook non si legge direttamente

Il file `facebook.com/robots.txt` dice: «Collection of data on Facebook through automated means is prohibited unless you have express written permission».
Quindi niente lettura automatica delle pagine, niente account finti, niente aggiramento dei blocchi. Gli stessi eventi si trovano per quattro strade regolari.

| Strada | Cosa dà | Flusso | Costo |
|---|---|---|---|
| **Dati aperti** di Regioni e Comuni | sagre, fiere, concerti, mostre con data e luogo ufficiali | `estrai-dati-aperti.yml`, ogni 12 ore | zero |
| **Instagram** degli stessi enti, con l'API ufficiale di Meta | la stessa locandina pubblicata su Facebook | `controlla-instagram.yml`, ogni 2 ore, poi `estrai-locali.yml` | zero |
| **Indice dei motori di ricerca** sui post pubblici | titolo e poche righe dei post, senza aprire Facebook | `estrai-social.yml`, ogni 8 ore | zero, serve una chiave |
| **Chi organizza** segnala l'evento | tutto, e con il permesso | modulo `/segnala/` | zero |

## 1. Dati aperti (`scripts/estrai-dati-aperti.mjs`)

Nessuna IA: i dati sono già ordinati, quindi non ci sono invenzioni. La descrizione è composta da noi con i soli fatti (tipo, comune, data, posto, organizzatore).

| Fonte | Licenza | Note |
|---|---|---|
| Regione Lombardia, sagre e fiere su area pubblica | CC BY 4.0 | chi fa una sagra su suolo pubblico è obbligato a comunicarla: il calendario è completo e guarda avanti di mesi |
| Open Data Hub Alto Adige | CC0 | solo eventi con un posto o una via; fuori corsi e appuntamenti ricorrenti (oltre 6 date sparse) |
| Emilia-Romagna Turismo | CC BY 4.0 | il servizio sta cambiando indirizzo: lo script prova prima quello definitivo |
| Bologna Agenda Cultura | CC BY 4.0 | circa 700 appuntamenti futuri |
| Comuni con il sito OpenCity (e le agende di Trento e Vicenza) | dati del Comune | `/api/opendata/v2/`, che il loro robots.txt **consente** (l'altra, `/api/openapi/`, è vietata e non si usa) |
| Siti WordPress con «The Events Calendar» (teatri, Pro Loco, portali locali) | pagina pubblica del sito | solo siti già tra le nostre fonti; se il comune non è scritto nella scheda si usa quello abituale del sito, altrimenti si scarta |

- I Comuni con OpenCity si scoprono da soli: ogni giro prova 2.500 siti e scrive in `ricerca/comuni-api.json` chi ha l'API. Quelli riconosciuti si rileggono ogni giorno, gli altri si riprovano dopo 60 giorni.
- Come organizzatore si scrivono solo enti e associazioni, mai nomi di persone. Email e telefoni non vengono letti.
- I corsi a più lezioni (yoga, pilates, pittura…) vanno nella sezione `/corsi/` e non nel calendario (`docs/corsi.md`); festival, raduni e giornate al museo restano eventi.
- Il titolo sta sempre all'inizio della descrizione: serve al riassunto per i motori di ricerca, che si ferma a 155 caratteri.
- **Provate e scartate**: Regione Puglia (file da oltre 20 MB, quasi tutto passato: da riprendere), calendario fieristico del Piemonte (solo mappa shapefile), Umbria, Sicilia, Toscana, Marche, Firenze (archivi fermi), rete Gancio (agende quasi solo politiche: LiveLocal resta neutro).
- Prova: `node scripts/estrai-dati-aperti.mjs --prova --solo lombardia`. Impostazioni: `ORE_DATI_APERTI`, `SITI_DATI_APERTI`.

## 2. Dalle pagine Facebook a Instagram (`scripts/candidati-da-facebook.mjs`)

In `ricerca/facebook-pagine.json` ci sono 3.162 pagine. Molti enti usano lo stesso nome su Instagram: 2.038 nomi mai provati passano ora dall'API ufficiale (Business Discovery).
Resta solo chi esiste e si presenta come ente. Nessuna richiesta a Facebook. Il controllo ora lo avvia la Regia ogni 2 ore (`ORE_INSTAGRAM`), perché GitHub ne saltava quasi tutte le partenze.

## 3. Post pubblici dall'indice dei motori di ricerca (`estrai-social.yml`)

Per ogni comune due ricerche limitate a facebook.com e instagram.com. Si usa solo il testo che il motore di ricerca mostra a tutti; il collegamento al post resta come fonte.
L'indice mescola gli anni, quindi un testo passa solo se la data è di sicuro dei prossimi mesi (`postAttuale`): anno scritto, oppure giorno della settimana giusto («mercoledì 6 gennaio»), oppure post di poche settimane fa.
Poi valgono i controlli di sempre (`docs/ricerca-eventi.md`, `docs/sicurezza.md`): niente nomi di persone, telefoni, email.

### Cosa fa Giuseppe (una volta, 3 minuti, dal telefono)

1. Apri `agent.tinyfish.ai/api-keys` con lo stesso account TinyFish già collegato a Claude.
2. Tocca **Create API Key** e copia la chiave (si vede una volta sola).
3. Apri GitHub → repository `livelocal` → Settings → Secrets and variables → Actions → **New repository secret**.
4. Nome `TINYFISH_API_KEY`, incolla la chiave, **Add secret**.

La chiave non va mai in chat. Il piano gratuito («Hobby») permette 500 ricerche l'ora; finito il limite le ricerche si fermano, **non si paga**. Non attivare «Builder».
Finché la chiave manca, il giro parte e finisce subito senza fare niente.

## La lettura con Apify (`leggi-facebook.yml`)

C'è ancora (8 pagine al giorno, tetto gratuito), ma Apify raccoglie i post in automatico, cioè proprio ciò che Facebook vieta, e rende pochissimo (circa 3 eventi per giro).
Consiglio: quando il punto 3 funziona, spegnerla con la variabile del repository `ORE_FACEBOOK` = `99999`. Decide Giuseppe.
