# Corsi e laboratori (`/corsi/`)

Scritto il 29/12/2026 (richiesta di Giuseppe: «una sezione a parte con corsi gratuiti e non nei comuni italiani, tipo yoga, pittura, scrittura e altro»).

## Come funziona

- **Sezione separata dal calendario.** Un corso a più lezioni non è un evento a cui andare un giorno preciso: sta in `src/data/corsi.json` e si vede in `/corsi/` e `/corsi/<regione>/`, non in home, «oggi», «weekend», video e social.
- I **laboratori di un giorno** restano eventi, con la loro pagina, e compaiono anche in `/corsi/`.
- **Nessuna pagina per ogni corso**: la scheda porta alla pagina di chi lo organizza. Così il sito non cresce di altre migliaia di pagine mentre Google lo sta rivalutando. Le pagine `/corsi/` hanno «noindex», come tutto ciò che è fuori dalle città scelte (`docs/citta-scelte.md`).
- Filtri: solo gratuiti, 14 temi, ricerca per parola o comune. `/corsi/?tema=benessere` si apre già sul tema.
- Un corso si vede fino all'ultima lezione; se la fine non è scritta, per due settimane dalla prima. Stesso titolo nello stesso comune = un corso solo, con la prossima data.
- **Corsi di stagione** (campo `stagione`, es. «2026/2027»): molti corsi di paese durano da settembre a maggio e non hanno una data di inizio vicina. Si vedono con «Tutto l'anno» fino al 31 maggio; valgono solo se la fonte scrive la stagione in corso. `quando` contiene giorni e orari in parole.
- I corsi di un paese compaiono anche nella sua pagina e in quella della frazione (`CorsiDelPosto.astro`). `/corsi/lazio/?cerca=formia` si apre già filtrata.
- «Gratuito» compare solo se lo scrive la fonte; se il costo manca c'è scritto «Costo non indicato».

## Da dove arrivano

1. **Dagli stessi giri degli eventi** (Comuni, Instagram degli enti, dati aperti, portali): se una pagina annuncia un corso, `scripts/importa-consegna.mjs` lo mette nell'elenco dei corsi. Prima veniva scartato.
2. **Dalla ricerca dedicata** `estrai-corsi.yml`, una volta al giorno (`ORE_CORSI`): per tema in tutta Italia e per 40 città a giro (`COMUNI_CORSI_PER_GIRO`), dai 10.000 abitanti in su, ogni 14 giorni (7 per le città scelte). Nei paesi scelti del Golfo fa una domanda per ogni tema, con la stagione, anche su Scauri e Marina di Minturno. Dal 30/12 lo stesso vale per Itri, Fondi e Castelforte (elenco `vicini` nello script: non stanno in `citta-scelte.json`, che decide anche che cosa si propone a Google). Cerca con TinyFish (gratuito, segreto `TINYFISH_API_KEY`), legge con FreeLLMAPI. Apre le pagine solo se il loro robots.txt lo consente; Facebook e Instagram non si aprono mai.

Le regole che riconoscono un corso e il suo tema sono in `src/lib/regole-corsi.mjs`, usate sia dal sito sia dalla raccolta.

## Che cosa resta fuori

Corsi solo online, formazione di mestiere o obbligatoria (RSPP, HACCP, insegnanti), corsi scolastici e universitari, cure non riconosciute (pranoterapia, reiki) e gruppi spirituali, corsi senza una data di inizio.

## Prova

`node scripts/estrai-eventi-ia.mjs --corsi 2 --prova` (servono le due chiavi), oppure su GitHub: Actions → «Estrai corsi e laboratori» → Run workflow, con «Solo prova» attivo.
