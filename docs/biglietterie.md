# Giro delle biglietterie e dei siti di eventi

`scripts/estrai-biglietterie.mjs` + `.github/workflows/estrai-biglietterie.yml`. Ogni 2 ore controlla se è il momento (ogni 6 ore di fatto), legge fino a 40 pagine «eventi a <città>» di Eventbrite per i comuni da 10.000 abitanti (una volta ogni 2 giorni per comune; 404 = riprova dopo 30 giorni), ricava gli eventi dai dati strutturati schema.org della pagina e li passa a `importa-consegna.mjs`.

**Regole**
- Solo pagine che `robots.txt` consente (verificato il 20/12/2026: Eventbrite sì per `/d/…/events/`; TicketOne consente le pagine evento ma non `/search/` né `/api/`; Vivaticket e Liveticket consentono tutto; Ciaotickets chiede 10 secondi tra le richieste). Si ferma se il sito risponde 429/403.
- Nessuna IA: si usano i campi del sito (titolo, data, luogo, comune, coordinate). Solo eventi in luogo fisico, nel comune cercato, non annullati. La descrizione la scriviamo noi (mai copiata) e la fonte è sempre linkata.
- Si scartano tour turistici, trasferimenti e corsi ripetuti ogni giorno.
- Prezzo sempre «non indicato» (la pagina elenco non lo dà in modo affidabile). L'ora c'è solo se il sito la scrive nei dati.

**Attenzione (condizioni d'uso):** `robots.txt` consente la lettura, ma le condizioni d'uso di molti siti di biglietti vietano l'estrazione automatica. Il volume è basso (una pagina per città ogni 2 giorni) e si usano solo fatti (titolo, data, luogo) con link all'originale, ma è una scelta di Giuseppe: per fermare basta `ORE_BIGLIETTERIE` molto alto o `ATTIVO=false`. Se un sito chiede di non essere letto, si toglie da `SITI`.

**Altri siti (da fare)**: TicketOne e Vivaticket hanno pagine evento con dati strutturati, ma l'elenco per città non è stabile (ho provato `ticketone.it/city/bologna-1/` e la ricerca di Vivaticket: 404). Serve partire dalle loro sitemap (TicketOne: `/staticsite/sitemap/ITT/sitemapindex_it.xml`), che sono enormi: da fare in un secondo passo, a piccoli lotti.

**Prima prova**: Actions → «Estrai eventi dalle biglietterie» → Run workflow (prova attiva, 10 comuni): mostra cosa troverebbe senza salvare.

**Prova del 20/12/2026 su GitHub:** Eventbrite ha risposto **HTTP 405** a tutte le richieste dai server di GitHub (blocco anti-bot: da un normale browser la pagina si apre). Non si aggira (niente proxy «stealth» né finti browser): lo script ora si ferma al primo 405. Quindi il giro per Eventbrite per ora non produce eventi. Strade ufficiali: l'API Discovery di Ticketmaster (chiave gratuita su developer.ticketmaster.com, Italia inclusa) o accordi diretti con i siti. TicketOne non ha un'API pubblica.

## Via FreeLLMAPI (21/12/2026)
Eventbrite risponde 405 ai server di GitHub, quindi la lettura diretta non funziona e **non si aggira**. Alternativa: `node scripts/estrai-eventi-ia.mjs --biglietti N` (flusso «Estrai eventi con la ricerca web», modo `biglietti`). Le domande per comune puntano a Eventbrite, TicketOne, Vivaticket, teatri e locali; la ricerca la fa FreeLLMAPI (Exa, Firecrawl, Linkup), noi non apriamo quei siti. Valgono gli stessi controlli anti-invenzione della ricerca web (frase citata nella pagina, comune nominato, eventi passati scartati). Limite: arrivano solo estratti delle pagine, quindi la resa è più bassa. Stato in `ricerca/biglietti-stato.json`.
