# Far cercare «LiveLocal»: cosa funziona e cosa no (studio del 26/12/2026)

## Il punto di partenza
- **Il nome da solo si perde.** Cercando «livelocal» escono siti stranieri con lo stesso nome (USA, Regno Unito, India, Irlanda) e a Napoli esiste già «Live Local Napoli» (tour, dal 2016).
- **Su Google anche «livelocal eventi scauri» non porta al sito** (prova di Giuseppe dal telefono, 26/12/2026): esce solo il nostro post di Instagram, terzo. L'indice di TinyFish, usato per lo studio, dava invece il sito primo: per sapere cosa vede la gente conta solo Google.
- **Cause trovate**: la pagina di Scauri aveva «noindex» (corretto lo stesso giorno) e mancavano gli eventi di Scauri; la home il 21/12 era «scansionata ma non indicizzata»; dalla home non c'erano collegamenti ai paesi del Golfo.
- Google mostra le nostre pagine come sezioni di roomandrelax.it, perché siamo su un suo sottodominio e la home non è nell'indice: nome e icona di LiveLocal possono comparire solo quando ci entra.
- Quindi per ora **si insegna l'indirizzo, non una ricerca**: QR e «livelocal.roomandrelax.it». La frase «cerca livelocal eventi + paese» si userà solo dopo averla vista funzionare su Google.
- Ricerche vere suggerite da Google: «eventi scauri oggi», «eventi scauri 2026», «eventi minturno 2026», «eventi scauri agosto 2026». I primi risultati sono viviminturnoscauri.it e la Pro Loco; c'è anche scopriminturno.it, un sito molto curato con eventi giorno per giorno.
- I social per ora non bastano: 15 post dal 23 al 26/12, il migliore con 16 visualizzazioni; i video si guardano per 1-4 secondi.
- `livelocal.com` e `livelocalitalia.com` sono di altri; `livelocal.it` è parcheggiato e in vendita; `livelocaleventi.com` risultava libero.

## Cosa dicono gli studi e i casi simili
- La pubblicità, anche fuori dal web (TV e volantini dei negozi), aumenta le ricerche del nome: Méndez-Suárez e Monfort, Journal of Business Research 2020.
- Per un marchio piccolo ogni aumento di notorietà pesa molto di più sulle ricerche che per uno grande: Google e Tracksuit 2026 (31 marchi; studio di chi vende questi servizi, da prendere come indicazione).
- Chi è partito da **una sola città**: L'AquiLive dichiara oltre 1.600 download in due mesi; Eventi Milano, dal 2018, dichiara 485.000 utenti l'anno e usa anche un canale WhatsApp.
- Araund dà ai locali un QR da esporre in vetrina o alla cassa. (Numeri dichiarati da loro, non verificati.)

## Cosa facciamo, in ordine
1. **Locandine con QR** nel Golfo (Scauri, Minturno, Formia, Gaeta): pagina `/locandina/`. Obiettivo: 20 posti in due settimane.
2. **Stesso indirizzo ovunque**: video, post e locandine chiudono con «LiveLocal» grande e «livelocal.roomandrelax.it».
3. **Pro Loco e Comuni**: chi segnala un evento lo condivide con i suoi, e i suoi conoscono il nome.
4. **Un giornale locale** con una notizia vera (per esempio quanti eventi di Capodanno abbiamo raccolto).
5. **Canale WhatsApp «Weekend nel Golfo»**: solo dopo le locandine, quando c'è qualcuno da invitare.

## Cosa non facciamo
- Ricerche finte, bot o «cerca e clicca» a pagamento: Google vieta le richieste automatiche e non portano persone.
- Annunci a pagamento, follower comprati, siti creati per mettere link, messaggi a tappeto.

## Come si misura
Search Console → Rendimento → Nuovo filtro → Query → contiene «livelocal». Contano le impressioni di 28 giorni in 28 giorni.
Con il segreto `GSC_CHIAVE` (guida in `docs/search-console.md`) il numero arriva da solo nel rapporto serale.
