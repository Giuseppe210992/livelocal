# Città scelte: poche città, complete ogni giorno

Decisione di Giuseppe del 27/12/2026: puntare su poche città molto cercate, tenerle complete, proporre a Google poche pagine e aggiungere altre città un po' alla volta, fino a coprire tutta Italia.

**L'elenco è uno solo:** `src/data/citta-scelte.json`. Una città in quell'elenco:

1. viene cercata ogni giorno dalla Action «Città scelte» (`.github/workflows/estrai-citta.yml`) con FreeLLMAPI (giot.ai), senza usare Claude;
2. ha la sua pagina e le sue schede migliori proposte a Google. Le pagine delle altre città restano online e si trovano dal sito, ma con «noindex».

Oggi: Roma, Milano e Torino (le tre più cercate su Google Trends con «eventi + città», ultimi 12 mesi: Milano 100, Roma 98, Torino 47) più Minturno, Formia e Gaeta.

## Cosa fa il giro di ogni giorno

- Apre le pagine ufficiali indicate per ogni città (Comune, musei, teatri) e fino a 24 schede di singoli eventi per pagina. Una scheda già letta si riapre dopo 10 giorni, quindi ogni giorno si va avanti nell'elenco.
- Legge la pagina della città su cheventi.it.
- Fa dieci ricerche web per città: oggi e domani, weekend, concerti, mostre, teatro, mercatini e sagre, bambini, gratis, festival, serate.
- Scarta quello che non è scritto nella pagina (stessi controlli degli altri giri) e gli eventi in altri comuni.
- Stato in `ricerca/citta-stato.json`. Una pagina che non si legge per 3 giri si riprova dopo 7 giorni.

La fa partire la Regia una volta al giorno, con la precedenza sugli altri giri (variabile `ORE_CITTA`, predefinito 20). A mano, dal telefono: GitHub → Actions → «Città scelte» → Run workflow. La casella «Solo prova» è già attiva: toglila per salvare.

## Aggiungere una città

Una voce in `src/data/citta-scelte.json`: `codice` ISTAT, `nome`, `provincia` (sigla) e `fonti` (`url`, `nome`, `tipo`). Meglio una o due alla volta, solo quando:

- la home è di nuovo nell'indice di Google e le «Indicizzate» in Search Console salgono;
- la città ha eventi con continuità.

Per tornare all'elenco largo di prima: `"soloCittaScelte": false` in `src/data/indicizzazione.json`.
