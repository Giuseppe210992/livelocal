# Estrazione automatica di eventi con FreeLLMAPI

Una GitHub Action (`.github/workflows/estrai-eventi.yml`) riapre ogni giorno le pagine elencate in `ricerca/fonti-automatiche.json`, ne legge il **testo intero**, chiede a FreeLLMAPI di estrarre gli eventi e importa quelli che superano i controlli. **Non usa Claude**: i token di Claude non vengono toccati.

## Come funziona, in breve

1. `scripts/estrai-eventi-ia.mjs` scarica la pagina (rispetta `robots.txt`, si presenta come `LiveLocalBot`) e, se `dettagli` è `true`, anche fino a 6 schede dei singoli eventi non ancora note.
2. Il modello deve rispondere in JSON e **citare le frasi esatte** della pagina in cui ha letto data e luogo.
3. Lo script **scarta da solo** ogni evento la cui citazione non compare nella pagina, la cui data non coincide con la citazione, o il cui luogo e titolo non si trovano nel testo (è il controllo contro le invenzioni; collaudato: un evento inventato e uno con data sbagliata sono stati scartati).
4. I superstiti vanno in `ricerca/consegne/auto-<data>.txt` e li importa `scripts/importa-consegna.mjs` (comune, categoria, date, doppioni, contatti privati). Il resoconto resta in `ricerca/consegne/importate/`.
5. La Action costruisce il sito (`npm run build`) **prima** di salvare: se i controlli non passano, non salva nulla.
6. Se nel frattempo qualcun altro ha cambiato `eventi.json`, `scripts/risolvi-conflitto-eventi.mjs` tiene la versione online e aggiunge solo gli eventi nuovi di questo giro.

## Cosa deve fare Giuseppe (una volta sola, dal browser del telefono)

1. **Apri FreeLLMAPI** e cerca la sezione dove si crea una **chiave API** (o «API key», «token», «Chiavi di accesso») per usarlo da programmi esterni. Crea una chiave nuova e copiala. **Non incollarla in chat.**
2. Su GitHub, repository `livelocal` → **Settings → Secrets and variables → Actions → New repository secret**:
   - Nome: `FREELLMAPI_KEY`
   - Valore: la chiave. Salva.
3. Nella stessa pagina, scheda **Variables → New repository variable** (facoltative):
   - `FREELLMAPI_URL` = l'indirizzo base con `/v1` (es. `https://ai.roomandrelax.it/v1`). Se non lo imposti, usa proprio questo.
   - `FREELLMAPI_MODEL` = il modello. Meglio NON impostarlo: senza, gli script provano in ordine `gpt-oss-120b`, `agnes-2.5-flash`, `qwen3.8-27b`, `auto` (ordine scelto con una prova il 26/12/2026, vedi `MODELLI` in `scripts/estrai-eventi-ia.mjs`).
4. **Prima prova, senza salvare niente**: scheda **Actions → Estrai eventi con FreeLLMAPI → Run workflow**, spunta **Solo prova**, lascia 60 pagine (o scrivi 3 per un giro corto) e premi il pulsante verde.
5. Quando ha finito, apri l'esecuzione: in fondo c'è il **Riepilogo** con le pagine lette, gli eventi proposti, quelli scartati e perché. Mandalo a Claude per il controllo.
6. Se va bene, lo stesso comando **senza** «Solo prova» salva davvero. Poi gira da solo quattro volte al giorno (circa alle 3:23, 9:23, 15:23 e 21:23 ora italiana).

## Aggiungere pagine

Una riga in `ricerca/fonti-automatiche.json` (`url`, `nome`, `tipo`: `ufficiale` o `organizzatore`, `dettagli`: `true` se la pagina è un elenco con link alle schede). Meglio calendari di Comuni, teatri, musei, Pro Loco e portali turistici. Claude può farlo in blocco partendo da `docs/fonti.md`. Ogni giro legge fino a 60 pagine, le meno recenti per prime, tre alla volta (circa 100 secondi per pagina, tempo massimo 100 minuti). Una pagina che non risponde o è vuota per 3 giri di fila viene messa da parte per 14 giorni (`ricerca/automazione-stato.json`, campo `falliti`).

## Date «scivolate» (26/12/2026)

Negli elenchi il modello a volte dà a un evento la data di quello accanto (successo su Bologna e Teatro Manzoni, con più modelli). `scripts/date-vicine.mjs` guarda da che parte del titolo la pagina scrive le date e scarta chi ha preso quella del vicino. Nel resoconto si legge «nella pagina quella data è di un altro evento».

## Limiti da conoscere

- **Pagine che caricano il contenuto con JavaScript** o che bloccano i robot risultano «non lette» o «pagina vuota»: restano nell'elenco dello stato (`ricerca/automazione-stato.json`) e si possono togliere.
- **FreeLLMAPI deve essere raggiungibile da internet** (da questa sessione di Claude il suo indirizzo non si raggiunge, quindi il collaudo reale lo fa la Action).
- **Quota gratuita**: ogni pagina usa una richiesta al modello. con 60 pagine per giro e 4 giri al giorno sono fino a 240 richieste al giorno: se il fornitore gratuito arriva al limite, il giro si ferma da solo e riprende al successivo.
- **Qualità**: i modelli gratuiti sbagliano più dei grandi. Il controllo sulle citazioni toglie le invenzioni, non gli errori di interpretazione (categoria, prezzo, organizzatore): Claude fa un controllo a campione sulle consegne automatiche.
- Gli eventi arrivano come «pubblicato» con fonte `ufficiale` o `organizzatore` (secondo la riga della fonte) e con l'avviso «Possono esserci errori» già presente sul sito.

## Giro dei comuni da 10.000 abitanti (Action «Estrai eventi dei comuni con FreeLLMAPI»)

Seconda Action (`.github/workflows/estrai-comuni.yml`), ogni 3 ore, 30 comuni per giro. Per ogni comune da 10.000 abitanti non ancora fatto (`ricerca/comuni-grandi.json`, segnalibro in `ricerca/comuni-progresso.json`):
1. trova il sito ufficiale del Comune (da Wikidata, salvato in `ricerca/comuni-siti.json`; se manca prova gli indirizzi tipici `comune.<nome>.<sigla>.it`);
2. cerca nella pagina iniziale il link «Eventi/Agenda/Manifestazioni»;
3. legge quella pagina e fino a 10 schede di dettaglio, poi segue la stessa procedura dell'altra Action (citazioni controllate, importazione con controlli, build, salvataggio);
4. segna il comune come `eventi`, `nessun-evento` o `fonti-illeggibili` (sito non trovato, pagina vuota o bloccata).
Prima prova reale (8/11/2026, 10 comuni): 5 con eventi, 1 senza, 5 illeggibili; i siti che caricano gli eventi con JavaScript restano il limite principale. Per fermare tutto: Actions → la Action → menu «…» → Disable workflow.

## Ricontrollo giornaliero dei comuni da 10.000 abitanti (dal 13/11/2026)

Dopo il primo giro su tutti i 1.188 comuni, la stessa Action li **ricontrolla ogni giorno** per vedere se hanno pubblicato eventi nuovi:
- ogni giro (ogni 3 ore) prende fino a **160 comuni**: prima quelli mai controllati, poi quelli controllati da più tempo. In 8 giri al giorno si copre tutta la lista; i comuni con sito illeggibile si riprovano ogni 7 giorni;
- per ogni comune riapre direttamente la pagina «Eventi» già trovata (`ricerca/comuni-pagine.json`) e ne calcola un'**impronta**; se la pagina e l'elenco delle sue schede **non sono cambiati** dall'ultima volta, non chiama il modello (zero quota di FreeLLMAPI) e segna il comune come «invariata»;
- se è cambiata, la rilegge con FreeLLMAPI; gli eventi già presenti vengono scartati come doppioni, quelli nuovi entrano se superano i controlli;
- il riepilogo di ogni giro dice quante pagine erano invariate.
Limite: un evento già presente che cambia data o viene annullato non si aggiorna da solo: viene aggiunto come evento nuovo (la vecchia scheda resta).

## Seconda fascia: comuni da 5.000 a 9.999 abitanti (dal 13/11/2026)

La stessa Action (`estrai-comuni.yml`) tratta ora due fasce di comuni, con 240 comuni per giro (ogni 3 ore):
- **da 10.000 abitanti in su** (1.188 comuni): ricontrollo ogni giorno;
- **da 5.000 a 9.999 abitanti** (circa 1.300): prima passata completa, poi ricontrollo ogni 3 giorni;
- i comuni con sito illeggibile si riprovano ogni 7 giorni, qualunque sia la fascia.
Metà di ogni giro va alla prima fascia e metà alla seconda; dentro ogni fascia vengono prima i comuni mai controllati, poi quelli controllati da più tempo. Gli abitanti vengono da un dataset pubblico ISTAT (`matteocontrini/comuni-json`), scaricato una volta e salvato in `ricerca/comuni-abitanti.json`. Per ogni comune illeggibile ora si salva il **motivo** (`sito non trovato`, `pagina vuota`, errore HTTP) in `ricerca/comuni-progresso.json`, per capire come migliorare.

## Locali: pub, bar, club e musica dal vivo (dal 14/11/2026)

Terza Action (`.github/workflows/estrai-locali.yml`), ogni 3 ore, 80 locali per giro, sempre con FreeLLMAPI e senza Claude:
1. **Elenco dei locali** (`scripts/scopri-locali.mjs`, una volta al mese): da OpenStreetMap (© contributori OSM, ODbL) si prendono pub, locali notturni, birrerie, locali di musica dal vivo e bar con **profilo Instagram o sito indicato dai gestori stessi**. Si salvano nome, tipo, comune, indirizzo, coordinate, profilo e sito in `ricerca/locali.json` (mai telefoni o nomi di persone). Se il lancio si interrompe, riparte dalle regioni mancanti.
2. **Lettura** (`estrai-eventi-ia.mjs --locali`): per ogni locale legge i **post recenti del suo profilo Instagram professionale** (API ufficiale di Meta, solo account pubblici; le didascalie restano in memoria e non vengono salvate) e/o la **pagina eventi del suo sito**. Prima quelli mai controllati e con musica dal vivo, poi ogni 2 giorni (illeggibili ogni 7); se i post non cambiano non chiama il modello.
3. **Controlli più severi:** la data deve essere scritta nel post e, se il post dice «sabato 21 novembre», il giorno della settimana deve coincidere con la data (smaschera gli anni sbagliati); menù, promozioni, feste private e post vecchi vengono ignorati; il luogo è sempre il locale; coordinate esatte da OpenStreetMap. Fonte: `organizzatore` (profilo del locale).
Limiti: solo i profili Instagram **professionali** sono leggibili da Meta (gli account personali risultano illeggibili); le locandine in sola immagine non si leggono (serve il testo nel post); copre solo i locali presenti in OpenStreetMap con profilo o sito.
Per forzare un nuovo elenco: Actions → «Estrai eventi dei locali con FreeLLMAPI» → Run workflow → spunta «Rifai subito l'elenco».

**Locandine (OCR):** per i post dei locali con la data solo nell'immagine, la Action installa Tesseract (`tesseract-ocr` + lingua italiana), scarica le prime immagini dei post degli ultimi 21 giorni (al massimo 4 per locale), ne legge il testo e lo aggiunge alla didascalia in memoria; il modello deve citare la data da lì e passa gli stessi controlli (giorno della settimana, luogo, doppioni). Collaudato su una locandina di prova. Le locandine con scritte molto decorate o su sfondi complessi possono essere lette male: in quel caso la data non viene trovata e l'evento viene scartato.

## Giornali locali e canali Telegram (14/11/2026)

- **Canali Telegram pubblici**: nell'elenco `ricerca/fonti-automatiche.json` si può mettere l'indirizzo `https://t.me/s/<canale>` (la pagina web pubblica del canale, senza accedere a Telegram). Lo script trasforma ogni messaggio degli ultimi 30 giorni in una «pagina» con il suo indirizzo (`t.me/<canale>/<numero>`) e la data di pubblicazione, così ogni evento cita il messaggio preciso. Il testo passa da NFKC perché molti enti scrivono date e luoghi in grassetto «matematico» (𝐒𝐚𝐛𝐚𝐭𝐨 𝟏𝟕). Funzionano solo i canali pubblici: gruppi e inviti privati (`t.me/+…`) non sono leggibili e non vanno usati. Collaudato con un file di prova; la prima lettura vera è il primo giro dell'Action.
- **Giornali**: una pagina con un'agenda degli eventi (non gli articoli di cronaca) si aggiunge con `"tipo": "stampa"`. Restano `pubblicato`, con la fonte vera annotata nella scheda. Fonti già verificate: LatinaToday «Eventi». Scartate dopo la verifica: TuttoGolfo «Eventi» (articoli quasi tutti vecchi), Il Caffè e H24 Notizie (nessuna agenda aggiornata).
- Canale già aggiunto: Comune di Minturno (`comunediminturnocomunicazioni`). Per aggiungerne altri servono nomi esatti di canali pubblici, che da qui non si trovano con una ricerca: si chiedono agli organizzatori o si cercano da Telegram (il canale è pubblico se si apre anche da `t.me/s/<nome>`).

### Tutti i giornali d'Italia (14/11/2026)

`scripts/scopri-giornali.mjs` (lanciato dall'Action `estrai-eventi.yml` prima di ogni giro) scarica da Wikidata l'elenco delle testate italiane con sito ufficiale, apre la pagina iniziale di ciascuna (fino a 300 siti per giro) e cerca un link «Eventi / Agenda / Manifestazioni». Le testate con agenda finiscono in `ricerca/giornali.json` e vengono lette come fonti di tipo «stampa» insieme alle altre fonti fisse (rotazione: prima le meno recenti). Quelle senza agenda si riprovano dopo 30 giorni.
**Limiti**: Wikidata non conosce tutte le testate (mancano molti giornali locali piccoli); il censimento non è «tutti i giornali d'Italia» ma quelli che Wikidata elenca. Le testate mancanti si aggiungono a mano in `ricerca/fonti-automatiche.json` con `"tipo": "stampa"`. Prima prova vera: il primo giro dell'Action (da qui Wikidata non si raggiunge, collaudato con dati di prova).

## Programmi in PDF (26/12/2026)
Molti Comuni e Pro Loco pubblicano il calendario solo in PDF: per Minturno mancavano così quasi tutti gli eventi di Natale. In `ricerca/fonti-automatiche.json` una fonte con `"pdf": true` fa leggere anche i PDF collegati alla pagina (al massimo 4, solo quelli che dal nome sembrano un programma; mai bandi, moduli, statuti). I PDF fatti di sola immagine non si leggono.

**Stato (26/12/2026, sera): solo in prova** (`"pdf": "prova"`: si legge nei giri di prova, mai in quelli che salvano). Prima prova: 0 eventi. Seconda, con una richiesta per ogni PDF: 31 proposte, ma con giorni, orari e luoghi di appuntamenti diversi mescolati tra loro. Correzioni: testo estratto nell'ordine del PDF (`pdftotext -raw`) e `controllaPdf`, che accetta un evento solo se nel programma il titolo sta sotto quel giorno ed è seguito da quel luogo e quell'ora, e lo scarta se la pagina lo dà rinviato. Si passa a `"pdf": true` solo quando una prova dal vivo dà eventi tutti giusti.

**Terza prova (27/12/2026):** 21 proposte, 17 accettate, tutte con giorno, ora e luogo uguali al PDF. Resta comunque in prova: 16 non sarebbero entrate (doppioni riconosciuti o già finite), ma «Evergreen» (il nome del coro) sarebbe stato pubblicato come doppione di «Ragazzi fortunati – Christmas Edition», con l'orario vecchio del PDF (11:30) invece di quello aggiornato dall'organizzatore (11:00). Il PDF non si aggiorna quando un orario cambia. Riprovare con il prossimo programma nuovo (Carnevale): fino al 10 gennaio gli eventi sono già tutti sul sito.
