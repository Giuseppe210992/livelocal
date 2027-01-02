# Fonti consultate

File generato da `scripts/fonti.mjs`: non modificarlo a mano. I dati grezzi sono in `ricerca/fonti.json` (una riga per pagina) e `ricerca/fonti-consultate.json` (pagine aperte e ricerche fatte).

Aggiornato il 2027-01-02. **19077 pagine di 2529 siti** hanno dato eventi; 4029 fonti sono post di Instagram o Facebook; 25 pagine non si sono lette (bloccate, vuote o errore); 366 ricerche già fatte.

## Come usarlo per aggiornare senza ricominciare

1. Scegli la zona (regione o provincia) nelle sezioni sotto e riapri con `fetch_content` le pagine indicate in «Pagina da riaprire», **prima quelle con l'ultima lettura più vecchia**. Sono i calendari e le agende che hanno già dato eventi: non serve cercarli di nuovo.
2. Confronta con `src/data/eventi.json` (stesso titolo e stessa data = già presente) e aggiungi solo gli eventi nuovi o i cambi di data, annullamenti e rinvii.
3. Aggiorna `consultata` nelle fonti degli eventi toccati, poi lancia `node scripts/fonti.mjs`.
4. Se una pagina non si apre più o è cambiata, scrivila in `ricerca/fonti-consultate.json` (campo `pagine`: `url`, `esito`, `data`) e cerca un'alternativa, senza rifare le ricerche dell'intera zona. Le ricerche già fatte sono in quel file, campo `ricerche`.
5. Per Instagram non serve nulla: il controllo automatico legge ogni ora gli account di `ricerca/instagram-account.json`.

Regole che valgono sempre: mai copiare il testo delle pagine, mai contatti privati, data di inizio e luogo precisi scritti nella pagina letta (non nelle anteprime di ricerca).

## Fonti che hanno dato eventi, per zona

## Piemonte

### Torino (TO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Torino | aggregatore | 149 | https://www.cheventi.it/regioni/piemonte/torino/moncalieri (+112 altre pagine) | 2027-01-01 |
| Città di Torino – oggi | ufficiale | 55 | https://eventi.comune.torino.it/oggi-a-torino (+19 altre pagine) | 2027-01-01 |
| RDS | stampa | 53 | https://www.rds.it/scopri/magazine/musica/concerti-2027-italia-calendario-date-artisti-stadi-palasport-biglietti | 2026-12-30 |
| ZAC! | organizzatore | 52 | https://www.lozac.it/programmazione (+44 altre pagine) | 2027-01-01 |
| Piemonte dal Vivo | ufficiale | 49 | https://piemontedalvivo.it/cartellone/?season=Ciri%C3%A8&type=stagione (+8 altre pagine) | 2027-01-01 |
| Comune di Chivasso | ufficiale | 47 | https://www.comune.chivasso.to.it/it/eventi (+43 altre pagine) | 2026-12-30 |
| Guida Torino | aggregatore | 47 | https://www.guidatorino.com/eventi/torino/teatro (+31 altre pagine) | 2026-12-31 |
| TorinoToday – Eventi | stampa | 45 | https://www.torinotoday.it/eventi (+13 altre pagine) | 2027-01-01 |
| Teatro Magnetto | organizzatore | 41 | https://www.teatromagnetto.it/event (+26 altre pagine) | 2026-12-31 |
| Blah Blah | organizzatore | 31 | https://www.blahblahtorino.com/eventi | 2026-12-13 |
| Comune di Settimo Torinese | ufficiale | 30 | https://www.comune.settimo-torinese.to.it/it/eventi/uovo (+29 altre pagine) | 2026-12-28 |
| Magazzino sul Po | organizzatore | 29 | https://www.magazzinosulpo.com/eventi | 2026-12-13 |
| Concerti Italia | aggregatore | 28 | https://www.concerti-italia.it/concerti/piemonte/torino/marzo-2027 (+7 altre pagine) | 2026-12-30 |
| Teatro Alfieri Torino | organizzatore | 28 | https://www.teatroalfieritorino.it/ (+13 altre pagine) | 2027-01-01 |
| sPAZIO211 | organizzatore | 27 | https://www.spazio211.com/eventi (+5 altre pagine) | 2026-12-30 |
| Turismo Torino e Provincia | ufficiale | 26 | https://turismotorino.org/it/visita/eventi/agenda (+15 altre pagine) | 2027-01-01 |
| Comune di Chieri | ufficiale | 24 | https://www.comune.chieri.to.it/it/eventi (+17 altre pagine) | 2026-11-26 |
| La Divina Commedia | organizzatore | 23 | https://ladivinacommedia.eu/eventi | 2026-12-07 |
| Palazzo Madama Torino | ufficiale | 22 | https://www.palazzomadamatorino.it/it (+16 altre pagine) | 2027-01-01 |
| Comune di Pinerolo | ufficiale | 21 | https://www.comune.pinerolo.to.it/novita/comunicati/natale-2026-tutti-eventi-pinerolo (+3 altre pagine) | 2026-12-29 |
| Go Grugliasco Oratorio | organizzatore | 20 | https://www.grugliascooratorio.it/events (+1 altre pagine) | 2026-12-26 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| Agenda Sabauda | stampa | 17 | https://agendasabauda.eu/piemont/turin/beautiful-mind (+16 altre pagine) | 2027-01-01 |
| Comune di Nichelino | ufficiale | 16 | https://comune.nichelino.to.it/vivere-il-comune/eventi (+13 altre pagine) | 2026-12-27 |
| Corriere Torino | stampa | 15 | https://torino.corriere.it/notizie/cultura/26_dicembre_27/torino-le-grandi-mostre-del-2027-dalla-gam-al-museo-dell-auto-fra-esordienti-e-grande-fotografia-943eb788-8c77-44c9-a252-c86fa2331xlk.shtml | 2026-12-30 |
| Comune di Cuorgnè | ufficiale | 14 | https://www.comune.cuorgne.to.it/it-it/vivere-il-comune/eventi (+5 altre pagine) | 2027-01-01 |
| Comune di Rivarolo Canavese | ufficiale | 14 | https://www.rivarolocanavese.it/it-it/vivere-il-comune/eventi/storico (+13 altre pagine) | 2026-12-29 |
| Comune di Susa | ufficiale | 13 | https://www.comune.susa.to.it/it-it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-24 |
| Teatro Regio Torino | ufficiale | 13 | https://www.teatroregio.torino.it/ (+5 altre pagine) | 2026-12-31 |
| Ricerca «concerti Torino gennaio 2027 febbraio 2027 da» | aggregatore | 12 | https://www.biglietti.com/luoghi/hiroshima-mon-amour-torino (+4 altre pagine) | 2027-01-01 |
| Comune di Carmagnola | ufficiale | 12 | https://www.comune.carmagnola.to.it/pagina133703_eventi.html (+10 altre pagine) | 2026-12-17 |
| Comune di Pianezza | ufficiale | 12 | https://www.comune.pianezza.to.it/it-it/vivere-il-comune/eventi (+5 altre pagine) | 2026-12-28 |
| Torino Spettacoli | organizzatore | 12 | https://www.torinospettacoli.com/ (+8 altre pagine) | 2026-12-29 |
| Ricerca «concerti Torino gennaio 2027 febbraio 2027 da» | aggregatore | 11 | https://www.allmusicitalia.it/concerti/torino (+3 altre pagine) | 2027-01-01 |
| Fiera Nazionale di San Martino Chieri - Programma | organizzatore | 11 | https://www.fierasanmartinochieri.it/programma | 2026-11-04 |
| Eventbrite | aggregatore | 10 | https://www.eventbrite.it/e/la-serata-dellartista-tickets-2004594565307 (+9 altre pagine) | 2027-01-01 |
| Comune di La Loggia | ufficiale | 8 | https://www.comune.laloggia.to.it/novita/eventi (+6 altre pagine) | 2026-12-23 |
| Comune di Lanzo Torinese | ufficiale | 8 | https://www.comune.lanzotorinese.to.it/Eventi | 2027-01-01 |
| Comune di Rivalta di Torino | ufficiale | 8 | https://www.comune.rivalta.to.it/vivere-comune/eventi (+1 altre pagine) | 2027-01-01 |
| Comune di Venaria Reale | ufficiale | 8 | https://www.comune.venariareale.to.it/it/eventi/incontro-con-l-autore-simona-greguolgo-733461 (+7 altre pagine) | 2026-12-24 |
| Ricerca «eventi per bambini e famiglie Torino domenica» | aggregatore | 7 | https://www.mentelocale.it/torino/eventi (+4 altre pagine) | 2026-12-30 |
| Comune di Luserna San Giovanni | ufficiale | 6 | https://www.comune.luserna.to.it/novita/evento/527/Donne-spettacolo-teatrale (+5 altre pagine) | 2026-11-14 |
| Comune di Moncalieri | ufficiale | 6 | https://www.comune.moncalieri.to.it/vivere-comune/eventi (+2 altre pagine) | 2026-12-31 |
| Comune di Rivoli | ufficiale | 6 | https://www.comune.rivoli.to.it/Vivere-il-Comune/Eventi/Mostra-antologica-L-eterno-istante-di-Tino-Aime (+5 altre pagine) | 2027-01-01 |
| Musei Reali Torino | ufficiale | 6 | https://museireali.cultura.gov.it/ (+2 altre pagine) | 2026-12-31 |
| Ricerca «eventi gratuiti Torino domenica 27 venerdì 1 » | aggregatore | 6 | https://portaleventi.it/evento/oltre-i-venti-a-torino (+2 altre pagine) | 2027-01-01 |
| Ricerca web: Avigliana | aggregatore | 6 | https://sagramap.com/evento/presepi-dal-mondo-ad-avigliana | 2026-12-28 |
| Comune di Caluso | ufficiale | 5 | https://comune.caluso.to.it/vivere-il-comune/eventi (+3 altre pagine) | 2026-12-17 |
| Comune di Cambiano | ufficiale | 5 | https://comune.cambiano.to.it/eventi/in-cambio-non-voglio-nulla (+4 altre pagine) | 2026-11-30 |
| Comune di Carignano | ufficiale | 5 | https://www.comune.carignano.to.it/Eventi | 2026-12-30 |
| Comune di None | ufficiale | 5 | https://www.comune.none.to.it/Eventi (+2 altre pagine) | 2026-12-15 |
| Comune di Pino Torinese | ufficiale | 5 | https://comune.pinotorinese.to.it/vivere-il-comune (+4 altre pagine) | 2026-12-14 |
| Eventbrite | aggregatore | 5 | https://www.eventbrite.com/e/jazzy-dinner-tickets-2004549474439 (+4 altre pagine) | 2026-12-29 |
| Feltrinelli Editore | organizzatore | 5 | https://www.feltrinellieditore.it/appuntamenti/2026/10/29/antonio-spadaro-presenta-il-romanzo-di-gesu-a-torino (+4 altre pagine) | 2026-12-30 |
| Ricerca web: Venaria Reale | aggregatore | 5 | https://www.vivaticket.com/it/venue/teatro-della-concordia/1490050 (+1 altre pagine) | 2027-01-01 |
| Ricerca «eventi Torino febbraio 2027 facebook instagra» | aggregatore | 4 | https://bandtop.it/musica-live-piemonte (+2 altre pagine) | 2027-01-01 |
| Ricerca «mercatini fiere sagre Torino gennaio 2027» | aggregatore | 4 | https://buzzeventmap.com/eventi/torino (+3 altre pagine) | 2026-12-29 |
| Comune di Strambino | ufficiale | 4 | https://www.comune.strambino.to.it/evento/evento-12 (+3 altre pagine) | 2027-01-01 |
| Comune di Volpiano | ufficiale | 4 | https://www.comune.volpiano.to.it/it-it/vivere-il-comune/eventi (+3 altre pagine) | 2026-12-22 |
| Diocesi di Torino (calendario) | stampa | 4 | https://www.diocesi.torino.it/site/wd-appuntamenti/alpignano-cera-una-svolta-festival-sulle-svolte-storiche-dellumanita-7 (+1 altre pagine) | 2026-11-04 |
| Gallerie d'Italia Torino | ufficiale | 4 | https://www.gallerieditalia.com/it/torino/mostre-e-iniziative (+2 altre pagine) | 2026-12-28 |
| Ricerca «eventi Torino febbraio 2027 facebook instagra» | aggregatore | 4 | https://happeningnext.com/torino/festivals (+1 altre pagine) | 2027-01-01 |
| Ricerca «teatro spettacoli Torino gennaio 2027 in scen» | aggregatore | 4 | https://www.itineraria.it/calendario-tournee | 2026-12-29 |
| Ricerca «teatro spettacoli Torino gennaio 2027 in scen» | aggregatore | 4 | https://www.teatro.it/spettacoli/torino (+2 altre pagine) | 2026-12-31 |
| Ricerca «festival feste Torino febbraio 2027 programma» | aggregatore | 4 | https://www.torino.plus/2026/09/torino-chamber-music-festival-edizione.html (+1 altre pagine) | 2027-01-01 |
| Torinoggi | stampa | 4 | https://torinoggi.it/2026/12/01/leggi-notizia/argomenti/cultura-e-spettacoli-7/articolo/ultimi-giorni-del-44tff-apre-casa-fiaf-cosa-fare-fino-a-domenica-6-dicembre.html (+1 altre pagine) | 2026-12-29 |
| Ricerca «eventi Torino gennaio 2027 facebook instagram» | aggregatore | 4 | https://torinotopnews.it/eventi-spettacoli/torino-concerti-feste-quartieri-29-dicembre-6-gennaio-2027 (+1 altre pagine) | 2026-12-30 |
| Ricerca «eventi Torino febbraio 2027 facebook instagra» | aggregatore | 3 | https://anyplans.in/torino/concerti (+1 altre pagine) | 2027-01-01 |
| Artsupp | aggregatore | 3 | https://blog.artsupp.com/mostre-a-torino-2027 | 2026-12-30 |
| Comune di Almese | ufficiale | 3 | https://comune.almese.to.it/eventi/santantonio-abate-3 (+2 altre pagine) | 2026-12-31 |
| Comune di Brandizzo | ufficiale | 3 | https://www.comune.brandizzo.to.it/it-it/vivere-il-comune/eventi/proiezione-del-film-c-era-una-volta-mia-madre-di-ken-scott-132078-1-48bf5cbcc03d3d20b909d6ae3bff6a03 (+2 altre pagine) | 2026-12-04 |
| Comune di Buttigliera Alta | ufficiale | 3 | https://www.comune.buttiglieraalta.to.it/it-it/vivere-il-comune/eventi/natale-nell-aria-2026-133665-1-536560540b010f83f346b3f0ec4ee7ee (+2 altre pagine) | 2026-11-30 |
| Comune di Castellamonte | ufficiale | 3 | https://www.comune.castellamonte.to.it/it-it/vivere-il-comune/eventi/escape-room-133526-1-4b1febe69ada1e87e7c25599a959ee1d (+2 altre pagine) | 2026-11-27 |
| Comune di Cirié - Notizie | ufficiale | 3 | https://www.comune.cirie.to.it/it/news/cirieauditorium-al-via-le-iniziative-per-linaugurazione-il-3-novembre-la-cerimonia-istituzionale-e-il-9-novembre-lopening-show (+1 altre pagine) | 2026-12-25 |
| Comune di San Maurizio Canavese | ufficiale | 3 | https://www.comune.sanmauriziocanavese.to.it/it-it/appuntamenti | 2026-11-30 |
| Comune di Vinovo | ufficiale | 3 | https://www.comune.vinovo.to.it/it-it/vivere-il-comune/eventi/miseria-e-nobilta-133985-1-a30d06441e8a290b2c5508fb530dcba4 (+2 altre pagine) | 2026-12-02 |
| Ricerca «mostre in corso Torino gennaio 2027 museo fin» | aggregatore | 3 | https://www.exibart.com/mostre-torino/page/2 (+1 altre pagine) | 2026-12-28 |
| FITA Piemonte - comunicato stampa | organizzatore | 3 | https://www.fitanazionale.eu/comunicati/orbassanoinscena2026 | 2026-11-06 |
| Ricerca «eventi Torino weekend venerdì 1 sabato 2 dome» | aggregatore | 3 | https://torinodafare.it/oggi (+1 altre pagine) | 2027-01-01 |
| La Ghironda Carmagnola - profilo su Agenda Trad | organizzatore | 2 | https://agendatrad.org/orga/la-ghironda-carmagnola.tpwkqjrj?lang=it | 2026-11-04 |
| Ricerca «mostre in corso Torino febbraio 2027 museo fi» | aggregatore | 2 | https://www.arte.it/calendario-arte/torino (+1 altre pagine) | 2027-01-01 |
| Comune di Caselle Torinese | ufficiale | 2 | https://www.comune.caselle-torinese.to.it/it/eventi/stagione-teatrale-sala-f-lli-cervi-2026-2027 (+1 altre pagine) | 2026-11-21 |
| Comune di Druento | ufficiale | 2 | https://www.comune.druento.to.it/Eventi | 2026-12-29 |
| Comune di Ivrea - Eventi | ufficiale | 2 | https://www.comune.ivrea.to.it/it/argomenti/eventi | 2026-11-05 |
| Comune di San Benigno Canavese | ufficiale | 2 | https://comune.sanbenignocanavese.to.it/eventi/mercatino-di-natale-2026 (+1 altre pagine) | 2026-11-28 |
| Ricerca web: Nichelino | aggregatore | 2 | https://eventaly.it/e/scrooge-nichelino-2026-12-27 (+1 altre pagine) | 2026-12-30 |
| Ricerca «concerti Torino dicembre 2026 gennaio 2027 da» | aggregatore | 2 | https://iltaccodibacco.it/piemonte/eventi/340213.html (+1 altre pagine) | 2026-12-31 |
| Fondazione Ordine Mauriziano | ufficiale | 2 | https://www.ordinemauriziano.it/palazzina-stupinigi/eventi/natale-reale-2026 (+1 altre pagine) | 2026-12-31 |
| Visit Giaveno - Eventi in programmazione | ufficiale | 2 | https://www.visitgiaveno.it/eventi-programmazione | 2026-11-05 |
| Ricerca «concerti Torino dicembre 2026 gennaio 2027 da» | aggregatore | 1 | https://www.agendaonline.it/pala-alpitour-torino-date-concerti-tour | 2026-12-31 |
| ANSA | stampa | 1 | https://ansa.it/piemonte/notizie/2026/11/30/accademia-dei-folli-tiziano-scarpa-firma-fausta-fausto-mefisto_09c33ae1-7347-4ffa-90c6-172f3d0a0fd3.html | 2026-12-02 |
| Ricerca «eventi Torino weekend domenica 27 venerdì 1 s» | aggregatore | 1 | https://build-your-trips.com/blog/capodanno-dove-andare | 2026-12-27 |
| Ricerca web: Alpignano | aggregatore | 1 | https://www.capodanno31.com/offerte/capodanno-con-delitto-farenheit-451-alpignano | 2026-12-25 |
| Ricerca web: Rivoli | aggregatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-torino-weekend-2-3-gennaio-2027 | 2027-01-01 |
| Comune di Favria | ufficiale | 1 | https://comune.favria.to.it/eventi/3681088/tempo-libri | 2026-11-23 |
| Comune di Giaveno | ufficiale | 1 | https://www.comune.giaveno.to.it/it-it/vivere-il-comune/eventi/festival-delle-luci-2026-dal-6-dicembre-2026-al-6-gennaio-2027-133729-1-8864d527c390c9a6978bcaa9cb891928 | 2026-11-30 |
| Comune di Leini | ufficiale | 1 | https://www.comune.leini.to.it/vivere-comune/eventi | 2026-12-06 |
| Comune di Orbassano | ufficiale | 1 | https://www.comune.orbassano.to.it/it | 2026-11-14 |
| Ricerca «eventi Torino gennaio 2027 facebook instagram» | aggregatore | 1 | https://www.comune.torino.it/vivere-comune/eventi/prima-notte-27-capodanno-2027 | 2026-12-27 |
| Ricerca «eventi Torino weekend venerdì 1 sabato 2 dome» | aggregatore | 1 | https://decentramento.comune.torino.it/circoscrizione3/novita/notizia/grande-capodanno-2027 | 2026-12-29 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.co.uk/e/connecting-creatives-turin-tickets-2005965463701 | 2026-12-22 |
| Ricerca «eventi per bambini e famiglie Torino venerdì » | aggregatore | 1 | https://www.findglocal.com/IT/Moncalieri/118441121533441/GUIDABIMBI-TORINO | 2027-01-01 |
| Ricerca «eventi Torino weekend venerdì 1 sabato 2 dome» | aggregatore | 1 | https://www.fortedibard.it/ | 2027-01-01 |
| Fondazione per la Cultura Torino | organizzatore | 1 | https://fpct.it/pechino-parigi-torino-il-1-gennaio-il-concerto-di-capodanno-al-teatro-regio | 2026-12-28 |
| GAM Torino | ufficiale | 1 | https://www.gamtorino.it/it/evento/percorso-guidato-alla-mostra-marisa-merz-7mar27 | 2026-12-27 |
| Ricerca web: Piossasco | aggregatore | 1 | https://www.i-ticket.it/eventi/jumanji-open-world-cinema-teatro-il-mulino-25-dicembre-biglietti | 2026-12-25 |
| Il Torinese | stampa | 1 | https://iltorinese.it/2026/12/01/natale-a-torino-tutta-unaltra-luce-un-mese-di-festa-tra-musica-spettacoli-e-tradizioni | 2026-12-01 |
| Ricerca web: Rivoli | aggregatore | 1 | https://ilvillaggiodibabbonatale.it/ | 2026-12-22 |
| Inalpi Arena | organizzatore | 1 | https://inalpiarena.it/eventi/max-pezzali-tickets-ae1329 | 2026-12-27 |
| La Sacra Birra | organizzatore | 1 | https://www.lasacrabirra.it/eventi.html | 2026-11-16 |
| Ricerca «festival feste Torino febbraio 2027 programma» | aggregatore | 1 | https://www.maisonmetropole.com/eventi-a-torino | 2027-01-01 |
| Natale è Reale (sito dell'evento) | organizzatore | 1 | https://www.natalereale.it/ | 2026-11-06 |
| Ricerca web: Nichelino | aggregatore | 1 | https://www.nichelino.com/news/index.php/piccola-citta/23-da-vedere/8198-teatro-superga-dinverno | 2026-12-22 |
| Ricerca «cosa fare a Torino oggi domani eventi venerdì» | aggregatore | 1 | https://www.paroledaamare.com/capodanno-2027-a-torino-spettacoli-nei-teatri-31-dicembre-2026 | 2026-12-31 |
| Ricerca web: Venaria Reale | aggregatore | 1 | https://pleasestandup.it/serate/debora-villa-comedydeb-venaria-reale-28-gennaio-2027 | 2027-01-01 |
| primailcanavese.it | stampa | 1 | https://primailcanavese.it/attualita/luciano-tapparo-e-il-generale-dello-storico-carnevale-di-ivrea-2027 | 2026-12-30 |
| Ricerca «eventi Torino gennaio 2027 facebook instagram» | aggregatore | 1 | https://www.spettegolando.it/mao-in-concerto-a-torino-il-15-gennaio-2027-biglietti-e-scaletta.html | 2026-12-30 |
| Storico Carnevale di Ivrea | organizzatore | 1 | https://www.storicocarnevaleivrea.it/it/archivio-news/STORICO-CARNEVALE-DI-IVREA-2027-SONO-54-I-CARRI-DA-GETTO-ISCRITTI | 2026-12-30 |
| Teatro Colosseo di Torino | organizzatore | 1 | https://www.teatrocolosseo.it/stagione/2027-01-26/2027-01-26/Eugenio-Finardi | 2026-12-27 |
| TorinoClick (Città di Torino) | ufficiale | 1 | https://torinoclick.it/cultura/capodanno-della-citta-di-torino-dalla-grande-festa-allinalpi-arena-alla-musica-classica-del-teatro-regio | 2026-12-28 |
| Ricerca «eventi gratuiti Torino venerdì 1 sabato 2 dom» | aggregatore | 1 | https://www.tpnews.it/2026/12/eventi-weekend-31-dicembre-3-gennaio-a-torino-e-piemonte | 2026-12-30 |
| Ricerca «teatro spettacoli Torino gennaio 2027 in scen» | aggregatore | 1 | https://vareseguida.com/spettacoli-comici-a-torino | 2026-12-29 |
| Ricerca «eventi per bambini e famiglie Torino venerdì » | aggregatore | 1 | https://www.viaggiapiccoli.com/eventi-befana-torino-piemonte | 2027-01-01 |
| Ricerca «eventi Torino febbraio 2027 facebook instagra» | aggregatore | 1 | https://www.visitaretorino.it/torino-eventi.php | 2027-01-01 |
| Ricerca «eventi Torino febbraio 2027 facebook instagra» | aggregatore | 1 | https://www.vivatorino.it/events/artica-quando-il-ghiaccio-diventa-arte-il-27-febbraio-2027-al-palavela-di-torino-uno-spettacolo-che-unisce-pattinaggio-musica-e-creativita | 2027-01-01 |

### Vercelli (VC)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 95 | https://www.carnevaliditalia.it/calendario-carnevali-2027 (+2 altre pagine) | 2026-12-31 |
| Visit Valsesia Vercelli | ufficiale | 23 | https://visitvalsesiavercelli.it/partecipa/eventi-e-news/i-prossimi-eventi (+4 altre pagine) | 2026-12-31 |
| Piemonte dal Vivo | ufficiale | 18 | https://piemontedalvivo.it/cartellone/?season=Crescentino&type=stagione (+3 altre pagine) | 2026-12-30 |
| Comune di Vercelli | ufficiale | 16 | https://www.comune.vercelli.it/vivere-comune/eventi?f%5B0%5D=quando%3Athis_weekend (+8 altre pagine) | 2026-12-30 |
| Comune di Trino | ufficiale | 7 | https://www.comune.trino.vc.it/Eventi | 2026-11-18 |
| cheventi.it: Vercelli | aggregatore | 6 | https://www.cheventi.it/regioni/piemonte/vercelli/vercelli (+5 altre pagine) | 2026-12-17 |
| Comune di Borgosesia | ufficiale | 6 | https://www.comune.borgosesia.vc.it/Eventi | 2026-12-30 |
| Ricerca web: Vercelli | aggregatore | 6 | https://www.ticketone.it/venue/teatro-civico-16702 | 2026-12-22 |
| La Voce Vercellese | stampa | 5 | https://lavocevercellese.com/2026/11/26/carnevale-di-santhia-2027-il-1-dicembre-apre-la-prevendita-per-i-corsi-mascherati (+1 altre pagine) | 2026-12-31 |
| SagraMap | aggregatore | 5 | https://sagramap.com/evento/carnevale-di-borgosesia-mercu-scurot | 2026-12-30 |
| Il Lago Maggiore | ufficiale | 4 | https://www.illagomaggiore.it/eventi/gallerie-del-parco-di-kreas (+3 altre pagine) | 2026-11-25 |
| Quotidiano Piemontese | stampa | 4 | https://www.quotidianopiemontese.it/2026/11/27/natale-vercelli-programma-luci-appuntamenti | 2026-12-05 |
| Comune di Crescentino | ufficiale | 2 | https://www.comune.crescentino.vc.it/Eventi | 2026-12-04 |
| Alto Piemonte MAG | stampa | 1 | https://www.altopiemontemag.it/natale-a-vercelli-2026-programma-eventi-e-date | 2026-12-06 |
| Ricerca web: Vercelli | aggregatore | 1 | https://eventaly.it/vercelli/weekend | 2026-12-22 |
| Informazioni.it | aggregatore | 1 | https://informazioni.it/piemonte/vercelli/vercelli/vercelli-eventi-natalizi-per-bambini-appuntamento-dall8-al-20-dicembre | 2026-12-11 |
| Ricerca web: Vercelli | aggregatore | 1 | https://radiogold.it/news-alto-piemonte/eventi-alto-piemonte/455976-capodanno-2027-dove-festeggiare-vercelli-novara-biella-verbania-eventi | 2027-01-01 |
| Vercelli Netweek | stampa | 1 | https://vercellinetweek.it/vercelli/a-vercelli-87-appuntamenti-per-il-natale-in-44-giorni | 2026-12-08 |
| Ricerca web: Vercelli | aggregatore | 1 | https://xceed.me/it/vercelli/event/caos-26-dicembre/256785 | 2026-12-22 |

### Novara (NO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Circolo dei lettori di Novara | organizzatore | 47 | https://novara.circololettori.it/eventi (+3 altre pagine) | 2027-01-01 |
| Comune di Novara - Natale 2026 | ufficiale | 26 | https://www.comune.novara.it/vivere-comune/eventi/natale-2026 (+2 altre pagine) | 2026-12-28 |
| Corriere di Novara - Novara, Città del Natale 2026 | stampa | 18 | https://corrieredinovara.it/novara/novara-si-accende-per-natale-10-chilometri-di-luminarie-maxi-installazioni-e-una-grande-nevicata-al-broletto | 2026-12-07 |
| cheventi.it: Novara | aggregatore | 16 | https://www.cheventi.it/eventi/2026-strawoman-novara (+15 altre pagine) | 2026-12-21 |
| Arona nel Web, appuntamenti | stampa | 15 | https://www.aronanelweb.it/appuntamenti (+3 altre pagine) | 2027-01-01 |
| FreeNovara | stampa | 13 | https://freenovara.it/cultura-e-spettacolo/novara/alla-scoperta-della-stagione-2027-del-teatro-coccia | 2026-12-30 |
| Piemonte dal Vivo – Novara | ufficiale | 12 | https://piemontedalvivo.it/cartellone/?season=Novara&type=stagione (+1 altre pagine) | 2027-01-01 |
| Comune di Castelletto Sopra Ticino | ufficiale | 11 | https://www.comune.castellettosopraticino.no.it/it-it/vivere-il-comune/eventi (+10 altre pagine) | 2026-12-23 |
| Comune di Cameri | ufficiale | 8 | https://comune.cameri.no.it/vivere-il-comune/eventi (+7 altre pagine) | 2026-12-24 |
| Novara: novaratoday.it, agenda eventi | stampa | 8 | https://www.novaratoday.it/eventi | 2026-12-31 |
| Comune di Cerano | ufficiale | 7 | https://comune.cerano.no.it/eventi/apice (+6 altre pagine) | 2026-12-04 |
| Comune di Oleggio | ufficiale | 7 | https://www.comune.oleggio.no.it/ (+1 altre pagine) | 2026-12-16 |
| Comune di Romentino | ufficiale | 5 | https://www.comune.romentino.no.it/it-it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-05 |
| Comune di Gattico-Veruno | ufficiale | 4 | https://www.comune.gattico-veruno.no.it/it-it/vivere-il-comune/eventi/il-filo-d-argento-festa-di-apertura-134455-1-8f60a397bc14458e7f3f8390b296444d (+3 altre pagine) | 2026-12-28 |
| ATL Novara - Calendario eventi | ufficiale | 4 | https://www.turismonovara.it/it/eventimanifestazioni | 2026-11-03 |
| Alto Piemonte MAG (dal calendario del Comune) | stampa | 3 | https://www.altopiemontemag.it/natale-ad-arona-2026-aronatale-pista-sul-ghiaccio-e-presepi | 2026-12-12 |
| Comune di Bellinzago Novarese | ufficiale | 3 | https://www.comune.bellinzago.no.it/it-it/vivere-il-comune/eventi/dinosauri-2-0-la-scienza-oltre-il-mito-132789-1-93ae7c9e37d049d75a0a218d0b6b3803 (+2 altre pagine) | 2026-12-05 |
| Comune di Galliate | ufficiale | 3 | https://comune.galliate.no.it/ (+2 altre pagine) | 2026-12-07 |
| Ricerca web: Oleggio | aggregatore | 3 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-teatro-civico-oleggio | 2026-12-27 |
| Comune di Trecate | ufficiale | 2 | https://www.comune.trecate.no.it/it/eventi/christmas-run-la-corsa-dei-babbi-natale (+1 altre pagine) | 2026-12-07 |
| Feltrinelli Editore | organizzatore | 2 | https://www.feltrinellieditore.it/appuntamenti/2026/12/18/aurora-tamigio-presenta-otto-ragazze-a-novara (+1 altre pagine) | 2026-12-31 |
| Buongiorno Novara | stampa | 1 | https://www.buongiornonovara.com/avventure-di-carta-2026-a-galliate-no-la-xxxiv-edizione-della-festa-della-letteratura-per-linfanzia-e-ladolescenza | 2026-11-05 |
| Clappit (biglietteria) | aggregatore | 1 | https://www.clappit.com/biglietti/taxi-a-due-piazze-07-novembre-2026-teatro-comunale-oleggio-43053.html | 2026-11-06 |
| Comune di Borgomanero | ufficiale | 1 | https://www.comune.borgomanero.no.it/vivere-comune/eventi | 2026-11-27 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/pilates-restart-tickets-2007412043460 | 2026-12-26 |
| Ricerca web: Novara | aggregatore | 1 | https://fondazioneteatrococcia.vivaticket.it/ | 2026-12-31 |
| Il Lago Maggiore | ufficiale | 1 | https://www.illagomaggiore.it/eventi/orta-san-giulio-capodanno-2027 | 2026-12-30 |
| Ricerca web: Cameri | aggregatore | 1 | https://novarese24.it/index.php/eventi/il-natale-di-cameri-il-programma-degli-eventi-natalizi | 2026-12-29 |
| Ricerca web: Novara | aggregatore | 1 | https://www.saimicadove.it/piemonte/novara/novara/sport/novara-fc | 2026-12-31 |

### Cuneo (CN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Cuneo Cultura | ufficiale | 113 | https://www.cuneocultura.it/eventi (+14 altre pagine) | 2026-12-31 |
| Comune di Cuneo | ufficiale | 72 | https://comune.cuneo.it/wp-content/uploads/2026/11/Programma-ILLUMINATALE-2026.pdf (+19 altre pagine) | 2027-01-01 |
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Piemonte dal Vivo | ufficiale | 45 | https://piemontedalvivo.it/cartellone/?season=Savigliano&type=stagione (+4 altre pagine) | 2026-12-31 |
| Comune di Bra | ufficiale | 41 | https://www.comune.bra.cn.it/it/eventi (+27 altre pagine) | 2027-01-01 |
| cheventi.it: Cuneo | aggregatore | 39 | https://www.cheventi.it/regioni/piemonte/cuneo/alba (+26 altre pagine) | 2026-12-24 |
| Targatocn – Mondovì accende il Natale | stampa | 20 | https://targatocn.it/2026/11/22/leggi-notizia/argomenti/attualita/articolo/dalla-ruota-panoramica-alle-mongolfiere-e-il-re-mercante-ecco-gli-appuntamenti-delle-feste-natal.html (+3 altre pagine) | 2026-12-14 |
| Comune di Boves | ufficiale | 18 | https://www.comune.boves.cn.it/Eventi | 2026-12-30 |
| Aree Protette Alpi Marittime | ufficiale | 17 | https://www.areeprotettealpimarittime.it/ (+13 altre pagine) | 2027-01-01 |
| Comune di Busca | ufficiale | 15 | https://www.comune.busca.cn.it/vivere-il-comune/eventi | 2026-12-26 |
| Comune di Fossano | ufficiale | 13 | https://comune.fossano.cn.it/eventi/film (+12 altre pagine) | 2026-12-04 |
| Comune di Borgo San Dalmazzo | ufficiale | 12 | https://www.comune.borgosandalmazzo.cn.it/novita/evento/1704/Semi-di-Cura-3a-due-appuntamenti-a-gennaio-per-chi-si-prende-cura-di-persone-anziane (+10 altre pagine) | 2026-12-30 |
| Comune di Mondovì | ufficiale | 9 | https://comune.mondovi.cn.it/eventi/3708677/37-raduno-aerostatico-internazionale-epifania (+5 altre pagine) | 2027-01-01 |
| Visit Langhe Monferrato Roero | ufficiale | 9 | https://www.visitlmr.it/it/eventi/eventi-top/langhe/dicembre/le-notti-della-nativita-alba (+4 altre pagine) | 2026-12-22 |
| Agenda Sabauda | stampa | 7 | https://agendasabauda.eu/it/natale/piemonte | 2026-12-01 |
| Comune di Cherasco | ufficiale | 5 | https://www.comune.cherasco.cn.it/novita/evento/1525/Pinocchio-e2-80-a6Pinocchio-Spettacolo-teatrale-Marted-c3-ac-24-novembre-2026-2c-ore-17-30--e2-80-93-Teatro-Salomone (+4 altre pagine) | 2026-11-20 |
| Comune di Alba (via CentoTorri) | stampa | 4 | https://www.100torri.it/2026/11/24/alba-le-notti-della-nativita-gli-eventi-di-natale | 2026-12-13 |
| Feltrinelli Editore | organizzatore | 4 | https://www.feltrinellieditore.it/appuntamenti/2026/11/09/domenico-quirico-presenta-afghanistan-a-cuneo (+3 altre pagine) | 2026-11-19 |
| Visit Cuneese | ufficiale | 4 | https://www.visitcuneese.it/dettaglio-comunicato/-/d/nasce-il-circuito-carnevali-in-granda (+1 altre pagine) | 2026-12-31 |
| Comune di Peveragno | ufficiale | 3 | https://comune.peveragno.cn.it/vivere-il-comune/eventi (+1 altre pagine) | 2027-01-01 |
| cuneodice.it | stampa | 3 | https://cuneodice.it/varie/cuneo-e-valli/tra-coriandoli-carri-e-allegria-nasce-il-circuito-carnevali-della-granda_131318.html | 2026-12-31 |
| daop.it | stampa | 3 | https://www.daop.it/eventi/carnevale-di-mondovi.html | 2026-12-30 |
| giraitalia.com | stampa | 3 | https://www.giraitalia.com/carnevale/piemonte | 2026-12-30 |
| Ricerca web: Saluzzo | aggregatore | 3 | https://www.liveticket.it/presepeviventecostigliolesaluzzo | 2026-12-25 |
| La Voce di Alba (comunicato del Comune di Alba) | stampa | 2 | https://www.lavocedialba.it/2026/12/03/leggi-notizia/argomenti/eventi-17/articolo/notti-della-nativita-2026-ad-alba-si-accende-il-natale-1.html | 2026-12-10 |
| Comune di Canale | ufficiale | 1 | https://www.comune.canale.cn.it/it/eventi/fiera-del-pesco-christmas-edition-2026 | 2026-11-26 |
| Comune di Caraglio | ufficiale | 1 | https://www.comune.caraglio.cn.it/Eventi?idCat=1 | 2026-11-13 |
| Comune di Centallo | ufficiale | 1 | https://www.comune.centallo.cn.it/Eventi | 2026-11-29 |
| Ricerca web: Mondovì | aggregatore | 1 | https://eventaly.it/e/presepi-dal-mondo-mondovi-2026-12-25 | 2026-12-24 |
| Fiera Internazionale del Tartufo Bianco d'Alba - Altri eventi | organizzatore | 1 | https://www.fieradeltartufo.org/categorie-eventi/altri-eventi | 2026-11-03 |
| Langhe.net | aggregatore | 1 | https://langhe.net/evento/mercato-mondiale-tartufo-bianco-alba-15-11-26 | 2026-11-04 |
| Turismo Busca, Luce d'Alabastro | ufficiale | 1 | https://www.turismobusca.it/luce-dalabastro | 2026-11-04 |
| Visit Piemonte | ufficiale | 1 | https://www.visitpiemonte.com/en/events/fiera-internazionale-del-tartufo-bianco-dalba-96th-edition | 2026-11-03 |

### Asti (AT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Piemonte dal Vivo | ufficiale | 17 | https://piemontedalvivo.it/cartellone/?season=Asti&type=stagione (+2 altre pagine) | 2027-01-01 |
| Teatro Alfieri Asti | ufficiale | 17 | https://www.teatroalfieriasti.it/events (+2 altre pagine) | 2026-11-14 |
| Agenda Sabauda | stampa | 11 | https://agendasabauda.eu/it/natale/piemonte (+4 altre pagine) | 2026-12-30 |
| cheventi.it: Asti | aggregatore | 10 | https://www.cheventi.it/regioni/piemonte/asti/asti (+5 altre pagine) | 2026-12-28 |
| Comune di Moncalvo | ufficiale | 9 | https://comune.moncalvo.at.it/s3/4171/allegati/pdv26-27_moncalvo_libretto_13x23_v3_compressed-1.pdf | 2026-12-30 |
| Visit Langhe Monferrato Roero | ufficiale | 9 | https://www.visitlmr.it/it/eventi (+7 altre pagine) | 2026-12-21 |
| Canelli Eventi | organizzatore | 5 | https://www.canellieventi.it/eventi (+2 altre pagine) | 2026-11-21 |
| Comune di San Damiano d'Asti | ufficiale | 4 | https://www.comune.sandamiano.at.it/it/eventi/concerto-gospel (+3 altre pagine) | 2027-01-01 |
| Comune di Costigliole d'Asti | ufficiale | 3 | https://www.comune.costigliole.at.it/Eventi | 2026-12-04 |
| Ricerca web: Canelli | aggregatore | 3 | https://www.paesaggivitivinicoliunesco.it/it/eventi/canelli-in-teatro-2026-2027-nuovi-sguardi-canelli (+1 altre pagine) | 2026-12-29 |
| Comune di Canelli | ufficiale | 2 | https://www.comune.canelli.at.it/it/eventi/canelli-in-teatro-stella (+1 altre pagine) | 2026-11-26 |
| Ricerca web: Asti | aggregatore | 1 | https://eventaly.it/asti/settimana | 2026-12-21 |
| Ricerca web: Asti | aggregatore | 1 | https://www.ilovepiedmont.com/it/events/il-leviatano-e-le-sirene-asti-2026-12-27-cf872ccc | 2026-12-21 |
| La Nuova Provincia | stampa | 1 | https://www.lanuovaprovincia.it/news/cultura-e-spettacoli/505561/palazzo-mazzetti-alla-scoperta-dell-art-nouveau-con-alphonse-mucha.html | 2026-11-04 |
| Il Magico Paese di Natale | organizzatore | 1 | https://www.magicopaesedinatale.com/mercatino-di-asti | 2026-11-04 |

### Alessandria (AL)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Novi Ligure | ufficiale | 60 | https://www.comune.noviligure.al.it/it/eventi (+48 altre pagine) | 2026-12-30 |
| Comune di Alessandria - Natale 2026, programma degli eventi (Ufficio stampa) | ufficiale | 39 | https://www.comune.alessandria.it/media/1835 (+1 altre pagine) | 2026-12-29 |
| Alexala | ufficiale | 37 | https://www.alexala.it/it/eventi (+30 altre pagine) | 2027-01-01 |
| Piemonte dal Vivo | ufficiale | 37 | https://piemontedalvivo.it/cartellone/?season=Alessandria&type=stagione (+5 altre pagine) | 2027-01-01 |
| cheventi.it: Casale Monferrato | aggregatore | 32 | https://www.cheventi.it/regioni/piemonte/alessandria/casale-monferrato (+17 altre pagine) | 2026-12-26 |
| Teatro Alessandrino | ufficiale | 19 | https://www.teatroalessandrino.it/ (+2 altre pagine) | 2026-12-30 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| Casale News - stagione 2026/27 Teatro Municipale | stampa | 10 | https://www.casalenews.it/spettacoli/teatro-municipale-presentata-la-stagione-202627-56219.html | 2026-11-04 |
| Oggi Cronaca | stampa | 10 | https://www.oggicronaca.it/2026/12/alessandria-si-accende-il-natale-2026-tra-villaggio-di-babbo-natale-parate-luminose-concerti-e-mostre | 2026-12-05 |
| scripomarket.com | aggregatore | 9 | https://scripomarket.com/aste-eventi/mese/2027-01 (+8 altre pagine) | 2027-01-01 |
| Comune di Valenza | ufficiale | 8 | https://www.comune.valenza.al.it/it-it/vivere-il-comune/eventi (+7 altre pagine) | 2026-12-30 |
| Comune di Tortona | ufficiale | 7 | https://www.comune.tortona.al.it/it/vivere/eventi/eventi-sociali (+6 altre pagine) | 2026-12-27 |
| Comune di Arquata Scrivia | ufficiale | 3 | https://comune.arquatascrivia.al.it/tipi_evento/raduno-di-comunita (+1 altre pagine) | 2026-12-29 |
| Comune di Casale Monferrato | ufficiale | 3 | https://comune.casale-monferrato.al.it/eventi/koch-eleganti-metamorfosi (+2 altre pagine) | 2026-12-02 |
| Ricerca web: Alessandria | aggregatore | 3 | https://www.ticketone.it/venue/teatro-alessandrino-18473 | 2026-12-21 |
| Agenda Sabauda | stampa | 2 | https://agendasabauda.eu/it/evenement/concerto-di-capodanno-music-hall-di-casale-monferrato (+1 altre pagine) | 2026-12-30 |
| Radio Gold | stampa | 2 | https://radiogold.it/news-alessandria/eventi/450222-fiera-san-baudolino-2026-programma-alessandria-cibo-vino-tartufi-gusto | 2026-11-04 |
| Rural Pop-Up (Ovada, feste ed eventi) | aggregatore | 2 | https://rural-pop-up.com/it/comuni/ovada-360/eventi | 2026-11-06 |
| Visit Alessandria | ufficiale | 2 | https://visitalessandria.it/eventi-alessandria | 2026-11-04 |
| Comune di Serravalle Scrivia | ufficiale | 1 | https://comune.serravalle-scrivia.al.it/eventi/prevenzione-del-gioco-dazzardo-patologico | 2026-11-26 |
| Il Cantone | organizzatore | 1 | https://ilcantonepub.wixsite.com/pub85/eventi | 2026-11-22 |
| Ricerca web: Casale Monferrato | aggregatore | 1 | https://www.ilpiccolo.net/2026/12/05/casale-monferrato-natale-2026-eventi-pista-di-ghiaccio | 2027-01-01 |
| il Tacco di Bacco - Teatro Municipale Casale Monferrato | aggregatore | 1 | https://iltaccodibacco.it/casale-monferrato/teatro-municipale | 2026-11-04 |
| Ricerca web: Alessandria | aggregatore | 1 | https://palaner.com/events/vivaticket-4020860194 | 2026-12-21 |
| Procom - Fiera di Sant'Andrea 2026 | aggregatore | 1 | https://www.procom-on-line.it/fiere/fiera-di-sant-andrea.html | 2026-11-06 |

### Biella (BI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Biella | ufficiale | 20 | https://comune.biella.it/wp-content/uploads/sites/150/2026/10/Libretto-Biella-26-27-def-1.pdf (+1 altre pagine) | 2026-12-30 |
| cheventi.it: Biella | aggregatore | 19 | https://www.cheventi.it/regioni/piemonte/biella/biella (+13 altre pagine) | 2026-12-30 |
| Il Contato del Canavese | organizzatore | 12 | https://ilcontato.it/downloads/Pieghevole-Cossato-26-27-sfogliabile.pdf | 2026-12-31 |
| Comune di Vigliano Biellese | ufficiale | 8 | https://www.comune.vigliano.bi.it/it-it/appuntamenti | 2026-11-30 |
| Comune di Cossato | ufficiale | 6 | https://comune.cossato.bi.it/eventi/lo-schiaccianoci (+5 altre pagine) | 2026-12-17 |
| NewsBiella | stampa | 6 | https://www.newsbiella.it/2026/12/13/leggi-notizia/argomenti/eventi-5/articolo/tante-cose-da-fare-a-biella-domenica-13-dicembre.html | 2026-12-13 |
| ATL Biella - Eventi nel Biellese | ufficiale | 5 | https://www.atl.biella.it/stampa-eventi?p_p_id=mkspconfigurable_WAR_suggestomkspportlet&p_p_lifecycle=2&p_p_resource_id=html | 2026-11-03 |
| Il Lago Maggiore | ufficiale | 4 | https://www.illagomaggiore.it/eventi (+3 altre pagine) | 2026-11-22 |
| Comune di Valdilana | ufficiale | 2 | https://www.comune.valdilana.bi.it/Eventi | 2026-12-04 |

### Verbano-Cusio-Ossola (VB)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Verbania | ufficiale | 41 | https://www.comune.verbania.it/Vivere-il-comune/Eventi/Verbania-Musica2 (+40 altre pagine) | 2026-12-29 |
| Il Lago Maggiore | ufficiale | 21 | https://www.illagomaggiore.it/eventi/verbania-on-ice-2026 (+20 altre pagine) | 2026-12-30 |
| Stresa Turismo (Pro Loco / Comune di Stresa) | ufficiale | 21 | https://www.stresaturismo.it/it/eventi (+8 altre pagine) | 2026-12-08 |
| Ossolanews | stampa | 16 | https://ossolanews.it/2026/12/08/leggi-notizia/argomenti/eventi-28/articolo/domodossola-si-prepara-ai-mercatini-di-natale-due-giorni-tra-artigianato-musica-e-tradizioni.html (+1 altre pagine) | 2026-12-11 |
| Novara: novaratoday.it, agenda eventi | stampa | 8 | https://www.novaratoday.it/eventi | 2026-12-31 |
| Piemonte dal Vivo | ufficiale | 7 | https://piemontedalvivo.it/cartellone/?season=Villadossola&type=stagione | 2027-01-01 |
| cheventi.it: Verbania | aggregatore | 2 | https://www.cheventi.it/eventi/2026-templari-verbania-vb (+1 altre pagine) | 2026-12-02 |
| Comune di Gravellona Toce | ufficiale | 2 | https://www.comune.gravellonatoce.vb.it/it-it/vivere-il-comune/eventi/mostra-d-arte-e-presentazione-libro-caro-bastardo-133572-1-698a84922c44ab5272f5652b16ec78d7 (+1 altre pagine) | 2026-11-27 |
| VisitOmegna - Eventi | ufficiale | 2 | https://www.visitomegna.it/it/news | 2026-11-06 |
| BLS - Mercatino di Natale di Domodossola | aggregatore | 1 | https://www.bls.ch/it/freizeit-und-ferien/events/domodossola-weihnachtsmarkt | 2026-11-05 |
| Comune di Cannobio | ufficiale | 1 | https://comune.cannobio.vb.it/vivere-il-comune/eventi/concerto-gospel-coro-white-spirit-5620 | 2026-12-03 |
| Comune di Villadossola | ufficiale | 1 | https://www.comune.villadossola.vb.it/it-it/vivere-il-comune/eventi/i-consigli-dei-carabinieri-contro-le-truffe-133795-1-7954186f0bc2b61a9a13bfac24bb7409 | 2026-11-30 |
| Comune di Verbania - Eventi | ufficiale | 1 | https://eventi.comune.verbania.it/Eventi/XX-MOSTRA-DELLA-CAMELIA-INVERNALE-2026 | 2026-11-03 |

## Valle d'Aosta

### Valle d'Aosta (AO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| aostasera.it | stampa | 56 | https://aostasera.it/cosa-fare-ad-aosta (+44 altre pagine) | 2027-01-01 |
| Saison Culturelle | organizzatore | 38 | https://saisonculturellevda.it/spettacoli (+26 altre pagine) | 2027-01-01 |
| Agenda Sabauda | stampa | 27 | https://agendasabauda.eu/it/valle-d-aosta/carmen (+26 altre pagine) | 2027-01-01 |
| Forte di Bard | ufficiale | 20 | https://www.fortedibard.it/eventi (+17 altre pagine) | 2026-12-31 |
| Valle d'Aosta Heritage | ufficiale | 19 | https://valledaostaheritage.com/whats-on (+11 altre pagine) | 2026-12-29 |
| Visit Saint-Vincent | ufficiale | 13 | https://insaintvincent.it/it/eventi (+5 altre pagine) | 2026-12-30 |
| La Vallée Notizie | stampa | 13 | https://www.lavalleenotizie.it/cultura-e-spettacolo/saison-culturelle-si-alza-il-sipario-tra-i-protagonisti-malika-ayane-carlo-lucarelli-e-sigfrido-ranucci | 2026-12-31 |
| Gazzetta Matin | stampa | 6 | https://www.gazzettamatin.com/2026/11/03/saison-culturelle-dal-4-novembre-biglietti-per-gli-spettacoli-di-dicembre | 2026-11-04 |
| sagrahunters.it | stampa | 6 | https://www.sagrahunters.it/blog/carnevale-2027 | 2026-12-30 |
| notizie.it Aosta | stampa | 4 | https://aosta.notizie.it/natale-in-valle-daosta-eventi-e-programma-dal-25-al-27-dicembre (+2 altre pagine) | 2026-12-26 |
| La Saint-Ours | organizzatore | 4 | https://lasaintours.it/evento/la-saint-ours | 2026-12-30 |
| Regione Autonoma Valle d'Aosta - Mostre in evidenza | ufficiale | 4 | https://www.regione.vda.it/cultura/mostre_musei/mostre_in_evidenza_i.aspx (+1 altre pagine) | 2026-12-30 |
| pixidia.com | stampa | 2 | https://pixidia.com/it/fiera-di-sant-orso-2027-aosta | 2026-12-30 |
| kivo-app.it | stampa | 1 | https://kivo-app.it/blog/parcheggio-fiera-sant-orso-aosta | 2026-12-30 |
| Marché Vert Noël Aosta | organizzatore | 1 | https://www.mercatinodinataleaosta.it/ | 2026-11-04 |
| SagraMap | aggregatore | 1 | https://sagramap.com/evento/carnevale-di-verres | 2026-12-30 |

## Lombardia

### Varese (VA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Gallarate | aggregatore | 73 | https://www.cheventi.it/regioni/lombardia/varese/busto-arsizio (+47 altre pagine) | 2027-01-01 |
| Comune di Busto Arsizio, eventi | ufficiale | 69 | https://www.comune.bustoarsizio.va.it/it/eventi (+65 altre pagine) | 2026-12-26 |
| Teatro di Varese | organizzatore | 50 | https://www.teatrodivarese.com/ (+49 altre pagine) | 2026-12-31 |
| VareseNews | stampa | 43 | https://www.varesenews.it/cosa-fare-varese-eventi (+13 altre pagine) | 2027-01-01 |
| Comune di Castellanza | ufficiale | 37 | https://www.comune.castellanza.va.it/vivere-il-comune/eventi (+32 altre pagine) | 2027-01-01 |
| Comune di Gallarate | ufficiale | 32 | https://www.comune.gallarate.va.it/vivere-il-comune/eventi/prodigi (+31 altre pagine) | 2026-12-22 |
| Comune di Vergiate | ufficiale | 27 | https://www.comune.vergiate.va.it/it/eventi/sull-amore (+26 altre pagine) | 2026-12-06 |
| LegnanoNews | stampa | 25 | https://www.legnanonews.com/category/eventi | 2026-11-30 |
| la Prealpina | stampa | 24 | https://www.prealpina.it/sezioni/1150/agenda (+5 altre pagine) | 2027-01-01 |
| Comune di Lonate Pozzolo | ufficiale | 23 | https://www.comune.lonatepozzolo.va.it/it/eventi/workshop-di-fotografia (+22 altre pagine) | 2026-12-24 |
| Comune di Olgiate Olona | ufficiale | 21 | https://comune.olgiateolona.va.it/eventi (+13 altre pagine) | 2026-12-26 |
| EventiDiZona | aggregatore | 19 | https://www.eventidizona.it/evento/maratona-dei-laghi-2027-varese (+18 altre pagine) | 2027-01-01 |
| Teatro Sociale di Busto Arsizio, Accabadora | ufficiale | 19 | https://www.teatrosociale.it/categoria-spettacoli/fuori-stagione (+17 altre pagine) | 2026-12-23 |
| Comune di Luino | ufficiale | 18 | https://www.comune.luino.va.it/eventi (+16 altre pagine) | 2026-12-29 |
| Comune di Tradate | ufficiale | 15 | https://comune.tradate.va.it/vivere-il-comune/evento/digger (+13 altre pagine) | 2026-11-28 |
| Comune di Venegono Inferiore | ufficiale | 14 | https://www.comune.venegonoinferiore.va.it/it/eventi/il-vino-mon-amour (+13 altre pagine) | 2026-12-30 |
| Comune di Cardano al Campo | ufficiale | 13 | https://comune.cardanoalcampo.va.it/vivere-il-comune/eventi (+9 altre pagine) | 2026-12-29 |
| Comune di Casorate Sempione | ufficiale | 13 | http://www.comune.casoratesempione.va.it/eventi/MLOL.html (+12 altre pagine) | 2026-11-29 |
| Comune di Ferno | ufficiale | 13 | https://www.comune.ferno.va.it/it/eventi/insieme-in-musica (+12 altre pagine) | 2026-12-29 |
| Comune di Caronno Pertusella | ufficiale | 11 | https://www.comune.caronnopertusella.va.it/it/eventi/cerimonia-18enni (+10 altre pagine) | 2026-12-03 |
| Comune di Sesto Calende | ufficiale | 11 | https://www.comune.sesto-calende.va.it/vivere-il-comune/eventi/Piero-Manciocchi-Cori (+10 altre pagine) | 2026-12-02 |
| Comune di Induno Olona - Eventi | ufficiale | 9 | https://comune.induno-olona.va.it/argomenti/argomento-dettaglio/3106388 (+1 altre pagine) | 2026-11-18 |
| Comune di Gerenzano - Eventi | ufficiale | 8 | https://www.comune.gerenzano.va.it/it/eventi (+6 altre pagine) | 2026-12-20 |
| Comune di Ispra | ufficiale | 8 | https://comune.ispra.va.it/vivere-il-comune/eventi (+6 altre pagine) | 2026-12-25 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 8 | https://www.procedimenti.servizirl.it/sagre/public/programma/27199 (+7 altre pagine) | 2026-12-29 |
| Circolo Quarto Stato | organizzatore | 6 | https://circoloquartostato.it/eventi | 2026-12-07 |
| Galla Rangeles (dal calendario del Comune di Angera) | stampa | 6 | https://gallarangeles.com/2026/12/01/angera-accende-il-natale-2026-un-mese-di-eventi-tra-mercatini-musica-e-tradizioni | 2026-12-12 |
| Comune di Vedano Olona | ufficiale | 5 | https://comune.vedano-olona.va.it/eventi/3681511/world-book-club (+4 altre pagine) | 2027-01-01 |
| Comune di Carnago | ufficiale | 4 | https://www.comune.carnago.va.it/ | 2026-12-11 |
| Comune di Saronno | ufficiale | 4 | https://www.comune.saronno.va.it/ | 2026-11-21 |
| Comune di Somma Lombardo | ufficiale | 4 | https://comune.sommalombardo.va.it/vivere-il-comune/evento/libere-di-vivere (+3 altre pagine) | 2026-11-21 |
| Eventbrite | aggregatore | 3 | https://www.eventbrite.it/e/biglietti-dd4-at-vcc-show-1-2006367879337 (+2 altre pagine) | 2026-12-26 |
| Ricerca web: Busto Arsizio | aggregatore | 3 | https://lombardia.piazzainfesta.it/varese (+2 altre pagine) | 2026-12-31 |
| scripomarket.com | aggregatore | 3 | https://scripomarket.com/evento/malpensa-2-3-ottobre-2027 (+2 altre pagine) | 2027-01-01 |
| Comune di Lavena Ponte Tresa | ufficiale | 2 | https://comune.lavenapontetresa.va.it/eventi/3692442/eventi-natale-2026 (+1 altre pagine) | 2026-12-18 |
| Comune di Samarate | ufficiale | 2 | https://www.comune.samarate.va.it/Vivere-il-comune/Eventi/Volare-terza-edizione3 (+1 altre pagine) | 2026-12-29 |
| Feltrinelli Editore | organizzatore | 2 | https://www.feltrinellieditore.it/appuntamenti/2026/12/16/aurora-tamigio-presenta-otto-ragazze-a-gallarate (+1 altre pagine) | 2026-12-30 |
| in-Lombardia (Regione Lombardia) | ufficiale | 2 | https://www.in-lombardia.it/evento/novembre-2026-i-principali-eventi-provincia-di-varese | 2026-11-04 |
| Museo MA*GA | ufficiale | 2 | https://www.museomaga.it/ | 2026-11-03 |
| Cinema Teatro Auditorio - Cassano Magnago | organizzatore | 1 | https://www.auditoriocassano.it/ | 2026-11-04 |
| Comune di Besnate | ufficiale | 1 | https://www.comune.besnate.va.it/eventi | 2026-11-13 |
| Comune di Gorla Minore | ufficiale | 1 | https://comune.gorlaminore.va.it/eventi/3680651/festival-libro-vii-edizione-giovedi-26-novembre | 2026-11-26 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/beauty-experience-analisi-cromatica-e-workshop-di-self-make-up-tickets-2007028708896 | 2026-12-26 |
| Ricerca web: Tradate | aggregatore | 1 | https://eventi-italiani.it/eventi/teatro/ride-bene-chi-ride-lultimo-a-tradate-2026 | 2026-12-25 |
| Fondazione Marcello Morandini | organizzatore | 1 | https://www.fondazionemarcellomorandini.com/fondazione-marcello-morandini-eventi/sintonie-stagione-concertistica-2026 | 2026-11-04 |
| Frontaliere Ticino | stampa | 1 | https://frontaliereticino.ch/articoli-frontaliere/mostre-maga-gallarate-2026 | 2026-11-03 |
| Giraitalia | aggregatore | 1 | https://www.giraitalia.com/sagra/lombardia/festa-santantonio-abate-3 | 2026-12-30 |
| Il Lago Maggiore | ufficiale | 1 | https://www.illagomaggiore.it/eventi/natale-al-sacro-monte-di-varese | 2026-12-30 |
| Luinonotizie | stampa | 1 | https://www.luinonotizie.it/2026/11/05/luino-un-libro-in-mano-per-dire-no-alla-violenza-sabato-un-raduno-a-palazzo-verbania/588033 | 2026-11-05 |
| sagrahunters.it | stampa | 1 | https://www.sagrahunters.it/sagre/festa-di-sant-antonio-abate-saronno-2027 | 2026-12-30 |
| Ricerca web: Somma Lombardo | aggregatore | 1 | https://viaggiart.com/eventi/culturali/volandia-somma-lombardo | 2026-12-25 |

### Como (CO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| La Provincia | stampa | 69 | https://www.laprovinciadicomo.it/eventi (+16 altre pagine) | 2027-01-01 |
| Teatro Sociale di Como | ufficiale | 47 | https://teatrosocialecomo.it/calendario | 2026-12-11 |
| Comune di Erba | ufficiale | 43 | https://comune.erba.co.it/it/eventi/motoraduno (+42 altre pagine) | 2026-12-29 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| cheventi.it: Cantù | aggregatore | 28 | https://www.cheventi.it/eventi/2026-cena-con-delitto-al-ristorante-il-fiordo-di-lomazzo-co-2 (+26 altre pagine) | 2027-01-01 |
| Comune di Lurate Caccivio | ufficiale | 16 | https://www.comune.luratecaccivio.co.it/it/eventi/suoni-della-mente (+15 altre pagine) | 2026-12-24 |
| Como: quicomo.it, agenda eventi | stampa | 16 | https://www.quicomo.it/eventi | 2026-12-31 |
| Comune di Cermenate | ufficiale | 15 | https://comune.cermenate.co.it/it/eventi/quattro-passi-per-il-paese (+14 altre pagine) | 2026-12-27 |
| Comune di Lurago d'Erba | ufficiale | 12 | https://comune.luragoderba.co.it/it/eventi (+10 altre pagine) | 2026-12-31 |
| Club Modà | organizzatore | 9 | https://clubmoda.it/eventi | 2026-12-10 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 8 | https://www.procedimenti.servizirl.it/sagre/public/programma/27117 (+7 altre pagine) | 2026-12-29 |
| ComoCity | stampa | 6 | https://comocity.it/natale-como-2026-programma-eventi-mercatini-capodanno | 2026-12-06 |
| Eventbrite | aggregatore | 6 | https://www.eventbrite.it/e/the-three-tenors-in-como-nessun-dorma-tickets-2004005585653 (+5 altre pagine) | 2026-12-26 |
| Comune di Como | ufficiale | 5 | https://www.comune.como.it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-04 |
| Ricerca web: Como | aggregatore | 5 | https://lombardia.piazzainfesta.it/como/candlelight-disney-journeys-190897 (+3 altre pagine) | 2027-01-01 |
| Comune di Turate | ufficiale | 4 | https://www.comune.turate.co.it/it/events (+3 altre pagine) | 2026-12-18 |
| Teatro comunale San Teodoro - Stagione 2026/27 | ufficiale | 4 | https://www.teatrosanteodoro.it/ | 2026-11-04 |
| Carnevale Canturino | organizzatore | 3 | https://www.carnevalecanturino.com/la-sicurezza-prima-di-tutto | 2026-12-31 |
| Feltrinelli Editore | organizzatore | 3 | https://www.feltrinellieditore.it/appuntamenti/2026/10/21/federico-petroni-presenta-fiamme-americane-a-como (+2 altre pagine) | 2026-11-27 |
| Città dei Balocchi Lake Como | organizzatore | 2 | https://www.cittadeibalocchi.it/ | 2026-11-04 |
| Comune di Cabiate | ufficiale | 1 | https://www.comune.cabiate.co.it/Vivere-il-comune/Eventi/UN-LIBRO-AL-MESE3 | 2026-12-29 |
| Ricerca web: Cantù | aggregatore | 1 | https://www.comune.cantu.co.it/vivere_il_comune/eventi/evento_1452.html | 2026-12-22 |
| Comune di Villa Guardia | ufficiale | 1 | https://www.comune.villaguardia.co.it/it/eventi/pranzo-comunitario | 2026-11-30 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/era-domani-la-musica-di-maurizio-aliffi-tickets-2006449489435 | 2026-12-26 |
| Pro Loco Mariano - Calendario | organizzatore | 1 | https://www.prolocomariano.it/iniziativa/il-mercato-in-piazza-2 | 2026-11-05 |
| Rock Centrale | organizzatore | 1 | https://www.rockcentrale.com/index.php/category/eventi | 2026-11-18 |
| Ricerca web: Como | aggregatore | 1 | https://www.tomaticket.com/it-it/biglietti-candlelight-le-colonne-sonore-del-natale-como | 2026-12-21 |
| Visit Alta Valle Intelvi | ufficiale | 1 | https://www.visitaltavalleintelvi.com/eventi-alta-valle-intelvi | 2026-11-04 |

### Sondrio (SO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 50 | https://www.procedimenti.servizirl.it/sagre/public/programma/24853 (+49 altre pagine) | 2026-12-29 |
| in-Lombardia (turismo Regione Lombardia) | ufficiale | 12 | https://www.in-lombardia.it/evento/natale-insieme-chiavenna | 2026-12-09 |
| MilanoToday | stampa | 8 | https://www.milanotoday.it/social/segnalazioni/mercatini-natale-lombardia-calendario-novembre-2026.html | 2026-11-04 |
| Consorzio Turistico Sondrio e Valmalenco | ufficiale | 6 | https://eventi.sondrioevalmalenco.it/ (+5 altre pagine) | 2026-11-04 |
| Comune di Tirano | ufficiale | 5 | https://www.comune.tirano.so.it/it/eventi/closer (+4 altre pagine) | 2026-11-15 |
| Radio TSN | stampa | 5 | https://radiotsn.tv/senza-categoria/2026/11/19/a-bormio-il-natale-comincia-sugli-sci-e-finisce-tra-le-luci-dei-mercatini | 2026-12-08 |
| Comune di Sondrio | ufficiale | 4 | https://comune.sondrio.it/eventi/mellos-freak-climbers (+3 altre pagine) | 2026-12-30 |
| Porte di Valtellina - Eventi | aggregatore | 3 | https://portedivaltellina.it/eventi | 2026-11-05 |
| Ricerca web: Sondrio | aggregatore | 2 | https://calendariovaltellinese.com/eventi/sondrio-natale-2026 (+1 altre pagine) | 2026-12-24 |
| cheventi.it: Morbegno | aggregatore | 1 | https://www.cheventi.it/eventi/2026-reel-rock-20-morbegno-so | 2026-11-27 |
| Comune di Morbegno | ufficiale | 1 | https://comune.morbegno.so.it/it/eventi/alps-festival-696369 | 2026-12-06 |
| Ricerca web: Morbegno | aggregatore | 1 | https://lombardia.piazzainfesta.it/morbegno/capodanno-2027-190106 | 2026-12-28 |
| Valtellina.it | ufficiale | 1 | https://www.valtellina.it/it/eventi/sondrio-e-dintorni/eventi-mercatini-di-natale | 2026-12-09 |

### Milano (MI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Milano | aggregatore | 150 | https://www.cheventi.it/regioni/lombardia/milano/legnano (+102 altre pagine) | 2027-01-01 |
| Comune di Paderno Dugnano | ufficiale | 126 | https://www.comune.paderno-dugnano.mi.it/vivere-il-comune/eventi (+117 altre pagine) | 2027-01-01 |
| Concerti Italia | aggregatore | 88 | https://www.concerti-italia.it/concerti/lombardia/milano/luglio-2027 (+8 altre pagine) | 2026-12-31 |
| Comune di Cologno Monzese | ufficiale | 66 | https://www.comune.colognomonzese.mi.it/it/eventi (+36 altre pagine) | 2026-12-31 |
| Città di Peschiera Borromeo | ufficiale | 66 | https://www.comune.peschieraborromeo.mi.it/it/eventi (+52 altre pagine) | 2026-12-28 |
| Comune di Buccinasco | ufficiale | 65 | https://www.comune.buccinasco.mi.it/it/eventi/amicobosco (+64 altre pagine) | 2026-12-31 |
| MilanoToday – Eventi | stampa | 61 | https://www.milanotoday.it/eventi (+23 altre pagine) | 2027-01-01 |
| EventiDiZona | aggregatore | 60 | https://www.eventidizona.it/cosa-fare/arese (+59 altre pagine) | 2027-01-01 |
| RDS | stampa | 53 | https://www.rds.it/scopri/magazine/musica/concerti-2027-italia-calendario-date-artisti-stadi-palasport-biglietti | 2026-12-30 |
| Comune di Gorgonzola | ufficiale | 48 | https://comune.gorgonzola.mi.it/vivere-il-comune/eventi/?pagina=3 (+32 altre pagine) | 2026-12-05 |
| Comune di Melzo | ufficiale | 37 | https://www.comune.melzo.mi.it/it/eventi (+19 altre pagine) | 2027-01-01 |
| Comune di Cinisello Balsamo - Eventi | ufficiale | 35 | https://www.comune.cinisello-balsamo.mi.it/spip.php?article40683 (+1 altre pagine) | 2027-01-01 |
| Circolo Magnolia | organizzatore | 34 | https://www.circolomagnolia.it/event_listing_category/eventi (+14 altre pagine) | 2027-01-01 |
| Comune di Bresso | ufficiale | 34 | https://www.comune.bresso.mi.it/it/eventi/comedy-night (+33 altre pagine) | 2026-12-29 |
| Comune di Cusano Milanino | ufficiale | 34 | https://www.comune.cusano-milanino.mi.it/agenda (+24 altre pagine) | 2027-01-01 |
| Teatro Manzoni Milano | organizzatore | 33 | https://www.teatromanzoni.it/programma (+24 altre pagine) | 2026-12-31 |
| Comune di Arese | ufficiale | 32 | https://comune.arese.mi.it/vivere-il-comune/eventi/?pagina=3 (+25 altre pagine) | 2026-12-24 |
| Comune di Pioltello | ufficiale | 32 | https://www.comune.pioltello.mi.it/it/eventi/dal-e-la-moda-732189 (+31 altre pagine) | 2026-12-29 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 32 | https://www.procedimenti.servizirl.it/sagre/public/programma/27407 (+31 altre pagine) | 2026-12-29 |
| Magazzini Generali | organizzatore | 29 | https://www.magazzinigenerali.org/eventi (+24 altre pagine) | 2026-12-31 |
| Piccolo Teatro di Milano | ufficiale | 29 | https://www.piccoloteatro.org/it/pages/prossimi-spettacoli (+3 altre pagine) | 2026-12-31 |
| Comune di Gaggiano | ufficiale | 28 | https://www.comune.gaggiano.mi.it/it/eventi/un-natale-magico (+27 altre pagine) | 2026-12-27 |
| Comune di Lainate | ufficiale | 28 | https://comune.lainate.mi.it/vivere-il-comune/evento/laboratorio-in-biblioteca (+19 altre pagine) | 2026-12-26 |
| Comune di Pieve Emanuele | ufficiale | 27 | https://www.comune.pieveemanuele.mi.it/it/eventi (+20 altre pagine) | 2027-01-01 |
| LegnanoNews | stampa | 26 | https://www.legnanonews.com/category/eventi (+1 altre pagine) | 2026-11-30 |
| Comune di Cassano d'Adda | ufficiale | 24 | https://www.comune.cassanodadda.mi.it/it/eventi (+19 altre pagine) | 2027-01-01 |
| Eventi a Milano | aggregatore | 24 | https://www.eventiatmilano.it/2026/06/concerti-milano-2027-date-biglietti (+19 altre pagine) | 2027-01-01 |
| Comune di Rho | ufficiale | 22 | https://www.comune.rho.mi.it/it-it/vivere-il-comune/eventi | 2026-12-04 |
| Eventbrite | aggregatore | 22 | https://www.eventbrite.it/e/biglietti-ai-conf-2027-2003915654667 (+21 altre pagine) | 2027-01-01 |
| Ricerca «concerti Milano gennaio 2027 febbraio 2027 da» | aggregatore | 22 | https://www.milanopocket.it/concerti-milano-2027 (+13 altre pagine) | 2027-01-01 |
| Teatro Nazionale Milano | organizzatore | 22 | https://teatronazionale.it/stagione-2026-2027 (+7 altre pagine) | 2027-01-01 |
| Comune di Canegrate | ufficiale | 21 | https://comune.canegrate.mi.it/vivere-il-comune/eventi (+18 altre pagine) | 2026-12-31 |
| Comune di Sedriano | ufficiale | 21 | https://comune.sedriano.mi.it/vivere-il-comune/evento/iniziative-anpi-palestina-prima-e-dopo-le-elezioni-in-israele (+17 altre pagine) | 2027-01-01 |
| Feltrinelli Editore | organizzatore | 21 | https://www.feltrinellieditore.it/appuntamenti/2026/11/13/incontro-con-lorenza-gentile-da-scamamu (+20 altre pagine) | 2026-12-30 |
| Ricerca «mercatini fiere sagre Milano febbraio 2027» | aggregatore | 21 | https://www.milanofree.it/milano/turismo/sagre-e-mercatini-a-milano-2026-calendario-ricorrente-orari-e-consigli.html (+8 altre pagine) | 2027-01-01 |
| Comune di Settimo Milanese | ufficiale | 20 | https://comune.settimomilanese.mi.it/vivere-il-comune/eventi (+9 altre pagine) | 2026-12-24 |
| Triennale Milano | ufficiale | 20 | https://triennale.org/program/mostre (+7 altre pagine) | 2026-12-27 |
| Blue Note | organizzatore | 19 | https://bluenotemilano.com/category/show (+1 altre pagine) | 2027-01-01 |
| Comune di Cesate | ufficiale | 19 | https://comune.cesate.mi.it/vivere-il-comune/evento/uncinetto-per-giovani-creativi (+11 altre pagine) | 2026-12-03 |
| Comune di Cornaredo | ufficiale | 18 | https://comune.cornaredo.mi.it/vivere-il-comune/evento/open-day-ics-iv-novembre-in-vista-delle-iscrizioni-alla-s-2027-28 (+10 altre pagine) | 2026-12-27 |
| Comune di Gessate | ufficiale | 17 | https://www.comune.gessate.mi.it/it/eventi/festa-d-autunno (+16 altre pagine) | 2026-12-30 |
| Nidaba Theatre Milano | organizzatore | 17 | https://nidaba.it/concerti/concerti (+3 altre pagine) | 2027-01-01 |
| Teatro Arcimboldi | organizzatore | 16 | https://www.teatroarcimboldi.it/all (+8 altre pagine) | 2027-01-01 |
| Comune di Baranzate | ufficiale | 15 | https://www.comune.baranzate.mi.it/it/eventi/murder-party (+14 altre pagine) | 2026-12-05 |
| Comune di Bollate | ufficiale | 15 | https://comune.bollate.mi.it/it/eventi (+13 altre pagine) | 2027-01-01 |
| Comune di Rosate | ufficiale | 15 | https://www.comune.rosate.mi.it/it/eventi/favole-di-natale (+14 altre pagine) | 2026-12-14 |
| Comune di Cernusco sul Naviglio - Intelligenza Artificiale | ufficiale | 13 | https://comune.cernuscosulnaviglio.mi.it/novita/notizia/rassegna-natalizia-2026 (+3 altre pagine) | 2026-12-14 |
| Comune di Lacchiarella | ufficiale | 13 | https://www.comune.lacchiarella.mi.it/it/eventi/vigilia-di-natale-2025-736655 (+12 altre pagine) | 2026-12-05 |
| Comune di Vaprio d'Adda | ufficiale | 13 | https://www.comune.vapriodadda.mi.it/it/eventi/panchina-rossa (+12 altre pagine) | 2026-12-06 |
| Comune di Vignate | ufficiale | 13 | https://comune.vignate.mi.it/vivere-il-comune/evento/tipologia/evento-sociale (+11 altre pagine) | 2026-12-24 |
| Il Giorno | stampa | 13 | https://www.ilgiorno.it/cosa-fare (+6 altre pagine) | 2027-01-01 |
| Museo del Novecento - Comune di Milano | ufficiale | 13 | https://www.museodelnovecento.org/it/eventi | 2026-11-04 |
| Palazzo Reale Milano | ufficiale | 12 | https://www.palazzorealemilano.it/mostre-in-programma/mostre-2026 (+5 altre pagine) | 2026-12-27 |
| Comune di Busto Garolfo | ufficiale | 11 | https://www.comune.bustogarolfo.mi.it/it-it/vivere-il-comune/eventi (+6 altre pagine) | 2026-12-31 |
| Comune di Segrate | ufficiale | 11 | https://www.comune.segrate.mi.it/vivere-il-comune/eventi (+3 altre pagine) | 2026-12-31 |
| Comune di Garbagnate Milanese | ufficiale | 10 | https://comune.garbagnate-milanese.mi.it/vivere-il-comune/evento/home-decor (+9 altre pagine) | 2026-12-05 |
| Comune di Settala | ufficiale | 10 | https://www.comune.settala.mi.it/eventi (+9 altre pagine) | 2027-01-01 |
| Live Club | organizzatore | 10 | https://www.liveclub.it/tutti-gli-eventi | 2026-12-02 |
| Rare Sports Pub | organizzatore | 10 | https://raresportsbar.com/events | 2026-11-24 |
| Ricerca «teatro spettacoli Milano gennaio 2027 in scen» | aggregatore | 10 | https://www.teatroamilano.it/spettacoli-stagione-2026-2027-teatro-carcano-milano (+3 altre pagine) | 2027-01-01 |
| Comune di Magnago | ufficiale | 9 | https://comune.magnago.mi.it/category/event | 2026-12-20 |
| Comune di Pero | ufficiale | 9 | https://www.comune.pero.mi.it/it (+8 altre pagine) | 2026-12-25 |
| Comune di Trezzo sull'Adda | ufficiale | 9 | https://www.comune.trezzosulladda.mi.it/vivere-il-comune/eventi/kr46m0-una-teca-ricordare-eventi-diffusi-memoria-del-naufragio-di-cutro (+4 altre pagine) | 2027-01-01 |
| La Cascina Cornaredo | organizzatore | 9 | https://lacascinacornaredo.it/eventi (+1 altre pagine) | 2026-12-29 |
| Milano Fashion World | stampa | 9 | https://milanofashionworld.com/article/christmas-concerts-milan-2026-dates-venues-tickets-free-duomo-la-scala-nutcracker (+2 altre pagine) | 2026-12-27 |
| Comune di Corsico | ufficiale | 8 | https://comune.corsico.mi.it/vivere-il-comune/eventi (+6 altre pagine) | 2026-12-05 |
| Ricerca «festival feste Milano gennaio 2027 programma» | aggregatore | 8 | https://www.eventimilano.it/cosa-fare-a-gennaio-a-milano (+6 altre pagine) | 2026-12-31 |
| Palazzo Arese Borromeo | organizzatore | 8 | https://palazzoareseborromeo.it/evento | 2026-11-24 |
| The Club | organizzatore | 8 | https://www.theclubmilano.com/events | 2026-11-22 |
| Comune di Nerviano | ufficiale | 7 | https://www.comune.nerviano.mi.it/area_letturaEvento/181494/pagsistema.html (+6 altre pagine) | 2026-12-05 |
| Ricerca web: Sesto San Giovanni | aggregatore | 7 | https://lombardia.piazzainfesta.it/cusano-milanino (+6 altre pagine) | 2026-12-31 |
| Quindicinews – Natale 2026 a Cinisello Balsamo | stampa | 7 | https://quindicinews.it/2026/12/04/natale-2026-a-cinisello-balsamo-dallaccensione-dellalbero-alla-motobefana | 2026-12-14 |
| Amnesia | organizzatore | 6 | https://amnesiamilano.com/events | 2026-11-21 |
| Ricerca «festival feste Milano febbraio 2027 programma» | aggregatore | 6 | https://www.clubber.agency/eventi-febbraio-milano | 2027-01-01 |
| Comune di Magenta - iniziative patrocinate 2026 | ufficiale | 6 | https://comune.magenta.mi.it/amministrazione/associazioni-cittadine/iniziative-patrocinate/iniziative-patrocinate-anno-2026 (+2 altre pagine) | 2026-12-29 |
| Comune di Melegnano | ufficiale | 6 | https://www.comune.melegnano.mi.it/it/eventi/qui-sei-sicura (+5 altre pagine) | 2026-12-24 |
| Teatro Elfo Puccini | organizzatore | 6 | https://www.elfo.org/rassegne/tutti-gli-spettacoli.htm (+1 altre pagine) | 2026-12-28 |
| Birreria Las Vegas | organizzatore | 6 | https://lasvegascastellazzo.it/eventi | 2026-12-07 |
| Ricerca web: Sesto San Giovanni | aggregatore | 6 | https://www.ticketone.it/city/sesto-san-giovanni-215/venue/il-sistina-chapiteau-90648 | 2026-12-21 |
| Ricerca «eventi per bambini e famiglie Milano venerdì » | aggregatore | 6 | https://www.yesmilano.it/eventi/tutti-gli-eventi/villaggi-di-natale-milano (+4 altre pagine) | 2026-12-31 |
| Comune di Arconate | ufficiale | 5 | https://www.comune.arconate.mi.it/vivere-il-comune/eventi/saluti-da-arconate-la-storia-in-cartolina (+4 altre pagine) | 2026-12-27 |
| Comune di Marcallo con Casone | ufficiale | 5 | https://comune.marcalloconcasone.mi.it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-05 |
| Comune di Mediglia | ufficiale | 5 | http://www.comune.mediglia.mi.it/eventi/PRESEPI-DI-MEDIGLIA-IN-MOSTRA---V-EDIZIONE.html (+4 altre pagine) | 2026-11-28 |
| Ricerca «eventi gratuiti Milano venerdì 1 sabato 2 dom» | aggregatore | 5 | https://www.comune.milano.it/home/mostra-di-natale-a-palazzo-marino (+2 altre pagine) | 2026-12-31 |
| Comune di San Colombano al Lambro | ufficiale | 5 | https://www.comune.sancolombanoallambro.mi.it/it/eventi/santa-lucia (+4 altre pagine) | 2026-12-04 |
| Ricerca «festival feste Milano gennaio 2027 programma» | aggregatore | 5 | https://oohmilano.it/eventi/festivals | 2026-12-30 |
| Santeria Toscana 31 | organizzatore | 5 | https://www.santeria.milano.it/eventi | 2026-11-14 |
| Ricerca «teatro spettacoli Milano febbraio 2027 in sce» | aggregatore | 5 | https://www.teatro.it/teatri/lirico-milano-cartellone (+1 altre pagine) | 2027-01-01 |
| Teatro alla Scala | ufficiale | 5 | https://teatroallascala.org/it/stagione/2026-2027/balletto/lo-schiaccianoci.html (+1 altre pagine) | 2026-11-30 |
| Teatro Carcano | organizzatore | 5 | https://www.teatrocarcano.com/ (+3 altre pagine) | 2027-01-01 |
| Ricerca «mercatini fiere sagre Milano gennaio 2027» | aggregatore | 4 | https://www.activenews.it/mappa-degli-eventi-di-gennaio-tra-milano-e-la-provincia | 2026-12-31 |
| Comune di Cerro Maggiore - Tempo libero | ufficiale | 4 | https://www.comune.cerromaggiore.mi.it/novita/notizie/novita_772.html (+1 altre pagine) | 2026-11-04 |
| Comune di Rescaldina | ufficiale | 4 | https://www.comune.rescaldina.mi.it/it/eventi/cosa-succede-in-citta-732807 (+3 altre pagine) | 2026-12-04 |
| Comune di Zibido San Giacomo | ufficiale | 4 | https://www.comune.zibidosangiacomo.mi.it/it/eventi/gran-gala-di-inizio-anno (+3 altre pagine) | 2026-12-23 |
| Ricerca «concerti Milano gennaio 2027 febbraio 2027 da» | aggregatore | 4 | https://vareseguida.com/biglietti-concerto-milano-2024 | 2027-01-01 |
| Comune di Bussero | ufficiale | 3 | https://comune.bussero.mi.it/vivere-il-comune/evento/cammina-foreste (+2 altre pagine) | 2026-12-30 |
| Comune di Inveruno | ufficiale | 3 | https://www.comune.inveruno.mi.it/tipi_evento/evento-culturale (+2 altre pagine) | 2026-12-05 |
| Comune di Inzago | ufficiale | 3 | https://comune.inzago.mi.it/vivere-il-comune/eventi (+2 altre pagine) | 2026-12-04 |
| Comune di Pessano con Bornago | ufficiale | 3 | https://www.comune.pessanoconbornago.mi.it/it/eventi/christmas-reading-party (+2 altre pagine) | 2026-12-11 |
| Comune di San Giorgio su Legnano | ufficiale | 3 | https://comune.sangiorgiosulegnano.mi.it/eventi/3683845/mostra-fotografica-villa-pallavicino-ed-suoi (+2 altre pagine) | 2026-12-17 |
| Comune di Vimodrone | ufficiale | 3 | https://www.comune.vimodrone.milano.it/ | 2026-12-07 |
| Ricerca web: Paderno Dugnano | aggregatore | 3 | https://dice.fm/venue/station-live-club-eod76?lng=en-US | 2026-12-22 |
| Headbangers | organizzatore | 3 | https://headbangerspub.com/eventi | 2026-11-26 |
| Ricerca «eventi per bambini e famiglie Milano venerdì » | aggregatore | 3 | https://www.milanobiz.it/cosa-fare-milano-1-3-gennaio-2027 | 2026-12-31 |
| Ricerca «eventi per bambini e famiglie Milano domenica» | aggregatore | 3 | https://www.milanodapiccoli.it/eventi-per-bambini-a-milano-gennaio | 2026-12-27 |
| MUDEC - Mostre in corso | ufficiale | 3 | https://www.mudec.it/mostre-in-corso-2 (+1 altre pagine) | 2026-11-04 |
| Ricerca web: Cinisello Balsamo | aggregatore | 3 | https://www.saimicadove.it/lombardia/milano/trezzo-sull-adda/concerti/80s-never-die (+2 altre pagine) | 2026-12-31 |
| Ricerca «eventi per bambini e famiglie Milano venerdì » | aggregatore | 3 | https://www.viaggiapiccoli.com/cosa-fare-milano-weekend-bambini (+1 altre pagine) | 2027-01-01 |
| All Music Italia | stampa | 2 | https://www.allmusicitalia.it/concerti/unipol-forum | 2026-12-30 |
| Ricerca «festival feste Milano febbraio 2027 programma» | aggregatore | 2 | https://betogetherapp.com/blog/milano-2027-calendario-dei-principali-eventi-concerti-fiere-e-festival | 2027-01-01 |
| Artsupp | aggregatore | 2 | https://blog.artsupp.com/mostre-a-milano-2027 | 2026-12-30 |
| Comune di Cambiago | ufficiale | 2 | https://www.comune.cambiago.mi.it/it/eventi/il-confine-innaturale-people-edizioni (+1 altre pagine) | 2026-11-13 |
| Comune di Paullo | ufficiale | 2 | https://www.comune.paullo.mi.it/it/eventi/dire-fare-cantare-piccole-voci (+1 altre pagine) | 2026-11-19 |
| Comune di Pozzo d'Adda | ufficiale | 2 | https://www.comune.pozzodadda.mi.it/schedaEventoDetail/presentazione-del-libro-la-mente-radiosa (+1 altre pagine) | 2026-11-14 |
| Ricerca «eventi Milano gennaio 2027 facebook instagram» | aggregatore | 2 | https://www.cosafareamilano.it/concerti-milano-i-15-grandi-appuntamenti-da-non-perdere (+1 altre pagine) | 2026-12-29 |
| Ricerca «teatro spettacoli Milano gennaio 2027 in scen» | aggregatore | 2 | https://iltaccodibacco.it/paderno-dugnano (+1 altre pagine) | 2027-01-01 |
| LaBolla, Bollate | organizzatore | 2 | https://labollateatro.it/ | 2026-11-04 |
| LegnanoEvents - Home | aggregatore | 2 | https://www.legnanoevents.it/ | 2026-11-05 |
| Beer Banti | organizzatore | 2 | https://www.mulinobeerbanti.it/eventi | 2026-11-21 |
| Stampa Italiana | stampa | 2 | https://www.stampaitaliana.online/eventi (+1 altre pagine) | 2026-11-24 |
| The Mode Open Air | organizzatore | 2 | https://www.themode.it/eventi | 2026-11-24 |
| Ricerca «eventi Milano gennaio 2027 facebook instagram» | aggregatore | 2 | https://www.vibeevents.it/eventi/aespa-synk-complxity (+1 altre pagine) | 2026-12-28 |
| Ricerca «eventi gratuiti Milano venerdì 1 sabato 2 dom» | aggregatore | 2 | https://vintagery.it/mercatini/fiera-di-sinigaglia-milano (+1 altre pagine) | 2027-01-01 |
| Ricerca web: Rho | aggregatore | 1 | https://2night.it/5e0f64-/pranzo-di-natale-2026-la-cucina-non-il-solito-ristorante.html | 2026-12-22 |
| Ricerca web: Sesto San Giovanni | aggregatore | 1 | https://aiexhibitions.net/it/mostra/sesto-san-giovanni-jurassic-world-the-experience | 2026-12-31 |
| Banglita News | stampa | 1 | https://banglita.news/it/articolo/876/agenda-araba-di-dicembre-marcel-khalife-a-milano-nidhal-chamekh-al-mudec-e-la-festa-della-lingua-araba | 2026-12-18 |
| Ricerca «mercatini fiere sagre Milano gennaio 2027» | aggregatore | 1 | https://buzzeventmap.com/ | 2026-12-31 |
| Ricerca «cosa fare a Milano oggi domani eventi domenic» | aggregatore | 1 | https://bystaff.it/eventi/categoria/discoteche/2027-01 | 2026-12-27 |
| Ricerca «cosa fare a Milano oggi domani eventi venerdì» | aggregatore | 1 | https://www.capodannodimilano.it/capodanno-milano | 2026-12-31 |
| Ricerca web: Carugate | aggregatore | 1 | https://www.cineteatrodonbosco.net/ | 2026-12-26 |
| Comune di Cuggiono | ufficiale | 1 | https://comune.cuggiono.mi.it/eventi/3696798/corsa-babbi-natale-13-dicembre-castelletto | 2026-12-11 |
| Comune di Legnano | ufficiale | 1 | https://comune.legnano.mi.it/eventi/3688679/28-novembre-scatta-missione-natale | 2026-12-28 |
| Comune di Trezzano sul Naviglio | ufficiale | 1 | https://www.comune.trezzano-sul-naviglio.mi.it/Vivere-il-comune/Eventi/Festa-del-regalo-riciclato | 2026-12-29 |
| Ricerca «cosa fare a Milano oggi domani eventi domenic» | aggregatore | 1 | https://www.cosmopolitan.com/it/lifestyle/viaggi/a74781916/eventi-del-weekend-di-natale-e-capodanno | 2026-12-27 |
| CronacaMilano | stampa | 1 | https://cronacamilano.it/cultura-societa/112166-chiesa-di-santa-maria-nascente-al-qt8.html | 2026-12-02 |
| Ricerca «cosa fare a Milano oggi domani eventi venerdì» | aggregatore | 1 | https://www.dimensionesuonosoft.it/news/eventi-milano-natale-capodanno-2026-2027 | 2026-12-29 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.at/e/piano-cello-night-milano-alessandra-toni-luca-basile-tickets-2004579621610 | 2026-12-29 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.fr/e/new-years-eve-bar-crawl-party-milan-2027-tickets-2004420284027 | 2026-12-22 |
| Extasià | organizzatore | 1 | https://extasiadiscotopless.com/events | 2026-12-09 |
| Ricerca web: Sesto San Giovanni | aggregatore | 1 | https://www.flyventis.com/it/eventi/italia/sesto-san-giovanni/2026-12-23/moulin-rouge-il-musical | 2026-12-21 |
| Gaeta.it | stampa | 1 | https://www.gaeta.it/malena-mazza-a-milano-la-mostra-piatti-dartista-tra-fotografia-arte-e-design | 2026-11-18 |
| Giraitalia, Fiera Autunnale 2026 | aggregatore | 1 | https://www.giraitalia.com/fiera/lombardia/fiera-autunnale-2026 | 2026-11-04 |
| Il Reggino | stampa | 1 | https://www.ilreggino.it/eventi/horizon-porta-la-calabria-ad-artigiano-in-fiera-a-rho-protagonista-il-panino-con-il-pesce-spada-di-bagnara-calabra-vyqlfmld | 2026-12-06 |
| il Sole 24 Ore | stampa | 1 | https://www.ilsole24ore.com/art/l-agenda-lunedi-16-novembre-AJWUmIGC | 2026-11-16 |
| in-Lombardia (turismo della Regione Lombardia) | ufficiale | 1 | https://www.in-lombardia.it/evento/antica-fiera-di-san-martino-2026-0 | 2026-11-03 |
| InfoMilano.news | stampa | 1 | https://www.infomilano.news/capodanno-in-piazza-duomo-dopo-sette-anni-torna-il-concerto-gratuito | 2026-12-02 |
| Ricerca «mercatini fiere sagre Milano gennaio 2027» | aggregatore | 1 | https://initalia.virgilio.it/sagre-feste-milano-gennaio-2027-137408 | 2026-12-27 |
| Ricerca web: Cusano Milanino | aggregatore | 1 | https://www.jambase.com/concerts/it/~/concerts-in-cusano-milanino | 2026-12-25 |
| Ricerca «cosa fare a Milano oggi domani eventi venerdì» | aggregatore | 1 | https://www.megamodo.com/spirit-de-milan-capodanno-2027-ex-macello | 2026-12-29 |
| Mentelocale | stampa | 1 | https://www.mentelocale.it/milano/149007-inverno-ai-bagni-misteriosi-2026-a-milano-mercatini-pista-di-pattinaggio-e-lo-svelamento-dell-orologio-storico-restaurato.htm | 2026-12-01 |
| Mercati di Milano | aggregatore | 1 | https://mercatidimilano.com/mercatini-di-natale/oh-bej-oh-bej | 2026-11-04 |
| Ricerca web: Cerro Maggiore | aggregatore | 1 | https://www.milanoweekend.it/articoli/antonio-albanese-cerro-maggiore-salute | 2026-12-26 |
| Mondo Milano | stampa | 1 | https://mondomilano.it/eventi/teatro/un-magico-natale-con-carolina-milano-2026 | 2026-12-01 |
| Ricerca «mostre in corso Milano gennaio 2027 museo fin» | aggregatore | 1 | https://www.omnimilano.it/articoli/mostre-milano-2026-2027-programma-musei-civici | 2026-12-29 |
| OperaClick | stampa | 1 | https://www.operaclick.com/news/2026/05/29/presentata-oggi-la-stagione-dopera-balletto-e-concerti-20262027-del-teatro-alla-scala | 2026-11-30 |
| Osservatorio Bilanci Sostenibilità | stampa | 1 | https://www.osservatoriobilancisostenibilita.it/trust-economy-evento-assofranchising-franchising-sostenibile | 2026-12-29 |
| Paullo Cultura (sito della Città di Paullo) | ufficiale | 1 | https://www.paullocultura.it/ | 2026-11-06 |
| Fondazione Ema PesciolinoRosso ETS - scheda evento | organizzatore | 1 | https://www.pesciolinorosso.org/it-it/incontro-con-gianpietro-ghidini-a-paderno-dugnano.aspx | 2026-11-06 |
| Ricerca web: Nerviano | aggregatore | 1 | https://portaleventi.it/evento/eventi-natale-a-nerviano | 2026-12-25 |
| Ricerca web: Rho | aggregatore | 1 | https://www.rivistamusica.com/teatro-musica-e-danza-a-rho-dal-barbiere-firmato-michieletto-a-elio | 2026-12-31 |
| Ricerca web: Melzo | aggregatore | 1 | https://sagramap.com/evento/natale-creativo-in-s-andrea-di-melzo | 2026-12-25 |
| Ricerca «festival feste Milano febbraio 2027 programma» | aggregatore | 1 | https://www.searchon.it/it/edutech/eventi/ai-festival | 2027-01-01 |
| Ricerca «festival feste Milano gennaio 2027 programma» | aggregatore | 1 | https://siviaggia.it/notizie/sagre-feste-lombardia-gennaio-2027/612752 | 2026-12-28 |
| Ricerca web: Paderno Dugnano | aggregatore | 1 | https://www.truemetal.it/heavy-metal-news/aborym-a-gennaio-a-paderno-dugnano-mi-1254783 | 2027-01-01 |
| Ricerca web: Rho | aggregatore | 1 | https://visitrho.it/evento/natale-2026-rho-sul-ghiaccio | 2026-12-22 |
| Vita.it | stampa | 1 | https://vita.it/agenda/gospel-light-vocal-ensemble-friends-musica-solidale | 2026-12-02 |

### Bergamo (BG)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Nembro | ufficiale | 54 | https://www.comune.nembro.bg.it/it/eventi (+51 altre pagine) | 2026-12-30 |
| Comune di Albino | ufficiale | 45 | https://www.comune.albino.bg.it/it/eventi (+38 altre pagine) | 2027-01-01 |
| cheventi.it: Bergamo | aggregatore | 42 | https://www.cheventi.it/regioni/lombardia/bergamo/bergamo (+27 altre pagine) | 2026-12-31 |
| Comune di Martinengo | ufficiale | 36 | https://www.comune.martinengo.bg.it/it/eventi/filandone-in-giallo (+29 altre pagine) | 2026-12-11 |
| Comune di Treviglio | ufficiale | 36 | https://www.comune.treviglio.bg.it/it/eventi/ahi-maria (+35 altre pagine) | 2027-01-01 |
| Comune di Caravaggio | ufficiale | 30 | https://www.comune.caravaggio.bg.it/it/eventi/domenica-in-scena-2027 (+26 altre pagine) | 2026-12-29 |
| Comune di Ponte San Pietro | ufficiale | 29 | https://www.comune.pontesanpietro.bg.it/vivere-il-comune/eventi/dettaglio-evento/Aperibook-00005 (+28 altre pagine) | 2026-12-29 |
| Comune di Lovere | ufficiale | 27 | https://www.comune.lovere.bg.it/vivere-il-comune/eventi/natale-con-dickens (+26 altre pagine) | 2026-12-27 |
| Comune di Brusaporto | ufficiale | 22 | https://www.comune.brusaporto.bg.it/vivere-il-comune/eventi/dettaglio-evento/Concerto-di-Natale-2026 (+21 altre pagine) | 2026-12-29 |
| Comune di Seriate | ufficiale | 22 | https://comune.seriate.bg.it/vivere-il-comune/eventi (+10 altre pagine) | 2027-01-01 |
| Comune di Dalmine | ufficiale | 21 | https://www.comune.dalmine.bg.it/it/eventi/solaris (+20 altre pagine) | 2026-12-30 |
| Comune di Cologno al Serio, Nati per leggere in festa 2026 | ufficiale | 20 | https://www.comune.colognoalserio.bg.it/vivere-il-comune/eventi (+18 altre pagine) | 2026-12-31 |
| Comune di Alzano Lombardo | ufficiale | 19 | https://www.comune.alzano.bg.it/vivere-il-comune/eventi (+15 altre pagine) | 2026-12-24 |
| Comune di Grumello del Monte | ufficiale | 18 | https://www.comune.grumellodelmonte.bg.it/vivere-il-comune/eventi/invecchiamento-attivo-tre-pomeriggi-di-informazione-e-prevenzione-grumello-del-monte (+15 altre pagine) | 2026-12-27 |
| Comune di Mapello | ufficiale | 17 | https://www.comune.mapello.bg.it/vivere-il-comune/eventi/dettaglio-evento/Eventi-di-Natale-a-Mapello (+13 altre pagine) | 2026-12-24 |
| Comune di Treviolo | ufficiale | 17 | https://www.comune.treviolo.bg.it/it/eventi/commissione-biblioteca-e-cultura (+16 altre pagine) | 2026-12-29 |
| Comune di Osio Sotto | ufficiale | 16 | https://www.comune.osiosotto.bg.it/it/eventi/osio-sotto-settimana-internazionale-contro-la-violenza-sulle-donne (+11 altre pagine) | 2026-12-26 |
| Comune di Ranica | ufficiale | 16 | https://www.comune.ranica.bg.it/it/eventi/femminile-singolare (+15 altre pagine) | 2026-12-02 |
| Comune di Zogno | ufficiale | 16 | https://www.comune.zogno.bg.it/citta/eventi/eventi (+14 altre pagine) | 2026-12-20 |
| Comune di Bergamo | ufficiale | 15 | https://www.comune.bergamo.it/notizie/santa-lucia-2026-bergamo | 2026-12-04 |
| Comune di Terno d'Isola | ufficiale | 14 | https://www.comune.ternodisola.bg.it/vivere-il-comune/eventi/sabato-biblioteca-1 (+9 altre pagine) | 2026-11-21 |
| Comune di Boltiere | ufficiale | 13 | https://www.comune.boltiere.bg.it/vivere-il-comune/eventi/dettaglio-evento/Concerto-Gospel (+12 altre pagine) | 2026-12-24 |
| Donizetti Opera Festival - Calendario | ufficiale | 12 | https://www.donizettiopera.org/it | 2026-11-04 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 12 | https://www.procedimenti.servizirl.it/sagre/public/programma/24763 (+11 altre pagine) | 2026-12-29 |
| Comune di Calcio | ufficiale | 11 | https://www.comune.calcio.bg.it/it/eventi/vivi-il-natale (+4 altre pagine) | 2026-12-17 |
| Eventbrite | aggregatore | 11 | https://www.eventbrite.it/e/biglietti-segovia-day-2006922891393 (+10 altre pagine) | 2026-12-22 |
| Comune di Bottanuco | ufficiale | 10 | https://www.comune.bottanuco.bg.it/vivere-il-comune/eventi/robin-hood (+9 altre pagine) | 2026-12-03 |
| Comune di Calcinate | ufficiale | 9 | https://www.comune.calcinate.bg.it/vivere-il-comune/eventi/dettaglio-evento/Accendi-il-Natale (+8 altre pagine) | 2026-11-22 |
| Comune di Capriate San Gervasio | ufficiale | 9 | https://www.comune.capriate-san-gervasio.bg.it/vivere-il-comune/eventi/produzioni-ininterrotte-2026 (+6 altre pagine) | 2026-11-19 |
| Comune di Sarnico | ufficiale | 9 | https://www.comune.sarnico.bg.it/it/eventi/storie-d-inverno (+8 altre pagine) | 2026-12-04 |
| Bergamo Downtown | stampa | 8 | https://bergamodowntown.com/it/natale-a-bergamo | 2026-12-06 |
| Bolgia | organizzatore | 8 | https://www.bolgia.it/eventi | 2026-12-06 |
| Comune di Pedrengo | ufficiale | 8 | https://www.comune.pedrengo.bg.it/it/eventi/cena-al-buio (+7 altre pagine) | 2026-11-25 |
| Comune di Romano di Lombardia | ufficiale | 8 | https://www.comune.romano.bg.it/vivere-il-comune/eventi (+5 altre pagine) | 2026-12-22 |
| MilanoToday | stampa | 8 | https://www.milanotoday.it/social/segnalazioni/mercatini-natale-lombardia-calendario-novembre-2026.html | 2026-11-04 |
| Comune di Mozzo | ufficiale | 7 | https://www.comune.mozzo.bg.it/vivere-il-comune/eventi/terza-universita-20262027-camminare-fa-bene-7 (+6 altre pagine) | 2026-11-21 |
| Comune di Verdello | ufficiale | 7 | https://www.comune.verdello.bg.it/vivere-il-comune/eventi/dettaglio-evento/GIRALIBRO (+6 altre pagine) | 2026-12-27 |
| Comune di Scanzorosciate | ufficiale | 6 | https://www.comune.scanzorosciate.bg.it/it/eventi/festa-patronale-di-san-rocco (+5 altre pagine) | 2026-12-30 |
| Comune di Villa d'Almè | ufficiale | 6 | https://www.comune.villadalme.bg.it/vivere-il-comune/eventi (+5 altre pagine) | 2026-11-30 |
| SanMartinoEvents Festa 2026 | organizzatore | 6 | https://www.sanmartinoevents.it/ | 2026-11-04 |
| Comune di Almenno San Salvatore | ufficiale | 5 | https://www.comune.almenno-san-salvatore.bg.it/vivere-il-comune/eventi/larte-del-presepe (+4 altre pagine) | 2026-11-21 |
| Comune di Cisano Bergamasco | ufficiale | 5 | https://www.comune.cisano.bg.it/vivere-il-comune/eventi/gruppo-di-lettura-4 (+4 altre pagine) | 2026-12-03 |
| Comune di Ciserano | ufficiale | 5 | https://www.comune.ciserano.bg.it/vivere-il-comune/eventi/natale-piazza-1 (+4 altre pagine) | 2026-11-29 |
| Comune di Cividate al Piano | ufficiale | 5 | https://www.comune.cividatealpiano.bg.it/vivere-il-comune/eventi/gita-marostica-e-asiago-13-dicembre-2026 (+4 altre pagine) | 2026-11-29 |
| Comune di Gazzaniga | ufficiale | 5 | https://www.comune.gazzaniga.bg.it/vivere-il-comune/eventi/pota-che-quiss (+4 altre pagine) | 2027-01-01 |
| Comune di Palosco | ufficiale | 5 | https://www.comune.palosco.bg.it/it/eventi/messa-e-ritrovo (+4 altre pagine) | 2026-12-23 |
| Comune di San Paolo d'Argon | ufficiale | 5 | https://www.comune.sanpaolodargon.bg.it/vivere-il-comune/eventi/dettaglio-evento/Il-cielo-di-Santa-Lucia (+4 altre pagine) | 2026-11-28 |
| Fondazione Bernareggi - Eventi e mostre | organizzatore | 5 | https://fondazionebernareggi.it/eventi-mostre | 2026-11-04 |
| Comune di Bonate Sopra | ufficiale | 4 | https://www.comune.bonatesopra.bg.it/vivere-il-comune/eventi/dettaglio-evento/Autori-sotto-lalbero-00003 (+3 altre pagine) | 2026-12-27 |
| BergamoNews - Fiera di San Martino | stampa | 3 | https://www.bergamonews.it/evento/fiera-di-san-martino-ad-alzano-le-date-delledizione-2026 (+1 altre pagine) | 2026-12-02 |
| Comune di Almenno San Bartolomeo | ufficiale | 3 | https://www.comune.almennosanbartolomeo.bergamo.it/eventi-data?data=11-11-2026 (+2 altre pagine) | 2026-11-27 |
| Comune di Fara Gera d'Adda | ufficiale | 3 | https://www.comune.farageradadda.bg.it/it/eventi/tre-una-storia-vera-di-violenza-e-rinascita (+2 altre pagine) | 2026-11-23 |
| Comune di Costa Volpino | ufficiale | 2 | https://www.comune.costavolpino.bg.it/it/eventi/raccontami-una-storia-letture-per-bambini-0-6-anni-710065-713760-730045-731737 (+1 altre pagine) | 2026-12-11 |
| Eco di Bergamo - Eventi | stampa | 2 | https://www.ecodibergamo.it/eventi/eppen/dettaglio/manifestazioni/almenno-san-bartolomeo/almenno-divino_306356 | 2026-11-04 |
| Ricerca web: Dalmine | aggregatore | 2 | https://www.eventi.bergamo.it/calendario (+1 altre pagine) | 2026-12-29 |
| Ricerca web: Bergamo | aggregatore | 2 | https://lombardia.piazzainfesta.it/bergamo/carmen-162848 (+1 altre pagine) | 2026-12-31 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/chiuduno-15-16-maggio-2027 (+1 altre pagine) | 2027-01-01 |
| BRÓ Eat.Drink | organizzatore | 1 | https://www.broeatdrink.it/eventi.html | 2026-11-16 |
| cipiesse-bs.it | aggregatore | 1 | https://www.cipiesse-bs.it/evento/claudiobaglionibergamo | 2026-12-31 |
| Comune di Albano Sant'Alessandro | ufficiale | 1 | https://www.comune.albano.bg.it/Vivere-il-comune/Eventi/INCONTRO-CON-L-AUTORE-RAUL-MONTANARI | 2026-12-29 |
| Comune di Curno | ufficiale | 1 | https://www.comune.curno.bg.it/vivere-il-comune/eventi/i-martedi-di-felicitta-unimmagine-mille-storie | 2026-11-13 |
| Comune di Villa di Serio | ufficiale | 1 | https://www.comune.villadiserio.bg.it/vivere-il-comune/eventi/presepi-mostra-itinerari-darte-e-tradizione-nel-borgo-di-villa-di-serio | 2026-11-15 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/biglietti-absolute-truth-2006303855841 | 2026-12-22 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/10/21/stefano-rossi-presenta-adolescenti-esplosivi-a-seriate | 2026-11-09 |
| in-Lombardia (turismo della Regione Lombardia) | ufficiale | 1 | https://www.in-lombardia.it/evento/festival-donizetti-opera-2026 | 2026-11-03 |
| Oriente Day - Programma Alzano Lombardo | organizzatore | 1 | https://orienteday.com/programma-bergamo-alzano-lombardo-28-29-novembre-2026 | 2026-11-04 |
| Ricerca web: Stezzano | aggregatore | 1 | https://sagramap.com/evento/abitare-il-natale-mostra-diffusa-dei-presepi-stezzano | 2026-12-28 |
| Ricerca web: Bergamo | aggregatore | 1 | https://www.teatrodonizetti.it/evento/lo-schiaccianoci/2026-12-26 | 2026-12-21 |
| Teatro Donizetti (Vivaticket) | ufficiale | 1 | https://teatrodonizetti.vivaticket.it/it/event/concerto-di-natale-il-natale-la-speranza/306330 | 2026-11-30 |
| Teatro Prova - Stagione 2026-2027 Dalmine (pieghevole) | organizzatore | 1 | https://www.teatroprova.com/wp-content/uploads/2026/10/pieghevole-2026-27-dalmine.pdf | 2026-11-05 |
| Ricerca web: Bergamo | aggregatore | 1 | https://www.tomaticket.com/it-it/biglietti-candlelight-queen-vs-abba-bergamo | 2026-12-21 |
| Ricerca web: Martinengo | aggregatore | 1 | https://vintagery.it/mercatini/mercatino-dell-antiquariato-martinengo | 2026-12-30 |

### Brescia (BS)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 220 | https://www.procedimenti.servizirl.it/sagre/public/programma/24016 (+219 altre pagine) | 2026-12-29 |
| Comune di Brescia | ufficiale | 145 | https://www.comune.brescia.it/it/eventi (+143 altre pagine) | 2026-12-31 |
| Visit Brescia | ufficiale | 76 | https://www.visitbrescia.it/eventi/colnago-cycling-festival (+74 altre pagine) | 2027-01-01 |
| Teatro Grande di Brescia | ufficiale | 58 | https://teatrogrande.it/it/calendario (+1 altre pagine) | 2026-12-29 |
| cipiesse-bs.it | aggregatore | 46 | https://www.cipiesse-bs.it/eventi/categoria/eventi (+44 altre pagine) | 2026-12-31 |
| Comune di Lumezzane | ufficiale | 44 | https://www.comune.lumezzane.bs.it/it/eventi/closer (+43 altre pagine) | 2026-12-29 |
| cheventi.it: Brescia | aggregatore | 41 | https://www.cheventi.it/regioni/lombardia/brescia/brescia (+28 altre pagine) | 2026-12-31 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| Comune di Leno | ufficiale | 30 | https://www.comune.leno.bs.it/it/eventi/mustang (+29 altre pagine) | 2026-12-29 |
| Comune di Adro | ufficiale | 28 | https://www.comune.adro.bs.it/vivere-il-comune/eventi/natale-paese-2026 (+22 altre pagine) | 2026-12-27 |
| Comune di Villa Carcina | ufficiale | 28 | https://www.comune.villacarcina.bs.it/it/eventi/sbalzi-di-luce (+27 altre pagine) | 2026-12-30 |
| Comune di Cazzago San Martino | ufficiale | 23 | https://comune.cazzago.bs.it/vivere-il-comune/eventi | 2026-12-29 |
| Comune di Concesio | ufficiale | 22 | https://www.comune.concesio.bs.it/it/eventi/butterfly (+21 altre pagine) | 2026-12-29 |
| Comune di Montichiari | ufficiale | 20 | https://www.comune.montichiari.bs.it/it/eventi/manga-fumetti-e-influencer-in-biblioteca (+19 altre pagine) | 2026-12-27 |
| Brescia.eu – Buon Natale Brescia 2026 | ufficiale | 17 | https://www.brescia.eu/en/festival-e-rassegne/buon-natale-brescia-2026 (+1 altre pagine) | 2026-12-21 |
| Comune di Mazzano | ufficiale | 15 | https://www.comune.mazzano.bs.it/area_letturaEvento/11334/pagsistema.html (+14 altre pagine) | 2026-12-05 |
| La Voce di Venezia | stampa | 15 | https://lavocedivenezia.it/nei-teatri-zed-live-un-dicembre-di-pop-jazz-musical-e-comicita | 2026-12-01 |
| Comune di Nave | ufficiale | 14 | https://www.comune.nave.bs.it/it/eventi (+13 altre pagine) | 2027-01-01 |
| Comune di Palazzolo sull'Oglio | ufficiale | 13 | https://www.comune.palazzolosulloglio.bs.it/vivere-il-comune/eventi/piccoli-mercanti-biblioteca (+12 altre pagine) | 2026-12-24 |
| Comune di Botticino | ufficiale | 12 | https://www.comune.botticino.bs.it/pagina133703_eventi.html (+11 altre pagine) | 2026-12-24 |
| Comune di Pontoglio | ufficiale | 11 | https://www.comune.pontoglio.bs.it/vivere-il-comune/eventi/come-affrontare-le-violenze-e-lo-stalking (+9 altre pagine) | 2026-11-28 |
| Brescia: bresciatoday.it, agenda eventi | stampa | 10 | https://www.bresciatoday.it/eventi | 2026-12-30 |
| Comune di Salò | ufficiale | 8 | https://www.comune.salo.bs.it/area_letturaEvento/11625/pagsistema.html (+3 altre pagine) | 2026-12-30 |
| Antica Birreria Wuhrer | organizzatore | 7 | https://anticabirreria.it/event (+1 altre pagine) | 2026-12-31 |
| Comune di Bovezzo | ufficiale | 7 | https://www.comune.bovezzo.bs.it/area_letturaEvento/11552/pagsistema.html (+6 altre pagine) | 2026-11-29 |
| Comune di Concesio | ufficiale | 7 | https://www.comune.concesio.brescia.it/it/eventi/anche-per-te (+6 altre pagine) | 2026-12-24 |
| Comune di Rovato | ufficiale | 7 | https://www.comune.rovato.bs.it/vivere-il-comune/eventi/eventi-sociali (+4 altre pagine) | 2026-12-24 |
| Comune di Vobarno | ufficiale | 7 | https://www.comune.vobarno.bs.it/area_letturaEvento/11675/pagsistema.html (+6 altre pagine) | 2026-11-30 |
| Comune di Gottolengo | ufficiale | 6 | https://www.comune.gottolengo.bs.it/it/eventi/fiaccolata-non-sei-sola (+5 altre pagine) | 2026-12-23 |
| Comune di Manerbio | ufficiale | 6 | https://www.comune.manerbio.bs.it/Vivere-il-comune/Eventi/Pranzo-della-befana (+5 altre pagine) | 2026-12-31 |
| Ricerca web: Concesio | aggregatore | 6 | https://lombardia.piazzainfesta.it/concesio (+4 altre pagine) | 2026-12-29 |
| Comune di Ospitaletto | ufficiale | 5 | https://www.comune.ospitaletto.bs.it/vivere-il-comune/eventi/open-day-servizi-0-6 (+4 altre pagine) | 2026-11-28 |
| Eventbrite | aggregatore | 5 | https://www.eventbrite.it/e/biglietti-mamma-mia-che-storia-il-musical-2004279269248 (+4 altre pagine) | 2026-12-22 |
| Pro Loco Botticino | organizzatore | 5 | https://prolocobotticino.it/eventi (+3 altre pagine) | 2026-11-22 |
| Comune di Bedizzole - Eventi | ufficiale | 4 | https://www.comune.bedizzole.bs.it/area_letturaEvento/11510/pagsistema.html (+3 altre pagine) | 2026-11-04 |
| scripomarket.com | aggregatore | 4 | https://scripomarket.com/evento/brixia-numifil-12-13-febbraio-2027-a-roncadelle (+3 altre pagine) | 2027-01-01 |
| Vivaticket - Teatro Sociale (Palazzolo sull'Oglio) | aggregatore | 4 | https://www.vivaticket.com/it/venue/teatro-sociale/8096050 (+1 altre pagine) | 2026-12-23 |
| Giornale di Brescia (aBrescia), agenda | stampa | 3 | https://abrescia.giornaledibrescia.it/ricerca?category=4 | 2026-11-05 |
| Centro Fiera Montichiari | organizzatore | 3 | https://www.centrofiera.it/ | 2026-11-05 |
| Comune di San Felice del Benaco | ufficiale | 3 | https://www.comune.sanfelicedelbenaco.bs.it/Vivere-il-comune/Eventi/Un-gennaio-da-favola (+2 altre pagine) | 2026-12-30 |
| Feltrinelli Editore | organizzatore | 3 | https://www.feltrinellieditore.it/appuntamenti/2026/10/26/stefano-rossi-presenta-adolescenti-esplosivi-a-leno (+2 altre pagine) | 2026-11-19 |
| Ricerca web: Bedizzole | aggregatore | 2 | https://buzzeventmap.com/event/048a9478-8a16-402c-ae83-3c14387fbdad (+1 altre pagine) | 2026-12-28 |
| Comune di Carpenedolo - avvisi (home) | ufficiale | 2 | https://www.comune.carpenedolo.bs.it/ | 2026-11-04 |
| Comune di Ghedi | ufficiale | 2 | https://www.comune.ghedi.brescia.it/it/eventi (+1 altre pagine) | 2026-11-15 |
| Comune di Lonato del Garda | ufficiale | 2 | https://www.comune.lonato.bs.it/vivere-il-comune/eventi/69-fiera-regionale-di-lonato-del-garda (+1 altre pagine) | 2026-12-30 |
| Comune di Provaglio d'Iseo | ufficiale | 2 | https://comune.provagliodiseo.bs.it/eventi/3647567/teatro-psicodramma (+1 altre pagine) | 2026-11-17 |
| Comune di Montichiari - Eventi | ufficiale | 2 | https://www.montichiari.it/it/categorie-eventi/61667 | 2026-11-05 |
| Weekendidea – Natale con Gusto a Iseo | aggregatore | 2 | https://weekendlombardia.it/2026/12/carnevale-bagolino-2027.html (+1 altre pagine) | 2026-12-31 |
| Comune di Castel Mella - news | ufficiale | 1 | https://www.comune.castelmella.bs.it/it/news/un-libro-per-piacere | 2026-11-04 |
| Comune di Gussago - Eventi | ufficiale | 1 | https://www.comune.gussago.bs.it/EG0/EGSCHTST38.HBL?en=egt61&MESSA=PUBBLICA | 2026-11-05 |
| Comune di Lograto | ufficiale | 1 | https://www.comune.lograto.bs.it/Vivere-il-comune/Eventi/La-MAGIA-DEL-CINEMA6 | 2026-12-30 |
| Comune di Pralboino | ufficiale | 1 | https://www.comune.pralboino.bs.it/Vivere-il-comune/Eventi/Clitemnestra | 2026-12-30 |
| Comune di Rezzato | ufficiale | 1 | https://www.comune.rezzato.bs.it/area_letturaEvento/11764/pagsistema.html | 2026-12-29 |
| Comune di Roncadelle | ufficiale | 1 | https://www.comune.roncadelle.bs.it/documento/archivio-eventi-e-manifestazioni | 2026-11-25 |
| Comune di Torbole Casaglia | ufficiale | 1 | https://comune.torbole-casaglia.bs.it/eventi/3678970/sostegno-diritti-caregiver-familiari-incontro | 2026-11-15 |
| Dovesagrare (dati Regione Lombardia, sagre e fiere su area pubblica) | aggregatore | 1 | https://www.dovesagrare.it/evento/alfianello/aspettando-il-natale-2026-alfianello-2026-12-08-open-lombardia-sagre-26449 | 2026-11-04 |
| GardaDay - Handel's Messiah concerto 2026 | aggregatore | 1 | https://www.gardaday.com/en/events/desenzano-del-garda/2026-11-07-handel-s-messiah-concerto | 2026-11-05 |
| Ricerca web: Brescia | aggregatore | 1 | https://www.giornaledibrescia.it/cultura/musica/rkomi-torna-a-brescia-concerto-al-brixia-forum-il-5-maggio-2027-xhym5nsi | 2026-12-30 |
| in-Lombardia (turismo della Regione Lombardia) | ufficiale | 1 | https://www.in-lombardia.it/evento/24a-rassegna-della-microeditoria-italiana | 2026-11-03 |
| Teatro Politeama Manerbio - programma | ufficiale | 1 | https://politeamamanerbio.it/ | 2026-11-05 |
| Radio Bruno Brescia | stampa | 1 | https://www.radiobrunobrescia.it/in-primo-piano/2026/12/30/pontoglio-torna-la-sagra-del-casoncello-dal-4-al-17-gennaio-la-141a-festa-di-santantonio-abate | 2026-12-31 |
| Ricerca web: Salò | aggregatore | 1 | https://sagramap.com/evento/mercatini-di-natale-di-salo | 2026-12-30 |
| Teatro di Pontevico | organizzatore | 1 | https://teatropontevico.it/palinsesto/amiche-mai-omaggio-a-mina-e-ornella-vanoni | 2026-12-02 |
| Ricerca web: Leno | aggregatore | 1 | https://trovasagre.com/evento/natale-a-leno-leno-bs-2026 | 2026-12-26 |
| Ricerca web: Brescia | aggregatore | 1 | https://vivibrescia.it/evento/disney-musical-world-2026-12-27 | 2026-12-21 |

### Pavia (PV)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Vigevano | aggregatore | 48 | https://www.cheventi.it/regioni/lombardia/pavia/pavia (+28 altre pagine) | 2026-12-30 |
| Comune di Voghera | ufficiale | 41 | https://www.comune.voghera.pv.it/it/eventi/gioco-mortale (+40 altre pagine) | 2026-12-26 |
| Comune di Pavia | ufficiale | 31 | https://www.comune.pavia.it/vivere-comune/eventi/natale-pavia (+6 altre pagine) | 2026-12-04 |
| Comune di Vigevano | ufficiale | 23 | https://comune.vigevano.pv.it/vivere-il-comune/eventi (+19 altre pagine) | 2027-01-01 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 22 | https://www.procedimenti.servizirl.it/sagre/public/programma/27084 (+21 altre pagine) | 2026-12-29 |
| Comune di Siziano | ufficiale | 13 | https://comune.siziano.pv.it/vivere-il-comune/eventi/pranzo-di-natale (+12 altre pagine) | 2026-12-24 |
| in-Lombardia – Natale a Pavia 2026 | ufficiale | 9 | https://in-lombardia.it/evento/natale-pavia-2026 (+2 altre pagine) | 2026-12-13 |
| MilanoToday | stampa | 8 | https://www.milanotoday.it/social/segnalazioni/mercatini-natale-lombardia-calendario-novembre-2026.html | 2026-11-04 |
| Comune di Vidigulfo | ufficiale | 7 | https://comune.vidigulfo.pv.it/it/eventi/foglie-di-sale (+6 altre pagine) | 2026-11-22 |
| pavia.app (agenda eventi) | aggregatore | 6 | https://pavia.app/eventi | 2026-11-06 |
| Comune di Gambolò | ufficiale | 4 | https://www.comune.gambolo.pv.it/it/eventi (+3 altre pagine) | 2026-12-04 |
| Comune di Stradella | ufficiale | 3 | https://www.comune.stradella.pv.it/ | 2026-12-07 |
| Comune di Cava Manara | ufficiale | 2 | https://www.comune.cavamanara.pv.it/it-it/vivere-il-comune/eventi/storico (+1 altre pagine) | 2027-01-01 |
| Comune di Landriano | ufficiale | 2 | https://comune.landriano.pv.it/eventi/3695084/gruppo-lettura (+1 altre pagine) | 2026-12-05 |
| Comune di Mortara - Stagione Teatrale Auditorium Città di Mortara | ufficiale | 2 | https://www.comune.mortara.pv.it/vivere_il_comune/eventi/evento_57.html (+1 altre pagine) | 2026-11-05 |
| Comune di Rivanazzano Terme | ufficiale | 2 | https://www.comune.rivanazzanoterme.pv.it/it/eventi/aspettando-il-natale-in-biblioteca-735783 (+1 altre pagine) | 2026-11-28 |
| Feltrinelli Editore | organizzatore | 2 | https://www.feltrinellieditore.it/appuntamenti/2026/11/20/incontro-con-aurora-tamigio-a-vigevano (+1 altre pagine) | 2026-11-29 |
| Ricerca web: Pavia | aggregatore | 2 | https://radiogold.it/news-pavia/cronaca-pavia/455975-capodanno-2027-pavia-provincia-eventi | 2026-12-31 |
| Ricerca web: Pavia | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-rido-ce-open-stand-up-comedy-al-pozzo-di-pavia-2007058023577?aff=ebdssbdestsearch | 2026-12-31 |
| Ricerca web: Pavia | aggregatore | 1 | https://mailticket.it/evento/56180/mami-christmas-edition | 2026-12-21 |
| Ricerca web: Pavia | aggregatore | 1 | https://www.paviafree.it/eventi/cosa-fare-a-pavia-nel-weekend.html | 2026-12-31 |
| Ricerca web: Voghera | aggregatore | 1 | https://www.saimicadove.it/lombardia/pavia/voghera/teatro/medico-pazzi-voghera | 2027-01-01 |
| Ricerca web: Pavia | aggregatore | 1 | https://www.ticketone.it/venue/teatro-fraschini-16256 | 2026-12-21 |

### Cremona (CR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Cremona | aggregatore | 36 | https://www.cheventi.it/regioni/lombardia/cremona/cremona (+18 altre pagine) | 2026-12-27 |
| Comune di Cremona | ufficiale | 34 | https://www.comune.cremona.it/vivere-comune/eventi/cremona-che-incanta-un-natale-tutto-vivere (+7 altre pagine) | 2026-12-31 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 26 | https://www.procedimenti.servizirl.it/sagre/public/programma/24359 (+25 altre pagine) | 2026-12-29 |
| Comune di Crema | ufficiale | 25 | https://comune.crema.cr.it/it/eventi (+24 altre pagine) | 2026-12-27 |
| Comune di Soncino | ufficiale | 20 | https://www.comune.soncino.cr.it/it/events (+19 altre pagine) | 2026-12-30 |
| Comune di Castelleone | ufficiale | 12 | https://comune.castelleone.cr.it/vivere-il-comune/eventi | 2026-12-03 |
| Comune di Rivolta d'Adda | ufficiale | 10 | https://www.comune.rivoltadadda.cr.it/it/eventi/nati-per-leggere (+9 altre pagine) | 2026-12-30 |
| Comune di Soresina | ufficiale | 10 | https://www.comune.soresina.cr.it/it/eventi/la-signora-omicidi-687977-687989-688329-688334-688346-688350-688357-688362-688372-723336-723338-723339-723341 (+9 altre pagine) | 2026-12-29 |
| Teatro Comunale di Casalmaggiore | ufficiale | 9 | https://www.teatrocasalmaggiore.it/it/calendario | 2026-12-19 |
| Il Giorno | stampa | 7 | https://www.ilgiorno.it/cosa-fare | 2027-01-01 |
| Crema on line | stampa | 4 | https://cremaonline.it/cultura/01-12-2026_Carnevale+di+Crema,+presentata+a+Milano+l'edizione+2027 | 2026-12-31 |
| Comune di Casalmaggiore | ufficiale | 2 | https://www.comune.casalmaggiore.cr.it/it/eventi/consiglio-comunale-il-giorno-mercoledi-21-05-2025-ore-21-00-2510225-2510470-2510996-2511736-2512242-2512606-2513136-2513562-2514042-2514886-2516602-2517783-2520830 (+1 altre pagine) | 2026-12-17 |
| Crema News - Appuntamenti | stampa | 2 | https://crema-news.it/appuntamenti/gli-appuntamenti-da-oggi-a-mercoled- | 2026-11-04 |
| Teatro Ponchielli | organizzatore | 2 | https://www.teatroponchielli.it/calendario-eventi (+1 altre pagine) | 2026-12-03 |
| Comune di Offanengo | ufficiale | 1 | https://comune.offanengo.cr.it/eventi/3690459/natale-piazza | 2026-12-01 |
| cremonasera.it | stampa | 1 | https://cremonasera.it/cronaca/presentato-in-regione-il-gran-carnevale-cremasco-2027-si-parte-il-23-gennaio-con-il-gran-gala | 2026-12-31 |
| Ricerca web: Cremona | aggregatore | 1 | https://cremonatodo.it/eventi/il-pipistrello-2026 | 2026-12-21 |
| Ricerca web: Cremona | aggregatore | 1 | https://eventaly.it/e/aurelia-macovei-cremona-2026-12-26 | 2026-12-21 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-cremona-workshop-fotografia-ritratto-2005978378329 | 2026-12-27 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.pt/e/luce-legno-fest-a-cremona-teatro-monteverdi-tickets-2004837370544 | 2026-12-27 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/13/aurora-tamigio-presenta-otto-ragazze-a-bookcity-cremona | 2026-11-27 |
| in-Lombardia (turismo della Regione Lombardia) | ufficiale | 1 | https://www.in-lombardia.it/evento/festa-del-torrone-2026 | 2026-11-03 |
| La Provincia di Cremona | stampa | 1 | https://www.laprovinciacr.it/evento/appuntamenti/598340/concerto-di-natale-per-canto-e-basso-continuo.html | 2026-12-02 |
| Ricerca web: Cremona | aggregatore | 1 | https://lombardia.piazzainfesta.it/cremona/ferraroni-juvi-cremona-la-t-tecnica-gema-montecatini-211445 | 2026-12-31 |
| Cremona Musei - Mostre ed eventi | ufficiale | 1 | https://musei.comune.cremona.it/it/mostre-ed-eventi | 2026-11-03 |
| Quotidiano Nazionale | stampa | 1 | https://www.quotidiano.net/eventi/agrofutura/tappa-cremona-ilco0wj1 | 2026-11-14 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/castelleone-antiquaria-il-mercato-del-10-gennaio-2027-nel-centro-storico | 2027-01-01 |

### Mantova (MN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Mantova | ufficiale | 95 | https://www.comune.mantova.it/it/eventi/irama-6-dicembre (+94 altre pagine) | 2026-12-30 |
| cheventi.it: Mantova | aggregatore | 36 | https://www.cheventi.it/regioni/lombardia/mantova/mantova (+17 altre pagine) | 2026-12-29 |
| Comune di Asola | ufficiale | 31 | https://www.comune.asola.mn.it/vivere-il-comune/eventi (+25 altre pagine) | 2026-12-28 |
| Comune di Gonzaga | ufficiale | 30 | https://www.comune.gonzaga.mn.it/it/eventi/gonzagatavola (+29 altre pagine) | 2026-12-30 |
| Teatro Sociale di Mantova - Spettacoli | ufficiale | 26 | https://www.teatrosocialemantova.it/it-it/spettacoli.aspx (+1 altre pagine) | 2026-12-31 |
| Comune di Castel Goffredo | ufficiale | 25 | https://www.comune.castelgoffredo.mn.it/it/eventi/l-sera-dla-vigilia (+24 altre pagine) | 2026-12-29 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 20 | https://www.procedimenti.servizirl.it/sagre/public/programma/24935 (+19 altre pagine) | 2026-12-29 |
| Comune di Castellucchio | ufficiale | 17 | https://www.comune.castellucchio.mn.it/it/eventi/gdl-adulti (+16 altre pagine) | 2026-11-27 |
| Comune di Moglia | ufficiale | 15 | https://www.comune.moglia.mn.it/it/eventi/caccia-alle-uova-731230 (+14 altre pagine) | 2026-11-17 |
| Comune di San Benedetto Po | ufficiale | 13 | https://www.comune.san-benedetto-po.mn.it/it/eventi (+11 altre pagine) | 2027-01-01 |
| Comune di Goito | ufficiale | 10 | https://www.comune.goito.mn.it/it-it/vivere-il-comune/eventi (+9 altre pagine) | 2026-12-27 |
| Comune di Marmirolo | ufficiale | 10 | https://www.comune.marmirolo.mn.it/it/eventi/la-lettera (+9 altre pagine) | 2026-11-14 |
| Comune di Guidizzolo | ufficiale | 9 | http://www.comune.guidizzolo.mn.it/eventi/Banda-Faber.html (+8 altre pagine) | 2026-12-04 |
| Comune di Rodigo | ufficiale | 6 | https://www.comune.rodigo.mn.it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-26 |
| Comune di Viadana | ufficiale | 6 | https://www.comune.viadana.mn.it/eventi | 2026-12-22 |
| La Voce di Mantova | stampa | 6 | https://vocedimantova.it/eventi (+1 altre pagine) | 2026-12-11 |
| Ricerca web: Goito | aggregatore | 3 | https://mantovauno.it/home-page/goito-torna-musica-teatro-in-sala-verde-sette-appuntamenti-fino-a-marzo | 2026-12-30 |
| Comune di Roverbella | ufficiale | 2 | https://www.comune.roverbella.mn.it/eventi/Salute-e-sicurezza-dei-bambini.html (+1 altre pagine) | 2026-11-14 |
| in-Lombardia (turismo della Regione Lombardia) | ufficiale | 2 | https://www.in-lombardia.it/evento/mantova-jazz-2026 (+1 altre pagine) | 2026-11-03 |
| Ricerca web: San Giorgio Bigarello | aggregatore | 2 | https://lombardia.piazzainfesta.it/san-giorgio-bigarello/la-luna-degli-attori-103562 (+1 altre pagine) | 2026-12-29 |
| Ricerca web: Castiglione delle Stiviere | aggregatore | 2 | https://sagramap.com/evento/presepe-vivente-al-castello-di-castiglione-delle-stiviere | 2026-12-24 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/gonzaga-antiquariato-19-21-marzo-2027 (+1 altre pagine) | 2027-01-01 |
| Centro Palazzo Te | organizzatore | 1 | https://www.centropalazzote.it/inventare-la-natura-leonardo-arcimboldo-caravaggio | 2026-11-03 |
| Comune di Roncoferraro | ufficiale | 1 | https://www.comune.roncoferraro.mn.it/c020052/po/mostra_news.php?id=603&area=H | 2026-11-21 |
| Ricerca web: Viadana | aggregatore | 1 | https://comuneinfiera.it/events/casalmaggiore-viadana-auguri-di-natale-2026 | 2026-12-24 |
| Mantova24 - Cultura | stampa | 1 | https://mantova24.net/cultura | 2026-11-04 |
| Valore Castiglione (sito promozionale del Comune) | ufficiale | 1 | https://www.valorecastiglione.it/ | 2026-11-04 |

### Lecco (LC)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Lecco | aggregatore | 20 | https://www.cheventi.it/regioni/lombardia/lecco/lecco (+10 altre pagine) | 2026-12-29 |
| Comune di Robbiate | ufficiale | 20 | https://comune.robbiate.lc.it/vivere-il-comune/eventi (+17 altre pagine) | 2026-12-24 |
| Comune di Mandello del Lario | ufficiale | 17 | https://www.comune.mandello.lc.it/it-it/vivere-il-comune/eventi (+2 altre pagine) | 2026-12-31 |
| Comune di Lecco | ufficiale | 15 | https://www.comune.lecco.it/Novita/Notizie/Lecco-Magico-Natale-2026 (+4 altre pagine) | 2026-12-29 |
| Comune di Oggiono | ufficiale | 12 | https://www.comune.oggiono.lc.it/vivere_il_comune/eventi/evento_162.html (+4 altre pagine) | 2026-11-14 |
| Comune di Galbiate | ufficiale | 9 | https://www.comune.galbiate.lc.it/it-it/vivere-il-comune/eventi/leggere-per-gioco-132160-1-57ddf5a14a930c41ffa3231ac2a2341d (+8 altre pagine) | 2026-12-24 |
| Comune di Valmadrera | ufficiale | 8 | https://www.comune.valmadrera.lc.it/it/eventi/arte-al-femminile (+7 altre pagine) | 2026-12-17 |
| MilanoToday | stampa | 8 | https://www.milanotoday.it/social/segnalazioni/mercatini-natale-lombardia-calendario-novembre-2026.html | 2026-11-04 |
| Lecco Tourism | ufficiale | 7 | https://leccotourism.it/lecco-magico-natale-2026 | 2026-12-13 |
| Comune di Calco | ufficiale | 5 | https://comune.calco.lc.it/vivere-il-comune/eventi (+3 altre pagine) | 2026-12-23 |
| LeccoToday | stampa | 5 | https://www.leccotoday.it/attualita/novembre-mostre-musei-2026.html (+1 altre pagine) | 2026-12-30 |
| Visit Mandello | ufficiale | 5 | https://www.visitmandello.it/en-us/vivi/appuntamenti (+4 altre pagine) | 2026-12-29 |
| Ricerca web: Lecco | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-lecco-1-gennaio-2027 | 2027-01-01 |
| Comune di Merate - Eventi | ufficiale | 2 | https://www.comune.merate.lc.it/vivere_il_comune/eventi/evento_504.html | 2026-11-05 |
| Ricerca web: Calolziocorte | aggregatore | 2 | https://lombardia.piazzainfesta.it/calolziocorte/calolziocorte-a-teatro-15-edizione-144921 | 2026-12-27 |
| Comune di Annone di Brianza | ufficiale | 1 | https://www.comune.annone-di-brianza.lc.it/Vivere-il-comune/Eventi/Aspettando-la-Befana2 | 2026-12-30 |
| Comune di Calolziocorte - Avvisi | ufficiale | 1 | https://www.comune.calolziocorte.lc.it/Novita/Avvisi | 2026-11-04 |
| Comune di Casatenovo - Homepage (lista eventi) | ufficiale | 1 | https://www.comune.casatenovo.lc.it/ | 2026-11-04 |
| Comune di Montevecchia | ufficiale | 1 | https://www.comune.montevecchia.lc.it/Vivere-il-comune/Eventi/Quattro-strade-centro-4-tavolo | 2026-12-30 |
| Comune di Olgiate Molgora | ufficiale | 1 | https://www.comune.olgiatemolgora.lc.it/Vivere-il-comune/Eventi/I-LIBRONAUTI-appuntamento-con-La-canzone-dei-ghiacci-di-Gary-Paulsen | 2026-12-29 |
| Comune di Pasturo | ufficiale | 1 | https://www.comune.pasturo.lc.it/Vivere-il-comune/Eventi/Presepe-vivente-e-arrivo-dei-Re-Magi | 2026-12-30 |
| Lecco Notizie | stampa | 1 | https://lecconotizie.com/cultura/lecco-san-nicolo-tre-appuntamenti-in-basilica-tra-musica-e-celebrazioni | 2026-12-01 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 1 | https://www.procedimenti.servizirl.it/sagre/public/programma/27122 | 2026-12-29 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/itlug-lecco-2027-il-mondo-dei-mattoncini-al-politecnico-dal-31-luglio-al-1-agosto | 2027-01-01 |

### Lodi (LO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro alle Vigne | ufficiale | 25 | https://www.teatroallevigne.com/spettacoli/stagione-2026-2027/tutti (+1 altre pagine) | 2026-12-31 |
| Il Giorno | stampa | 13 | https://www.ilgiorno.it/cosa-fare (+1 altre pagine) | 2027-01-01 |
| cheventi.it: Lodi | aggregatore | 10 | https://www.cheventi.it/regioni/lombardia/lodi/lodi (+9 altre pagine) | 2026-12-17 |
| Lodi24 | stampa | 10 | https://lodi24.net/eventi/casalpusterlengo-il-calendario-delle-feste-tra-musica-mostre-e-tradizioni | 2026-12-12 |
| Comune di Codogno, pagina Il racconto del sabato | ufficiale | 9 | https://comune.codogno.lo.it/vivere-il-comune/eventi (+2 altre pagine) | 2026-11-13 |
| Ricerca web: Lodi | aggregatore | 6 | https://www.cinemafanfulla.com/ | 2026-12-22 |
| Comune di Lodi - Eventi | ufficiale | 5 | https://www.comune.lodi.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/1080 | 2026-11-05 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 4 | https://www.procedimenti.servizirl.it/sagre/public/programma/27446 (+3 altre pagine) | 2026-12-29 |
| Comune di Lodi Vecchio | ufficiale | 2 | https://www.comune.lodivecchio.lo.it/area_letturaEvento/181712/pagsistema.html (+1 altre pagine) | 2026-12-23 |
| Comune di Zelo Buon Persico | ufficiale | 2 | https://www.comune.zelo.lo.it/it | 2026-12-15 |
| in-Lombardia – Natale a Crema 2026 | ufficiale | 2 | https://in-lombardia.it/index.php/evento/natale-crema-2026 | 2026-12-13 |
| Comune di Mulazzano | ufficiale | 1 | https://www.comune.mulazzano.lo.it/it/eventi/intitolazione-scaffale-dedicato-allo-scrittore-francesco-guccini | 2026-11-14 |
| Comune di Sant'Angelo Lodigiano | ufficiale | 1 | https://www.comune.santangelolodigiano.lo.it/it/eventi/romance-a-sant-angelo-lodigiano | 2026-11-28 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/10/27/scuola-e-famiglia-leducazione-delle-nuove-generazioni-incontro-con-umberto-galimberti-a-lodi | 2026-11-11 |
| VisitLodi (Regione Lombardia) | ufficiale | 1 | https://www.visitlodi.it/it/evento/fiera-di-codogno-2026 | 2026-11-04 |
| ViViCrema | stampa | 1 | https://vivicrema.cremaonline.it/Evento/13735/2026-12-13/Lodi/Teatro_alle_Vigne/Le_Piccole_Vigne_MOZTRI_INNO_ALLINFANZIA.html | 2026-12-02 |

### Monza e della Brianza (MB)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Monza | ufficiale | 113 | https://www.comune.monza.it/it/eventi (+76 altre pagine) | 2027-01-01 |
| Comune di Meda | ufficiale | 51 | https://www.comune.meda.mb.it/vivere-il-comune/eventi/dettaglio-evento/Otello (+50 altre pagine) | 2027-01-01 |
| Comune di Desio | ufficiale | 46 | https://www.comune.desio.mb.it/it/eventi/scomparse (+45 altre pagine) | 2026-12-29 |
| Comune di Brugherio | ufficiale | 43 | https://www.comune.brugherio.mb.it/it/categorie-eventi/85684 (+33 altre pagine) | 2026-12-31 |
| Comune di Giussano | ufficiale | 38 | https://www.comune.giussano.mb.it/it/eventi (+26 altre pagine) | 2026-12-28 |
| Comune di Villasanta | ufficiale | 34 | https://www.comune.villasanta.mb.it/it/eventi/acciaio (+33 altre pagine) | 2026-12-26 |
| Comune di Vimercate | ufficiale | 34 | https://www.comune.vimercate.mb.it/it/eventi (+31 altre pagine) | 2026-12-30 |
| Comune di Bernareggio | ufficiale | 29 | https://www.comune.bernareggio.mb.it/it/events/alpini-15-anniversario-gruppo-alpini-bernareggio (+25 altre pagine) | 2027-01-02 |
| Comune di Nova Milanese | ufficiale | 26 | https://www.comune.novamilanese.mb.it/it/eventi/il-cantico-della-nativita (+25 altre pagine) | 2026-12-31 |
| Comune di Limbiate | ufficiale | 25 | https://comune.limbiate.mb.it/vivere-il-comune/eventi/?pagina=2 (+17 altre pagine) | 2026-12-26 |
| Comune di Arcore | ufficiale | 24 | https://comune.arcore.mb.it/vivere-il-comune/evento/cera-una-volta-pinocchio (+18 altre pagine) | 2026-12-24 |
| Comune di Muggiò | ufficiale | 24 | https://www.comune.muggio.mb.it/it/eventi/alzheimer (+23 altre pagine) | 2026-12-23 |
| Comune di Seregno | ufficiale | 23 | https://www.comune.seregno.mb.it/it/eventi/histoire-du-tango (+22 altre pagine) | 2026-12-26 |
| cheventi.it: Monza | aggregatore | 21 | https://www.cheventi.it/regioni/lombardia/monza-e-della-brianza/monza (+16 altre pagine) | 2026-12-31 |
| Comune di Cornate d'Adda | ufficiale | 21 | https://www.comune.cornatedadda.mb.it/it/old-events (+20 altre pagine) | 2027-01-01 |
| Palazzo Arese Borromeo | organizzatore | 21 | https://palazzoareseborromeo.it/evento (+11 altre pagine) | 2026-12-30 |
| Comune di Seveso | ufficiale | 20 | https://www.comune.seveso.mb.it/it/eventi/scioglimi (+19 altre pagine) | 2026-12-29 |
| Comune di Agrate Brianza | ufficiale | 15 | https://comune.agratebrianza.mb.it/vivere-il-comune/evento/natale-in-biblioteca (+12 altre pagine) | 2027-01-01 |
| Comune di Carnate | ufficiale | 15 | https://www.comune.carnate.mb.it/it/eventi/gruppo-di-lettura-695978-732011 (+14 altre pagine) | 2026-12-24 |
| Comune di Albiate | ufficiale | 14 | https://www.comune.albiate.mb.it/it/eventi/happy-new-year (+13 altre pagine) | 2026-12-24 |
| Comune di Besana in Brianza | ufficiale | 14 | https://www.comune.besanainbrianza.mb.it/it/categorie-eventi/78080 (+8 altre pagine) | 2026-12-13 |
| Comune di Ceriano Laghetto | ufficiale | 13 | https://www.comune.ceriano-laghetto.mb.it/eventi (+12 altre pagine) | 2027-01-01 |
| Comune di Vedano al Lambro | ufficiale | 12 | https://www.comune.vedanoallambro.mb.it/vivere-il-comune/eventi/corso-di-tango (+11 altre pagine) | 2026-12-29 |
| Comune di Cavenago di Brianza | ufficiale | 11 | https://www.comune.cavenagobrianza.mb.it/vivere-il-comune/eventi/dettaglio-evento/Bosco-dei-Nuovi-nati (+10 altre pagine) | 2026-12-31 |
| Comune di Lissone – Natale 2026 | ufficiale | 10 | https://comune.lissone.mb.it/novita/lissone-si-accende-per-il-natale-2026-un-mese-di-eventi-musica-tradizioni-e-magia | 2026-12-14 |
| Comune di Biassono | ufficiale | 9 | https://www.biassono.org/servizi/Menu/menu_redirect.aspx?url=https%3a%2f%2fwww.biassono.org%2fservizi%2feventi%2fcerca_fase02.aspx&ID=26222&idCat=26222&TipoElemento=area (+1 altre pagine) | 2026-12-29 |
| MilanoToday | stampa | 8 | https://www.milanotoday.it/social/segnalazioni/mercatini-natale-lombardia-calendario-novembre-2026.html | 2026-11-04 |
| Comune di Lazzate | ufficiale | 7 | https://www.comune.lazzate.mb.it/it/eventi/oltrelagabbia (+6 altre pagine) | 2027-01-01 |
| Il Giorno | stampa | 7 | https://www.ilgiorno.it/cosa-fare | 2027-01-01 |
| Comune di Bovisio-Masciago | ufficiale | 6 | https://comune.bovisiomasciago.mb.it/vivere-il-comune/eventi (+5 altre pagine) | 2027-01-01 |
| Comune di Lentate sul Seveso | ufficiale | 6 | https://comune.lentatesulseveso.mb.it/vivere-il-comune/evento/mercatini-in-piazza-san-vito (+5 altre pagine) | 2026-12-27 |
| Comune di Triuggio | ufficiale | 6 | https://comune.triuggio.mb.it/vivere-il-comune/evento/benessere-in-tavola (+5 altre pagine) | 2027-01-01 |
| Regione Lombardia – sagre e fiere (open data, CC BY 4.0) | ufficiale | 6 | https://www.procedimenti.servizirl.it/sagre/public/programma/25947 (+5 altre pagine) | 2026-12-29 |
| Monza: monzatoday.it, agenda eventi | stampa | 5 | https://www.monzatoday.it/eventi | 2026-12-30 |
| Ricerca web: Seregno | aggregatore | 4 | https://lombardia.piazzainfesta.it/seregno/wild-horse-nine-211528 (+3 altre pagine) | 2027-01-01 |
| Comune di Caponago | ufficiale | 3 | https://www.comune.caponago.mb.it/it/eventi/vestire-un-regalo (+2 altre pagine) | 2026-11-20 |
| in-Lombardia | ufficiale | 3 | https://in-lombardia.it/evento/natale-villa-reale-1 | 2026-11-30 |
| Reggia di Monza | organizzatore | 3 | https://reggiadimonza.it/cosa-accade | 2026-11-04 |
| Comune di Concorezzo | ufficiale | 2 | https://www.comune.concorezzo.mb.it/it/eventi/giovan-ia-concorezzo (+1 altre pagine) | 2026-12-05 |
| Ricerca web: Usmate Velate | aggregatore | 2 | https://www.eventbrite.com/d/italy--milano/free--sports-and-fitness--classes (+1 altre pagine) | 2026-12-30 |
| Comune di Carate Brianza - News | ufficiale | 1 | https://www.comune.caratebrianza.mb.it/it/news/radici-e-futuro-incontri-pubblici-di-varia-cultura-coordina-maria-grazia-fornaroli | 2026-11-04 |
| Ricerca web: Cesano Maderno | aggregatore | 1 | https://www.comune.cesano-maderno.mb.it/novita/notizie/la-magia-del-natale-a-cesano-maderno | 2027-01-01 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-alive-una-fede-mille-emozioni-2004074023352 | 2026-12-22 |
| EventiDiZona | aggregatore | 1 | https://www.eventidizona.it/evento/concerto-di-capodanno-2027-con-l-orchestra-promusi-cesano-maderno | 2026-12-31 |
| Ricerca web: Desio | aggregatore | 1 | https://nightlifemilan.com/it/eventi/capodanno-movie-club-milano-2027 | 2027-01-01 |
| Ricerca web: Cesano Maderno | aggregatore | 1 | https://www.radiobrunolombardia.it/note-natale-cesano-maderno | 2027-01-01 |
| Ricerca web: Besana in Brianza | aggregatore | 1 | https://www.rejoicegospelchoir.com/dettagli-e-registrazioni/besana-brianza-2026 | 2026-12-25 |
| Ricerca web: Seregno | aggregatore | 1 | https://www.tambourine.it/ | 2026-12-22 |
| Ricerca web: Limbiate | aggregatore | 1 | https://teatro.comune.limbiate.mb.it/ | 2027-01-01 |

## Trentino-Alto Adige

### Bolzano (BZ)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Open Data Hub Alto Adige (CC0) | ufficiale | 308 | https://tourism.opendatahub.com/v1/Event/30EACA6227C84897A3BD2052D8D3F9E0 (+303 altre pagine) | 2027-01-01 |
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 27 | https://www.teatro-bolzano.it/ (+18 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 19 | https://www.eggental.com/events (+12 altre pagine) | 2027-01-01 |
| Comune di Vipiteno/Sterzing | ufficiale | 17 | https://www.comune.vipiteno.bz.it/it/Vivere_a_Vipiteno/Eventi (+13 altre pagine) | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 16 | http://www.schenna.com/ (+1 altre pagine) | 2026-12-31 |
| Comune di Bolzano | ufficiale | 15 | https://www.comune.bolzano.bz.it/Vivere-il-Comune/Eventi/La-cura (+14 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 13 | https://www.mercatinodinatalebz.it/content/natale-dei-bambini-it.htm (+3 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 12 | https://www.cantinamerano.it/ | 2026-12-29 |
| Comune di Lana/Lana | ufficiale | 12 | https://www.comune.lana.bz.it/it/Vivere_il_comune/Eventi (+7 altre pagine) | 2026-12-28 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 12 | https://www.filmtreff-kaltern.it/it | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 12 | https://www.forum-musik.it/italiano (+1 altre pagine) | 2026-12-29 |
| Comune di Brunico/Bruneck | ufficiale | 11 | https://www.comune.brunico.bz.it/it/Amministrazione/Appuntamenti (+8 altre pagine) | 2026-12-31 |
| Comune di Castelrotto/Kastelruth | ufficiale | 10 | https://www.comune.castelrotto.bz.it/it/Vivere_il_comune/Eventi (+5 altre pagine) | 2026-12-25 |
| Comune di Laces/Latsch | ufficiale | 10 | https://www.comune.laces.bz.it/it/Vivere_il_comune/Eventi/Avvento_a_Morter (+9 altre pagine) | 2026-12-26 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 9 | https://www.metzgerei-steiner.it/ (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 9 | https://www.suedtirol-products.com/it | 2026-12-29 |
| Comune di Appiano sulla strada del vino/Eppan an der Weinstraße | ufficiale | 8 | https://www.comune.appiano.bz.it/it/Amministrazione/Appuntamenti (+6 altre pagine) | 2026-12-29 |
| Comune di Laives/Leifers | ufficiale | 8 | https://www.comune.laives.bz.it/it/Vivere_a_Laives/Eventi (+5 altre pagine) | 2026-12-26 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 8 | https://www.partschins.com/it (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 7 | https://www.teatrofilolaives.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 7 | https://www.valgardena.it/ (+2 altre pagine) | 2026-12-30 |
| Brunico - eventi (bruneck.com, turismo locale) | ufficiale | 6 | https://www.bruneck.com/it/scoprire/eventi (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 6 | http://www.caldaro.info/ | 2026-12-29 |
| Comune di Caldaro | ufficiale | 6 | https://www.comune.caldaro.bz.it/it/Vivere_il_comune/Eventi/Programma_Mercatino_di_Natale_12_dicembre_2026 (+1 altre pagine) | 2026-12-31 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 6 | https://www.festival-dolomites.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 6 | https://www.jukas.net/home (+4 altre pagine) | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 6 | https://www.kulturinstitut.org/ | 2026-12-29 |
| sagrahunters.it | stampa | 6 | https://www.sagrahunters.it/blog/carnevale-2027 | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 5 | http://www.algund.info/ (+2 altre pagine) | 2026-12-29 |
| Comune di Merano/Meran | ufficiale | 5 | https://www.comune.merano.bz.it/it/Vivere_la_citta/Eventi (+3 altre pagine) | 2026-12-27 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 5 | https://www.mk-partschins.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 5 | https://www.suedtirols-sueden.info/ (+2 altre pagine) | 2026-12-30 |
| Comune di Malles Venosta/Mals | ufficiale | 4 | https://www.comune.malles.bz.it/it/Vivere_il_comune/Eventi (+1 altre pagine) | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 4 | https://dobbiaco.info/natalesottoletrecime (+2 altre pagine) | 2026-12-31 |
| Associazione Turistica Appiano | ufficiale | 4 | https://www.eppan.com/it/eventi/feste-ad-appiano/appuntamenti-ad-appiano/kulturkontakt-eppan (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 4 | https://www.filmclub.it/it | 2026-12-29 |
| giraitalia.com | stampa | 4 | https://www.giraitalia.com/carnevale/trentino-alto-adige | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 4 | http://www.gsieser-tal.com/ | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 4 | https://www.jmgconcert.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 4 | https://www.kulturhaus.it/ (+1 altre pagine) | 2026-12-31 |
| Laives - Appuntamenti da non perdere | ufficiale | 4 | https://www.laives-leifers.it/it/laives/info-servizi/eventi/grandi-eventi.html | 2026-11-05 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 4 | https://www.racines.info/ (+1 altre pagine) | 2026-12-29 |
| sagramap.com | aggregatore | 4 | https://sagramap.com/sagre/mese/febbraio (+2 altre pagine) | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 4 | http://www.tramin.com/ (+2 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 3 | https://www.altabadia.org/ (+1 altre pagine) | 2026-12-31 |
| Comune di Valle Aurina/Ahrntal | ufficiale | 3 | https://www.comune.valleaurina.bz.it/it/Newsletter_della_Eventi (+2 altre pagine) | 2026-11-22 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 3 | https://www.naturns.it/ | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 3 | https://www.sancandido.info/ (+1 altre pagine) | 2026-12-31 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 3 | https://www.scuola-sci.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 3 | http://www.scuolasciselva.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 3 | https://www.seiseralm.it/it/vacanze-alto-adige/siusi-allo-sciliar.html (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 3 | https://www.ticket.bz.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | http://www.ahrntal.com/ (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://bergwerk.it/ | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.christmasvalley.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://colleisarco.org/ (+1 altre pagine) | 2026-12-29 |
| Comune di Campo Tures/Sand in Taufers | ufficiale | 2 | https://www.comune.campotures.bz.it/it/Vivere_il_comune/Eventi/Avvento_al_Trayah (+1 altre pagine) | 2026-11-26 |
| Comune di Chiusa/Klausen | ufficiale | 2 | https://www.comune.chiusa.bz.it/it/Vivere_a_Chiusa/Eventi | 2026-11-23 |
| Comune di Sarentino/Sarntal | ufficiale | 2 | https://www.comune.sarentino.bz.it/it/Vivere_il_comune/Eventi/Sfilata_di_San_Nicolo (+1 altre pagine) | 2026-12-04 |
| Comune di Silandro/Schlanders | ufficiale | 2 | https://www.comune.silandro.bz.it/it/Vivere_il_comune/Eventi | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | http://www.fie.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://hafling.com/ | 2026-12-31 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | http://www.kaltern.com/it/i-kalterer-weintage.html (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://kraenzelhof.it/ (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | http://www.moelten.net/ (+1 altre pagine) | 2026-12-29 |
| Museion, sito ufficiale | ufficiale | 2 | https://www.museion.it/it | 2026-11-04 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.musicaviva.live/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | http://www.natalealana.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.neumarkt-egna.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.ratschings.info/it | 2026-12-31 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.renon.com/events | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.riopusteria.it/it/area-vacanze-sci-malghe-rio-pusteria.html | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.ritten.com/events (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.scuolasci-saslong.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.scuolasci-selva.it/ | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | http://www.silandro-lasa.it/ (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.skaldein.info/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.theaterimhof.it/spielplan/der-wintertroll-1 (+1 altre pagine) | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | http://www.valledibraies.info/ (+1 altre pagine) | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 2 | https://www.villabassa.it/ | 2026-12-29 |
| Visit Merano – Dicembre a Merano | ufficiale | 2 | https://visitmerano.it/adesso-a-merano/dicembre | 2026-12-14 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://aloislageder.eu/summa | 2026-12-29 |
| alto-adige.com | aggregatore | 1 | https://www.alto-adige.com/evento/581/mercatino-di-natale-a-san-michele-appiano | 2026-11-04 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.arena.restaurant/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.asclaas.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.ascortler.com/ | 2026-12-29 |
| Aspettando Natale (guida ai mercatini del Trentino-Alto Adige) | stampa | 1 | https://www.aspettandonatale.it/mercatini-di-natale-trentino-alto-adige-2026-date-e-orari | 2026-12-09 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.astrovillaggio.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.balloonfestival.it/it/programma.aspx | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.barbian.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.biblio.bz.it/kaltern | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.bkschlanders.eu/ | 2026-12-29 |
| Bressanone Turismo - Light & Music Show | ufficiale | 1 | https://brixen.org/it/natale | 2026-12-07 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://carezza.it/it/impianti-di-risalita/sciare-a-carezza/eventi | 2026-12-29 |
| Comune di Bressanone | ufficiale | 1 | https://www.comune.bressanone.bz.it/Vivere-il-Comune/Eventi/BRESSANONE-ALLORA.ORA.OLTRE | 2026-12-29 |
| Comune di Naturno/Naturns | ufficiale | 1 | https://www.comune.naturno.bz.it/it/Vivere_il_comune/Eventi/Mercato_delle_possibilita_a_Naturno_scoprire_offerte_riparare_e_risparmiare_risorse | 2026-11-21 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.dreizinnen.com/it/la-zona/localita-di-vacanze/villabassa | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.festivaldelcioccolato.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://feuerwehr-welsberg.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.gardenissima.eu/it/kids | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.gemeinde.bruneck.bz.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.gitschberg-jochtal.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.haydn.it/eventi/concerto-di-capodanno-18 | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.hofburg.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.ibinfestival.com/ | 2026-12-29 |
| Virgilio – In Italia | stampa | 1 | https://initalia.virgilio.it/sagre-feste-bolzano-dicembre-2026-135735 | 2026-12-13 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.innichen.eu/ | 2026-12-29 |
| Italia.it (portale ufficiale ENIT) | ufficiale | 1 | https://www.italia.it/en/south-tyrol/bressanone/things-to-do/event-christmas-markets-bressanone | 2026-11-03 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.kirnig.com/ | 2026-12-31 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.laas.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.laaserfasnacht.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.langlauf-antholz.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.laurin.it/it/what-s-on/eventi-bolzano/11-0.html | 2026-12-29 |
| Merano - Alto Adige (portale turistico ufficiale) | ufficiale | 1 | https://www.merano-suedtirol.it/it/merano/informazioni-servizi/eventi/mercatini-di-natale-merano.html | 2026-11-03 |
| Mercatini di Natale Alto Adige | aggregatore | 1 | https://www.mercatini-di-natale.bz.it/alto-adige/merano | 2026-11-03 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.mk-deutschnofen.com/index.php/contact | 2026-12-31 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.mk-oberbozen.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://mkteis.info/tanzlmusig | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://mkv.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.moviment.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://musikkapelle-marling.blogspot.it/ | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://ortlergebiet.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.parconazionale-stelvio.it/it/esperienze/esperienze-guidate.html | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.pfarrei-schlanders.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.prad.info/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.rittenarena.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://running.seiseralm.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.sarntal.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.schlanders.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://schloss-proesels.seiseralm.it/it/eventi/eventi-nel-castello.html | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.schoeneben.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://schwemmalm.skiperformance.com/it/summer-season/negozio | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.sesto.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.sexten.it/ww | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://showtime-ticket.com/event/2027-the-spirit-of-freddie-mercury-on-tour-it/?lang=it | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.silandro.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.simons-lamatrekking.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.ski-marathon.com/it/programma | 2026-12-30 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.skischule-gsies.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | http://www.skiworldahrntal.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://sporthitte.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.stelviotrail.run/ | 2026-12-29 |
| suedtirol.info | ufficiale | 1 | https://www.suedtirol.info/it/it/esperienze-eventi/eventi-alto-adige/pdp-evento.C381A455A8694108B060F9D33E469DBD.sagra-di-san-martino.appiano-sulla-strada-del-vino | 2026-11-04 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.suedtiroljazzfestival.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.taseralm.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.teatrodellemusepineta.it/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.terlan.info/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.textilefestival.eu/ | 2026-12-29 |
| Turismo.it | stampa | 1 | https://www.turismo.it/eventi-festival/fiere-enogastronomiche/merano-winefestival-2026-programma-date | 2026-11-05 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.valgardena-active.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.vipiteno.com/ | 2026-12-29 |
| Open Data Hub Alto Adige (CC0) | ufficiale | 1 | https://www.wingsforlifeworldrun.com/ | 2026-12-29 |

### Trento (TN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| APT Rovereto Vallagarina e Monte Baldo - Calendario eventi dicembre 2026 | ufficiale | 118 | https://visitrovereto.it/wp-content/uploads/2026/12/12-Eventi-dicembre-2026-1.pdf (+31 altre pagine) | 2027-01-01 |
| Comune di Trento | ufficiale | 63 | https://eventi.comune.trento.it/Eventi/Terra (+62 altre pagine) | 2026-12-29 |
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Comune di Rovereto | ufficiale | 51 | https://www.comune.rovereto.tn.it/Vivere-il-Comune/Eventi/Il-mio-albero (+50 altre pagine) | 2027-01-01 |
| cheventi.it: Rovereto | aggregatore | 43 | https://www.cheventi.it/regioni/trentino-alto-adige/trento/rovereto (+28 altre pagine) | 2026-12-31 |
| Comune di Lavis | ufficiale | 42 | https://comune.lavis.tn.it/it/events (+39 altre pagine) | 2026-12-24 |
| Comune di Pergine Valsugana | ufficiale | 25 | https://www.comune.pergine.tn.it/Vivere-il-Comune/Eventi/Quando-Pergine-scopri-il-motore (+16 altre pagine) | 2027-01-01 |
| Comune di Borgo Valsugana | ufficiale | 23 | https://www.comune.borgo-valsugana.tn.it/it/eventi/viva-pinocchio (+22 altre pagine) | 2026-12-06 |
| Visit Trentino | ufficiale | 23 | https://www.visittrentino.info/it/guida/capodanno (+5 altre pagine) | 2026-12-30 |
| Comune di Trento | ufficiale | 16 | https://www.comune.trento.it/Novita/Notizie/Il-Natale-in-Santa-Maria-Maggiore-si-anima-con-letture-concerti-e-macrame | 2026-12-07 |
| Comune di Nago-Torbole | ufficiale | 12 | https://www.comune.nago-torbole.tn.it/Vivere-il-Comune/Eventi/Arriva-la-Befana-a-Nago (+11 altre pagine) | 2026-12-30 |
| Comune di Cavedine | ufficiale | 9 | https://www.comune.cavedine.tn.it/Vivere-il-Comune/Eventi/Borderline (+8 altre pagine) | 2026-12-30 |
| Comune di Cavalese | ufficiale | 9 | https://www.comunecavalese.it/Vivere-il-Comune/Eventi/Tutta-lentiggini (+8 altre pagine) | 2026-12-30 |
| Comune di Madruzzo | ufficiale | 7 | https://www.comune.madruzzo.tn.it/Vivere-il-Comune/Eventi/Familiar-Touch (+6 altre pagine) | 2026-12-30 |
| l'Adigetto | stampa | 7 | https://ladigetto.it/anche-quest-anno-arco-propone-le-musiche-per-il-natale | 2026-12-11 |
| La voce del Trentino - Ala, Natale nei Palazzi Barocchi | stampa | 7 | https://lavocedeltrentino.it/eventi/ala-natale-nei-palazzi-barocchi-quattro-giorni-tra-mozart-arte-e-magia-delle-feste (+1 altre pagine) | 2026-12-07 |
| Mart, mostre ed eventi | ufficiale | 7 | https://www.mart.tn.it/mostre-eventi | 2026-11-04 |
| Comune di Pinzolo | ufficiale | 6 | https://www.comune.pinzolo.tn.it/Vivere-il-Comune/Eventi/Benvenuti-a-casa-Morandi (+5 altre pagine) | 2026-12-30 |
| Comune di Riva del Garda | ufficiale | 5 | https://www.comune.rivadelgarda.tn.it/Vivere-il-Comune/Eventi/Beata-oscenita (+4 altre pagine) | 2026-12-29 |
| Trento: trentotoday.it, agenda eventi | stampa | 5 | https://www.trentotoday.it/eventi/cosa-fare-gratis-11-12-13-dicembre.html (+3 altre pagine) | 2027-01-01 |
| Comune di Aldeno | ufficiale | 4 | https://www.comune.aldeno.tn.it/Vivere-il-Comune/Eventi/Nadal-en-Naldem (+3 altre pagine) | 2026-12-30 |
| Comune di Avio | ufficiale | 4 | https://www.comune.avio.tn.it/Vivere-il-Comune/Eventi/Concerto-Trilogie-Natalizie (+3 altre pagine) | 2026-12-30 |
| Comune di Fiavè | ufficiale | 4 | https://www.comune.fiave.tn.it/Vivere-il-Comune/Eventi/Canzoni-la-vita (+3 altre pagine) | 2026-12-30 |
| Comune di Rumo | ufficiale | 4 | https://www.comune.rumo.tn.it/Vivere-il-Comune/Eventi/La-Befana-Alpina (+3 altre pagine) | 2026-12-30 |
| Ricerca web: Trento | aggregatore | 4 | https://ticket.centrosantachiara.it/selection/event/date?lang=it&productId=10228702934012 | 2026-12-21 |
| Ricerca web: Trento | aggregatore | 3 | https://www.centrosantachiara.it/it/spettacoli/calendariospettacoli | 2026-12-21 |
| Comune di Campitello di Fassa | ufficiale | 3 | https://www.comune.campitellodifassa.tn.it/Vivere-il-Comune/Eventi/Capodanno-in-piazza-a-Campitello3 (+2 altre pagine) | 2026-12-30 |
| Comune di Garniga Terme | ufficiale | 3 | https://www.comunegarnigaterme.it/Vivere-il-Comune/Eventi/The-Old-Oak (+2 altre pagine) | 2026-12-30 |
| Comune di Sella Giudicarie | ufficiale | 3 | https://www.comunesellagiudicarie.tn.it/Vivere-il-Comune/Eventi/Roncone-in-Presepe3 (+2 altre pagine) | 2026-12-30 |
| Ricerca web: Trento | aggregatore | 3 | https://iltaccodibacco.it/trentino/eventi/342088.html | 2026-12-31 |
| Alpe Cimbra, grandi eventi | ufficiale | 2 | https://www.alpecimbra.it/it/menu/grandi-eventi/17-0.html | 2026-12-30 |
| Comune di Bieno | ufficiale | 2 | https://www.comune.bieno.tn.it/Vivere-il-Comune/Eventi/Natale-insieme (+1 altre pagine) | 2026-12-30 |
| Comune di Brentonico | ufficiale | 2 | https://www.comune.brentonico.tn.it/Vivere-il-Comune/Eventi/NATALE-DI-MONTAGNA (+1 altre pagine) | 2026-12-30 |
| Comune di Canazei | ufficiale | 2 | https://www.comune.canazei.tn.it/Vivere-il-Comune/Eventi/Sellaronda-Skimarathon2 (+1 altre pagine) | 2026-12-30 |
| Comune di Novella | ufficiale | 2 | https://www.comune.novella.tn.it/Vivere-il-Comune/Eventi/Sinfonia-di-percussioni (+1 altre pagine) | 2026-12-31 |
| Comune di Peio | ufficiale | 2 | https://www.comune.peio.tn.it/Vivere-il-Comune/Eventi/Pejo-Music-Village (+1 altre pagine) | 2026-12-30 |
| Comune di Predaia | ufficiale | 2 | https://www.comune.predaia.tn.it/Vivere-il-Comune/Eventi/Nativita-luce-e-colore (+1 altre pagine) | 2026-12-29 |
| Comune di San Lorenzo Dorsino | ufficiale | 2 | https://www.comune.sanlorenzodorsino.tn.it/Vivere-il-Comune/Eventi/Giro-di-San-Lorenzo-in-Banale-con-i-Greeters (+1 altre pagine) | 2026-12-30 |
| Comune di Tenno | ufficiale | 2 | https://www.comune.tenno.tn.it/Vivere-il-Comune/Eventi/Festivita-fine-2026-e-inizio-2027 (+1 altre pagine) | 2026-12-30 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.it/e/biglietti-fbk-isig-cecilia-muratori-utopia-ed-ecologia-2007558524589 (+1 altre pagine) | 2026-12-22 |
| Trento Città del Natale | ufficiale | 2 | https://natale.visittrento.it/mercatino (+1 altre pagine) | 2026-12-05 |
| Comune di Arco | ufficiale | 1 | https://comune.arco.tn.it/Novita/Notizie/Una-nuova-associazione-per-il-Carnevale-di-Arco | 2026-12-31 |
| Comune di Baselga di Pinè | ufficiale | 1 | https://www.comune.baselgadipine.tn.it/Vivere-il-Comune/Eventi/El-Paes-dei-Presepi | 2026-12-29 |
| Comune di Besenello | ufficiale | 1 | https://www.comune.besenello.tn.it/Vivere-il-Comune/Eventi/Arriva-la-Befana3 | 2026-12-30 |
| Comune di Bondone | ufficiale | 1 | https://www.comune.bondone.tn.it/Vivere-il-Comune/Eventi/Natale-nel-Borgo | 2026-12-30 |
| Comune di Caderzone Terme | ufficiale | 1 | https://www.comune.caderzoneterme.tn.it/Vivere-il-Comune/Eventi/Natale-a-Caderzone-Terme2 | 2026-12-30 |
| Comune di Caldonazzo | ufficiale | 1 | https://www.comune.caldonazzo.tn.it/Vivere-il-Comune/Eventi/I-Cantori-della-Stella | 2026-12-30 |
| Comune di Canal San Bovo | ufficiale | 1 | https://www.comune.canalsanbovo.tn.it/Vivere-il-Comune/Eventi/Ugly-Xmas-Sweater | 2026-12-30 |
| Comune di Cavedago | ufficiale | 1 | https://www.comune.cavedago.tn.it/Vivere-il-Comune/Eventi/Tombola-dei-Bambini-30-dicembre-2026 | 2026-12-30 |
| Comune di Denno | ufficiale | 1 | https://www.comune.denno.tn.it/Vivere-il-Comune/Eventi/Den-tra-i-Presepi-Edizione-2026 | 2026-12-30 |
| Comune di Folgaria | ufficiale | 1 | https://www.comune.folgaria.tn.it/Vivere-il-Comune/Eventi/INCONTRO-CON-L-AUTORE-NICOLA-SEGATTA | 2026-12-30 |
| Comune di Ledro | ufficiale | 1 | https://www.comune.ledro.tn.it/Vivere-il-Comune/Eventi/Mostra-Ognuno-sapeva-di-dover-partir!-Profughi-1915-1918 | 2026-12-29 |
| Comune di Livo | ufficiale | 1 | https://www.comune.livo.tn.it/Vivere-il-Comune/Eventi/C-era-una-volta-Castel-Valer-e-c-e-ancora | 2026-12-30 |
| Comune di Pieve Tesino | ufficiale | 1 | https://www.comune.pievetesino.tn.it/Vivere-il-Comune/Eventi/Eventi-invernali-Pieve-Tesino-2026-2027 | 2026-12-30 |
| Comune di Roverè della Luna | ufficiale | 1 | https://www.comune.roveredellaluna.tn.it/Vivere-il-Comune/Eventi/Volti-alla-Luna-25-26-27-giugno-2027 | 2026-12-30 |
| Comune di Spormaggiore | ufficiale | 1 | https://www.comune.spormaggiore.tn.it/Vivere-il-Comune/Eventi/I-PRESEPI-PU-BEI-DI-SPORMAGGIORE-10-edizione | 2026-12-30 |
| Comune di Stenico | ufficiale | 1 | https://www.comune.stenico.tn.it/Vivere-il-Comune/Eventi/Giudicarie-a-Teatro-2026-2027 | 2026-12-30 |
| Comune di Trambileno | ufficiale | 1 | https://www.comune.trambileno.tn.it/Vivere-il-Comune/Eventi/Sulle-vie-del-Pasubio-winter-edition | 2026-12-30 |
| Comune di Vallarsa | ufficiale | 1 | https://www.comune.vallarsa.tn.it/Vivere-il-Comune/Eventi/Mercoledi-in-biblioteca | 2026-12-30 |
| Comune di Ville di Fiemme | ufficiale | 1 | https://www.comune.villedifiemme.tn.it/Vivere-il-Comune/Eventi/Concerto-del-Nuovo-Anno | 2027-01-01 |
| Comune di Ziano di Fiemme | ufficiale | 1 | https://www.comune.ziano.tn.it/Vivere-il-Comune/Eventi/Concerto-natalizio | 2026-12-30 |
| Comune di Capriana | ufficiale | 1 | https://www.comunecapriana.com/Vivere-il-Comune/Eventi/CARTOON | 2026-12-30 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/10/28/vincenzo-calia-e-giuseppe-oddo-presentano-lampi-sulleni-a-trento | 2026-11-09 |
| gardaday.com | stampa | 1 | https://www.gardaday.com/eventi/arco/2027-02-05-carnevale-di-arco | 2026-12-31 |
| Info Turismo | stampa | 1 | https://www.info-turismo.it/mercatini-natale-trento-2026-date-piazze | 2026-11-25 |
| L'Adige | stampa | 1 | https://ladige.it/cultura-e-spettacoli/trento-festa-anni-80-a-sanbapolis-per-i-25-anni-di-musica-dei-radiottanta-jotnfz48 | 2026-12-01 |
| Mercatino di Natale di Arco | organizzatore | 1 | https://www.mercatininatalearco.com/it | 2026-11-04 |
| SagraMap | aggregatore | 1 | https://sagramap.com/evento/carnevale-ladino-della-val-di-fassa-a-canazei | 2026-12-30 |
| Ricerca web: Riva del Garda | aggregatore | 1 | https://www.trentinospettacoli.it/tag_eventi/cinema-riva-del-garda | 2026-12-25 |

## Veneto

### Verona (VR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Verona | aggregatore | 69 | https://www.cheventi.it/regioni/veneto/verona/verona (+55 altre pagine) | 2026-12-29 |
| Comune di Grezzana | ufficiale | 32 | https://www.comune.grezzana.vr.it/it/eventi/caos-calmo (+31 altre pagine) | 2026-12-29 |
| Comune di Bussolengo | ufficiale | 23 | https://www.comune.bussolengo.vr.it/it/eventi/mercato-di-natale (+22 altre pagine) | 2026-12-26 |
| Comune di Negrar di Valpolicella | ufficiale | 20 | https://www.comune.negrardivalpolicella.vr.it/eventi (+8 altre pagine) | 2026-11-25 |
| Fondazione Arena di Verona | organizzatore | 15 | https://www.arena.it/teatro-filarmonico-verona/spettacoli | 2026-11-25 |
| Comune di Villafranca di Verona | ufficiale | 15 | https://www.comune.villafranca.vr.it/it/eventi/avro-cura-di-te (+14 altre pagine) | 2026-12-29 |
| Fabbrica in Pedavena Verona | organizzatore | 15 | https://fabbricapedavenaverona.it/it/eventi | 2026-12-08 |
| Comune di San Giovanni Lupatoto | ufficiale | 14 | https://www.comune.sangiovannilupatoto.vr.it/it/eventi (+11 altre pagine) | 2026-12-29 |
| L'Arena | stampa | 12 | https://www.larena.it/argomenti/spettacoli/appuntamenti/natale-a-villafranca-2026-pista-sul-ghiaccio-mercatino-in-via-pace-e-un-mese-di-festa-per-i-piu-piccoli-il-programma-1.13202366 (+1 altre pagine) | 2026-12-05 |
| Verona: veronasera.it, agenda eventi | stampa | 11 | https://www.veronasera.it/eventi | 2027-01-01 |
| Eventbrite | aggregatore | 10 | https://www.eventbrite.it/e/biglietti-verona-astrologica-2005249888396 (+9 altre pagine) | 2026-12-22 |
| scripomarket.com | aggregatore | 10 | https://scripomarket.com/evento/model-expo-6-7-marzo-2027 (+9 altre pagine) | 2027-01-01 |
| Comune di Caldiero | ufficiale | 7 | https://www.comune.caldiero.vr.it/vivere-il-comune/eventi/isolina-spettacolo-teatrale (+6 altre pagine) | 2026-11-22 |
| Comune di Bardolino | ufficiale | 6 | https://www.comune.bardolino.vr.it/it/eventi/babbo-lake-2026 (+5 altre pagine) | 2026-12-30 |
| Comune di Isola della Scala | ufficiale | 6 | https://www.comune.isoladellascala.vr.it/Eventi | 2026-12-24 |
| Comune di Peschiera del Garda | ufficiale | 6 | https://www.comune.peschieradelgarda.vr.it/it/eventi/villaggio-di-natale-735844 (+5 altre pagine) | 2026-12-30 |
| Daily Verona Network | stampa | 6 | https://daily.veronanetwork.it/provincia/il-natale-si-accende-a-malcesine-tra-piazza-e-castello (+1 altre pagine) | 2026-12-25 |
| Dorian Gray | organizzatore | 6 | https://www.discotecadoriangray.it/events (+1 altre pagine) | 2026-12-30 |
| Casa al Carmine - Mostre in Veneto 2026-2027 | aggregatore | 5 | https://www.casaalcarmine.it/it/2026/09/29/mostre-veneto-autunno-inverno-2026-2027 | 2026-11-03 |
| Comune di Castelnuovo del Garda | ufficiale | 5 | https://www.comune.castelnuovodelgarda.vr.it/vivere-il-comune/eventi/ben-di-stomaco (+4 altre pagine) | 2026-11-29 |
| Comune di Illasi | ufficiale | 5 | https://www.comune.illasi.vr.it/eventi (+3 altre pagine) | 2026-11-27 |
| Comune di Lazise | ufficiale | 5 | https://www.comune.lazise.vr.it/vivere-il-comune/eventi/pista-di-pattinaggio (+4 altre pagine) | 2026-11-23 |
| TgVerona | stampa | 5 | https://tgverona.telenuovo.it/attualita/2026/12/02/cerea-si-accende-con-il-natale-un-mese-di-eventi-musica-mercatini-e-iniziative | 2026-12-03 |
| Comune di Colognola ai Colli | ufficiale | 4 | https://www.comune.colognola.vr.it/vivere-il-comune/eventi/aspettando-il-natale-sui-colli (+3 altre pagine) | 2026-11-30 |
| Comune di San Martino Buon Albergo | ufficiale | 4 | https://www.comune.sanmartinobuonalbergo.vr.it/eventi/Capire-gli-investimenti.html (+3 altre pagine) | 2026-11-14 |
| Iter Bar | organizzatore | 4 | https://iterbar.it/eventi | 2026-12-07 |
| Comune di Cavaion Veronese | ufficiale | 3 | https://www.comune.cavaionveronese.vr.it/it/eventi/quando-passa-paolo (+2 altre pagine) | 2026-12-29 |
| Comune di Sommacampagna | ufficiale | 3 | http://www.comune.sommacampagna.vr.it/eventi/Anniversari.html (+2 altre pagine) | 2026-12-02 |
| Feltrinelli Editore | organizzatore | 3 | https://www.feltrinellieditore.it/appuntamenti/2026/11/03/tonia-mastrobuoni-presenta-la-peste-a-verona (+2 altre pagine) | 2026-12-31 |
| Piazza in Festa - scheda evento | aggregatore | 3 | https://veneto.piazzainfesta.it/bovolone/villaggio-di-natale-a-bovolone-125618 | 2026-11-04 |
| Carnevali d'Italia | aggregatore | 2 | https://carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-30 |
| sagramap.com | stampa | 2 | https://sagramap.com/sagre/mese/febbraio | 2026-12-30 |
| Visit Verona | aggregatore | 2 | https://www.visitverona.it/it/eventi/presepe-vivente-a-corso-di-grezzana-1 (+1 altre pagine) | 2026-12-29 |
| Arte.it - Calendario mostre Verona | aggregatore | 1 | https://arte.it/calendario-arte/verona/2026/11/12 | 2026-11-03 |
| Ricerca web: San Giovanni Lupatoto | aggregatore | 1 | https://www.cittadiverona.it/eventi/natale-san-giovanni-lupatoto | 2026-12-23 |
| Comune di Castel d'Azzano | ufficiale | 1 | https://www.comune.castel-d-azzano.vr.it/vivere-il-comune/eventi/leggimi-forte-nuovi-ciclo-di-letture-in-biblioteca-copy | 2026-11-13 |
| Comune di Sona | ufficiale | 1 | https://www.comune.sona.vr.it/vivere-il-comune/eventi/incontri-con-gli-autori-a-sona-donatella-di-cesare-presenta-il-suo-libro-tecnofascismo-copy-copy-copy-2 | 2026-11-09 |
| Ricerca web: Verona | aggregatore | 1 | https://www.concerti-italia.it/concerti/veneto/verona/gennaio-2027 | 2026-12-30 |
| Ricerca web: Isola della Scala | aggregatore | 1 | https://eventaly.it/e/concerto-di-capodanno-del-complesso-bandistico-scaligero-isola-della-s | 2026-12-29 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/mostra-oak-tree-human-di-lisa-murzin-tickets-2007053691620 | 2026-12-22 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.es/e/itaih-summit-la-giornata-dedicata-al-futuro-dellagrifoodtech-tickets-2005685300726 | 2026-12-22 |
| Ricerca web: Pescantina | aggregatore | 1 | https://festorum.it/evento/pescantina-on-ice-2026 | 2026-12-25 |
| Fiera del Bollito (sito della fiera; pagina letta: home del sito dedicato) | organizzatore | 1 | https://www.fieradelbollito.it/ | 2026-11-05 |
| Garda Outdoors | aggregatore | 1 | https://www.garda-outdoors.com/le-storie-di-pallalunga-al-teatro-comunale-dim-di-castelnuovo-del-garda | 2026-11-04 |
| Informacibo, calendario sagre novembre 2026 | stampa | 1 | https://www.informacibo.it/eventi-fiere-sagre-novembre-italia | 2026-11-15 |
| Verona Run Marathon (sito ufficiale) | organizzatore | 1 | https://www.veronarunmarathon.it/ | 2026-11-03 |

### Vicenza (VI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Vicenza | ufficiale | 173 | https://eventi.comune.vicenza.it/Eventi/Natale-a-Vicenza-2026 (+171 altre pagine) | 2026-12-29 |
| cheventi.it: Vicenza | aggregatore | 105 | https://www.cheventi.it/regioni/veneto/vicenza/bassano-del-grappa (+67 altre pagine) | 2027-01-01 |
| Comune di Montecchio Maggiore | ufficiale | 64 | https://www.comune.montecchio-maggiore.vi.it/it/eventi (+60 altre pagine) | 2026-12-28 |
| Comune di Isola Vicentina | ufficiale | 16 | https://www.comune.isola-vicentina.vi.it/eventi | 2026-11-23 |
| Comune di Dueville | ufficiale | 15 | https://www.comune.dueville.vi.it/vivere-il-comune/eventi/prendersi-cura-oggi-e-domani (+13 altre pagine) | 2026-11-30 |
| Musei Biblioteca Archivio di Bassano del Grappa | ufficiale | 15 | https://www.museibassano.it/it/eventi (+4 altre pagine) | 2026-12-24 |
| Teatro Comunale Città di Vicenza, calendario | ufficiale | 15 | https://www.tcvi.it/it/eventi/calendario-eventi | 2026-11-04 |
| Comune di Breganze | ufficiale | 13 | https://www.comune.breganze.vi.it/home/vivere/eventi.html (+12 altre pagine) | 2026-12-06 |
| Comune di Noventa Vicentina | ufficiale | 13 | https://www.comune.noventa-vicentina.vi.it/Eventi | 2026-12-01 |
| Comune di Mussolente | ufficiale | 11 | https://www.comune.mussolente.vi.it/it/eventi/christmas-pipes (+10 altre pagine) | 2026-12-24 |
| Comune di Cornedo Vicentino | ufficiale | 10 | https://www.comune.cornedo-vicentino.vi.it/eventi (+9 altre pagine) | 2026-11-27 |
| Vicenza: vicenzatoday.it, agenda eventi | stampa | 10 | https://www.vicenzatoday.it/eventi | 2026-12-31 |
| Comune di Lonigo | ufficiale | 8 | https://www.comune.lonigo.vi.it/eventi (+6 altre pagine) | 2026-11-27 |
| Ricerca web: Schio | aggregatore | 8 | https://teatrocivicoschio.net/calendario-eventi-2026-2027 | 2026-12-22 |
| Comune di Barbarano Mossano | ufficiale | 7 | http://www.comune.barbaranomossano.vi.it/eventi/Accendi-il-Natale-2026.html (+6 altre pagine) | 2026-12-06 |
| Comune di Colceresa | ufficiale | 6 | https://www.comune.colceresa.vi.it/vivere-il-comune/eventi/incontro-con-cathy-la-torre (+5 altre pagine) | 2026-12-04 |
| Comune di Marostica | ufficiale | 6 | https://www.comune.marostica.vi.it/it/eventi/seminari-di-storia-dellarte-5-0 (+5 altre pagine) | 2026-12-22 |
| Comune di Montebello Vicentino | ufficiale | 6 | https://www.comune.montebello.vi.it/it/categorie-eventi/86692 (+5 altre pagine) | 2026-12-11 |
| Comune di Rosà | ufficiale | 6 | https://www.comune.rosa.vi.it/it/eventi/la-soglia-dell-umano (+5 altre pagine) | 2026-12-27 |
| Comune di Villaverla | ufficiale | 6 | https://www.comune.villaverla.vi.it/Vivere-il-Comune/Eventi/4-Gala-dei-meriti (+5 altre pagine) | 2026-12-24 |
| Comune di Zanè | ufficiale | 6 | https://www.comune.zane.vi.it/Vivere-il-Comune/Eventi/IL-NATALE-DI-ORSO-BRUNO (+5 altre pagine) | 2026-11-29 |
| Casa al Carmine - Mostre in Veneto 2026-2027 | aggregatore | 5 | https://www.casaalcarmine.it/it/2026/09/29/mostre-veneto-autunno-inverno-2026-2027 | 2026-11-03 |
| Occhi Eventi - Eventi a Cassola | aggregatore | 5 | https://www.occhi.it/eventi/cassola/intrattenimento?srsltid=AYCX9vKdPi8EHyTz9t4YftJOjax4YiIiBnP4EsiL0W5lsWK8cYBBBz6O (+1 altre pagine) | 2027-01-01 |
| TVI Web - Vicenza, il Natale si accende con Lo Schiaccianoci | stampa | 5 | https://www.tviweb.it/vicenza-il-natale-si-accende-con-lo-schiaccianoci-spettacoli-di-luci-mercatini-e-musica-fino-al-6-gennaio | 2026-12-07 |
| Comune di Sandrigo | ufficiale | 4 | https://www.comune.sandrigo.vi.it/eventi | 2026-11-22 |
| Comune di Vicenza | ufficiale | 4 | https://comune.vicenza.it/Novita/Comunicati/Natale-a-Vicenza-con-Le-luci-Babbo-Natale-i-sassi-e-centinaia-di-eventi (+1 altre pagine) | 2026-12-26 |
| InArzignano (portale del Comune) | ufficiale | 4 | https://www.inarzignano.it/2026/11/mondovisioni2026 (+1 altre pagine) | 2026-11-04 |
| Ricerca web: Schio | aggregatore | 4 | https://www.vicenzareport.it/provincia/capodanno-pedemontana-eventi-schio-tonezza-2027 (+2 altre pagine) | 2027-01-01 |
| Comune di Marano Vicentino | ufficiale | 3 | https://www.comune.marano.vi.it/vivere-il-comune/eventi/sopra-la-panca-copy (+2 altre pagine) | 2026-11-30 |
| Comune di Creazzo | ufficiale | 2 | https://www.comune.creazzo.vi.it/vivere-il-comune/eventi/luci-in-scena-creazzo-a-teatro-2026-2027 | 2026-11-27 |
| Comune di Montecchio Precalcino | ufficiale | 2 | https://www.comune.montecchioprecalcino.vi.it/Vivere-il-comune/Eventi/THE-BATMAN-2022 (+1 altre pagine) | 2026-12-29 |
| Fondazione Aida - Auditorium Vivaldi Cassola | organizzatore | 2 | https://www.fondazioneaida.it/auditorium-a-vivaldi-di-cassola | 2026-11-04 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/non-ho-leta-a-vicenza-il-mercato-del-10-gennaio-2027-dalla-stazione-alle-piazze (+1 altre pagine) | 2027-01-01 |
| Piazza in Festa - Natale a Malo 2026 | aggregatore | 2 | https://veneto.piazzainfesta.it/malo/natale-a-malo-2026-118367 | 2026-11-05 |
| Ricerca web: Caldogno | aggregatore | 1 | https://buzzeventmap.com/event/d8a840d6-1027-4808-9fac-9d879c559a40 | 2026-12-29 |
| Ricerca web: Creazzo | aggregatore | 1 | https://www.cittando.com/it/eventi/vicenza | 2026-12-29 |
| Comune di Altavilla Vicentina | ufficiale | 1 | https://comune.altavillavicentina.vi.it/novita/cerimonia-4-novembre-2026-festa-dellunita-nazionale-110-anniversario-della-vittoria-della-guerra | 2026-11-04 |
| Comune di Quinto Vicentino | ufficiale | 1 | https://www.comune.quintovicentino.vi.it/Eventi | 2026-11-21 |
| Comune di Sarcedo | ufficiale | 1 | https://www.comune.sarcedo.vi.it/vivere-il-comune/eventi/libere-di-stare-bene-secondo-incontro | 2026-11-15 |
| Comune di Sarego | ufficiale | 1 | https://www.comune.sarego.vi.it/vivere-il-comune/eventi/diario-di-una-prof-la-maestra-vittorina-dal-santo-presenta-il-suo-libro | 2026-11-18 |
| Comune di Tezze sul Brenta | ufficiale | 1 | http://www.comune.tezze.vi.it/eventi/Convocazione-Commissioni-Consiliari1.html | 2026-11-18 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/concerto-gospel-joy-to-the-world-tickets-2005145828149 | 2026-12-26 |
| Ricerca web: Bassano del Grappa | aggregatore | 1 | https://www.eventbrite.it/e/visita-guidata-in-villa-ca-erizzo-con-aperitivo-tickets-2006000619854?aff=ebdssbthingstodo | 2027-01-01 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/03/massimo-dalema-presenta-eravamo-comunisti-a-vicenza | 2026-11-15 |
| Ricerca web: Schio | aggregatore | 1 | https://www.filarmoniaveneta.it/evento/concerto-di-capodanno-12 | 2026-12-22 |
| Ricerca web: Vicenza | aggregatore | 1 | https://palaner.com/events/eventbrite-7307c70734 | 2026-12-21 |
| Teatro di Lonigo | organizzatore | 1 | https://www.teatrodilonigo.it/spettacolo/basta-un-filo-di-rossetto | 2026-12-03 |
| Ricerca web: Bassano del Grappa | aggregatore | 1 | https://www.youritaly.it/it/events/spettacolo-cervi-bianchi-13361 | 2026-12-22 |

### Belluno (BL)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Belluno | aggregatore | 19 | https://www.cheventi.it/regioni/veneto/belluno/belluno (+7 altre pagine) | 2026-12-24 |
| Cortina For Us | organizzatore | 17 | https://cortinaforus.it/natale | 2026-12-08 |
| Comune di Sedico | ufficiale | 7 | https://comune.sedico.bl.it/vivere-il-comune/eventi/sagra-di-santa-lucia (+6 altre pagine) | 2026-12-22 |
| Comune di Cortina d'Ampezzo | ufficiale | 5 | https://www.comune.cortinadampezzo.bl.it/Vivere-il-comune/Eventi/Notte-di-follia (+4 altre pagine) | 2026-12-29 |
| Manifesto della rassegna di Alpago | organizzatore | 3 | https://resc.deskline.net/documents/1/TRN/00932528-8aae-4a53-85cf-49aa27b856dd/Scarica_il_manifesto.pdf | 2026-12-31 |
| TIB Teatro | organizzatore | 3 | https://www.tibteatro.it/comincio-dai-3-famiglie-a-teatro-26-27 | 2026-12-31 |
| Visit Dolomiti Bellunesi | ufficiale | 3 | https://visitdolomitibellunesi.com/it/eventi/cari-genitori (+2 altre pagine) | 2026-12-31 |
| Visit Feltre | ufficiale | 3 | https://visitfeltre.info/categoriaevento/programma-eventi-estivi-a-feltre | 2026-11-04 |
| Comune di Borgo Valbelluna | ufficiale | 2 | https://www.comune.borgovalbelluna.bl.it/it/eventi/equilibri-montagne (+1 altre pagine) | 2026-12-30 |
| Comune di Alpago | ufficiale | 1 | https://www.comune.alpago.bl.it/ | 2026-11-04 |
| Comune di Cesiomaggiore | ufficiale | 1 | https://www.comune.cesiomaggiore.bl.it/Vivere-il-comune/Eventi/Concerto-Christmas-Road | 2026-12-30 |
| Comune di Feltre | ufficiale | 1 | https://comune.feltre.bl.it/vivere-il-comune/eventi/concerto-lirico | 2027-01-01 |
| Comune di Limana | ufficiale | 1 | https://www.comune.limana.bl.it/it/eventi/festa-del-santo-patrono-5-654274 | 2026-11-14 |
| Evients, Sherwood Christmas Festival a Zumelle | aggregatore | 1 | https://www.evients.com/events/babbo-natale-allo-sherwood-christmas-festival/d5e3f9798b3c40d298d0de478b7e50c0 | 2026-11-04 |
| Ansa (In Terris) | stampa | 1 | https://interris.it/cultura/un-viaggio-fotografico-nelle-dolomiti-larte-incontra-la-montagna | 2026-11-20 |
| Mentelocale | stampa | 1 | https://mentelocale.it/belluno/144364-casa-bambola.htm | 2026-12-31 |
| Ricerca web: Belluno | aggregatore | 1 | https://www.ticketone.it/cityd/belluno-1188/teatro-58/balletto-classico-e-moderno-1070 | 2026-12-22 |

### Treviso (TV)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Treviso | aggregatore | 132 | https://www.cheventi.it/regioni/veneto/treviso/treviso (+93 altre pagine) | 2026-12-30 |
| Comune di Roncade | ufficiale | 50 | https://www.comune.roncade.tv.it/it/eventi/natale-735179 (+49 altre pagine) | 2026-12-30 |
| New Age Club | organizzatore | 26 | https://www.newageclub.it/events | 2026-12-13 |
| Nativitas FVG 2026 (FENIARCO / USCI FVG) | organizzatore | 24 | https://uscifvg.it/it/cosa-facciamo/nativitas-fvg-2026/eventi-dal-28-11-al-13-12 | 2026-12-12 |
| Comune di Castelfranco Veneto | ufficiale | 16 | https://www.comune.castelfrancoveneto.tv.it/vivere-il-comune/eventi/harmonia-ruris-festival-2026 (+9 altre pagine) | 2026-12-26 |
| Treviso: trevisotoday.it, agenda eventi | stampa | 16 | https://www.trevisotoday.it/eventi | 2027-01-01 |
| La Vita del Popolo | stampa | 12 | https://www.lavitadelpopolo.it/paesi-citta/treviso/spettacoli-di-natale-a-treviso-XTVP97909 | 2026-12-03 |
| Comune di Valdobbiadene | ufficiale | 11 | https://www.comune.valdobbiadene.tv.it/vivere-il-comune/eventi/note-di-vita (+10 altre pagine) | 2026-11-29 |
| Treviso Eventi | aggregatore | 11 | https://trevisoeventi.com/calendario-eventi-treviso.htm (+1 altre pagine) | 2026-12-03 |
| Comune di Silea | ufficiale | 10 | http://www.comune.silea.tv.it/eventi/Letture-animate-26.html (+9 altre pagine) | 2026-12-04 |
| Comune di Santa Lucia di Piave | ufficiale | 9 | https://www.comune.santaluciadipiave.tv.it/it/eventi/bu (+8 altre pagine) | 2026-11-29 |
| Comune di Montebelluna - I prossimi eventi in Citta | ufficiale | 8 | https://www.comune.montebelluna.tv.it/c026046/po/mostra_news.php?id=3391&area=H (+2 altre pagine) | 2026-12-23 |
| Comune di Quinto di Treviso | ufficiale | 8 | https://www.comune.quintoditreviso.tv.it/vivere-il-comune/eventi/sicurezza-e-prevenzione-copy-copy (+7 altre pagine) | 2026-11-14 |
| Comune di San Fior | ufficiale | 7 | https://www.comune.san-fior.tv.it/eventi (+6 altre pagine) | 2026-11-28 |
| Comune di Sernaglia della Battaglia | ufficiale | 6 | https://www.comune.sernaglia.tv.it/vivere-il-comune/eventi/incontri-informativi-sulla-sicurezza-invecchiare-bene-e-conoscere-le-malattie-della-terza-eta-solitudine (+4 altre pagine) | 2026-11-29 |
| Casa al Carmine - Mostre in Veneto 2026-2027 | aggregatore | 5 | https://www.casaalcarmine.it/it/2026/09/29/mostre-veneto-autunno-inverno-2026-2027 | 2026-11-03 |
| Comune di Caerano di San Marco | ufficiale | 5 | https://www.comune.caerano-di-san-marco.tv.it/eventi/Letture-in-Biblioteca.html (+4 altre pagine) | 2026-11-25 |
| Comune di Casier | ufficiale | 5 | https://www.comune.casier.tv.it/eventi (+2 altre pagine) | 2026-11-15 |
| Comune di Nervesa della Battaglia | ufficiale | 5 | https://www.comune.nervesa.tv.it/vivere-il-comune/eventi/letture-dargento-al-centro-anziani-4-copy-copy-copy-copy (+4 altre pagine) | 2026-12-01 |
| Comune di Farra di Soligo | ufficiale | 4 | https://www.comune.farradisoligo.tv.it/vivere-il-comune/eventi/corso-di-formazione-di-primo-soccorso-e-informazione-sulluso-del-defibrillatore (+1 altre pagine) | 2026-11-26 |
| Comune di Povegliano | ufficiale | 4 | https://www.comune.povegliano.tv.it/eventi/7-passi.html (+3 altre pagine) | 2026-11-28 |
| filarmoniaveneta.it | aggregatore | 4 | https://www.filarmoniaveneta.it/evento/giovani-promesse (+3 altre pagine) | 2026-12-31 |
| Veneto Today - San Martin a Mojan 2026 | stampa | 4 | https://venetotoday.it/san-martin-a-mojan-2026-quattro-scelte-per-famiglie-a-mogliano-veneto-copia | 2026-11-05 |
| Comune di Casale sul Sile | ufficiale | 3 | https://www.comune.casalesulsile.tv.it/vivere-il-comune/eventi/sile-classica-2026 (+2 altre pagine) | 2026-11-19 |
| Comune di Vedelago | ufficiale | 3 | https://www.comune.vedelago.tv.it/eventi (+1 altre pagine) | 2026-11-24 |
| Teatro Accademia di Conegliano - stagione 2026/27 | ufficiale | 3 | https://teatroaccademia.it/ | 2026-11-04 |
| Comune di Asolo | ufficiale | 2 | https://www.comune.asolo.tv.it/Vivere-il-comune/Eventi/Abracadabra (+1 altre pagine) | 2026-12-29 |
| Comune di Colle Umberto | ufficiale | 2 | https://www.comune.colle-umberto.tv.it/eventi | 2026-11-17 |
| Comune di Gaiarine | ufficiale | 2 | https://www.comune.gaiarine.tv.it/eventi/LA-COMUNIT---DEL-NOI--quando-la-cura-educativa-diventa-bene-comune.html (+1 altre pagine) | 2026-11-23 |
| Comune di Pieve del Grappa | ufficiale | 2 | https://www.comune.pievedelgrappa.tv.it/eventi | 2026-11-21 |
| Comune di San Vendemiano | ufficiale | 2 | https://www.comune.sanvendemiano.tv.it/eventi/Incontro-Fiammetta-Borsellino.html (+1 altre pagine) | 2026-11-26 |
| Ricerca web: Treviso | aggregatore | 2 | https://www.eventbrite.com/e/biglietti-continuum-2007332561728 (+1 altre pagine) | 2026-12-21 |
| Vivaticket | aggregatore | 2 | https://www.vivaticket.com/it/ticket/oderzo-suona-battisti/306484 (+1 altre pagine) | 2026-12-21 |
| Comune di Borso del Grappa | ufficiale | 1 | https://www.comune.borsodelgrappa.tv.it/vivere-il-comune/eventi/siamo-tutti-equilibristi | 2026-11-20 |
| Comune di Cornuda | ufficiale | 1 | http://www.comune.cornuda.tv.it/eventi/consiglio-comunale-09-12-2026.html | 2026-12-04 |
| Comune di Fonte | ufficiale | 1 | https://www.comune.fonte.tv.it/vivere-il-comune/eventi/dialoghi-viennesi-copy-copy-copy | 2026-11-21 |
| Comune di Giavera del Montello | ufficiale | 1 | https://www.comune.giavera.tv.it/eventi | 2026-11-21 |
| Comune di Treviso | ufficiale | 1 | https://www.comune.treviso.it/home/dettaglio/news/natale-a-treviso-2026-la-citta-si-accende-di-stelle-musica-spettacoli-e-tradizioni | 2026-12-02 |
| Comune di Volpago del Montello | ufficiale | 1 | https://www.comune.volpago-del-montello.tv.it/vivere-il-comune/eventi/la-relazione-e-il-linguaggio-incontro-informativo-sullalimentazione | 2026-11-25 |
| Ricerca web: Volpago del Montello | aggregatore | 1 | https://www.eventbrite.it/d/italy--varago/events | 2026-12-30 |
| Ricerca web: Treviso | aggregatore | 1 | https://eventi-italiani.it/eventi/ciclismo/bike-test-fantic-treviso-2026-2027 | 2026-12-31 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/10/30/giovanni-montanaro-presenta-il-fuoco-di-venezia-a-quinto-di-treviso | 2026-11-09 |
| Ricerca web: Villorba | aggregatore | 1 | https://ilnuovoterraglio.it/natale-2026-a-villorba-32-appuntamenti-tra-mercatini-concerti-e-panevin | 2026-12-25 |
| Ricerca web: Treviso | aggregatore | 1 | https://www.liveticket.it/evento.aspx?CallingPageUrl=http%3A%2F%2Fwww.liveticket.it%2Fglialcuni&Id=714013&InstantBuy=1 | 2026-12-21 |
| Musei Civici Treviso | ufficiale | 1 | https://www.museicivicitreviso.it/mostre-ed-eventi/la-materia-dei-sogni-radici-dellarte-africana-contemporanea | 2026-11-03 |
| Ricerca web: San Vendemiano | aggregatore | 1 | https://sport.ticketone.it/index.html | 2026-12-30 |

### Venezia (VE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: San Donà di Piave | aggregatore | 75 | https://www.cheventi.it/regioni/veneto/venezia/san-dona-di-piave (+54 altre pagine) | 2026-12-31 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| Comune di Jesolo | ufficiale | 32 | https://jesolo.it/events-1/categoria/eventi (+4 altre pagine) | 2026-12-29 |
| Comune di Portogruaro | ufficiale | 30 | https://www.comune.portogruaro.ve.it/it/eventi/robin-hood (+29 altre pagine) | 2026-12-04 |
| Comune di Mira | ufficiale | 24 | https://www.comune.mira.ve.it/tutti-gli-eventi (+22 altre pagine) | 2026-12-27 |
| Nativitas FVG 2026 (FENIARCO / USCI FVG) | organizzatore | 24 | https://uscifvg.it/it/cosa-facciamo/nativitas-fvg-2026/eventi-dal-28-11-al-13-12 | 2026-12-12 |
| Venezia: veneziatoday.it, agenda eventi | stampa | 24 | https://www.veneziatoday.it/eventi (+1 altre pagine) | 2027-01-01 |
| Comune di Mirano - calendario manifestazioni novembre 2026 | ufficiale | 21 | https://www.comune.mirano.ve.it/it/news/calendario-manifestazioni-novembre-2026-a-mirano (+3 altre pagine) | 2026-12-06 |
| Comune di Venezia | ufficiale | 19 | https://live.comune.venezia.it/index.php/it/2026/11/natale-2026-venezia-e-mestre-si-accendono-di-festa (+3 altre pagine) | 2026-12-30 |
| Comune di Spinea | ufficiale | 15 | https://www.comune.spinea.ve.it/it/eventi/seminario (+14 altre pagine) | 2026-12-02 |
| Eventbrite | aggregatore | 15 | https://www.eventbrite.it/e/biglietti-new-years-eve-dinner-2005082780572 (+14 altre pagine) | 2026-12-25 |
| Comune di Musile di Piave | ufficiale | 14 | https://www.comune.musile.ve.it/vivere-il-comune/eventi/san-martino-2026-10-11 (+9 altre pagine) | 2026-11-25 |
| notizie.it Venezia | stampa | 14 | https://venezia.notizie.it/natale-a-spinea-2026-eventi-mercatini-e-concerti (+2 altre pagine) | 2026-12-30 |
| Comune di Chioggia | ufficiale | 13 | https://www.comune.chioggia.ve.it/vivere-il-comune/eventi/francesco-vive-in-te (+12 altre pagine) | 2026-12-30 |
| Teatro La Fenice, calendario | ufficiale | 13 | https://www.teatrolafenice.it/en/whats-on (+2 altre pagine) | 2026-11-18 |
| Comune di Pianiga | ufficiale | 12 | https://www.comune.pianiga.ve.it/vivere-il-comune/eventi/filo-filo-9 (+11 altre pagine) | 2026-12-30 |
| Comune di Scorzè | ufficiale | 12 | https://www.comune.scorze.ve.it/it/eventi/terzo-tempo (+11 altre pagine) | 2026-12-24 |
| Comune di Quarto d'Altino | ufficiale | 10 | https://www.comune.quartodaltino.ve.it/vivere-il-comune/eventi/un-inverno-di-sapere-e-saper-fare (+5 altre pagine) | 2026-12-27 |
| Comune di Eraclea | ufficiale | 9 | https://www.comune.eraclea.ve.it/vivere-il-comune/eventi/8-dicembre-2026-la-magia-del-natale-a-eraclea-2 (+8 altre pagine) | 2026-12-05 |
| Comune di Stra | ufficiale | 7 | https://www.comune.stra.ve.it/ (+1 altre pagine) | 2026-12-23 |
| carnevale.venezia.it | stampa | 5 | https://carnevale.venezia.it/eventi/2027-01-31 (+2 altre pagine) | 2026-12-31 |
| Comune di Campagna Lupia | ufficiale | 5 | https://www.comune.campagnalupia.ve.it/vivere-il-comune/eventi/le-scarpe-bianche (+4 altre pagine) | 2026-11-25 |
| Holiplanet | stampa | 5 | https://holiplanet.com/it/blogs/news/venezia-dicembre-2026-eventi | 2026-11-30 |
| MUVE, Agenda Contemporanea 2026 | ufficiale | 5 | https://www.visitmuve.it/evento (+3 altre pagine) | 2026-12-29 |
| Ricerca web: San Donà di Piave | aggregatore | 4 | https://www.aivents.it/it/eventi-per-citta/venezia/san-dona-di-piave | 2026-12-22 |
| Connessi all'Opera | stampa | 4 | https://connessiallopera.it/news/2026/capodanno-2027-alla-fenice-noseda-sul-podio-del-concerto-veneziano | 2026-11-30 |
| il Muretto | organizzatore | 4 | https://www.ilmuretto.org/prossimi-eventi | 2026-12-07 |
| Capannina Beach | organizzatore | 3 | https://capanninabeach.it/index.php/eventi | 2026-11-22 |
| Carnevale di Ceggia | organizzatore | 3 | https://carnevaleceggia.it/ | 2026-12-31 |
| Comune di Cavallino-Treporti | ufficiale | 3 | http://www.comune.cavallinotreporti.ve.it/home/vivere/eventi.html?categoria=/TipiEvento/002 | 2026-11-29 |
| Comune di Marcon | ufficiale | 3 | https://www.comune.marcon.ve.it/vivere-il-comune/eventi/noi-e-loro (+2 altre pagine) | 2026-11-15 |
| Comune di Meolo | ufficiale | 3 | https://www.comune.meolo.ve.it/vivere-il-comune/eventi/fiorenzo-cimenti-un-meolese-tra-i-padri-della-costituente (+2 altre pagine) | 2026-11-24 |
| Comune di San Stino di Livenza | ufficiale | 3 | https://www.comune.sanstinodilivenza.ve.it/vivere-il-comune/eventi/i-misteri-di-venezia (+2 altre pagine) | 2026-11-26 |
| La Piazza | stampa | 3 | https://lapiazzaweb.it/news/attualita/856252/venezia-il-carnevale-2027-apre-al-mondo-18-giorni-di-maschere-spettacoli-e-tradizioni-internazionali.html | 2026-12-31 |
| Ricerca web: San Stino di Livenza | aggregatore | 3 | https://www.nordest24.it/san-stino-di-livenza-stagione-2026-2027-teatro-romano-pascutto | 2026-12-27 |
| Caorle Christmas Time - Tourist Office App (Regione del Veneto) | aggregatore | 3 | https://touristofficeapp.com/it/dolo/eventi/i-do-love-teatro?id=877dd44e-db6a-423b-6e89-08df370be25f (+2 altre pagine) | 2026-12-27 |
| ANSA | stampa | 2 | https://ansa.it/veneto/notizie/2026/11/30/al-toniolo-di-mestre-arrivano-gli-oblivion-con-win-for-life_46364d63-310a-4aed-b4a5-7252b42c137a.html | 2026-12-02 |
| Arteven - stagione 2026/2027 del Teatro Dario Fo | ufficiale | 2 | https://www.arteven.it/camponogara-in-partenza-la-stagione-2026-2027-del-teatro-comunale-dario | 2026-11-04 |
| Cultura Veneto (Regione Veneto) | ufficiale | 2 | https://www.culturaveneto.it/cultura-tradizione/feste-popolari-rievocazioni/73832d16-81ac-49ae-9063-77375f1e6023 | 2026-11-04 |
| Ricerca web: San Michele al Tagliamento | aggregatore | 2 | https://sagramap.com/evento/villaggio-di-natale-a-bibione-san-michele-al-tagliamento | 2026-12-28 |
| Ricerca web: San Stino di Livenza | aggregatore | 2 | https://vocedelnordest.it/san-stino-di-livenza-teatro-romano-pascutto-stagione-teatrale-2026-2027 | 2026-12-27 |
| Arte Laguna Prize (organizzatore) | organizzatore | 1 | https://artelagunaprize.com/exhibition-2026 | 2026-11-03 |
| Caorle.com - Paolo Ruffini Din Don Down | aggregatore | 1 | https://www.caorle.com/en/news-events/paolo-ruffini-din-don-down-at-palaexpomar-in-caorle | 2026-11-04 |
| Comune di Campolongo Maggiore - Novità | ufficiale | 1 | https://www.comune.campolongo.ve.it/novita/15-novembre-camminata-azzurra-insieme-per-la-prevenzione | 2026-11-04 |
| Comune di Ceggia | ufficiale | 1 | https://www.comune.ceggia.ve.it/vivere-il-comune/eventi/amarsi-alla-pari | 2026-11-20 |
| Comune di Fiesso d'Artico | ufficiale | 1 | https://www.comune.fiessodartico.ve.it/it/eventi/convocazione-consiglio-comunale-20-07-2023-21-09-2023-12-10-2023-24-11-2023-cp-638344-670397-679861-682289-687730-692100-695716-698675-702442-711031-717434-727953-731312-734817 | 2026-11-24 |
| Comune di Saonara | ufficiale | 1 | https://www.comune.saonara.pd.it/vivere-il-comune/eventi/ne-vedremo-delle-belle-15 | 2026-11-26 |
| Ricerca web: Venezia | aggregatore | 1 | https://eventaly.it/e/winx-club-the-magic-is-back-venezia-2026-12-27 | 2026-12-21 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/reconnect-with-venice-local-markets-upcycling-community-tickets-1994569972480 | 2026-12-22 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/05/alessio-carciofi-presenta-spegni-tutto-a-salzano | 2026-11-29 |
| King's Club | organizzatore | 1 | https://www.kingsclubjesolo.it/eventi | 2026-12-04 |
| Ricerca web: Venezia | aggregatore | 1 | https://livepatrons.com/it/italy/venice | 2026-12-30 |
| Museo Nazionale Concordiese | ufficiale | 1 | https://museoportogruaro.cultura.gov.it/eventi/il-museo-si-rinnova-evento-gratuito-a-portogruaro | 2026-12-03 |
| Ricerca web: San Donà di Piave | aggregatore | 1 | https://site.fourvenues.com/it/caposile_festival/events/caposile-presents-halo---saturday-26th-december-26-12-2026-0XTW | 2026-12-22 |
| tour.venezia.it | stampa | 1 | https://tour.venezia.it/it/venezia/consigli-utili/carnevale-di-venezia-date-programma-e-cosa-vedere | 2026-12-30 |
| venice-italy.info | stampa | 1 | https://venice-italy.info/it/cosa-fare/carnevale-di-venezia | 2026-12-31 |
| Ricerca web: Cavallino-Treporti | aggregatore | 1 | https://visitcavallino.com/it/events | 2026-12-27 |
| Ricerca web: Venezia | aggregatore | 1 | https://www.vivaticket.com/it/venue/teatro-la-fenice/512192059 | 2026-12-30 |

### Padova (PD)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| propiazzola.it | aggregatore | 71 | https://www.propiazzola.it/event/ossi-di-pesca-gianni-pallaro (+70 altre pagine) | 2026-12-31 |
| cheventi.it: Padova | aggregatore | 67 | https://www.cheventi.it/regioni/veneto/padova/padova (+53 altre pagine) | 2026-12-29 |
| Comune di Cittadella | ufficiale | 37 | https://www.comune.cittadella.pd.it/tutti-gli-eventi (+28 altre pagine) | 2026-12-26 |
| Padova: padovaoggi.it, agenda eventi | stampa | 33 | https://www.padovaoggi.it/eventi (+4 altre pagine) | 2027-01-01 |
| Comune di Vigonza | ufficiale | 31 | https://www.comune.vigonza.pd.it/it/eventi/sogno-grande (+30 altre pagine) | 2026-12-26 |
| Comune di Montegrotto Terme | ufficiale | 22 | https://www.comune.montegrottoterme.pd.it/vivere-il-comune/eventi/mercato-settimanale (+13 altre pagine) | 2026-11-25 |
| Tecnogas Auditorium Albignasego | organizzatore | 19 | https://www.auditoriumalbignasego.it/eventi (+4 altre pagine) | 2026-11-30 |
| Comune di Rubano | ufficiale | 19 | https://www.comune.rubano.pd.it/it/eventi/progetto-mondi-sonori (+18 altre pagine) | 2026-12-27 |
| Il Gazzettino | stampa | 18 | https://ilgazzettino.it/nordest/rovigo/este_natale_eventi_cosa_fare_oggi-9924662.html | 2026-12-08 |
| Comune di Monselice | ufficiale | 17 | https://www.comune.monselice.padova.it/eventi (+1 altre pagine) | 2026-11-21 |
| La Voce di Venezia | stampa | 15 | https://lavocedivenezia.it/nei-teatri-zed-live-un-dicembre-di-pop-jazz-musical-e-comicita | 2026-12-01 |
| Padova Cultura - Eventi culturali | ufficiale | 12 | https://padovacultura.padovanet.it/it/eventi-culturali (+1 altre pagine) | 2026-11-30 |
| Comune di Teolo | ufficiale | 11 | https://www.comune.teolo.pd.it/eventi (+1 altre pagine) | 2026-11-25 |
| Comune di Cervarese Santa Croce | ufficiale | 10 | https://www.comune.cervarese.pd.it/Eventi | 2026-12-30 |
| Comune di Saonara | ufficiale | 9 | https://www.comune.saonara.pd.it/vivere-il-comune/eventi/stop-alle-truffe (+8 altre pagine) | 2026-11-26 |
| Comune di Casalserugo | ufficiale | 8 | https://www.comune.casalserugo.pd.it/eventi (+7 altre pagine) | 2026-11-19 |
| Comune di San Giorgio delle Pertiche | ufficiale | 8 | https://www.comune.sangiorgiodellepertiche.pd.it/vivere-il-comune/eventi/natale-in-jazz (+7 altre pagine) | 2026-12-02 |
| Comune di Torreglia | ufficiale | 8 | https://www.comune.torreglia.pd.it/vivere-il-comune/eventi/ogni-8-minuti (+7 altre pagine) | 2026-11-29 |
| Eventbrite | aggregatore | 8 | https://www.eventbrite.com/e/hatha-yoga-tickets-2003771685050 (+7 altre pagine) | 2026-12-22 |
| Comune di Campodarsego | ufficiale | 6 | https://www.comune.campodarsego.pd.it/vivere-il-comune/eventi/bolero-soiree (+5 altre pagine) | 2026-11-13 |
| Comune di Camposampiero - Il teatro per tutti 2026/27 | ufficiale | 6 | https://www.comune.camposampiero.pd.it/novita/il-teatro-per-tutti-al-ferrari-un-nuovo-ricchissimo-programma | 2026-11-04 |
| Comune di Piombino Dese | ufficiale | 6 | http://www.comune.piombinodese.pd.it/eventi/Concerto-Gospel.html (+5 altre pagine) | 2026-12-02 |
| Comune di Selvazzano Dentro | ufficiale | 6 | https://www.comune.selvazzano-dentro.pd.it/eventi (+3 altre pagine) | 2026-11-26 |
| Casa al Carmine - Mostre in Veneto 2026-2027 | aggregatore | 5 | https://www.casaalcarmine.it/it/2026/09/29/mostre-veneto-autunno-inverno-2026-2027 | 2026-11-03 |
| Comune di Piazzola sul Brenta | ufficiale | 5 | https://www.comune.piazzolasulbrenta.pd.it/vivere-il-comune/eventi/mostra-presepi (+4 altre pagine) | 2026-12-25 |
| Museo Villa Bassi Rathgeb | organizzatore | 5 | https://www.museovillabassiabano.it/eventi-in-corso (+1 altre pagine) | 2026-11-04 |
| Teatro Pietro d'Abano | organizzatore | 5 | https://teatropietrodabano.it/en/eventi-teatro | 2026-11-04 |
| Comune di Limena | ufficiale | 4 | https://www.comune.limena.pd.it/vivere-il-comune/eventi/librarygamesnight (+3 altre pagine) | 2026-11-27 |
| Comune di Villa del Conte | ufficiale | 4 | https://www.comune.villa-del-conte.pd.it/eventi (+2 altre pagine) | 2026-11-25 |
| Eventbrite | aggregatore | 4 | https://www.eventbrite.it/e/biglietti-padova-workshop-street-photography-2004773756272 (+3 altre pagine) | 2026-12-22 |
| Comune di Maserà di Padova | ufficiale | 3 | https://www.comune.masera.pd.it/vivere-il-comune/eventi/infinitamente-rock-pop (+2 altre pagine) | 2026-11-20 |
| Ricerca web: Padova | aggregatore | 3 | https://www.comune.padova.it/vivere-il-comune/eventi/rassegna-di-teatro-famiglie-giorni-di-festa-202627 | 2026-12-21 |
| Ricerca web: Conselve | aggregatore | 3 | https://www.lapiazzaweb.it/news/natale/856632/conselve-pd-il-christmas-village-fulcro-degli-eventi-commercio-in-prima-linea.html | 2026-12-30 |
| Padova24Ore - Teatro a Monselice | aggregatore | 3 | https://www.padova24ore.it/teatro-a-monselice-scene-este-2026 | 2026-11-05 |
| Ricerca web: Abano Terme | aggregatore | 2 | https://abanostreetchristmas.it/ | 2026-12-24 |
| Comune di Borgo Veneto | ufficiale | 2 | https://www.comune.borgoveneto.pd.it/vivere-il-comune/eventi/xiii-trofeo-san-martino (+1 altre pagine) | 2026-11-16 |
| Comune di Codevigo | ufficiale | 2 | http://www.comune.codevigo.pd.it/eventi/Teatro.html (+1 altre pagine) | 2026-11-26 |
| Comune di Legnaro | ufficiale | 2 | https://www.comune.legnaro.pd.it/vivere-il-comune/eventi/natale-a-legnaro-2026 (+1 altre pagine) | 2026-11-30 |
| Comune di Ponte San Nicolò | ufficiale | 2 | https://www.comune.pontesannicolo.pd.it/eventi | 2026-11-21 |
| Arte.it - Mostre Padova novembre 2026 | aggregatore | 1 | https://www.arte.it/calendario-arte/padova/2026/11 | 2026-11-03 |
| Ricerca web: Piove di Sacco | aggregatore | 1 | https://comune.piovedisacco.pd.it/it/news/out-box-nuova-rassegna-di-prosa-del-teatro-filarmonico | 2026-12-24 |
| CR/AK Brewery Tap Room | organizzatore | 1 | https://www.crakbrewery.com/eventi-news | 2026-12-13 |
| Ricerca web: Mestrino | aggregatore | 1 | https://www.evients.com/events/cult80-90/4c31ee0be1004853abacb09e50d2ad17 | 2026-12-29 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/10/15/massimo-dalema-presenta-eravamo-comunisti-a-padova | 2026-11-16 |
| Ricerca web: Abano Terme | aggregatore | 1 | https://oazis.app/it/evento/abano-street-christmas-il-natale-si-fa-dolce-abano-terme-2026-12-27 | 2026-12-24 |
| Padovanews (comunicato del Comune) | ufficiale | 1 | https://padovanews.it/2026/12/01/sabato-5-dicembre-2026-alle-ore-21-00-clima-con-delitto-uno-spettacolo-sul-cambiamento-climatico-tra-musica-e-racconto-auditorium-san-michele | 2026-12-02 |
| Ricerca web: Padova | aggregatore | 1 | https://www.pallavolopadova.com/biglietti | 2026-12-30 |
| Ricerca web: Padova | aggregatore | 1 | https://www.piccolo-padova.it/ | 2026-12-21 |
| Ricerca web: San Martino di Lupari | aggregatore | 1 | https://san-martino-di-lupari.virgilio.it/eventi/-weekend | 2026-12-27 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/due-ruote-nella-storia-mostra-scambio-a-piazzola-sul-brenta-il-20-e-21-febbraio-2027 | 2027-01-01 |
| Ricerca web: Padova | aggregatore | 1 | https://www.ticketone.it/city/padova-226/venue/gran-teatro-geox-15272 | 2026-12-30 |
| Palazzo Zabarella | organizzatore | 1 | https://www.zabarella.it/ | 2026-11-03 |

### Rovigo (RO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Badia Polesine | ufficiale | 28 | https://www.comune.badiapolesine.ro.it/eventi (+4 altre pagine) | 2026-11-28 |
| Rovigo Infocittà | stampa | 25 | https://www.rovigoinfocitta.it/il-teatro-sociale-di-rovigo-presenta-la-nuova-stagione-2026-27 (+2 altre pagine) | 2026-12-31 |
| cheventi.it: Rovigo | aggregatore | 18 | https://www.cheventi.it/regioni/veneto/rovigo/rovigo (+17 altre pagine) | 2026-12-31 |
| Rovigo.News | stampa | 9 | https://rovigo.news/rovigo-il-natale-si-avvicina-gli-eventi-culturali-di-dicembre-tra-concerti-teatro-e-tradizioni | 2026-12-08 |
| Comune di Porto Viro | ufficiale | 7 | https://comune.portoviro.ro.it/vivere-il-comune/eventi | 2026-11-26 |
| Ricerca web: Lendinara | aggregatore | 3 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-teatro-comunale-ballarin-lendinara | 2026-12-28 |
| Nordest24 | stampa | 2 | https://nordest24.it/rovigo-teatro-sociale-natale-cultura-dicembre-2026 | 2026-12-08 |
| Comune di Occhiobello - Home (novità) | ufficiale | 1 | https://www.comune.occhiobello.ro.it/ | 2026-11-06 |
| Ricerca web: Lendinara | aggregatore | 1 | https://www.eventiesagre.it/cerca/cat/sez/mesi/Veneto/RO/Lendinara/rilib | 2026-12-28 |
| Palazzo Roverella | organizzatore | 1 | https://www.palazzoroverella.com/man-ray-il-maestro-del-surrealismo | 2026-11-03 |
| La Voce di Rovigo (Polesine24) | stampa | 1 | https://www.polesine24.it/cultura/2026/10/28/news/il-delta-del-po-in-un-grande-battito-dali-406798 | 2026-11-06 |
| touristofficeapp - Regione del Veneto | ufficiale | 1 | https://touristofficeapp.com/it/occhiobello/eventi/battito-dali?id=1d866bee-4c69-4f66-648a-08df34b0608b | 2026-11-06 |

## Friuli-Venezia Giulia

### Udine (UD)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Nativitas FVG 2026 (FENIARCO / USCI FVG) | organizzatore | 30 | https://uscifvg.it/it/cosa-facciamo/nativitas-fvg-2026/eventi-dal-28-11-al-13-12 (+6 altre pagine) | 2026-12-30 |
| cheventi.it: Udine | aggregatore | 25 | https://www.cheventi.it/regioni/friuli-venezia-giulia/udine/udine (+8 altre pagine) | 2027-01-01 |
| Comune di Udine - Natale a Udine, oltre 230 appuntamenti | ufficiale | 21 | https://comune.udine.it/Novita/Comunicati/NATALE-A-UDINE-OLTRE-230-APPUNTAMENTI-TRA-CULTURA-SPETTACOLI-LUCI-E-TRADIZIONI (+6 altre pagine) | 2026-12-29 |
| Udine: udinetoday.it, agenda eventi | stampa | 17 | https://www.udinetoday.it/eventi | 2027-01-01 |
| Comune di Tolmezzo | ufficiale | 16 | https://www.comune.tolmezzo.ud.it/eventi (+5 altre pagine) | 2026-11-29 |
| Nordest24 | stampa | 14 | https://nordest24.it/natale-cividale-2026-pista-ghiaccio-mercatini-babbo (+1 altre pagine) | 2026-12-12 |
| Comune di Tarcento | ufficiale | 13 | https://www.comune.tarcento.ud.it/it/eventi/60268/epifania-2027 (+11 altre pagine) | 2026-12-30 |
| Trieste: triesteprima.it, agenda eventi | stampa | 12 | https://www.triesteprima.it/eventi | 2026-12-31 |
| Comune di Remanzacco | ufficiale | 10 | https://www.comune.remanzacco.ud.it/vivere-il-comune/eventi/un-senso-diverso (+9 altre pagine) | 2026-11-27 |
| Il Discorso | stampa | 10 | https://ildiscorso.it/natale-a-tavagnacco-musica-teatro-e-tradizioni-per-un-mese-di-festa (+1 altre pagine) | 2026-12-05 |
| Comune di Fiumicello Villa Vicentina | ufficiale | 9 | https://www.comune.fiumicellovillavicentina.ud.it/it/eventi/accendiamo-il-natale (+8 altre pagine) | 2026-12-24 |
| Comune di San Giorgio di Nogaro | ufficiale | 9 | https://www.comune.sangiorgiodinogaro.ud.it/eventi/3668603/leggere-mondo (+8 altre pagine) | 2026-12-29 |
| Comune di Manzano | ufficiale | 8 | https://www.comune.manzano.ud.it/eventi (+3 altre pagine) | 2026-11-30 |
| Il Natale in Città – Comune di Udine | ufficiale | 8 | https://natale.comune.udine.it/giorno.php?data=2026-12-20 (+2 altre pagine) | 2026-12-04 |
| Comune di Tricesimo | ufficiale | 7 | https://www.comune.tricesimo.ud.it/it/eventi/vonde (+6 altre pagine) | 2026-12-05 |
| Eventbrite | aggregatore | 7 | https://www.eventbrite.it/e/registrazione-liceo-classico-europeo-stage-2026-2003757483573 (+6 altre pagine) | 2026-12-31 |
| Comune di Tavagnacco | ufficiale | 6 | https://www.comune.tavagnacco.ud.it/Vivere-il-comune/Eventi/Cinewinter (+5 altre pagine) | 2026-12-29 |
| Pro Loco Sutrio | organizzatore | 5 | https://prolocosutrio.com/borghi-e-presepi | 2026-12-03 |
| Ricerca web: Latisana | aggregatore | 4 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-teatro-odeon-latisana (+1 altre pagine) | 2026-12-29 |
| Teatro Nuovo Giovanni da Udine | organizzatore | 4 | https://www.teatroudine.it/ (+1 altre pagine) | 2026-12-01 |
| Comune di Cividale del Friuli - La Stagione Teatrale 2026-2027 | ufficiale | 2 | https://www.cividale.com/it/la_stagione_teatrale | 2026-11-04 |
| Comune di Reana del Rojale | ufficiale | 2 | https://www.comune.reanadelrojale.ud.it/vivere-il-comune/eventi/letture-bebe (+1 altre pagine) | 2026-11-28 |
| Friuli Oggi, eventi | stampa | 2 | https://www.friulioggi.it/eventi-friuli/bianco-e-rosso-natale-codroipo-2026 (+1 altre pagine) | 2026-12-31 |
| Il Friuli | stampa | 2 | https://www.ilfriuli.it/cronaca/lignano-natale-damare-tra-presepi-di-sabbia-e-di-ghiaccio | 2026-12-10 |
| Ricerca web: Latisana | aggregatore | 2 | https://oazis.app/it/evento/salute-latisana-2026-12-27 (+1 altre pagine) | 2026-12-27 |
| Sagrahunters | aggregatore | 2 | https://www.sagrahunters.it/sagre/carnevale-di-sappada-plodar-vosenocht-2027 | 2026-12-30 |
| notizie.it Trieste | stampa | 2 | https://trieste.notizie.it/palmanova-natale-2026-50-eventi-fino-a-gennaio (+1 altre pagine) | 2026-12-15 |
| PromoTurismoFVG (elenco eventi nei borghi) | ufficiale | 2 | https://www.turismofvg.it/it/borghi-storici/eventi-nei-borghi | 2026-11-04 |
| VisitGemona - Eventi a Gemona | aggregatore | 2 | https://visitgemona.com/feel/eventi-a-gemona | 2026-11-05 |
| Ricerca web: Gemona del Friuli | aggregatore | 2 | https://www.vivaticket.com/it/venue/teatro-comunale-odeon/8912050 (+1 altre pagine) | 2026-12-29 |
| Comune di Pagnacco | ufficiale | 1 | https://www.comune.pagnacco.ud.it/it/eventi/la-tradizione-del-presepe-2026-ed-il-calendario-degli-eventi | 2026-12-16 |
| Ricerca web: Udine | aggregatore | 1 | https://www.cssudine.it/ | 2026-12-31 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/storiis-di-no-crodi-a-nadal-res-zaffiro-tickets-2005131992767 | 2026-12-26 |
| GiroFVG - Feste e fiere di San Martino 2026 | aggregatore | 1 | https://www.girofvg.com/feste-fiere-san-martino-2026 | 2026-11-04 |
| Grado.it - Eventi ed escursioni (Consorzio Grado Turismo) | aggregatore | 1 | https://grado.it/it/eventi-ed-escursioni | 2026-11-04 |
| Italia.it - Gemona, formaggio... e dintorni | ufficiale | 1 | https://www.italia.it/it/friuli-venezia-giulia/udine/cosa-fare/evento-formaggio-gemona | 2026-11-05 |
| Ricerca web: Cervignano del Friuli | aggregatore | 1 | https://www.mentelocale.it/udine/137462-fvg-orchestra-concerto-capodanno.htm | 2026-12-27 |
| Ricerca web: Tolmezzo | aggregatore | 1 | https://sagramap.com/evento/giro-presepi-di-tolmezzo | 2026-12-29 |
| Sistema bibliotecario di Udine | ufficiale | 1 | https://www.sbhu.it/eventi-in-corso | 2026-12-30 |
| SiViaggia | stampa | 1 | https://siviaggia.it/notizie/sagre-feste-friuli-venezia-giulia-novembre-2026/606010 | 2026-11-03 |
| Ricerca web: Udine | aggregatore | 1 | https://www.ticketone.it/artist/achille-lauro | 2026-12-31 |

### Gorizia (GO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Let's Go Gorizia (Comune di Gorizia) | ufficiale | 33 | https://letsgo.gorizia.it/events/alienazioni-9-festival-2026 (+24 altre pagine) | 2026-12-22 |
| Scopri Gorizia | ufficiale | 33 | https://www.scopri.gorizia.it/eventi (+24 altre pagine) | 2027-01-01 |
| Friuli Oggi | stampa | 26 | https://friulioggi.it/eventi/natale-2026-monfalcone-eventi (+2 altre pagine) | 2026-12-31 |
| Nativitas FVG 2026 (FENIARCO / USCI FVG) | organizzatore | 25 | https://uscifvg.it/it/cosa-facciamo/nativitas-fvg-2026/eventi-dal-28-11-al-13-12 (+1 altre pagine) | 2026-12-30 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| Udine: udinetoday.it, agenda eventi | stampa | 17 | https://www.udinetoday.it/eventi | 2027-01-01 |
| Dicembre Goriziano 2026 – calendario eventi (Distretto del Commercio) | organizzatore | 15 | https://andreatomasella.com/wp-content/uploads/2026/11/dicembre-goriziano-2026-programma-completo.pdf | 2026-12-13 |
| Teatro Verdi di Gorizia | ufficiale | 15 | https://teatroverdi.gorizia.it/wp-content/uploads/2026/08/Verdi_Programma_A4_26-27_Prezzi_LR.pdf | 2026-12-30 |
| Ricerca web: Monfalcone | aggregatore | 1 | https://oazis.app/it/evento/sei-come-sei-il-ritorno-ogni-venerdi | 2026-12-23 |
| Ricerca web: Monfalcone | aggregatore | 1 | https://www.ojeventi.it/eventi/villaggio-di-natale-a-monfalcone-dal-3-al-26-dicembre-2026-go | 2026-12-23 |
| Teatro Comunale di Monfalcone | ufficiale | 1 | https://www.teatromonfalcone.it/al-via-la-stagione-2026-2027 | 2026-11-04 |
| Turismo FVG - Stagione Teatrale 2026/2027 | ufficiale | 1 | https://www.turismofvg.it/eventi/stagione-teatrale-2026-2027 | 2026-11-05 |
| Ricerca web: Ronchi dei Legionari | aggregatore | 1 | https://vintagery.it/mercatini/di-tutto-un-po-ronchi-dei-legionari | 2026-12-28 |
| Ricerca web: Gorizia | aggregatore | 1 | https://www.vivaticket.com/it/venue/teatro-verdi/5733050?culture=it-it | 2026-12-22 |

### Trieste (TS)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Il Rossetti - biglietteria Vivaticket | ufficiale | 37 | https://ilrossetti.vivaticket.it/ | 2026-12-30 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| cheventi.it: Trieste | aggregatore | 30 | https://www.cheventi.it/regioni/friuli-venezia-giulia/trieste/trieste (+9 altre pagine) | 2026-12-31 |
| Teatro Verdi di Trieste, sito ufficiale | ufficiale | 26 | https://www.teatroverdi-trieste.com/it (+1 altre pagine) | 2026-12-30 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| Trieste: triesteprima.it, agenda eventi | stampa | 12 | https://www.triesteprima.it/eventi | 2026-12-31 |
| La Nouvelle Vague | stampa | 11 | https://www.lanouvellevague.it/la-contrada-di-trieste-presenta-la-stagione-2026-27-17-eventi-speciali-tra-teatro-musica-comicita-e-attualita | 2026-12-30 |
| Forvm Boutique Hotel - Natale a Trieste 2026, il calendario (programma «A Trieste per le feste») | stampa | 10 | https://forvmboutiquehotel.it/natale-a-trieste-2026-il-calendario-degli-eventi | 2026-12-07 |
| Castello di Miramare, eventi | ufficiale | 9 | https://miramare.cultura.gov.it/eventi (+7 altre pagine) | 2026-11-28 |
| Trieste All News | stampa | 6 | https://www.triesteallnews.it/2026/06/la-contrada-guarda-alla-stagione-teatrale-2026-2027-tutte-le-novita-in-arrivo | 2026-12-30 |
| Turismo FVG - Eventi | ufficiale | 4 | https://www.turismofvg.it/it/mare/eventi | 2026-11-24 |
| FriulEventi | stampa | 3 | https://www.friuleventi.it/eventi-friuli-venezia-giulia-dicembre-2026 | 2026-11-30 |
| Il Piccolo | stampa | 2 | https://ilpiccolo.it/cronaca/muggia-carnevale-pass-accesso-sera-t2eij6dw (+1 altre pagine) | 2026-12-31 |
| Ricerca web: Trieste | aggregatore | 2 | https://www.ticketone.it/city/trieste-1596/venue/politeama-rossetti-16350 | 2026-12-21 |
| Trieste Cafe | stampa | 2 | https://triestecafe.it/eventi/carnevale-di-trieste-2027-dal-31-gennaio-al-10-febbraio-con-eventi-ogni-giorno-video-2026-12-04 (+1 altre pagine) | 2026-12-31 |
| Comuni Italia | aggregatore | 1 | https://comuniaitalia.it/event/concerto-di-fine-anno-al-teatro-verdi | 2026-12-05 |
| Discover Trieste - Trieste Now | aggregatore | 1 | https://www.discover-trieste.it/vivi/trieste-now/san-martino-a-muggia | 2026-11-05 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/biglietti-concerto-di-natale-fondazione-brusutti-2006554315974 | 2026-12-22 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.de/e/triest-fotografie-und-genuss-tickets-2003335566608 | 2026-12-22 |
| Ricerca web: Trieste | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-7-eventi-impossibili-a-once-in-a-lifetime-magic-show-27122026-1992505306007 | 2026-12-21 |
| Ricerca web: Trieste | aggregatore | 1 | https://fvgorchestra.it/etn/gala-delloperetta-e-del-musical-7 | 2026-12-21 |
| Living Trieste | stampa | 1 | https://livingtrieste.com/notizie/carnevale-muggia-2027-date-sfilata-pass-serale | 2026-12-30 |
| Mincio e dintorni (comunicato ERPAC) | stampa | 1 | https://mincioedintorni.com/2026/11/26/deriva-dei-continenti-la-mostra-dedicata-a-stefano-graziani-magazzino-delle-idee-di-trieste | 2026-12-01 |
| Ricerca web: Trieste | aggregatore | 1 | https://oazis.app/it/evento/cara-trieste-bon-2027 | 2026-12-30 |
| USCI Friuli Venezia Giulia, concerti dei cori | organizzatore | 1 | https://uscifvg.it/it/appuntamenti/48143 | 2026-12-30 |
| Ricerca web: Trieste | aggregatore | 1 | https://www.virgilio.it/italia/trieste/eventi_il-02-gennaio-2027 | 2026-12-30 |

### Pordenone (PN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Sacile e Pro Sacile - Programma «Sacile illumina il Natale» (PDF) | ufficiale | 39 | https://visitsacile.it/wp-content/uploads/2026/11/Programma.pdf (+7 altre pagine) | 2026-12-30 |
| cheventi.it: Pordenone | aggregatore | 31 | https://www.cheventi.it/regioni/friuli-venezia-giulia/pordenone/pordenone (+14 altre pagine) | 2026-12-31 |
| Nativitas FVG 2026 (FENIARCO / USCI FVG) | organizzatore | 26 | https://uscifvg.it/it/cosa-facciamo/nativitas-fvg-2026/eventi-dal-28-11-al-13-12 (+2 altre pagine) | 2026-12-30 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| Pordenone: pordenonetoday.it, agenda eventi | stampa | 13 | https://www.pordenonetoday.it/eventi (+1 altre pagine) | 2026-12-31 |
| Ricerca web: Maniago | aggregatore | 6 | https://portaleventi.it/evento/magico-natale-a-maniago (+1 altre pagine) | 2026-12-28 |
| Teatro Verdi Pordenone - biglietteria online | organizzatore | 6 | https://teatroverdipordenone.ticka.it/ | 2026-11-04 |
| Instart - programmazione 2026/27 del Teatro Verdi | stampa | 5 | https://www.instart.info/teatro-verdi-di-pordenone-presenta-la-programmazione-2026-2027 | 2026-11-04 |
| Comune di Fontanafredda | ufficiale | 4 | https://www.comune.fontanafredda.pn.it/eventi (+3 altre pagine) | 2026-11-27 |
| Friuli Oggi, eventi | stampa | 4 | https://www.friulioggi.it/eventi-friuli/casette-natale-2026-pordenone (+3 altre pagine) | 2026-12-31 |
| Friulisera | stampa | 4 | https://friulisera.it/teatro-verdi-pordenone-contrappunti-2027-torna-la-rassegna-con-i-concerti-di-musica-da-camera | 2026-12-30 |
| Ricerca web: Pordenone | aggregatore | 4 | https://www.opiumpordenone.com/eventi | 2026-12-22 |
| SagraMap | aggregatore | 3 | https://sagramap.com/friuli-venezia-giulia/pordenone (+2 altre pagine) | 2026-12-28 |
| Teatro Verdi Pordenone | ufficiale | 3 | https://teatroverdipordenone.it/anni-verdi-la-rassegna-per-tutta-la-famiglia | 2026-12-30 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/extracon-pordenone-fumetti-e-collezionismo-pop-il-6-e-7-febbraio-2027 (+1 altre pagine) | 2027-01-01 |
| PromoTurismoFVG (elenco eventi nei borghi) | ufficiale | 2 | https://www.turismofvg.it/it/borghi-storici/eventi-nei-borghi | 2026-11-04 |
| Ricerca web: Spilimbergo | aggregatore | 1 | https://buzzeventmap.com/event/12d87ca1-02b9-4fa1-ac36-802292515452 | 2026-12-28 |
| Ricerca web: Pordenone | aggregatore | 1 | https://diariodipordenone.it/pordenone-angry-birds-3-don-bosco-tata-2-gennaio-2027 | 2026-12-31 |
| ERT FVG - Teatro di Cordenons | ufficiale | 1 | https://ertfvg.it/teatri/cordenons | 2026-11-04 |
| Ricerca web: Spilimbergo | aggregatore | 1 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-teatro-miotto-spilimbergo | 2026-12-28 |
| Ricerca web: Pordenone | aggregatore | 1 | https://fvg.piazzainfesta.it/pordenone/rotula-gaze-192479 | 2026-12-22 |
| Ricerca web: Pordenone | aggregatore | 1 | https://iltaccodibacco.it/friuliveneziagiulia/eventi/338505.html | 2026-12-31 |
| Ricerca web: Maniago | aggregatore | 1 | https://promaniago.it/magico-natale-a-maniago-2026 | 2026-12-28 |

## Liguria

### Imperia (IM)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Sanremo | ufficiale | 46 | https://www.comune.sanremo.im.it/it/eventi (+40 altre pagine) | 2027-01-01 |
| cheventi.it: Sanremo | aggregatore | 34 | https://www.cheventi.it/regioni/liguria/imperia/sanremo (+20 altre pagine) | 2026-12-30 |
| La Mia Liguria (agenzia regionale «in Liguria») | ufficiale | 29 | https://lamialiguria.it/eventi/agenda-teatri-della-settimana (+10 altre pagine) | 2027-01-01 |
| Sanremo Daily – Natale 2026 (Sanremo Christmas Vibes) | stampa | 21 | https://www.sanremodaily.it/utilita/manifestazioni-feste-di-natale-2026 | 2026-12-04 |
| Sanremonews | stampa | 18 | https://www.sanremonews.it/2026/11/02/leggi-notizia/argomenti/agenda-manifestazioni/articolo/tutti-gli-appuntamenti-e-manifestazioni-da-lunedi-2-a-domenica-8-novembre-2026-in-riviera-e-cote.html (+1 altre pagine) | 2026-12-14 |
| Oggi Cronaca | stampa | 16 | https://oggicronaca.it/2026/12/dolceacqua-si-accende-la-magia-del-natale-dal-12-dicembre-al-9-gennaio-un-mese-di-eventi-tradizioni-e-festa-nel-borgo (+1 altre pagine) | 2026-12-12 |
| Comune di Camporosso | ufficiale | 10 | https://comune.camporosso.im.it/vivere-il-comune/eventi/voci-di-natale (+9 altre pagine) | 2026-12-03 |
| Piazza in Festa Liguria | aggregatore | 9 | https://liguria.piazzainfesta.it/ | 2026-12-31 |
| Ricerca web: Bordighera | aggregatore | 5 | https://www.visitbordighera.it/eventi/luci-e-colori-dellinverno-2026-2027 | 2026-12-30 |
| Comune di Imperia | ufficiale | 4 | https://www.comune.imperia.it/de/eventi (+3 altre pagine) | 2026-12-30 |
| Ricerca web: Imperia | aggregatore | 4 | https://rivieradeifiori.travel/luogo/imperia | 2026-12-22 |
| Targatocn.it | stampa | 4 | https://targatocn.it/2026/12/07/leggi-notizia/argomenti/eventi/articolo/comune-di-taggia-entrano-nel-vivo-le-festivita-natalizie-sale-lattesa-per-il-ritorno-di-natale-a.html | 2026-12-12 |
| Ricerca web: Imperia | aggregatore | 4 | https://villagrock.imperiamusei.it/visita-accompagnata | 2026-12-22 |
| Imperia Musei - Planetario di Imperia | ufficiale | 2 | https://planetario.imperiamusei.it/programmazione-degli-spettacoli-al-planetario | 2026-11-05 |
| Ricerca web: Sanremo | aggregatore | 1 | https://christmas.sanremoliveandlove.it/ | 2026-12-22 |
| Comune di Bordighera | ufficiale | 1 | https://www.comune.bordighera.im.it/Vivere-il-comune/Eventi/Presentazione-del-libro-per-bambini-Lupetta-nella-Foresta-Misteriosa-di-Cecilia-Solamito-con-laboratorio-creativo-per-bambini | 2026-12-29 |
| Comune di Ventimiglia | ufficiale | 1 | https://www.comune.ventimiglia.im.it/it-it/vivere-il-comune/eventi/lungs-di-duncan-macmillan-133256-1-b06dbfb94bc0acdef75d026dbba3d94c | 2026-12-18 |
| Ricerca web: Taggia | aggregatore | 1 | https://eventaly.it/taggia/weekend | 2026-12-27 |
| Ricerca web: Imperia | aggregatore | 1 | https://iltaccodibacco.it/liguria/eventi/341104.html | 2027-01-01 |
| Riviera24 – Capodanno a Ventimiglia in via Aprosio | stampa | 1 | https://riviera24.it/2026/12/ventimiglia-si-prepara-al-capodanno-in-via-aprosio-svelato-il-programma-986386 | 2026-12-14 |

### Savona (SV)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Savona | aggregatore | 37 | https://www.cheventi.it/regioni/liguria/savona/savona (+25 altre pagine) | 2027-01-01 |
| Comune di Borghetto Santo Spirito | ufficiale | 33 | https://comune.borghettosantospirito.sv.it/eventi/?pagina=3 (+24 altre pagine) | 2026-12-30 |
| Teatro Chiabrera | ufficiale | 28 | https://teatrochiabrera.it/artistica-2026-27 (+13 altre pagine) | 2026-12-30 |
| Scopri Albenga - calendario eventi | aggregatore | 26 | https://www.scoprialbenga.it/eventi.htm | 2026-11-04 |
| Comune di Andora | ufficiale | 19 | https://www.comune.andora.sv.it/it/events (+18 altre pagine) | 2026-12-30 |
| La Mia Liguria (agenzia regionale «in Liguria») | ufficiale | 19 | https://lamialiguria.it/eventi/loano-christmas-moments (+11 altre pagine) | 2027-01-01 |
| Comune di Alassio | ufficiale | 18 | https://www.comune.alassio.sv.it/it-it/vivere-il-comune/eventi (+2 altre pagine) | 2027-01-01 |
| Comune di Cairo Montenotte | ufficiale | 18 | https://www.comune.cairomontenotte.sv.it/it/eventi/natale-a-cairo (+17 altre pagine) | 2027-01-01 |
| Alassio News (comunicato del Comune) | stampa | 16 | https://alassionews.it/2026/11/alassio-christmas-town-2026-e-online-e-in-distribuzione-il-calendario-degli-eventi-di-natale | 2026-12-12 |
| Comune di Savona | ufficiale | 16 | https://www.comune.savona.it/it/eventi/savona-si-illumina (+15 altre pagine) | 2026-12-29 |
| Visit Finale Ligure - calendario eventi | aggregatore | 14 | https://visitfinaleligure.it/eventi | 2026-11-05 |
| Comune di Pietra Ligure | ufficiale | 10 | https://comune.pietraligure.sv.it/vivere-il-comune/evento/il-tuo-cellulare-ti-fa-impazzire (+8 altre pagine) | 2026-11-28 |
| Piazza in Festa Liguria | aggregatore | 10 | https://liguria.piazzainfesta.it/ (+1 altre pagine) | 2026-12-31 |
| Visit Savona - Il Teatro Chiabrera dà il via alla Stagione 2026/27 | ufficiale | 6 | https://www.visitsavona.com/it/il-teatro-chiabrera-da-il-via-alla-stagione-2026-27 | 2026-11-03 |
| Ricerca web: Savona | aggregatore | 2 | https://www.aivents.it/it/eventi-per-provincia/savona | 2026-12-22 |
| Ricerca web: Alassio | aggregatore | 2 | https://vivilariviera.it/region/alassio | 2026-12-29 |
| Comune di Finale Ligure | ufficiale | 1 | https://www.comune.finaleligure.sv.it/it/eventi/mercatino-degli-imprenditori-agricoli-di-sabato-31-ottobre-2026-734194 | 2026-11-20 |
| Ricerca web: Varazze | aggregatore | 1 | https://www.ecodisavona.it/varazze-il-27-dicembre-domenica-di-cultura-tra-lalpicella-e-le-vecchie-mura | 2026-12-27 |
| Ricerca web: Savona | aggregatore | 1 | https://eventaly.it/e/mgz-biglietti-savona-2026-12-26 | 2026-12-22 |
| Ricerca web: Finale Ligure | aggregatore | 1 | https://www.ivg.it/2026/12/cimenti-invernali-ecco-tutti-gli-appuntamenti-nel-savonese | 2026-12-28 |
| Museo dell'Arte Vetraria Altarese | organizzatore | 1 | https://www.museodelvetro.org/ | 2026-11-04 |
| SavonaNews | stampa | 1 | https://savonanews.it/2026/12/01/leggi-notizia/argomenti/eventi-spettacoli/articolo/trentanni-di-cura-ascolto-e-liberta-il-concerto-di-natale-per-i-30-anni-di-savona-insieme.html | 2026-12-01 |
| Ricerca web: Finale Ligure | aggregatore | 1 | https://www.svdonline.it/186267/finale-l-gli-eventi-dal-28-dicembre-2026-al-3-gennaio-2027 | 2026-12-28 |
| Ricerca web: Savona | aggregatore | 1 | https://ticketoo.it/event/286466/un-natale-a-bragno/savona | 2026-12-22 |
| Ricerca web: Savona | aggregatore | 1 | https://xceed.me/it/savona/event/spectrum-xmas-edition/255335 | 2026-12-22 |

### Genova (GE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Nazionale di Genova | ufficiale | 60 | https://www.teatronazionalegenova.it/rassegne/cartellone-2026-27.htm (+55 altre pagine) | 2026-12-31 |
| cheventi.it: Genova | aggregatore | 47 | https://www.cheventi.it/eventi/2026-corsi-di-ballo-rapallo-ge (+19 altre pagine) | 2026-12-31 |
| Politeama Genovese | ufficiale | 42 | https://www.politeamagenovese.it/wp-content/uploads/2026/12/Programma-Stagione-26_27_AGG_29_12.pdf (+32 altre pagine) | 2026-12-30 |
| La Mia Liguria (agenzia regionale «in Liguria») | ufficiale | 34 | https://lamialiguria.it/eventi/agenda-teatri-della-settimana (+22 altre pagine) | 2027-01-01 |
| Comune di Chiavari | ufficiale | 28 | https://www.comune.chiavari.ge.it/it/events/more-jazz-experience-ii-edizione-2026 (+20 altre pagine) | 2026-12-27 |
| Palazzo Ducale Genova - Calendario mostre e eventi | ufficiale | 26 | https://palazzoducale.genova.it/calendario-eventi (+2 altre pagine) | 2026-12-30 |
| Teatro Carlo Felice | ufficiale | 25 | https://carlofelice.it/info (+17 altre pagine) | 2026-12-31 |
| Chiavari News | stampa | 21 | https://chiavarinews.com/articles/chiavari-natale-2026-programma-fino-al-6-gennaio (+1 altre pagine) | 2027-01-01 |
| Visit Genoa | ufficiale | 20 | https://www.visitgenoa.it/it/eventi (+2 altre pagine) | 2027-01-01 |
| Comune di Genova | ufficiale | 16 | https://www.comune.genova.it/vivere-il-comune/eventi (+14 altre pagine) | 2027-01-01 |
| Piazza in Festa Liguria | aggregatore | 9 | https://liguria.piazzainfesta.it/ | 2026-12-31 |
| Eventbrite | aggregatore | 7 | https://www.eventbrite.it/e/bounce-night-x-twerkit-x-tubarao-tickets-2006773556729 (+6 altre pagine) | 2026-12-22 |
| La Voce di Genova – Natale a Camogli | stampa | 6 | https://lavocedigenova.it/2026/12/01/leggi-notizia/argomenti/eventi-8/articolo/camogli-accende-il-natale-il-castello-di-babbo-natale-presepi-e-laboratori-animano-il-borgo.html | 2026-12-14 |
| Mentelocale | organizzatore | 6 | https://www.mentelocale.it/milano/148123-muse-live-villaggio-delle-meraviglie-e-powerade-half-marathon-gli-eventi-del-weekend-21-22-novembre-a-milano.htm (+2 altre pagine) | 2026-11-30 |
| Prima il Levante (programma del Comune di Santa Margherita Ligure) | stampa | 6 | https://primaillevante.it/tempo-libero/natale-a-santa-oltre-90-eventi-tra-magia-musica-e-tradizione | 2026-12-09 |
| Primocanale | stampa | 5 | https://www.primocanale.it/cultura-e-spettacolo/74382-feste-felici-al-teatro-carlo-felice-danza,-musica-e-appuntamenti-per-tutta-la-famiglia-il-1-gennaio-il-concerto-di-capodanno-in-diretta-su-primocanale.html | 2026-12-05 |
| sagrahunters.it | stampa | 5 | https://sagrahunters.it/blog/sagre-di-gennaio-2027 | 2026-12-31 |
| Ricerca web: Sestri Levante | aggregatore | 4 | https://www.comune.sestri-levante.ge.it/novita/natale-a-sestri-levante-60-appuntamenti-dal-2-dicembre-al-10-gennaio (+2 altre pagine) | 2026-12-25 |
| Ambienti culturali genovesi - Stagione concertistica Auditorium Campodonico | aggregatore | 2 | https://ambienticulturaligenovesi.it/event/stagione-concertistica-auditorium-campodonico-rassegna-musicale-a-cura-del-corpo-bandistico-citta-di-lavagna | 2026-11-05 |
| Cronache Ponentine | stampa | 2 | https://www.cronacheponentine.com/calendario-eventi | 2026-11-04 |
| Liguria Notizie | stampa | 2 | https://ligurianotizie.it/carlo-felice-e-ancora-natale-con-lo-schiaccianoci/2026/12/02/1290052 | 2026-12-02 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/genova-1-2-maggio-2027 (+1 altre pagine) | 2027-01-01 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/capodanno-al-teatrino-w-ma-nu-flaco-scivola-tickets-2006650343194 | 2026-12-22 |
| HappyTicket | stampa | 1 | https://www.happyticket.com/it/genova/acquista-biglietti/1-315884-assemblea-musicale-teatrale.htm | 2026-12-01 |
| Comune di Lavagna - Novità ed eventi | ufficiale | 1 | https://www.lavagnaturismo.it/novit%C3%A0-ed-eventi | 2026-11-05 |
| Musei di Genova - Mostre ed eventi | ufficiale | 1 | https://www.museidigenova.it/it/mostre-ed-eventi-1 | 2026-11-05 |
| Teatro.it | stampa | 1 | https://www.teatro.it/spettacoli/genova/ivo-chiesa/2026-2027/silvio-orlando-il-berretto-a-sonagli | 2026-12-01 |
| Ricerca web: Genova | aggregatore | 1 | https://www.ticketone.it/city/genova-224/next-month | 2026-12-30 |
| Ricerca web: Genova | aggregatore | 1 | https://www.vivaticket.com/it/venue/teatro-carlo-felice/4855050 | 2026-12-30 |
| Vivi la Riviera | aggregatore | 1 | https://vivilariviera.it/esperienza/chiavari-sabato-16-e-domenica-17-gennaio-la-fiera-di-santantonio-con-la-fiera-agricola | 2026-12-31 |

### La Spezia (SP)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Lerici Coast (sito turistico ufficiale del Comune di Lerici) | ufficiale | 48 | https://lericicoast.it/evento (+20 altre pagine) | 2027-01-01 |
| Teatro Civico La Spezia | ufficiale | 31 | https://teatrocivico.it/stagione-di-prosa-26-27 (+18 altre pagine) | 2026-12-31 |
| Primocanale | stampa | 11 | https://www.primocanale.it/cultura-e-spettacolo/74297-natale-alla-spezia-2026-36-spettacoli-in-centro,-videomapping-e-mercati-con-orari-prolungati.html (+1 altre pagine) | 2026-12-05 |
| Gazzetta della Spezia | stampa | 10 | https://gazzettadellaspezia.com/cultura/182740-al-ridotto-del-teatro-impavidi-torna-domeniche-in-musica-quattro-concerti-da-novembre (+4 altre pagine) | 2026-12-12 |
| Eco della Lunigiana | stampa | 9 | https://ecodellalunigiana.it/stagione-2026-27-teatro-civico-spezia-cast | 2026-12-30 |
| La Mia Liguria (agenzia regionale «in Liguria») | ufficiale | 9 | https://lamialiguria.it/eventi (+6 altre pagine) | 2026-12-31 |
| Piazza in Festa Liguria | aggregatore | 9 | https://liguria.piazzainfesta.it/ | 2026-12-31 |
| cheventi.it: La Spezia | aggregatore | 8 | https://www.cheventi.it/eventi/2027-trekking-di-tre-giorni-alle-cinque-terre-2 (+7 altre pagine) | 2027-01-01 |
| La Nazione | stampa | 4 | https://www.lanazione.it/sarzana/cronaca/si-accende-la-magia-del-2c798dc1 | 2026-12-12 |
| Comune di Sarzana | ufficiale | 2 | https://www.comune.sarzana.sp.it/vivere-il-comune/eventi/eventi-culturali.html | 2026-12-14 |
| SpeziaCultura - I Giovedì in archivio | aggregatore | 2 | https://www.speziacultura.it/evento/i-giovedi-in-archivio | 2026-11-05 |
| Ricerca web: La Spezia | aggregatore | 1 | https://centroitaliaevents.it/liguria/la-spezia/la-spezia/trac-festival-la-spezia.html | 2026-12-31 |

## Emilia-Romagna

### Piacenza (PC)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Piacenza | ufficiale | 70 | https://www.comune.piacenza.it/it/eventi (+58 altre pagine) | 2026-12-27 |
| Fondazione Teatri Piacenza | ufficiale | 29 | https://teatripiacenza.it/calendario (+6 altre pagine) | 2026-12-28 |
| cheventi.it: Piacenza | aggregatore | 24 | https://www.cheventi.it/regioni/emilia-romagna/piacenza/piacenza (+8 altre pagine) | 2026-12-31 |
| Piacenza: ilpiacenza.it, agenda eventi | stampa | 18 | https://www.ilpiacenza.it/eventi | 2027-01-01 |
| Comune di Fiorenzuola d'Arda | ufficiale | 12 | https://www.comune.fiorenzuola.pc.it/it/eventi/planta-sapiens (+11 altre pagine) | 2026-12-24 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 12 | https://www.visitemiliaromagna.com/it/eventi/bobbio-film-festival (+11 altre pagine) | 2026-12-29 |
| Comune di Castel San Giovanni | ufficiale | 10 | https://comune.castelsangiovanni.pc.it/it/eventi/dio (+9 altre pagine) | 2026-12-03 |
| Comune di Podenzano | ufficiale | 9 | https://www.comune.podenzano.pc.it/eventi/Magia-di-Natale.html (+8 altre pagine) | 2026-12-02 |
| Comune di Rottofreno | ufficiale | 9 | https://www.comune.rottofreno.pc.it/it/eventi/aspettando-il-natale (+8 altre pagine) | 2026-11-26 |
| Visit Piacenza - Natale a Piacenza | ufficiale | 8 | https://visitpiacenza.it/events/natale-a-piacenza | 2026-11-21 |
| IAT-R Castell'Arquato e Val d'Arda | ufficiale | 5 | https://castellarquatoturismo.it/eventi-castellarquato-winterland | 2026-12-12 |
| Comune di Gossolengo | ufficiale | 5 | https://www.comune.gossolengo.pc.it/it/eventi/strapazzami-di-storie (+4 altre pagine) | 2026-12-04 |
| Comune di Alta Val Tidone | ufficiale | 3 | https://www.comune.altavaltidone.pc.it/it/eventi (+2 altre pagine) | 2026-11-18 |
| Comune di Pontenure | ufficiale | 3 | https://www.comune.pontenure.pc.it/ | 2026-11-21 |
| Eventbrite | aggregatore | 3 | https://www.eventbrite.it/e/business-etiquette-masterclass-modulo-5-networking-tickets-1993624452404 (+2 altre pagine) | 2026-12-26 |
| scripomarket.com | aggregatore | 3 | https://scripomarket.com/evento/pantheon-29-30-gennaio-2027 (+2 altre pagine) | 2027-01-01 |
| Piacenza24 | stampa | 2 | https://www.piacenza24.eu/bobbio-il-6-dicembre-mercatini-di-natale-e-la-sagra-della-lumaca | 2026-12-03 |
| Ricerca web: Piacenza | aggregatore | 2 | https://vivipiacenza.it/weekend | 2026-12-21 |
| Comune di Carpaneto Piacentino | ufficiale | 1 | https://www.comune.carpaneto.pc.it/eventi/Carnevale-in-Valnure-e-Valchero---Tappa-di-Gropparello.html | 2026-12-22 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.co.uk/e/la-magia-del-natale-a-piacenza-visita-guidata-tra-storia-leggende-e-tradizioni-natalizie-tickets-1999484431760 | 2026-12-26 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/06/lorenza-gentile-presenta-la-volta-giusta-a-castel-san-giovanni | 2026-11-19 |
| Ricerca web: Piacenza | aggregatore | 1 | https://stayhappening.com/e/santo-stefano-roc-live-visconti-opening-vnove-%E2%80%A2-musicipercaso-piacenza-E2IT064RV8T | 2026-12-21 |

### Parma (PR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Parma: parmatoday.it, agenda eventi | stampa | 21 | https://www.parmatoday.it/eventi (+2 altre pagine) | 2027-01-01 |
| Visit Fidenza - calendario | aggregatore | 16 | https://visitfidenza.it/eventi (+15 altre pagine) | 2026-12-31 |
| cheventi.it: Parma | aggregatore | 15 | https://www.cheventi.it/regioni/emilia-romagna/parma/parma (+10 altre pagine) | 2026-12-31 |
| Comune di Borgo Val di Taro | ufficiale | 11 | https://www.sostalborgo.it/evento/crescere-con-cura (+10 altre pagine) | 2026-12-03 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 11 | https://www.visitemiliaromagna.com/it/eventi/natale-parma (+10 altre pagine) | 2026-12-29 |
| Gazzetta di Parma | stampa | 9 | https://gazzettadiparma.it/cronaca/2026/11/19/news/torna-a-parma-il-festival-della-narrazione-industriale-il-programma-completo-982279 (+2 altre pagine) | 2026-12-21 |
| Bollettino ufficiale della Regione Emilia-Romagna | ufficiale | 5 | https://bur.regione.emilia-romagna.it/area-bollettini/dicembre-periodico-parte-seconda-1a-quindicina-5/l-r-14-2022-iscrizione-e-aggiornamento-dellalbo-regionale-dei-carnevali-storici/allegato-a | 2026-12-31 |
| Eventbrite | aggregatore | 5 | https://www.eventbrite.it/e/tombolata-insieme-alla-befana-tickets-2005254785042 (+4 altre pagine) | 2026-12-23 |
| Comune di Fidenza | ufficiale | 4 | https://www.comune.fidenza.pr.it/evento/mostra-sfumature-di-liberta-mai-piu-al-buio (+3 altre pagine) | 2026-11-27 |
| Visit Emilia (Destination Emilia) | ufficiale | 3 | https://visitemilia.com/en/events/74303/operettas-at-the-teatro-regio-in-parma (+1 altre pagine) | 2026-12-01 |
| Ricerca web: Parma | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-parma-1-gennaio-2027 (+1 altre pagine) | 2026-12-31 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.co.uk/e/visita-guidata-al-complesso-monumentale-della-pilotta-tickets-2003968792604 (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Salsomaggiore Terme | aggregatore | 2 | https://eventi-italiani.it/eventi/eventi-vari/magie-di-natale-a-salsomaggiore-terme | 2026-12-24 |
| Parma Welcome (portale turistico di Parma) | aggregatore | 2 | https://parmawelcome.it/mostre-parma (+1 altre pagine) | 2026-11-04 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/mercanteinfiera-27-febbraio-7-marzo-2027 (+1 altre pagine) | 2027-01-01 |
| Campus Music Industry | organizzatore | 1 | https://campusindustrymusic.com/prossimi-eventi | 2026-11-16 |
| Castelli del Ducato - Festa della Storia 2026 | aggregatore | 1 | https://www.castellidelducato.it/castellidelducato/evento.asp?el=festa-della-storia-2026-a-fidenza-il-tempo-del-mercante-a-borgo-castelli-ducato | 2026-11-05 |
| Comune di Medesano | ufficiale | 1 | https://www.comune.medesano.pr.it/vivere-medesano/eventi/io-the-a-teatro-stagione-20262027-teatro-adolfo-tanzi-di-felegara | 2026-11-15 |
| Ricerca web: Fidenza | aggregatore | 1 | https://www.nonsoloeventiparma.it/eventi/natale-in-tour-a-fidenza-6b0352d766356300017fff36 | 2026-12-23 |
| Palazzo Tarasconi (sede della mostra) | organizzatore | 1 | https://palazzotarasconi.it/mostra/caravaggio-e-la-luce-del-seicento-11-novembre-2026-28-marzo-2027 | 2026-11-04 |
| Rinnovabili.it | stampa | 1 | https://www.rinnovabili.it/eventi/cibus-2027 | 2026-12-04 |
| sagramap.com | stampa | 1 | https://sagramap.com/evento/carnevale-di-bedonia | 2026-12-31 |
| Ricerca web: Parma | aggregatore | 1 | https://www.saimicadove.it/emilia-romagna/parma/parma/sport/zebre-rugby-club-2027-01-02 | 2026-12-31 |
| Ricerca web: Parma | aggregatore | 1 | https://teatroregioparma.vivaticket.it/it/event/il-lago-dei-cigni/273848?idt=4359 | 2026-12-21 |
| Turismo Valtaro e Valceno - calendario eventi | aggregatore | 1 | https://www.turismovaltaro.it/calendario-eventi | 2026-11-04 |
| Ricerca web: Parma | aggregatore | 1 | https://www.vivaticket.com/it/ticket/concerto-di-capodanno-filarmonici-di-busseto/315050 | 2026-12-31 |
| Vivere Parma | stampa | 1 | https://www.vivereparma.it/2026/11/28/natale-a-parma-oltre-200-eventi-in-tutta-la-citt/219970 | 2026-12-05 |
| Ricerca web: Salsomaggiore Terme | aggregatore | 1 | https://www.zerosette.it/2026/12/salsomaggiore-terme-tutti-gli-appuntamenti-festivi | 2026-12-24 |

### Reggio nell'Emilia (RE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Unione Tresinaro Secchia | ufficiale | 92 | https://unionetresinarosecchia.it/eventi (+48 altre pagine) | 2026-12-29 |
| Comune di Rubiera | ufficiale | 35 | https://www.comune.rubiera.re.it/it/eventi/te-delle-tre (+34 altre pagine) | 2026-12-26 |
| Reggio Emilia Welcome - Buon Natale Reggio (Comune di Reggio Emilia) | ufficiale | 34 | https://www.reggioemiliawelcome.it/it/eventi/eventi-multipli/buon-natale-reggio (+3 altre pagine) | 2026-12-07 |
| Comune di Castellarano | ufficiale | 28 | https://www.comune.castellarano.re.it/it/eventi (+26 altre pagine) | 2026-12-29 |
| Comune di Reggiolo | ufficiale | 22 | https://www.comune.reggiolo.re.it/it/eventi/attraverso-i-sensi (+21 altre pagine) | 2026-12-26 |
| CityNow | stampa | 14 | https://www.citynow.it/eventi | 2026-12-30 |
| Comune di Gualtieri | ufficiale | 12 | https://www.comune.gualtieri.re.it/it/eventi/il-bosco-obliquo (+11 altre pagine) | 2026-12-30 |
| Comune di Campagnola Emilia | ufficiale | 8 | https://www.comune.campagnola-emilia.re.it/vivere-il-comune/eventi/voci-swing-sotto-l-albero (+7 altre pagine) | 2026-12-03 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 8 | https://www.visitemiliaromagna.com/it/eventi/corteo-matildico (+7 altre pagine) | 2026-12-29 |
| ANSA | stampa | 6 | https://www.ansa.it/sito/notizie/cultura/musica/2026/11/26/lanno-che-verra-lopera-dedicata-a-lucio-dalla-debutta-a-ferrara-e-poi_58023c1d-18bf-48da-9a74-12ee206864b1.html (+1 altre pagine) | 2026-12-04 |
| Teatro De André - Nuovi linguaggi | organizzatore | 5 | https://teatrodeandre.it/category/stagione-26-27/fuori-26-27/nuovi-linguaggi | 2026-11-04 |
| Ricerca web: Castelnovo ne' Monti | aggregatore | 4 | https://www.comune.castelnovo-nemonti.re.it/novita/notizie/eatro-bismantova-da-gennaio-ad-aprile-una-stagione-con-dodici-appuntamenti-tra-prosa-e-musica (+1 altre pagine) | 2026-12-29 |
| Modena2000 – Natale a Scandiano 2026 | stampa | 3 | https://modena2000.it/2026/12/04/scandiano-gli-eventi-del-natale-il-via-l8-dicembre-con-laccensione-dellalbero | 2026-12-14 |
| Reggionline | stampa | 3 | https://reggionline.com/capodanno-reggio-emilia-due-feste-san-silvestro-piazza-reggio-emilia (+1 altre pagine) | 2026-12-01 |
| Comune di Brescello | ufficiale | 2 | https://www.comune.brescello.re.it/Vivere-il-comune/Eventi/Apertura-del-Presepe-Artistico-di-Lentigione (+1 altre pagine) | 2026-12-29 |
| Comune di Rio Saliceto | ufficiale | 2 | https://www.comune.riosaliceto.re.it/it/eventi/mercatino-del-passato-arti-e-ingegno (+1 altre pagine) | 2026-11-28 |
| Comune di San Martino in Rio | ufficiale | 2 | https://www.comune.sanmartinoinrio.re.it/vivere-il-comune/eventi | 2026-11-15 |
| Comune di Scandiano | ufficiale | 2 | https://www.comune.scandiano.re.it/it/eventi/house-we-left (+1 altre pagine) | 2026-11-28 |
| Emilia Romagna Turismo (Regione Emilia | ufficiale | 2 | https://emiliaromagnaturismo.it/it/eventi/brescello-film-festival (+1 altre pagine) | 2026-11-25 |
| Comune di Casalgrande | ufficiale | 1 | https://www.comune.casalgrande.re.it/it/eventi/dallo-sguardo-al-colore-la-fotografia-incontra-la-pittura | 2026-11-13 |
| Ricerca web: Reggio nell'Emilia | aggregatore | 1 | http://emiliaromagna.piazzainfesta.it/reggio-nellemilia/concerto-di-musica-sacra-227103 | 2026-12-21 |
| Ricerca web: Rubiera | aggregatore | 1 | https://portaleventi.it/evento/festa-del-natale-a-rubiera | 2026-12-26 |
| Ricerca web: Casalgrande | aggregatore | 1 | https://www.progettoteatro.it/spettacolo.php?id=1078 | 2026-12-25 |
| Ricerca web: Casalgrande | aggregatore | 1 | https://www.vivaticket.com/it/venue/teatro-fabrizio-de-andre/9340050?culture=it-it | 2026-12-25 |

### Modena (MO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Modena | aggregatore | 84 | https://www.cheventi.it/regioni/emilia-romagna/modena/modena (+49 altre pagine) | 2026-12-29 |
| ModenaToday - Tutti gli eventi a Modena | stampa | 22 | https://www.modenatoday.it/eventi (+1 altre pagine) | 2027-01-01 |
| Vivere Sassuolo (programma del Comune di Sassuolo) | stampa | 13 | https://vivere.me/hntl-k (+1 altre pagine) | 2026-12-10 |
| Comune di Pavullo nel Frignano | ufficiale | 11 | https://www.comune.pavullo-nel-frignano.mo.it/evento (+9 altre pagine) | 2026-12-30 |
| Radio Pico | stampa | 11 | https://www.radiopico.it/torna-il-festival-del-noir-di-finale-emilia-mo-tra-novita-e-grandi-ospiti | 2026-11-05 |
| Oj Eventi – Musica a Palazzo | aggregatore | 7 | https://www.ojeventi.it/eventi/musica-a-palazzo-vii-edizione-a-pavullo-nel-frignano-dal-24-ottobre-2026-al-6-gennaio-2027-mo | 2026-11-06 |
| Ricerca web: Castelnuovo Rangone | aggregatore | 7 | https://portaleventi.it/evento/si-accende-il-natale-a-castelnuovo-rangone (+1 altre pagine) | 2026-12-28 |
| Ricerca web: Sassuolo | aggregatore | 6 | https://www.vivaticket.com/it/ticket/jumanji-open-world/327543 (+2 altre pagine) | 2026-12-22 |
| Bologna 2000 | stampa | 5 | https://www.bologna2000.com/2026/11/24/modena-tre-serate-gratuite-alla-tenda-dal-grande-cinema-al-jazz-e-al-metal-underground (+1 altre pagine) | 2026-11-25 |
| L'Indicatore Mirandolese | stampa | 5 | https://indicatoreweb.it/category/eventi | 2026-12-29 |
| sagrahunters.it | stampa | 5 | https://sagrahunters.it/blog/sagre-di-gennaio-2027 | 2026-12-31 |
| Teatro Comunale Modena Pavarotti-Freni | ufficiale | 4 | https://www.teatrocomunalemodena.it/danza (+1 altre pagine) | 2026-11-04 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 4 | https://www.visitemiliaromagna.com/it/eventi/modena-museo-ferrari-mostra (+3 altre pagine) | 2026-12-29 |
| Vox Club Nonantola - eventi | organizzatore | 4 | https://www.voxclub.it/ | 2026-11-06 |
| Stagione 2026-2027 Nonantola | ufficiale | 3 | https://www.ater.emr.it/it/teatri-e-stagioni/stagione-2026-2027-nonantola | 2026-11-06 |
| Comune di Maranello - Buon Natale Maranello | ufficiale | 3 | https://www.comune.maranello.mo.it/vivere-maranello/eventi/buon-natale-maranello (+1 altre pagine) | 2026-11-05 |
| Comune di Serramazzoni | ufficiale | 3 | https://www.comune.serramazzoni.mo.it/vivere-il-comune/eventi/laboratorio-uncinetto-per-tutti (+2 altre pagine) | 2026-12-27 |
| Eventbrite | aggregatore | 3 | https://www.eventbrite.it/e/biglietti-in-luce-performance-live-av-2006241735036 (+2 altre pagine) | 2026-12-22 |
| Comune di Carpi - Eventi (home) | ufficiale | 2 | https://www.comune.carpi.mo.it/ | 2026-11-04 |
| Comune di Modena | ufficiale | 2 | https://www.comune.modena.it/argomenti/commercio-ambulante/fiere-s-antonio-e-s-geminiano-edizione-2027 | 2026-12-31 |
| Ricerca web: Fiorano Modenese | aggregatore | 2 | https://www.eventbrite.co.uk/e/biglietti-gioia-nel-mondo-2007551448424?aff=ebdssbcategorybrowse (+1 altre pagine) | 2026-12-25 |
| Gioventù Musicale d'Italia, sede di Modena – calendario concerti | organizzatore | 2 | https://gmimodena.it/calendario-dei-concerti | 2026-11-04 |
| Ricerca web: Fiorano Modenese | aggregatore | 2 | https://oazis.app/it/evento/rocky-sono-io-sassuolo-2027-01-02 (+1 altre pagine) | 2027-01-01 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/mutina-8-9-gennaio-2027 (+1 altre pagine) | 2027-01-01 |
| Teatro Comunale di Carpi | ufficiale | 2 | https://teatrocarpi.it/ | 2026-11-04 |
| Ricerca web: Carpi | aggregatore | 2 | https://www.viverecarpi.it/2026/12/23/le-domeniche-carpigiane-tornano-il-3-gennaio-2027/237732 | 2026-12-31 |
| Ricerca web: Carpi | aggregatore | 1 | https://www.arcimodena.org/notizie/1295/prima-allariston.html | 2026-12-21 |
| Ricerca web: Castelvetro di Modena | aggregatore | 1 | https://buzzeventmap.com/event/85b9a53c-e868-44cb-a511-1cb532ea31e4 | 2026-12-29 |
| Ricerca web: Carpi | aggregatore | 1 | https://www.carpicalcio.it/comunicati/carpi-union-brescia-biglietteria | 2026-12-31 |
| CheSagra! | aggregatore | 1 | https://www.chesagra.it/emilia-romagna/mo/castelnuovo-rangone/superzampone | 2026-11-04 |
| Emilia Romagna Turismo (Regione Emilia | ufficiale | 1 | https://emiliaromagnaturismo.it/it/eventi/modena-visite-guidate-tematiche-torre-ghirlandina | 2026-11-25 |
| Ricerca web: Sassuolo | aggregatore | 1 | https://www.eventbrite.com/e/biglietti-stai-sbagliando-tutto-2006033906415?aff=ebdssbcategorybrowse | 2027-01-01 |
| Ricerca web: Castelnuovo Rangone | aggregatore | 1 | https://www.exibart.com/museo-galleria-arte/crac-castelnuovo-rangone-arte-contemporanea | 2026-12-27 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/14/federico-petroni-presenta-fiamme-americane-a-san-felice-sul-panaro | 2026-11-16 |
| Ferrari Museums - Calendario eventi | ufficiale | 1 | https://www.ferrari.com/it-IT/museums/events-calendar | 2026-11-05 |
| il Resto del Carlino | stampa | 1 | https://www.ilrestodelcarlino.it/modena/cronaca/il-live-di-marco-ligabue-26d9565f | 2026-12-05 |
| Comune di Mirandola - Aperitivo in Giallo | ufficiale | 1 | https://mirandola.comune.digital/fb-news/i/ac4a3699c2120435db983d4fb6cf9967/-dopo-il-successo-della-prima-edizione-venerdi-20-novembre-torna-aperitivo-giallo-liniziativa-pro | 2026-11-05 |
| Modena2000 | stampa | 1 | https://www.modena2000.it/2026/11/24/soliera-torna-festivalino-due-giorni-di-musica-live-incontri-e-dialoghi-con-i-protagonisti-della-scena-indipendente | 2026-11-25 |
| Ricerca web: Carpi | aggregatore | 1 | https://palaner.com/events/vivaticket-0e17daabe2 | 2026-12-21 |
| Quotidiano Nazionale | stampa | 1 | https://www.quotidiano.net/eventi/ai-factory-modena-b7n33lju | 2026-11-18 |
| Ricerca web: Vignola | aggregatore | 1 | https://www.roccadivignola.it/eventi/etra-dinverno-2026 | 2026-12-23 |
| Ricerca web: Modena | aggregatore | 1 | https://www.teatromichelangelo.com/stagione2627 | 2026-12-21 |
| Vibra | organizzatore | 1 | https://www.vibra.tv/evento/sabato-23-gennaio-figli-dei-fiori-di-pesco-live-dj-reks | 2026-12-02 |
| Visit Formigine - Visioni in scena | ufficiale | 1 | https://www.visitformigine.it/category/senza-categoria | 2026-11-05 |
| Vivere Modena | stampa | 1 | https://www.viveremodena.it/2026/11/30/capodanno-a-modena-con-il-concerto-di-daniele-silvestri/220752 | 2026-11-30 |

### Bologna (BO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Bologna Agenda Cultura (open data, CC BY 4.0) | ufficiale | 794 | https://www.culturabologna.it/agenda (+662 altre pagine) | 2027-01-01 |
| cheventi.it: Bologna | aggregatore | 102 | https://www.cheventi.it/regioni/emilia-romagna/bologna/bologna (+80 altre pagine) | 2027-01-01 |
| BolognaToday – Eventi | stampa | 63 | https://www.bolognatoday.it/eventi (+1 altre pagine) | 2026-12-31 |
| Comune di Molinella | ufficiale | 57 | https://www.comune.molinella.bo.it/it/eventi/stagione-cinematografica-2026-2027-2519376-2519377-2519626-2519886-2520039-2520068-2520455-2520662-2520663 (+55 altre pagine) | 2027-01-01 |
| Comune di Castenaso | ufficiale | 32 | https://www.comune.castenaso.bo.it/it-it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-30 |
| Comune di Imola – Imola a Natale | ufficiale | 23 | https://comune.imola.bo.it/vivere-imola/eventi/2026/imola-a-natale (+1 altre pagine) | 2026-12-18 |
| Comune di Medicina | ufficiale | 22 | https://www.comune.medicina.bo.it/evento/2026-11-15-spina-di-rosa (+21 altre pagine) | 2026-12-01 |
| Comune di Castel San Pietro Terme | ufficiale | 19 | https://www.comune.castelsanpietroterme.bo.it/evento/2026-12-30-castelanadel-2026-meraviglie-di-natale-insieme-il (+16 altre pagine) | 2026-12-31 |
| Umanità Nova | stampa | 19 | https://umanitanova.org/events (+1 altre pagine) | 2026-12-10 |
| Comune di Minerbio | ufficiale | 16 | https://www.comune.minerbio.bo.it/it-it/vivere-il-comune/eventi (+7 altre pagine) | 2026-12-26 |
| Il Resto del Carlino (comunicato del teatro) | stampa | 16 | https://ilrestodelcarlino.it/pubbliredazionali/dicembre-al-teatro-celebrazioni-acrobazie-commedia-gospel-ghiaccio-e-comicita-nxeqb89f (+3 altre pagine) | 2026-12-30 |
| Comune di Ozzano dell'Emilia | ufficiale | 15 | https://www.comune.ozzano.bo.it/it-it/vivere-il-comune/eventi (+5 altre pagine) | 2026-12-28 |
| Comune di Pianoro | ufficiale | 15 | https://www.comune.pianoro.bo.it/it-it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-03 |
| VitaRomagna – weekend 13-15 novembre | aggregatore | 15 | https://vitaromagna.it/articoli/eventi-romagna-weekend-13-15-novembre-2026 (+1 altre pagine) | 2026-12-21 |
| Comune di Bologna - Festivamente 2026-2027 | ufficiale | 11 | https://cittadellamusica.comune.bologna.it/lang/it/objects/festivamente-2026-2027 (+1 altre pagine) | 2026-12-07 |
| Comune di Granarolo dell'Emilia | ufficiale | 11 | https://www.comune.granarolo-dellemilia.bo.it/it-it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-24 |
| Eventbrite | aggregatore | 11 | https://www.eventbrite.it/e/drink-draw-bologna-tickets-2006639764553 (+10 altre pagine) | 2026-12-22 |
| Modena2000 | stampa | 10 | https://www.modena2000.it/2026/12/04/al-via-il-natale-insieme-a-medicina | 2026-12-05 |
| ArlecchinoDisco | organizzatore | 9 | https://arle.arlecchinodisco.it/programma | 2026-11-28 |
| Comune di Malalbergo | ufficiale | 8 | https://www.comune.malalbergo.bo.it/it-it/vivere-il-comune/eventi/buon-natale-133629-1-06f847c1e2ab3b3a203157f825fe7f57 (+7 altre pagine) | 2027-01-01 |
| Link | organizzatore | 8 | https://www.link.bo.it/events (+2 altre pagine) | 2026-12-30 |
| Arte.it | stampa | 6 | https://www.arte.it/calendario-arte/bologna/2026/12 | 2026-11-30 |
| Feltrinelli Editore | organizzatore | 6 | https://www.feltrinellieditore.it/appuntamenti/2026/12/17/guido-vitiello-presenta-laffaire-tortora-a-bologna (+5 altre pagine) | 2026-12-30 |
| scripomarket.com | aggregatore | 6 | https://scripomarket.com/evento/bophilex-2-3-aprile-2027 (+5 altre pagine) | 2027-01-01 |
| Bollettino ufficiale della Regione Emilia-Romagna | ufficiale | 5 | https://bur.regione.emilia-romagna.it/area-bollettini/dicembre-periodico-parte-seconda-1a-quindicina-5/l-r-14-2022-iscrizione-e-aggiornamento-dellalbo-regionale-dei-carnevali-storici/allegato-a | 2026-12-31 |
| Il Liceale | stampa | 5 | https://www.imolalicei.edu.it/pagine/calendario-eventi | 2027-01-01 |
| Comune di Baricella | ufficiale | 4 | https://www.comune.baricella.bo.it/it-it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-05 |
| Cultura Imola - agenda | ufficiale | 4 | https://www.culturaimola.it/calendar | 2026-11-05 |
| Ricerca web: San Pietro in Casale | aggregatore | 4 | https://portaleventi.it/evento/atmosfera-di-natale-a-san-pietro-in-casale (+2 altre pagine) | 2026-12-28 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 3 | https://www.visitemiliaromagna.com/it/eventi/sant-agata-bolognese-befana (+2 altre pagine) | 2026-12-29 |
| notizie.it Bologna | stampa | 2 | https://bologna.notizie.it/eventi | 2027-01-01 |
| Bologna24ore | stampa | 2 | https://bologna24ore.it/notizie/eventi/2026/10/07/imola-carnevale-dei-fantaveicoli-30-0-edizione-2027 | 2026-12-31 |
| Carnevale Persiceto | organizzatore | 2 | https://www.carnevalepersiceto.it/programma-carnevale-2027 | 2026-12-30 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.co.uk/e/temple-of-desire-live-art-drawing-performance-tickets-2006701556374 (+1 altre pagine) | 2026-12-22 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.com/e/bologna-laperitivo-delle-quinte-tickets-2006615473899 (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Imola | aggregatore | 2 | https://iltaccodibacco.it/emiliaromagna/eventi/337101.html (+1 altre pagine) | 2026-12-31 |
| Ricerca web: Castel San Pietro Terme | aggregatore | 2 | https://pleasestandup.it/citta/castelnovo-ne-monti | 2026-12-24 |
| Quotidiano Nazionale | stampa | 2 | https://www.quotidiano.net/eventi/capodanno-2026-ev4k6su4 (+1 altre pagine) | 2026-12-23 |
| Ricerca web: Bologna | aggregatore | 2 | https://www.ticketone.it/city/bologna-218/venue/teatro-duse-16236 | 2026-12-21 |
| ANSA | stampa | 1 | https://ansa.it/sito/notizie/cultura/arte/2026/11/30/cuoghi-corsello-tra-le-nuvole-secondo-atto-della-mostra-a-bologna_e9922f55-ab31-44c2-8e30-8d6688320b96.html | 2026-12-02 |
| Fondazione ANT | organizzatore | 1 | https://ant.it/iniziative/iosononeilarmstrong | 2026-12-02 |
| Bologna Festival | ufficiale | 1 | https://www.bolognafestival.it/it/concerti-bologna-2026/palazzo-pepoli-in-musica-2026/concerto-di-natale-obb | 2026-11-30 |
| Ricerca web: San Lazzaro di Savena | aggregatore | 1 | https://www.comune.sanlazzaro.bo.it/vivere-san-lazzaro-di-savena/eventi/mercatino-natale-2026 | 2026-12-23 |
| Emilia Romagna Turismo (Regione Emilia | ufficiale | 1 | https://emiliaromagnaturismo.it/it/eventi/bologna-coppa-davis | 2026-11-20 |
| Ricerca web: San Giovanni in Persiceto | aggregatore | 1 | https://www.giraitalia.com/sagra/emilia-romagna/natale-giovanni-persiceto-27 | 2026-12-23 |
| InValsamoggia | ufficiale | 1 | https://invalsamoggia.it/agenda/falo-di-santantonio-abate-domenica-17-gennaio-2027-fiaccolata-e-stand-gastronomici-in-piazza-luporini | 2026-12-31 |
| Rinnovabili.it | stampa | 1 | https://www.rinnovabili.it/eventi/eima-international-2026 | 2026-11-14 |
| Teatro Comunale di Bologna | ufficiale | 1 | https://tcbo.it/eventi/il-re-leone-live-in-concert | 2026-11-30 |
| Ricerca web: Imola | aggregatore | 1 | https://turismoimolese.cittametropolitana.bo.it/it/eventi/celebrazioni-ricorrenze/natale-zero-pare | 2026-12-21 |
| Ricerca web: Imola | aggregatore | 1 | https://vintagery.it/mercatini/cos-antiche-imola | 2026-12-21 |

### Ferrara (FE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Cento | ufficiale | 69 | https://www.comune.cento.fe.it/it/eventi (+61 altre pagine) | 2026-12-31 |
| Comune di Ferrara - Calendario generale eventi 2026 | ufficiale | 30 | https://www.comune.ferrara.it/attachments/file/view?hash=0286b34319693c43a275d33ec9d35609e8ece2adbaa99250634223ce8aea5686&canCache=0 (+1 altre pagine) | 2026-12-30 |
| cheventi.it: Ferrara | aggregatore | 22 | https://www.cheventi.it/regioni/emilia-romagna/ferrara/ferrara (+12 altre pagine) | 2026-12-25 |
| InFerrara, agenda | ufficiale | 21 | https://www.inferrara.it/agenda-eventi (+4 altre pagine) | 2027-01-01 |
| Comune di Terre del Reno | ufficiale | 20 | https://www.comune.terredelreno.fe.it/eventi (+6 altre pagine) | 2026-11-28 |
| Comune di Portomaggiore | ufficiale | 18 | https://www.comune.portomaggiore.fe.it/tipo-evento/visita-guidata (+17 altre pagine) | 2027-01-01 |
| Comune di Argenta | ufficiale | 12 | https://www.comune.argenta.fe.it/evento/2027-01-05-natale-a-consandolo (+11 altre pagine) | 2027-01-01 |
| Comune di Codigoro, programma Festa di San Martino 2026 | ufficiale | 10 | https://me.comuni-chiamo.com/@codigoro/c/37f043cf-16e4-4089-b02e-9208bafeed51 | 2026-11-04 |
| Comune di Comacchio – Natale a Comacchio 2026-27 | ufficiale | 9 | https://comune.comacchio.fe.it/it/news/natale-a-comacchio-segui-le-stelle-luci-e-riflessi-sullacqua-presentato-il-cartellone-degli-eventi-delle-festivita-2026-27 | 2026-12-14 |
| Comune di Ostellato | ufficiale | 9 | https://www.comune.ostellato.fe.it/tipo-evento/giornata-aperta (+8 altre pagine) | 2026-12-01 |
| Ferrara: ferraratoday.it, agenda eventi | stampa | 8 | https://www.ferraratoday.it/eventi (+3 altre pagine) | 2027-01-01 |
| Comune di Riva del Po | ufficiale | 7 | https://www.comune.rivadelpo.fe.it/eventi (+6 altre pagine) | 2026-11-25 |
| Comune di Copparo | ufficiale | 6 | https://www.comune.copparo.fe.it/vivere-il-comune/eventi/stagione-teatrale-balena (+5 altre pagine) | 2026-11-30 |
| Valli di Argenta - Ecomuseo | organizzatore | 6 | https://www.vallidiargenta.org/eventi | 2026-11-04 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 6 | https://www.visitemiliaromagna.com/it/eventi/ferrara-natale (+5 altre pagine) | 2026-12-29 |
| Carnevale.it | aggregatore | 5 | https://carnevale.it/carnevale_news_3351_carnevale_di_cento_2027.htm | 2026-12-30 |
| carnevalecento.com | stampa | 5 | https://www.carnevalecento.com/ | 2026-12-30 |
| Eventbrite | aggregatore | 5 | https://www.eventbrite.it/e/la-carica-delle-grazielle-tickets-2006827782921 (+4 altre pagine) | 2026-12-22 |
| ANSA | stampa | 4 | https://www.ansa.it/sito/notizie/cultura/musica/2026/11/26/lanno-che-verra-lopera-dedicata-a-lucio-dalla-debutta-a-ferrara-e-poi_58023c1d-18bf-48da-9a74-12ee206864b1.html | 2026-12-04 |
| Comune di Codigoro | ufficiale | 4 | https://www.comune.codigoro.fe.it/portal/eventi (+1 altre pagine) | 2026-12-17 |
| Eventbrite | aggregatore | 4 | https://www.eventbrite.co.uk/e/ferrara-esoterica-tra-astrologia-magia-e-alchimia-tickets-2004429883740 (+3 altre pagine) | 2026-12-22 |
| Ferrara24ore | stampa | 4 | https://www.ferrara24ore.it/notizie/eventi/2026/11/29/ferrara-accese-le-luminarie-per-le-feste-di-natale | 2026-12-05 |
| Ricerca web: Codigoro | aggregatore | 4 | https://sagramap.com/evento/tour-dei-presepi-di-codigoro | 2026-12-28 |
| Comune di Poggio Renatico | ufficiale | 3 | https://www.comune.poggiorenatico.fe.it/vivere-il-comune/eventi/quinta-sagra-delle-rane-a-poggio-renatico (+2 altre pagine) | 2026-11-14 |
| Palazzo dei Diamanti | organizzatore | 3 | https://www.palazzodiamanti.it/archivio-mostre (+2 altre pagine) | 2026-11-11 |
| Ricerca web: Ferrara | aggregatore | 3 | https://ticket.discoteche.it/college | 2026-12-21 |
| Feltrinelli Editore | organizzatore | 2 | https://www.feltrinellieditore.it/appuntamenti/2026/10/05/maratona-di-lettura-con-antonio-moresco-a-ferrara (+1 altre pagine) | 2026-12-30 |
| Spettacolo in Emilia-Romagna - Teatro Comunale Ferrara, Opera & Danza 2026/27 | ufficiale | 2 | https://spettacolo.emiliaromagnacultura.it/it/rassegna/teatro-comunale-ferrara-opera-danza-2026-2027 | 2026-11-04 |
| Ricerca web: Codigoro | aggregatore | 1 | https://centroitaliaevents.it/emiliaromagna/ferrara/codigoro/tag/Pista-di-Pattinaggio | 2026-12-28 |
| Ricerca web: Ferrara | aggregatore | 1 | https://www.madamebutterfly.it/biglietti | 2026-12-21 |
| Quotidiano Nazionale | stampa | 1 | https://www.quotidiano.net/eventi/140-anni/occhi-sulla-storia-mostra-140-anni-carlino-ferrara-vt0fxlmx | 2026-11-28 |
| Ricerca web: Ferrara | aggregatore | 1 | https://www.vivaticket.com/it/venue/teatro-comunale-di-ferrara/512169059?culture=it-it | 2026-12-31 |

### Ravenna (RA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Ravenna | aggregatore | 66 | https://www.cheventi.it/regioni/emilia-romagna/ravenna/faenza (+54 altre pagine) | 2027-01-01 |
| Turismo Cervia | ufficiale | 29 | https://www.turismo.comunecervia.it/it/eventi (+10 altre pagine) | 2026-12-28 |
| Comune di Ravenna | ufficiale | 27 | https://comune.ravenna.it/vivere-il-comune/eventi/raduno-di-comunita (+22 altre pagine) | 2026-12-01 |
| Bassa Romagna Mia | ufficiale | 23 | https://www.bassaromagnamia.it/events/mercatini-spettacoli-e-animazioni-di-natale | 2026-12-12 |
| Ravenna: ravennatoday.it, agenda eventi | stampa | 23 | https://www.ravennatoday.it/eventi (+1 altre pagine) | 2026-12-31 |
| VitaRomagna – weekend 13-15 novembre | aggregatore | 16 | https://vitaromagna.it/articoli/eventi-romagna-weekend-13-15-novembre-2026 (+2 altre pagine) | 2027-01-01 |
| FAE Faenza Eventi - calendario | aggregatore | 9 | https://faenzaeventi.it/eventi | 2026-11-05 |
| Comune di Alfonsine | ufficiale | 8 | https://www.comune.alfonsine.ra.it/Vivere-il-comune/Eventi/Corteo-dei-Re-Magi4 (+7 altre pagine) | 2026-12-29 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 8 | https://www.visitemiliaromagna.com/it/eventi/lugo-capodanno (+7 altre pagine) | 2026-12-29 |
| ANSA | stampa | 6 | https://www.ansa.it/sito/notizie/cultura/musica/2026/11/26/lanno-che-verra-lopera-dedicata-a-lucio-dalla-debutta-a-ferrara-e-poi_58023c1d-18bf-48da-9a74-12ee206864b1.html (+1 altre pagine) | 2026-12-04 |
| Bronson Club | organizzatore | 6 | https://www.bronsonproduzioni.com/eventi | 2026-12-04 |
| Emilia Romagna Turismo (Regione Emilia | ufficiale | 5 | https://emiliaromagnaturismo.it/it/eventi/ravenna-trilogia-autunno (+2 altre pagine) | 2026-11-25 |
| Bagnacavallo Cultura | ufficiale | 4 | https://bagnacavallocultura.it/il-programma | 2026-11-04 |
| Comune di Fusignano | ufficiale | 4 | https://www.comune.fusignano.ra.it/Vivere-il-comune/Eventi/Arriva-la-Befana (+3 altre pagine) | 2026-12-29 |
| Comune di Massa Lombarda | ufficiale | 3 | https://www.comune.massalombarda.ra.it/Vivere-il-comune/Eventi/NATALE-2026 (+2 altre pagine) | 2026-12-29 |
| Vivi Romagna | aggregatore | 3 | https://www.viviromagna.it/bagnacavallo (+1 altre pagine) | 2026-12-31 |
| Comune di Lugo | ufficiale | 2 | https://www.comune.lugo.ra.it/Vivere-il-comune/Eventi/Natale-a-Lugo-2026 (+1 altre pagine) | 2026-12-29 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.it/e/dante-e-garibaldi-protagonisti-dellidentita-nazionale-tickets-2004122458222 (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Bagnacavallo | aggregatore | 2 | https://www.forlieventi.it/villanovadibagnacavallo | 2026-12-25 |
| Ricerca web: Ravenna | aggregatore | 2 | https://www.natalearavenna.it/programma/dal-21-dic-al-27-dic | 2026-12-21 |
| Around Faenza | stampa | 1 | https://aroundfaenza.it/it/eventi/calendario-eventi/festa-della-madonna-fiera-del-torrone-2026 | 2026-11-30 |
| Comune di Conselice | ufficiale | 1 | https://www.comune.conselice.ra.it/Vivere-il-comune/Eventi/Sciroppo-di-Teatro-2027 | 2026-12-29 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.co.uk/e/ravenna-oscura-peccati-delitti-e-vendette-di-corte-tickets-2003913368830 | 2026-12-22 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/12/23/eraldo-affinati-presenta-nella-palude-del-padre | 2026-12-29 |
| Rinnovabili.it | stampa | 1 | https://www.rinnovabili.it/eventi/omc-med-energy-2027 | 2026-12-04 |
| Ricerca web: Ravenna | aggregatore | 1 | https://www.viviravenna.it/ravenna?d=2027-01&idcat= | 2026-12-31 |

### Forlì-Cesena (FC)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Cesena | aggregatore | 75 | https://www.cheventi.it/regioni/emilia-romagna/forli-cesena/forli (+46 altre pagine) | 2027-01-01 |
| Visit Cesenatico | ufficiale | 37 | https://visitcesenatico.it/vivi-cesenatico/eventi (+32 altre pagine) | 2026-12-05 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| Comune di San Mauro Pascoli | ufficiale | 24 | https://www.comune.sanmauropascoli.fc.it/it/eventi (+22 altre pagine) | 2026-12-29 |
| ERT, Teatro Bonci di Cesena | ufficiale | 23 | https://cesena.emiliaromagnateatro.com/la-stagione-2026-2027 (+17 altre pagine) | 2027-01-01 |
| Visit Bertinoro | ufficiale | 19 | https://www.visitbertinoro.it/it/eventi (+1 altre pagine) | 2027-01-02 |
| Comune di Forlì | ufficiale | 18 | https://www.comune.forli.fc.it/it/eventi/fiera-di-santa-lucia-734522 (+17 altre pagine) | 2026-12-05 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| Cesena: cesenatoday.it, agenda eventi | stampa | 17 | https://www.cesenatoday.it/eventi (+2 altre pagine) | 2026-12-31 |
| VitaRomagna – weekend 13-15 novembre | aggregatore | 16 | https://vitaromagna.it/articoli/eventi-romagna-weekend-13-15-novembre-2026 (+2 altre pagine) | 2026-12-02 |
| Riviera di Rimini - Natale a Cesena (Comune di Cesena) | ufficiale | 14 | https://riviera.rimini.it/it/offerta/eventi/12177 | 2026-12-07 |
| Forlì: forlitoday.it, agenda eventi | stampa | 13 | https://www.forlitoday.it/eventi | 2026-12-30 |
| scripomarket.com | aggregatore | 6 | https://scripomarket.com/evento/cesena-20-21-marzo-2027 (+5 altre pagine) | 2027-01-01 |
| Spettacolo in Emilia-Romagna - Teatro Diego Fabbri di Forlì, stagione 2026/27 | ufficiale | 6 | https://spettacolo.emiliaromagnacultura.it/it/rassegna/teatro-diego-fabbri-di-forli-stagione-2026-27 | 2026-11-04 |
| Bollettino ufficiale della Regione Emilia-Romagna | ufficiale | 5 | https://bur.regione.emilia-romagna.it/area-bollettini/dicembre-periodico-parte-seconda-1a-quindicina-5/l-r-14-2022-iscrizione-e-aggiornamento-dellalbo-regionale-dei-carnevali-storici/allegato-a | 2026-12-31 |
| Comune di Gambettola | ufficiale | 5 | https://www.comune.gambettola.fc.it/it/eventi/genius-loci (+4 altre pagine) | 2026-12-30 |
| Comune di Gatteo | ufficiale | 5 | https://www.comune.gatteo.fc.it/servizi/notizie/notizie_homepage.aspx | 2026-11-24 |
| Teatro Comunale di Gambettola | ufficiale | 5 | https://teatrocomunalegambettola.com/ | 2026-11-05 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 5 | https://www.visitemiliaromagna.com/it/eventi/buon-anno-gatteo (+4 altre pagine) | 2026-12-29 |
| Ricerca web: Bertinoro | aggregatore | 5 | https://www.viviromagna.it/meldola (+4 altre pagine) | 2026-12-30 |
| Comune di Cesena - Agenda cultura | ufficiale | 4 | https://sititematici.comune.cesena.fc.it/agenda-cultura | 2026-11-04 |
| Comune di Savignano sul Rubicone | ufficiale | 3 | https://www.comune.savignano-sul-rubicone.fc.it/servizi/Menu/menu_redirect.aspx?url=%2fservizi%2feventi%2fcerca_fase01.aspx&ID=15887&idCat=15887&TipoElemento=categoria (+1 altre pagine) | 2026-11-25 |
| Ricerca web: San Mauro Pascoli | aggregatore | 3 | https://portaleventi.it/evento/san-mauro-pascoli-saluta (+1 altre pagine) | 2026-12-29 |
| Emilia Romagna Turismo (Regione Emilia-Romagna) | ufficiale | 2 | https://emiliaromagnaturismo.it/it/eventi/sogliano-al-rubicone-fiera-del-formaggio-di-fossa-dop (+1 altre pagine) | 2026-11-13 |
| Il Resto del Carlino | stampa | 2 | https://www.ilrestodelcarlino.it/forli/cronaca/date-e-orari-fino-12663dfb (+1 altre pagine) | 2026-12-21 |
| MAF - Museo Archeologico di Forlimpopoli | ufficiale | 2 | https://www.maforlimpopoli.it/sabati-in-famiglia-mani-nella-storia-sabato-12-settembre-3-ottobre-14-novembre-e-19-dicembre | 2026-11-05 |
| Vivi Cesena - Prossimi eventi | aggregatore | 2 | https://www.vivicesena.it/eventi_prossimi.php | 2026-11-04 |
| Ricerca web: Cesena | aggregatore | 2 | https://www.viviriccione.it/cesena?d=2027-01&idcat= | 2026-12-31 |
| Accademia Perduta - Teatro Dragoni | organizzatore | 1 | https://accademiaperduta.it/teatro-dragoni/madre-per-sempre | 2026-11-05 |
| Cartellone Emilia-Romagna - Madre per sempre | ufficiale | 1 | https://cartellone.emiliaromagnacultura.it/it/evento/madre-per-sempre | 2026-11-05 |
| Ricerca web: Forlì | aggregatore | 1 | https://eventaly.it/forli/weekend | 2026-12-21 |
| Ricerca web: Forlimpopoli | aggregatore | 1 | https://eventioggi.eu/inserzione/a-forlimpopoli-le-mappe-bilingui-che-raccontano-il-fiume-ronco-in-dialetto-romagnolo-2026-programma-e-date-28-dicembre | 2026-12-27 |
| Ricerca web: Cesenatico | aggregatore | 1 | https://www.forlieventi.it/cesenatico?d=2026-12&idcat= | 2026-12-23 |
| Ideanet - Mercatini di Natale 2026 a Cesenatico | aggregatore | 1 | https://ideanet.it/mercatini-natale-cesenatico-2026 | 2026-11-04 |
| Ricerca web: Cesena | aggregatore | 1 | https://pisanews.net/cesena-pisa-via-alla-prevendita-ce-tempo-fino-alle-19-di-sabato-26-dicembre-per-i-possessori-di-fidelity-card | 2026-12-21 |
| Ricerca web: Cesenatico | aggregatore | 1 | https://www.romagnanotizie.net/2026/12/22/teatro-comunale-di-cesenatico-il-programma-delle-feste-tre-spettacoli-dal-26-al-31-dicembre/158584 | 2026-12-23 |
| Ricerca web: Forlì | aggregatore | 1 | https://www.vivaticket.com/it/ticket/lee-miller-opere-1930-1955/317392 | 2026-12-31 |
| Ricerca web: Meldola | aggregatore | 1 | https://www.vivirimini.it/meldola?d=2027-01&idcat= | 2026-12-30 |

### Rimini (RN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Bellaria Igea Marina | ufficiale | 79 | https://www.comune.bellaria-igea-marina.rn.it/it/eventi (+77 altre pagine) | 2026-12-31 |
| cheventi.it: Rimini | aggregatore | 58 | https://www.cheventi.it/regioni/emilia-romagna/rimini/rimini (+33 altre pagine) | 2026-12-25 |
| Comune di Riccione | ufficiale | 45 | https://www.comune.riccione.rn.it/it/eventi (+28 altre pagine) | 2027-01-01 |
| Comune di Rimini | ufficiale | 35 | https://www.comune.rimini.it/novita/notizie/rimini-il-capodanno-piu-lungo-del-mondo-attraversa-i-linguaggi-della-contemporaneita (+22 altre pagine) | 2026-12-30 |
| Comune di Santarcangelo di Romagna | ufficiale | 21 | https://www.comune.santarcangelo.rn.it/it/eventi/trame-comuni (+20 altre pagine) | 2026-12-29 |
| Comune di Verucchio | ufficiale | 15 | https://comune.verucchio.rn.it/tipi_evento/raduno-di-comunita (+10 altre pagine) | 2026-12-27 |
| VitaRomagna – weekend 13-15 novembre | aggregatore | 14 | https://vitaromagna.it/articoli/eventi-romagna-weekend-13-15-novembre-2026 | 2026-11-12 |
| Visit Rimini | ufficiale | 13 | https://www.visitrimini.com/en/events (+4 altre pagine) | 2026-12-29 |
| Comune di Cattolica | ufficiale | 11 | https://comune.cattolica.rn.it/it/eventi/dodeskaden (+10 altre pagine) | 2026-12-03 |
| scripomarket.com | aggregatore | 8 | https://scripomarket.com/evento/cattolica-antica-antiquariato-e-vintage-il-14-marzo-2027 (+7 altre pagine) | 2027-01-01 |
| Riviera di Rimini, eventi | ufficiale | 6 | https://riviera.rimini.it/it/offerta (+3 altre pagine) | 2026-12-31 |
| Vivaticket - 77ª Sagra Musicale Malatestiana | aggregatore | 6 | https://www.vivaticket.com/it/tour/sagra-musicale-malatestiana/4276 (+1 altre pagine) | 2026-12-31 |
| Comune di Misano Adriatico | ufficiale | 5 | https://comune.misano-adriatico.rn.it/it-it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-29 |
| Il Resto del Carlino | stampa | 5 | https://www.ilrestodelcarlino.it/cosa-fare | 2026-11-26 |
| Emilia-Romagna Turismo (open data, CC BY 4.0) | ufficiale | 5 | https://www.visitemiliaromagna.com/it/eventi/la-montegridolfo-liberata (+4 altre pagine) | 2026-12-29 |
| Ricerca web: Riccione | aggregatore | 3 | https://discoteche-riccione-rimini.it/beso-club/natale-latino-25-dicembre-2026-ticket-tavoli (+2 altre pagine) | 2026-12-31 |
| Eventbrite | aggregatore | 3 | https://www.eventbrite.it/e/la-leggenda-del-santo-bevitore-tickets-2005635393452 (+2 altre pagine) | 2026-12-22 |
| Fellini Museum - Eventi e News | organizzatore | 3 | https://fellinimuseum.it/news-eventi | 2026-11-04 |
| Altarimini | stampa | 2 | https://altarimini.it/e-il-nabucco-di-giuseppe-verdi-ad-aprire-il-2027-a-rimini.php | 2026-12-05 |
| Ricerca web: Rimini | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-rimini-1-gennaio-2027 | 2026-12-31 |
| Gli Eventi di Cattolica (cattolica.info) | aggregatore | 1 | https://www.cattolica.info/eventi | 2026-11-04 |
| Comune di Morciano di Romagna | ufficiale | 1 | https://comune.morcianodiromagna.rn.it/novita/natale-a-morciano-di-romagna-il-programma-degli-eventi | 2026-12-27 |
| Comune di San Giovanni in Marignano | ufficiale | 1 | https://comune.san-giovanni-in-marignano.rn.it/vivere-il-comune/eventi/fiera-di-santa-lucia | 2026-11-28 |
| Emilia Romagna Turismo (Regione Emilia | ufficiale | 1 | https://emiliaromagnaturismo.it/it/eventi/mondaino-fossa-tartufo-e-venere | 2026-11-13 |
| RiminiToday - Incontri con l'autore Coriano | stampa | 1 | https://www.riminitoday.it/eventi/incontri-autore-coriano-libri-presentazioni-calendario-2026-2027.html | 2026-11-04 |
| Rinnovabili.it | stampa | 1 | https://www.rinnovabili.it/eventi/key-energy-2027-rimini | 2026-12-04 |
| Vivere Riccione (comunicato del Comune) | stampa | 1 | https://www.viverericcione.it/2026/11/29/intonaci-larcheologia-del-presente-dal-5-dicembre-la-nuova-mostra-immersiva-di-marco-morosini/219804 | 2026-12-01 |
| Ricerca web: Rimini | aggregatore | 1 | https://www.vivirimini.it/eventi_weekend.php?d=s | 2026-12-31 |

## Toscana

### Massa-Carrara (MS)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Guglielmi (Comune di Massa) | ufficiale | 47 | https://www.teatroguglielmi.it/spettacoli | 2026-12-27 |
| Fondazione Toscana Spettacolo | organizzatore | 34 | https://www.toscanaspettacolo.it/spettacolo/luomo-la-bestia-e-la-virtu-2 (+17 altre pagine) | 2026-12-30 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| cheventi.it: Carrara | aggregatore | 5 | https://www.cheventi.it/regioni/toscana/massa-carrara/carrara (+4 altre pagine) | 2026-12-22 |
| Comune di Carrara | ufficiale | 5 | https://www.comune.carrara.ms.it/it/eventi/stagione-teatrale-2026-27 (+3 altre pagine) | 2026-12-29 |
| Lunigiana World - Calendario eventi | aggregatore | 4 | https://www.lunigianaworld.it/calendario-eventi | 2026-11-04 |
| VisitLunigiana | ufficiale | 3 | https://visitlunigiana.it/aspettando-natale-2026-in-lunigiana | 2026-12-13 |
| La Nazione | stampa | 2 | https://www.lanazione.it/massa-carrara/cronaca/parte-il-natale-xsm0bh4c | 2026-12-07 |
| Visit Riviera Apuana - Eventi | aggregatore | 2 | https://www.visitrivieraapuana.it/eventi | 2026-11-04 |
| Comune di Massa | ufficiale | 1 | https://comune.massa.ms.it/novita/natale-massa-2026 | 2026-12-08 |
| Ricerca web: Aulla | aggregatore | 1 | https://toscana.piazzainfesta.it/aulla/cabaret-nelle-foglie-211354 | 2026-12-29 |

### Lucca (LU)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Comune di Capannori | ufficiale | 60 | https://www.comune.capannori.lu.it/vivere-il-comune/eventi (+44 altre pagine) | 2026-12-28 |
| Fondazione Toscana Spettacolo | organizzatore | 56 | https://www.toscanaspettacolo.it/spettacolo/cari-genitori (+18 altre pagine) | 2026-12-30 |
| cheventi.it: Lucca | aggregatore | 36 | https://www.cheventi.it/eventi/2026-ogni-sabato-al-baddy-viareggio-lu (+30 altre pagine) | 2027-01-01 |
| Turismo Lucca – Comune di Lucca | ufficiale | 14 | https://turismo.lucca.it/eventi-lucca | 2026-11-03 |
| Il Sagrista (programma del Comune di Pietrasanta) | aggregatore | 9 | https://www.ilsagrista.it/sagra/l-incanto-del-natale-0989b6f0-18f9-40b1-995d-292a33468a7f | 2026-12-10 |
| Comune di Viareggio | ufficiale | 7 | https://www.comune.viareggio.lu.it/eventi/CLT-Marie-Curie.html (+6 altre pagine) | 2026-12-29 |
| Versilia Bimbi | aggregatore | 7 | https://www.versiliabimbi.it/eventi-bambini/dicembre/2026 | 2026-12-12 |
| Comune di Camaiore | ufficiale | 6 | https://comune.camaiore.lu.it/vivere-il-comune/eventi/luminose_irruzioni (+5 altre pagine) | 2027-01-01 |
| Carnevale di Viareggio | organizzatore | 6 | https://viareggio.ilcarnevale.com/wp-content/uploads/2026/10/Carnevale-di-Viareggio-2027-Al-via-la-prevendita-degli-abbonamenti.pdf | 2026-12-30 |
| LaVersilia.it - Eventi a Camaiore | aggregatore | 5 | https://www.laversilia.it/eventi-camaiore | 2026-11-04 |
| Comune di Massarosa - Notizie | ufficiale | 4 | https://www.comune.massarosa.lu.it/notizie/Mercatini-di-Natale--ecco-le-date--al-via-la-macchina-organizzativa.html (+1 altre pagine) | 2026-12-15 |
| La Gazzetta del Serchio | stampa | 4 | https://www.lagazzettadelserchio.net/natale-2026-castelnuovo-si-accende-con-un-mese-di-eventi | 2026-12-12 |
| SagraMap | aggregatore | 3 | https://sagramap.com/evento/carnevale-di-pietrasanta | 2026-12-30 |
| Teatro del Giglio Giacomo Puccini, calendario | ufficiale | 3 | https://www.teatrodelgigliogiacomopuccini.it/it/il-calendario | 2026-11-05 |
| Comune di Coreglia Antelminelli | ufficiale | 2 | https://comune.coreglia.lu.it/vivere-il-comune/eventi/concerto-gospel-freedom-singers-gospel-choir (+1 altre pagine) | 2026-12-15 |
| La Nazione | stampa | 2 | https://www.lanazione.it/lucca/cronaca/la-meraviglia-del-natale-nei-a6a2435e | 2026-12-09 |
| Ricerca web: Viareggio | aggregatore | 2 | https://www.mamamia.tv/ | 2026-12-22 |
| Tempo Libero Toscana | aggregatore | 2 | https://www.tempoliberotoscana.it/eventcategory/lucca-versilia | 2026-11-03 |
| Comune di Altopascio | ufficiale | 1 | https://www.comune.altopascio.lu.it/it/eventi/altopascio-e-natale | 2026-12-24 |
| Comune di Lucca | ufficiale | 1 | https://www.comune.lucca.it/ | 2026-12-24 |
| dovealucca.it | aggregatore | 1 | https://www.dovealucca.it/eventi-lucca/10170-barga-in-cioccolato-2026 | 2026-11-04 |
| e-borghi.com | aggregatore | 1 | https://www.e-borghi.com/eventi/barga/barga-in-cioccolato-2026 | 2026-11-04 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-humana-live-punk-rock-party-2007564382109 | 2026-12-26 |
| Ricerca web: Viareggio | aggregatore | 1 | https://www.eventiperte.eu/weekend/viareggio | 2026-12-22 |
| Fondazione ESEDRA | organizzatore | 1 | https://www.fondazioneesedra.it/giuseppe-stampone-io-non-disegno-copio | 2026-12-03 |
| Ricerca web: Lucca | aggregatore | 1 | https://portaleventi.it/evento/lucca-magico-natale | 2026-12-21 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/lucca-collezionando-13-14-marzo-2027-al-polo-fiere | 2027-01-01 |
| Stampa Italiana | stampa | 1 | https://www.stampaitaliana.online/eventi/lucca-comics-2026-programma-60-anni | 2027-01-01 |
| Ricerca web: Viareggio | aggregatore | 1 | https://versilia.living/it/eventi/2026-12-27-l-avventura-della-freccia-azzurra-teatro-d-attore-di-figura | 2026-12-22 |
| Versilia in Tasca | stampa | 1 | https://versiliaintasca.it/articoli/borghi-versilia-storica-inverno | 2026-12-01 |
| Vivere Lucca (comunicato del Teatro) | ufficiale | 1 | https://vivere.me/hl4Y-k | 2026-12-02 |

### Pistoia (PT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Visit Pistoia | ufficiale | 92 | https://www.visitpistoia.eu/eventi (+66 altre pagine) | 2026-12-29 |
| Comune di Pistoia | ufficiale | 68 | https://comune.pistoia.it/it/news/pistoia-citta-del-natale-2026-le-iniziative-da-lunedi-7-a-domenica-13-dicembre (+57 altre pagine) | 2026-12-31 |
| cheventi.it: Pistoia | aggregatore | 15 | https://www.cheventi.it/regioni/toscana/pistoia/pistoia (+8 altre pagine) | 2026-12-16 |
| Comune di Larciano | ufficiale | 12 | https://www.comune.larciano.pt.it/it/eventi/danzatricita-s-o-s-befana (+11 altre pagine) | 2026-12-23 |
| Comune di Montecatini-Terme | ufficiale | 10 | https://www.comune.montecatini-terme.pt.it/it/categorie-eventi/80211 (+9 altre pagine) | 2027-01-01 |
| La Nazione | stampa | 10 | https://lanazione.it/arezzo/cosa-fare/il-toscana-gospel-festival-festeggia-trentanni-e-torna-dal-13-dicembre-al-1-gennaio-cncuhpol | 2026-12-11 |
| Comune di Quarrata | ufficiale | 6 | https://www.comune.quarrata.pt.it/vivere-il-comune/eventi/teresa-la-notte-di-paola-galassi (+5 altre pagine) | 2026-11-14 |
| Comune di Serravalle Pistoiese | ufficiale | 6 | https://www.comune.serravalle-pistoiese.pt.it/it/events/cinema-in-biblioteca (+5 altre pagine) | 2026-12-27 |
| Comune di Monsummano Terme - Eventi | ufficiale | 4 | https://www.comune.monsummano-terme.pt.it/node | 2026-11-05 |
| Comune di Montale | ufficiale | 4 | https://www.comune.montale.pt.it/notizie/smilea_d_autore_novembre-dicembre_2026.html (+2 altre pagine) | 2026-11-27 |
| Corriere Pistoiese | stampa | 4 | https://corrierepistoiese.it/pistoia/cultura-ed-eventi/musei-civici-di-pistoia-gratuiti-durante-le-festivita (+3 altre pagine) | 2026-12-31 |
| Comune di Pieve a Nievole | ufficiale | 2 | https://www.comune.pieve-a-nievole.pt.it/vivere-il-comune/eventi/cinema-sotto-lalbero-storie-di-genio-e-fantasia-23-dicembre | 2026-12-11 |
| Comune di San Marcello Piteglio | ufficiale | 2 | https://www.comune.sanmarcellopiteglio.pt.it/it-it/vivere-il-comune/eventi/non-fu-sogno-ne-sonno-134809-1-dc4ff816ae034d80bd432bb0d699ab41 (+1 altre pagine) | 2026-12-30 |
| Ricerca web: Quarrata | aggregatore | 2 | https://toscana.piazzainfesta.it/quarrata | 2026-12-23 |
| Ricerca web: Monsummano Terme | aggregatore | 1 | https://de.perto.com/it/monsummano-terme-293715/kulturveranstaltungen | 2026-12-24 |
| Ricerca web: Pistoia | aggregatore | 1 | https://eventi-italiani.it/eventi/teatro/pupo-teatro-pistoia-2027 | 2026-12-31 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/10/pier-luigi-pisa-partecipa-a-chi-comanda-il-futuro-a-pistoia | 2026-11-19 |
| Ricerca web: Montecatini-Terme | aggregatore | 1 | https://portaleventi.it/evento/la-baita-di-babbo-natale-a-montecatini-terme | 2026-12-24 |
| Pro Loco Il Rondò - Blog | organizzatore | 1 | https://www.rondomontevettolini.it/blog | 2026-11-05 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/pistoia-collexpo-16-17-aprile-2027-alla-cattedrale | 2027-01-01 |
| Fondazione Toscana Spettacolo | organizzatore | 1 | https://www.toscanaspettacolo.it/spettacolo/insieme | 2026-12-30 |

### Firenze (FI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Firenze | aggregatore | 74 | https://www.cheventi.it/regioni/toscana/firenze/firenze (+58 altre pagine) | 2026-12-31 |
| FirenzeToday – Eventi | stampa | 74 | https://www.firenzetoday.it/eventi (+2 altre pagine) | 2027-01-01 |
| Comune di Calenzano | ufficiale | 53 | https://www.comune.calenzano.fi.it/it/events (+46 altre pagine) | 2027-01-01 |
| RDS | stampa | 53 | https://www.rds.it/scopri/magazine/musica/concerti-2027-italia-calendario-date-artisti-stadi-palasport-biglietti | 2026-12-30 |
| Comune di Fiesole | ufficiale | 52 | https://www.fiesoleforyou.it/eventi | 2026-12-03 |
| Comune di Empoli | ufficiale | 51 | https://www.comune.empoli.fi.it/Novita/Comunicati/Primo-weekend-d-autunno-e-un-ricco-programma-di-eventi-da-vivere-nel-centro-storico-di-Empoli (+49 altre pagine) | 2027-01-01 |
| Comune di Borgo San Lorenzo, eventi | ufficiale | 49 | https://www.comune.borgo-san-lorenzo.fi.it/it/eventi (+42 altre pagine) | 2027-01-01 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| Comune di Vinci | ufficiale | 31 | https://www.comune.vinci.fi.it/vivere-il-comune/eventi/pinocchio (+30 altre pagine) | 2026-12-26 |
| Fondazione Toscana Spettacolo | organizzatore | 31 | https://www.toscanaspettacolo.it/spettacolo/cari-genitori (+8 altre pagine) | 2026-12-30 |
| Comune di Firenze | ufficiale | 27 | https://www.comune.firenze.it/novita/notizie/natale-2026-tutti-gli-appuntamenti (+15 altre pagine) | 2027-01-01 |
| Comune di Figline e Incisa Valdarno | ufficiale | 27 | https://www.comunefiv.it/vivere-il-comune/eventi (+19 altre pagine) | 2027-01-01 |
| Comune di Impruneta | ufficiale | 26 | https://www.comune.impruneta.fi.it/it/eventi (+24 altre pagine) | 2026-12-27 |
| Biblioteche comunali di Firenze, Piccingrilli | ufficiale | 26 | https://cultura.comune.fi.it/dalle-redazioni/piccingrilli-canti-giochi-e-balli | 2026-12-31 |
| Comune di Fucecchio | ufficiale | 23 | https://www.comune.fucecchio.fi.it/home/vivere/eventi.html (+20 altre pagine) | 2026-12-04 |
| Concerti Italia – Firenze | aggregatore | 23 | https://www.concerti-italia.it/concerti/toscana/firenze | 2026-12-30 |
| Comune di Cerreto Guidi | ufficiale | 18 | https://www.comune.cerreto-guidi.fi.it/it/eventi (+17 altre pagine) | 2026-12-31 |
| Umanità Nova | stampa | 18 | https://umanitanova.org/events | 2026-12-10 |
| Comune di Barberino Tavarnelle | ufficiale | 14 | https://www.comune.barberinotavarnelle.fi.it/novita/notizie/il-natale-barberino-tavarnelle (+10 altre pagine) | 2026-12-28 |
| Comune di Certaldo | ufficiale | 14 | https://www.comune.certaldo.fi.it/it/events (+6 altre pagine) | 2026-11-29 |
| Ricerca web: Empoli | aggregatore | 14 | https://toscana.piazzainfesta.it/scandicci (+8 altre pagine) | 2027-01-01 |
| Autumnia 2026 - programma (Comune di Figline e Incisa Valdarno) | ufficiale | 13 | https://www.autumnia.it/services/programma-generale | 2026-11-05 |
| Eventbrite | aggregatore | 13 | https://www.eventbrite.it/e/ban-connections-2027-tickets-2006067037511 (+12 altre pagine) | 2026-12-22 |
| La Nazione | stampa | 13 | https://lanazione.it/arezzo/cosa-fare/il-toscana-gospel-festival-festeggia-trentanni-e-torna-dal-13-dicembre-al-1-gennaio-cncuhpol (+1 altre pagine) | 2026-12-11 |
| Comune di San Casciano in Val di Pesa | ufficiale | 12 | https://www.comune.san-casciano-val-di-pesa.fi.it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-27 |
| Teatro Garibaldi - Teatro Comunale Figline | ufficiale | 12 | https://www.teatrogaribaldi.org/ | 2026-11-05 |
| Comune di Lastra a Signa | ufficiale | 11 | https://www.comune.lastra-a-signa.fi.it/it/eventi/letture-migranti (+10 altre pagine) | 2026-12-30 |
| Comune di Campi Bisenzio | ufficiale | 10 | https://www.comune.campi-bisenzio.fi.it/vivere-il-comune/eventi/evento-culturale (+9 altre pagine) | 2026-12-05 |
| Eventbrite | aggregatore | 9 | https://www.eventbrite.com/e/radio-comedy-club-tickets-2007338287855 (+8 altre pagine) | 2026-12-22 |
| Maggio Musicale Fiorentino | ufficiale | 9 | https://maggiofiorentino.com/en/calendario/2026/12 | 2026-11-30 |
| Associazione Dimore Storiche Italiane | organizzatore | 8 | https://www.associazionedimorestoricheitaliane.it/ | 2026-12-30 |
| Viper Theatre | organizzatore | 8 | https://www.viperclub.eu/prossimi-eventi | 2026-12-02 |
| Ricerca web: Fiesole | aggregatore | 6 | https://allonsy.live/it/evento/alessandro-riccio-la-meccanica-della-fedelta-teatro-di-fiesole-fiesole-2026-12-26 | 2026-12-27 |
| Comune di Dicomano | ufficiale | 6 | https://www.comune.dicomano.fi.it/vivere-il-comune/eventi/cortina-dicomano-0 (+5 altre pagine) | 2026-12-05 |
| Il Filo | stampa | 6 | https://www.ilfilo.net/il-programma-delle-sfilate-del-carnevale-mugellano-2027 | 2026-12-31 |
| Comune di Impruneta (MET) | ufficiale | 6 | http://met.cittametropolitana.fi.it/news.aspx?n=406457 | 2026-12-03 |
| Italia.it | ufficiale | 5 | https://www.italia.it/it/toscana/cosa-fare/evento-ort-concerto-natale | 2026-11-30 |
| Comune di Vaglia | ufficiale | 4 | http://comune.vaglia.fi.it/vivere-il-comune/eventi/mostra-larte-in-villa (+3 altre pagine) | 2026-12-06 |
| Comune di Montespertoli | ufficiale | 3 | https://www.comune.montespertoli.fi.it/Vivere-il-comune/Eventi/Natale-a-Montespertoli-2026-un-mese-di-appuntamenti-festa-e-iniziative-per-tutti (+2 altre pagine) | 2026-12-29 |
| Comune di Sesto Fiorentino | ufficiale | 3 | https://www.comune.sesto-fiorentino.fi.it/vivere-il-comune/eventi/giorni-di-storia-festival-2026 (+1 altre pagine) | 2026-11-23 |
| notizie.it Firenze | stampa | 3 | https://firenze.notizie.it/firenze-gli-appuntamenti-che-tornano-ogni-anno-guida-al-calendario (+1 altre pagine) | 2026-12-29 |
| Ricerca web: Campi Bisenzio | aggregatore | 3 | https://www.saimicadove.it/toscana/firenze/scandicci/teatro/stagione-teatro-aurora-2027 (+2 altre pagine) | 2027-01-01 |
| TG Toscana | stampa | 3 | http://tgtoscana.it/firenze/natale-con-lorgano-stefanini-ritorna-a-borgo-san | 2026-12-01 |
| Comune di Fiesole | ufficiale | 2 | https://www.comune.fiesole.fi.it/vivere-il-comune/eventi/ciao-raga-cinema-ragazzi (+1 altre pagine) | 2026-12-05 |
| Comune di Pontassieve | ufficiale | 2 | https://www.comune.pontassieve.fi.it/vivere-il-comune/eventi (+1 altre pagine) | 2026-11-22 |
| Comune di Rufina | ufficiale | 2 | https://www.comune.rufina.fi.it/vivere-il-comune/eventi/natale-insieme-rufina (+1 altre pagine) | 2026-11-28 |
| Ricerca web: Firenze | aggregatore | 2 | https://www.destinationflorence.com/it/eventi/pimpa-il-musical-pois | 2026-12-21 |
| Ricerca web: Empoli | aggregatore | 2 | https://www.empolicittadelnatale.it/attrazioni/ludicomix-village (+1 altre pagine) | 2026-12-22 |
| Feel Florence - Mercato di Natale Santa Croce | aggregatore | 2 | https://www.feelflorence.it/it/eventi/mercato-di-stabbia-cerreto-guidi (+1 altre pagine) | 2026-11-05 |
| Comune di Barberino di Mugello | ufficiale | 2 | https://www.mugellotoscana.it/it/eventi.html | 2026-12-25 |
| Ricerca web: Montelupo Fiorentino | aggregatore | 2 | https://oazis.app/it/evento/la-strana-coppia-fi-2027-01-01 (+1 altre pagine) | 2026-12-27 |
| Rinnovabili.it | stampa | 2 | https://www.rinnovabili.it/eventi (+1 altre pagine) | 2026-11-14 |
| scripomarket.com | aggregatore | 2 | https://scripomarket.com/evento/empoli-fumetti-e-dischi-9-10-gennaio-2027-al-palazzo-delle-esposizioni (+1 altre pagine) | 2027-01-01 |
| Ricerca web: Fiesole | aggregatore | 2 | https://teatrodifiesole.it/abbonamento-2026_27 | 2026-12-27 |
| ANSA | stampa | 1 | https://www.ansa.it/sito/notizie/cultura/arte/2026/12/02/a-firenze-una-mostra-racconta-limmagine-di-girolamo-savonarola_76b5b194-2e41-40b5-b5ee-fb22a23fc11f.html | 2026-12-03 |
| Ricerca web: Firenze | aggregatore | 1 | https://anyplans.in/firenze/mystery-in-the-city-firenze-con-delitto | 2026-12-21 |
| Calendario eventi 2026 del Comune di Campi Bisenzio (allegato 1) | ufficiale | 1 | https://campibisenzio.trasparenza-valutazione-merito.it/web/trasparenza/papca-p?p_p_id=jcitygovalbopubblicazioni_WAR_jcitygovalbiportlet&p_p_lifecycle=2&p_p_state=pop_up&p_p_mode=view&p_p_resource_id=downloadAllegato&p_p_cacheability=cacheLevelPage&_jcitygovalbopubblicazioni_WAR_jcitygovalbiportlet_downloadSigned=true&_jcitygovalbopubblicazioni_WAR_jcitygovalbiportlet_id=2607999&_jcitygovalbopubblicazioni_WAR_jcitygovalbiportlet_action=mostraDettaglio&_jcitygovalbopubblicazioni_WAR_jcitygovalbiportlet_fromAction=recuperaDettaglio | 2026-11-04 |
| Clover Danze Irlandesi | organizzatore | 1 | https://cloverdanzeirlandesi.it/eventi/cor-coro-celtico-concerto-natale-chianti-2026 | 2026-12-03 |
| Comune di Montelupo Fiorentino | ufficiale | 1 | https://www.comune.montelupo-fiorentino.fi.it/vivere-il-comune/eventi/mondi-complicati-presentazione-del-libro-lillusione-del-nucleare-e-la-rivoluzione-delle-rinnovabili | 2026-11-21 |
| Comune di Scandicci | ufficiale | 1 | https://www.comune.scandicci.fi.it/vivere-il-comune/eventi/seduta-del-consiglio-comunale-4 | 2026-11-23 |
| Corriere Empolese | stampa | 1 | https://corriereempolese.it/inaugurati-gli-eventi-di-empoli-citta-del-natale | 2026-12-19 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.co.uk/e/80s-90s-over-30s-daytime-clubbing-florence-tickets-2003451666867 | 2026-12-22 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.nl/e/scotch-college-academy-strings-in-concert-ponte-stefano-florence-tickets-2003763877698 | 2026-12-22 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/06/aurora-tamigio-presenta-otto-ragazze-in-libreria-florida-a-firenze | 2026-11-16 |
| Ricerca web: Sesto Fiorentino | aggregatore | 1 | https://fiorentino24.it/eventi/natale-a-sesto-fiorentino-mercatini-e-incontri-con-scrittori-fino-al-6-gennaio | 2027-01-01 |
| Ricerca web: Castelfiorentino | aggregatore | 1 | https://www.gonews.it/2026/12/21/casa-romantika-a-castelfiorentino-uno-spettacolo-con-un-clown-e-una-storia-damore-da-inventare | 2026-12-25 |
| Montelupo Eventi - Cèramica 2026 | organizzatore | 1 | https://montelupoeventi.it/ceramica-2026 | 2026-11-05 |
| Fondazione Palazzo Strozzi | ufficiale | 1 | https://www.palazzostrozzi.org/mostre-future | 2026-11-03 |
| Quotidiano Nazionale | stampa | 1 | https://www.quotidiano.net/eventi/agrofutura/tappa-a-firenze-f8090r3u | 2026-11-26 |
| Ricerca web: Scandicci | aggregatore | 1 | https://www.rockol.it/concerti-firenze-p-7nvdmkqemxk | 2026-12-22 |
| Ricerca web: Scarperia e San Piero | aggregatore | 1 | https://sagramap.com/evento/appenninia-wine-festival-scarperia-e-san-piero | 2026-12-28 |
| Ricerca web: Castelfiorentino | aggregatore | 1 | https://www.teatrocastelfiorentino.it/biglietteria | 2026-12-25 |
| Ricerca web: Firenze | aggregatore | 1 | https://ticket.medrano.it/evento/61721_medrano | 2026-12-21 |
| Ricerca web: Sesto Fiorentino | aggregatore | 1 | https://vintagery.it/mercatini/sesto-antiquaria-sesto-fiorentino | 2027-01-01 |
| VisitCertaldo - News | ufficiale | 1 | https://www.visitcertaldo.com/site/news | 2026-11-04 |

### Livorno (LI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Fondazione Teatro Goldoni | organizzatore | 53 | https://www.goldoniteatro.it/spettacoli (+3 altre pagine) | 2026-12-30 |
| Fondazione Toscana Spettacolo | organizzatore | 32 | https://www.toscanaspettacolo.it/spettacolo/cari-genitori (+9 altre pagine) | 2026-12-30 |
| cheventi.it: Livorno | aggregatore | 30 | https://www.cheventi.it/regioni/toscana/livorno/livorno (+17 altre pagine) | 2027-01-01 |
| Comune di Castagneto Carducci | ufficiale | 17 | https://www.comune.castagneto-carducci.li.it/vivere-il-comune/eventi/evento/le-voci-dei-cantautori (+16 altre pagine) | 2026-12-30 |
| Corriere Livornese | stampa | 9 | https://corrierelivornese.it/livorno/cultura-ed-eventi/livorno-natale-in-piazza-xx-entra-nel-vivo-tutti-gli-appuntamenti-fino-alla-vigilia (+7 altre pagine) | 2026-12-10 |
| Comune di Cecina | ufficiale | 8 | https://www.comune.cecina.livorno.it/area_letturaEvento/181450/pagsistema.html (+7 altre pagine) | 2026-12-04 |
| Comune di Livorno | ufficiale | 8 | https://www.visit-livorno.it/ | 2026-12-29 |
| Maremma News | stampa | 5 | https://maremmanews.it/attualita/2026-12-09/natale-all-isola-d-elba-tra-fiabe-luci-e-atmosfere-d-inverno | 2026-12-12 |
| Comune di Rosignano Marittimo – Salmastro Natale | ufficiale | 4 | https://www.comune.rosignano.livorno.it/Novita/Comunicati/STA-PER-ACCENDERSI-SALMASTRO-NATALE.-FESTIVITA-VISTA-MARE-.-TANTI-EVENTI-DAL-28-NOVEMBRE-AL-10-GENNAIO.-ECCO-UN-PRIMO-ASSAGGIO-DEL-PROGRAMMA-PROMOSSO-DAL-COMUNE | 2026-12-14 |
| Tempo Libero Toscana | aggregatore | 4 | https://www.tempoliberotoscana.it/eventcategory/livorno-grosseto | 2026-11-03 |
| Umanità Nova | stampa | 3 | https://umanitanova.org/events/2026-12-04 | 2026-12-04 |
| Ricerca web: Livorno | aggregatore | 2 | https://www.comune.livorno.it/it/eventi | 2026-12-21 |
| Comune di Piombino | ufficiale | 2 | https://www.comune.piombino.li.it/pagina133703_eventi.html | 2026-12-17 |
| Ricerca web: Portoferraio | aggregatore | 2 | https://www.elbaeventi.it/it/eventi/2027/01/17/sette-a-tebe-20475 (+1 altre pagine) | 2026-12-28 |
| Museo della Città di Livorno - Eventi | ufficiale | 2 | https://www.museodellacittalivorno.it/eventi (+1 altre pagine) | 2026-11-25 |
| Ricerca web: Livorno | aggregatore | 2 | https://toscana.piazzainfesta.it/livorno/otello-di-verdi-al-teatro-goldoni-180235 (+1 altre pagine) | 2026-12-31 |
| Livorno: livornotoday.it, agenda eventi | stampa | 1 | https://www.livornotoday.it/eventi | 2026-12-30 |
| Sagre Toscane | aggregatore | 1 | https://www.sagretoscane.com/sagre/li/campiglia-marittima/festa-d-autunno-campiglia-marittima.html | 2026-11-04 |
| Ricerca web: Livorno | aggregatore | 1 | https://www.thecagetheatre.it/calendario/boborondelli/25-12 | 2026-12-21 |
| Ricerca web: Piombino | aggregatore | 1 | https://www.vivipiombinoelavaldicornia.com/eventi/mercati-settimanali-ed-eventi-periodici | 2027-01-01 |

### Pisa (PI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Pisa | aggregatore | 52 | https://www.cheventi.it/regioni/toscana/pisa/cascina (+38 altre pagine) | 2027-01-01 |
| Boccaccio | organizzatore | 34 | https://www.boccaccio.it/website/eventi.php | 2026-12-13 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| Comune di Pontedera | ufficiale | 32 | https://www.comune.pontedera.pi.it/vivere-il-comune/eventi (+21 altre pagine) | 2026-12-31 |
| Pisa: pisatoday.it, agenda eventi | stampa | 23 | https://www.pisatoday.it/eventi (+1 altre pagine) | 2026-12-31 |
| Borderline Club | organizzatore | 20 | https://www.borderlineclubpisa.it/programma_del_mese.php | 2026-12-08 |
| Exwide | organizzatore | 14 | https://exwide.com/eventi | 2026-12-02 |
| Fondazione Toscana Spettacolo | organizzatore | 14 | https://www.toscanaspettacolo.it/spettacolo/cena-con-sorpresa-2 (+4 altre pagine) | 2026-12-30 |
| Comune di Cascina | ufficiale | 9 | https://www.comune.cascina.pi.it/index.php/it/eventi (+7 altre pagine) | 2026-12-28 |
| Penelope Sexy Disco | organizzatore | 9 | https://www.penelopesexydisco.it/eventi | 2026-12-13 |
| Comune di Pisa - Turismo, Eventi | ufficiale | 8 | https://www.turismo.pisa.it/eventi/index.html (+1 altre pagine) | 2026-12-21 |
| Comune di Volterra | ufficiale | 7 | https://www.comune.volterra.pi.it/vivere-il-comune/eventi/natale-a-volterra-2026 | 2026-12-13 |
| Teatro di Pisa - Teatro Verdi, stagione 2026-2027 | ufficiale | 7 | https://teatrodipisa.it/ | 2026-11-04 |
| Ricerca web: Ponsacco | aggregatore | 6 | https://toscana.piazzainfesta.it/ponsacco (+3 altre pagine) | 2026-12-28 |
| Italia.it | ufficiale | 5 | https://www.italia.it/it/toscana/cosa-fare/evento-ort-concerto-natale | 2026-11-30 |
| Comune di Montopoli in Val d'Arno | ufficiale | 4 | https://www.comune.montopoli.pi.it/eventi/La-memoria-che-resta.html (+3 altre pagine) | 2026-11-25 |
| Comune di San Miniato | ufficiale | 4 | http://comune.san-miniato.pi.it/vivere-il-comune/eventi/cinema-sotto-la-rocca-seconda-edizione (+2 altre pagine) | 2026-12-24 |
| Umanità Nova | stampa | 3 | https://umanitanova.org/events/2026-12-04 | 2026-12-04 |
| Comune di Bientina | ufficiale | 2 | http://www.comune.bientina.pi.it/eventi/Moda-in-Libert-.html (+1 altre pagine) | 2026-11-13 |
| Comune di Calcinaia, notizia sulla mostra | ufficiale | 2 | https://www.comune.calcinaia.pi.it/tipi-di-notizia/notizie (+1 altre pagine) | 2026-11-04 |
| Comune di Santa Croce sull'Arno | ufficiale | 2 | https://comune.santacroce.pi.it/vivere-il-comune/eventi/scandalo (+1 altre pagine) | 2026-12-06 |
| Birrificio agricolo Poggio Rosso | organizzatore | 1 | https://www.birrificioagricolopoggiorosso.it/eventi-e-news | 2026-12-05 |
| Ricerca web: Pisa | aggregatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-pisa-weekend-26-27-dicembre-2026 | 2026-12-21 |
| Comune di Pisa | ufficiale | 1 | https://www.comune.pisa.it/Vivere-il-Comune/Eventi/Pisa-citta-del-Natale-il-programma-degli-eventi | 2026-12-29 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/masterclass-di-recitazione-cinematografica-tickets-2007060588248 | 2026-12-26 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/09/corrado-formigli-presenta-silenzio-stampa-al-natale-libri-per-te-di-peccioli | 2026-12-05 |
| La Nazione | stampa | 1 | https://www.lanazione.it/pisa/cosa-fare/capodanno-pisa-piazza-programma-padre-guilherme-tfu5qpw3 | 2026-12-05 |
| Ricerca web: Pisa | aggregatore | 1 | https://www.muradipisa.it/events/mura-di-pisa-night-experience-16 | 2026-12-21 |
| Opera della Primaziale Pisana | ufficiale | 1 | https://opapisa.it/notizie/tutti-allopera-per-la-giornata-internazionale-dei-diritti-della-persona-con-disabilita | 2026-12-01 |
| Ricerca web: Montopoli in Val d'Arno | aggregatore | 1 | https://www.sagretoscane.com/rassegne/pi/montopoli-in-val-darno/gustopolis.html | 2026-12-29 |
| Ricerca web: Cascina | aggregatore | 1 | https://www.saimicadove.it/toscana/pisa/cascina/teatro/domenica-teatro | 2027-01-01 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/pisabrickart-2027-mattoncini-creazioni-originali-e-collezionismo-alla-leopolda-il-9-e-10-ottobre | 2027-01-01 |
| Ricerca web: Pisa | aggregatore | 1 | https://www.unipi.it/avvisi/il-mare-in-tasca-in-scena-a-ballast-officine-creative | 2026-12-21 |
| Visit Tuscany (portale turistico della Toscana) | ufficiale | 1 | https://www.visittuscany.com/en/events/white-truffle-exhibition-san-miniato | 2026-11-03 |
| Ricerca web: Pisa | aggregatore | 1 | https://xceed.me/it/pisa/event/ariana-xmas-pisa/254573 | 2026-12-21 |

### Arezzo (AR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Fondazione Toscana Spettacolo | organizzatore | 77 | https://www.toscanaspettacolo.it/spettacolo/cari-genitori (+37 altre pagine) | 2026-12-30 |
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Fondazione Guido d'Arezzo – Stagione di prosa 2026/2027 | organizzatore | 32 | https://www.fondazioneguidodarezzo.com/evento/il-giardino (+31 altre pagine) | 2026-12-31 |
| Comune di Cortona | ufficiale | 29 | https://www.comune.cortona.ar.it/vivere-il-comune/eventi (+26 altre pagine) | 2026-12-30 |
| VisitArezzo | ufficiale | 26 | https://visitarezzo.com/it/eventi-ad-arezzo/varchi-di-natale-2026-a-montevarchi-oltre-un-mese-di-eventi (+9 altre pagine) | 2027-01-01 |
| Arezzo24 | stampa | 16 | https://arezzo24.net/notizie/eventi-e-cultura/natale-a-bibbiena-un-ricco-cartellone-di-30-eventi | 2026-12-08 |
| cheventi.it: Arezzo | aggregatore | 16 | https://www.cheventi.it/regioni/toscana/arezzo/arezzo (+7 altre pagine) | 2026-12-28 |
| Arezzo: arezzonotizie.it, agenda eventi | stampa | 14 | https://www.arezzonotizie.it/eventi (+1 altre pagine) | 2026-12-31 |
| La Nazione | stampa | 14 | https://lanazione.it/arezzo/cosa-fare/il-toscana-gospel-festival-festeggia-trentanni-e-torna-dal-13-dicembre-al-1-gennaio-cncuhpol (+2 altre pagine) | 2026-12-11 |
| Arezzoinforma | stampa | 6 | https://arezzoinforma.it/sansepolcro-si-prepara-a-vivere-un-natale-ricco-di-appuntamenti (+1 altre pagine) | 2026-12-08 |
| Ricerca web: Arezzo | aggregatore | 6 | https://eventiok.it/luoghi/teatro-petrarca (+2 altre pagine) | 2026-12-31 |
| sagrahunters.it | stampa | 6 | https://www.sagrahunters.it/blog/carnevale-2027 | 2026-12-30 |
| Carnevale di Foiano | organizzatore | 5 | https://www.carnevaledifoiano.it/ | 2026-12-30 |
| Italia.it | ufficiale | 5 | https://www.italia.it/it/toscana/cosa-fare/evento-ort-concerto-natale | 2026-11-30 |
| scripomarket.com | aggregatore | 5 | https://scripomarket.com/evento/arezzo-6-7-febbraio-2027 (+4 altre pagine) | 2027-01-01 |
| Ricerca web: Montevarchi | aggregatore | 5 | https://toscana.piazzainfesta.it/montevarchi (+1 altre pagine) | 2026-12-25 |
| Tempo Libero Toscana | aggregatore | 4 | https://www.tempoliberotoscana.it/eventcategory/siena-arezzo | 2026-11-03 |
| Mercatini di Natale Arezzo - Villaggio Tirolese | organizzatore | 3 | https://mercatininatalearezzo.it/villaggio-tirolese | 2026-11-04 |
| Comune di Arezzo - Teatro Petrarca, stagione 2026/2027 | ufficiale | 2 | https://www.comune.arezzo.it/novita/teatro-petrarca-stagione-teatrale-20262027 | 2026-11-04 |
| Comune di Bucine | ufficiale | 2 | https://www.comune.bucine.ar.it/hh/index.php (+1 altre pagine) | 2026-12-29 |
| Comune di Subbiano | ufficiale | 2 | https://comune.subbiano.ar.it/vivere-il-comune/eventi (+1 altre pagine) | 2026-11-25 |
| Ricerca web: Terranuova Bracciolini | aggregatore | 2 | https://retearezzo.it/ (+1 altre pagine) | 2026-12-28 |
| Discover Arezzo – Stagione Teatro Petrarca | aggregatore | 1 | https://www.discoverarezzo.com/eventi/stagione-teatro-petrarca-26-27 | 2026-11-04 |
| Ricerca web: Arezzo | aggregatore | 1 | https://www.follerumba.it/arezzo | 2026-12-31 |
| Ricerca web: Arezzo | aggregatore | 1 | https://sagramap.com/evento/fiera-antiquaria-di-arezzo | 2026-12-31 |
| Venti Lucenti - Schiaccianoci 2026 | organizzatore | 1 | https://www.ventilucenti.it/evento-spettacolo/schiaccianoci-2026-petrarca | 2026-11-04 |

### Siena (SI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Siena – Siena Incanta | ufficiale | 27 | https://www.comune.siena.it/novita/siena-incanta-si-accende-il-natale-siena-eventi-spettacoli-e-mostre-internazionali-le (+1 altre pagine) | 2026-12-03 |
| Teatri di Siena | ufficiale | 20 | https://teatridisiena.it/wp-content/uploads/2026/10/stagione-teatrale-teatri-siena-2026-2027.pdf | 2026-12-31 |
| Fondazione Toscana Spettacolo | organizzatore | 18 | https://www.toscanaspettacolo.it/spettacolo/luomo-la-bestia-e-la-virtu-2 (+4 altre pagine) | 2026-12-30 |
| cheventi.it: Siena | aggregatore | 14 | https://www.cheventi.it/regioni/toscana/siena/poggibonsi (+12 altre pagine) | 2026-12-17 |
| EventiOK | aggregatore | 13 | https://eventiok.it/eventi/micat-in-vertice-chigiana-siena (+2 altre pagine) | 2026-12-31 |
| Comune di Monteriggioni | ufficiale | 12 | https://www.comune.monteriggioni.si.it/it-it/vivere-il-comune/eventi (+9 altre pagine) | 2026-12-30 |
| La Nazione | stampa | 10 | https://lanazione.it/arezzo/cosa-fare/il-toscana-gospel-festival-festeggia-trentanni-e-torna-dal-13-dicembre-al-1-gennaio-cncuhpol | 2026-12-11 |
| Gazzetta di Siena – Colle di Val d'Elsa accende il Natale | stampa | 9 | https://gazzettadisiena.it/colle-di-val-delsa-accende-il-natale-un-mese-di-eventi-mercatini-e-spettacoli | 2026-12-14 |
| Comune di San Gimignano | ufficiale | 7 | https://www.comune.sangimignano.si.it/it/eventi/concerto-di-capodanno (+6 altre pagine) | 2027-01-01 |
| Radio Siena TV | stampa | 7 | https://radiosienatv.it/siena-torna-cercasogni-con-gli-spettacoli-per-bambine-bambini-e-famiglie | 2026-12-31 |
| Italia.it | ufficiale | 6 | https://www.italia.it/it/toscana/cosa-fare/evento-ort-concerto-natale (+1 altre pagine) | 2026-11-30 |
| Il Cittadino Online | stampa | 5 | https://ilcittadinoonline.it/cronaca/provincia/bolle-musica-babbo-natale-e-laboratori-il-natale-di-colle-di-val-delsa-entra-nel-vivo | 2026-12-11 |
| Tempo Libero Toscana | aggregatore | 4 | https://www.tempoliberotoscana.it/eventcategory/siena-arezzo | 2026-11-03 |
| Comune di Asciano | ufficiale | 2 | https://www.comune.asciano.siena.it/eventi/Concegno28novembre2026.html (+1 altre pagine) | 2026-11-13 |
| Feltrinelli Editore | organizzatore | 2 | https://www.feltrinellieditore.it/appuntamenti/2026/10/21/eraldo-affinati-presenta-nella-paludeldel-padre-a-poggibonsi (+1 altre pagine) | 2026-12-29 |
| Siena News | stampa | 2 | https://sienanews.it/toscana/siena/natale-siena-2026-eventi-9-13-dicembre | 2026-12-13 |
| Ricerca web: Montepulciano | aggregatore | 1 | https://centroitaliaevents.it/toscana/pisa/palaia | 2026-12-26 |
| Comune di Poggibonsi | ufficiale | 1 | https://www.comune.poggibonsi.si.it/it/eventi/commemorazione-bombardamenti-poggibonsi | 2026-12-26 |
| Mercatini di Natale e Castello di Babbo Natale (mercatini-natale.com) | aggregatore | 1 | https://mercatini-natale.com/montepulciano-mercatini-natale | 2026-11-05 |
| Natale a Montepulciano (sito ufficiale) | organizzatore | 1 | https://nataleamontepulciano.it/ | 2026-11-05 |
| Ricerca web: Montepulciano | aggregatore | 1 | https://portaleventi.it/evento/natale-a-montepulciano | 2026-12-26 |
| Regione Toscana (guida) | stampa | 1 | https://regionetoscana.org/natale-a-siena-2026 | 2026-12-06 |
| Sagre Toscane | aggregatore | 1 | https://www.sagretoscane.com/rassegne/si/montepulciano/festa-d-autunno-montepulciano.html | 2026-11-05 |

### Grosseto (GR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Fondazione Toscana Spettacolo | organizzatore | 34 | https://www.toscanaspettacolo.it/spettacolo/lattrice (+11 altre pagine) | 2026-12-30 |
| Comune di Follonica | ufficiale | 16 | https://www.comune.follonica.gr.it/Vivere-il-comune/Eventi/Scaramuccia (+15 altre pagine) | 2026-12-29 |
| cheventi.it: Grosseto | aggregatore | 13 | https://www.cheventi.it/regioni/toscana/grosseto/grosseto (+8 altre pagine) | 2027-01-01 |
| Tuttomaremma - Eventi di novembre | aggregatore | 11 | https://www.tuttomaremma.com/eventinovembre.htm | 2026-11-04 |
| Comune di Gavorrano | ufficiale | 8 | https://www.comune.gavorrano.gr.it/eventi/?event_filter=future (+7 altre pagine) | 2026-12-29 |
| Alegria | organizzatore | 7 | https://www.alegriafestesufeste.it/eventi | 2026-12-13 |
| Comune di Monte Argentario | ufficiale | 6 | https://www.comune.monteargentario.gr.it/it-it/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-29 |
| Grosseto Notizie | stampa | 6 | https://grossetonotizie.com/2026/12/04/natale-a-orbetello-tanti-eventi-per-condividere-la-magia-delle-feste-e-il-2026-finisce-con-la-baraonda-dellanno | 2026-12-11 |
| La Nazione | stampa | 6 | https://www.lanazione.it/grosseto/cronaca/natale-luminarie-accese-sinni-pronto-f92f2b58 | 2026-12-05 |
| Comune di Roccastrada | ufficiale | 4 | https://www.comune.roccastrada.gr.it/it-it/vivere-il-comune/eventi (+2 altre pagine) | 2026-12-22 |
| ilgiunco.net | stampa | 4 | https://ilgiunco.net/2026/12/21/carnevaletto-2027-svelati-i-carri-e-le-reginette-della-56esima-edizione-prima-sfilata-il-24-gennaio | 2026-12-30 |
| SagraMap | aggregatore | 4 | https://sagramap.com/evento/carnevale-di-follonica | 2026-12-30 |
| Teatro Fonderia Leopolda - programmazione | organizzatore | 3 | https://leopolda.adarte.18tickets.it/ | 2026-11-05 |
| Monte Argentario - Calendario eventi | aggregatore | 3 | https://www.monteargentario.info/calendario-eventi.htm | 2026-11-05 |
| Orbetello Turismo - calendario eventi | aggregatore | 3 | https://orbetelloturismo.it/events/category/calendario-eventi | 2026-11-06 |
| Parco della Maremma - Parco aperto, gli eventi di novembre | ufficiale | 3 | https://parco-maremma.it/parco-aperto-gli-eventi-di-novembre | 2026-11-04 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-tiziano-la-bella-circolo-arci-khorakhane-grosseto-2004287506887 | 2026-12-26 |
| Fondazione Grosseto Cultura | ufficiale | 1 | https://www.fondazionegrossetocultura.it/index.php/alle-clarisse-una-mostra-fotografica-per-ricordare-lalluvione-di-grosseto-del-1966 | 2026-11-04 |
| Ufficio Turistico di Massa Marittima | ufficiale | 1 | https://www.turismomassamarittima.it/07-08-11-26-29-edizione-di-sapori-dautunno-tatti | 2026-11-04 |
| Ricerca web: Grosseto | aggregatore | 1 | https://www.vieniinmaremma.it/eventi/postumi-natalizi-parco-della-maremma | 2026-12-21 |

### Prato (PO)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Prato | aggregatore | 35 | https://www.cheventi.it/regioni/toscana/prato/prato (+20 altre pagine) | 2026-12-31 |
| Pisa: pisatoday.it, agenda eventi | stampa | 17 | https://www.pisatoday.it/eventi | 2026-12-31 |
| Mondospettacolo | stampa | 13 | https://www.mondospettacolo.com/politeama-pratese-i-prossimi-spettacoli-da-non-perdere | 2026-12-31 |
| Comune di Prato | ufficiale | 11 | https://www.comune.prato.it/it/vivere-il-comune/eventi/pagina4213.html (+2 altre pagine) | 2026-11-26 |
| Corriere Pratese | stampa | 10 | https://corrierepratese.it/prato/cultura-ed-eventi/prato-natale-2026-torna-la-magia-delle-luci-per-le-vie-della-citta-ecco-tutto-il-programma | 2026-12-05 |
| teatro.it | stampa | 5 | https://teatro.it/spettacoli/prato/politeama-pratese/2026-2027/silvio-orlando-il-berretto-a-sonagli (+2 altre pagine) | 2026-12-31 |
| Comune di Prato - Cartellone Eventi | ufficiale | 5 | https://tempolibero.comune.prato.it/ (+1 altre pagine) | 2026-11-04 |
| Fondazione Toscana Spettacolo | organizzatore | 4 | https://www.toscanaspettacolo.it/spettacolo/little-boy (+1 altre pagine) | 2026-12-30 |
| Eventbrite | aggregatore | 3 | https://www.eventbrite.it/e/biglietti-orientabuzzi-as-2027-2028-open-day-2003298621103 (+2 altre pagine) | 2026-12-22 |
| Ricerca web: Montemurlo | aggregatore | 3 | https://www.stranotizie.it/musica-e-giovani-talenti-a-villa-banti-al-via-la-nuova-rassegna-live | 2026-12-25 |
| Politeama Pratese | organizzatore | 2 | https://politeamapratese.it/eventi/dal-cuore-ai-cuori-hugo-ticciati (+1 altre pagine) | 2026-12-31 |
| Ricerca web: Carmignano | aggregatore | 2 | https://toscana.piazzainfesta.it/carmignano (+1 altre pagine) | 2026-12-27 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/alf-comedy-show-con-leo-de-hemingway-prato-tickets-2006639230957 | 2026-12-22 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/12/14/valentina-mira-presenta-tutto-il-furore-a-prato | 2026-12-29 |
| Il Borghista | aggregatore | 1 | https://www.ilborghista.it/events/antica-fiera-di-carmignano-2026-martedi-1-dicembre-pro-loco-carmignano-aps-e-da | 2026-11-04 |
| Ricerca web: Prato | aggregatore | 1 | https://pleasestandup.it/serate/the-kitchen-company-la-cena-dei-cretini-prato-2-gennaio-2027 | 2026-12-30 |
| Ricerca web: Prato | aggregatore | 1 | https://tempolibero2.comune.prato.it/event/96122d10-e32c-11f1-9b97-ef52146f96f3/appointment/10376790-e32e-11f1-8060-6ffc2403e9f5 | 2026-12-21 |
| Visit Pistoia | ufficiale | 1 | https://www.visitpistoia.eu/evento/inaugurazione-anello-dello-scodellino-2026 | 2026-11-11 |

## Umbria

### Perugia (PG)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Stabile dell'Umbria | organizzatore | 148 | https://teatrostabile.umbria.it/calendario (+58 altre pagine) | 2026-12-30 |
| cheventi.it: Perugia | aggregatore | 61 | https://www.cheventi.it/regioni/umbria/perugia/perugia (+40 altre pagine) | 2026-12-22 |
| Comune di Foligno – Natale a Foligno 2026 | ufficiale | 50 | https://comune.foligno.pg.it/natale2026/concerti-e-spettacoli (+4 altre pagine) | 2026-12-22 |
| Comune di Castiglione del Lago | ufficiale | 38 | https://www.comune.castiglione-del-lago.pg.it/it/eventi (+32 altre pagine) | 2027-01-01 |
| Comune di Spoleto | ufficiale | 21 | https://www.comune.spoleto.pg.it/it/news/accade-a-natale-a-spoleto-2026-27-al-via-la-magia-delle-feste (+16 altre pagine) | 2026-12-29 |
| Comune di Perugia | ufficiale | 17 | https://www.comune.perugia.it/evento/bibliotechepg-attivita-settimana-bambini-ragazzi (+9 altre pagine) | 2026-12-27 |
| Comune di Corciano | ufficiale | 16 | https://www.comune.corciano.pg.it/pagina133703_eventi.html (+14 altre pagine) | 2026-12-27 |
| Tuttoggi Umbria | stampa | 16 | https://news-umbria.tuttoggi.info/articolo/1477/gubbio-gia-si-accende-per-natale-tutti-gli-eventi-delle-festivita (+1 altre pagine) | 2026-12-08 |
| Primo Piano Notizie – Natale in città a Città di Castello | stampa | 15 | https://primopianonotizie.it/2026/11/24/citta-di-castello-si-accende-per-natale-luminarie-videomapping-pista-di-ghiaccio-e-oltre-un-mese-di-eventi | 2026-12-14 |
| Umbria Domani | stampa | 15 | https://www.umbriadomani.it/cultura/accade-a-natale-a-spoleto-2026-2027-351708 (+1 altre pagine) | 2026-12-05 |
| Perugia24 | stampa | 13 | https://perugia24.net/news/eventi-programma-natale-corciano-2026-inizia-sabato-12-79553 (+1 altre pagine) | 2026-12-24 |
| Comune di Marsciano - Arte e cultura a novembre | ufficiale | 10 | https://www.comune.marsciano.pg.it/it/news/arte-e-cultura-a-novembre (+1 altre pagine) | 2026-12-25 |
| Perugia Tomorrow (cartellone del Comune di Todi) | stampa | 10 | https://www.perugiatomorrow.it/2026/11/26/todi-un-natale-da-cinema-oltre-60-eventi-dal-5-dicembre-al-6-gennaio | 2026-12-09 |
| Comune di Gubbio - Gubbio è Natale 2026 | ufficiale | 9 | https://www.comune.gubbio.pg.it/en/news/gubbio-e-natale-2026-la-citta-si-accende-di-magia (+1 altre pagine) | 2026-11-14 |
| Piazza in Festa Umbria | aggregatore | 8 | https://umbria.piazzainfesta.it/ (+4 altre pagine) | 2026-12-31 |
| bastia.it (Novembre: un mese di cultura e non solo per Bastia) | stampa | 7 | https://www.bastia.it/novembre-un-mese-di-cultura-e-non-solo-per-bastia (+1 altre pagine) | 2026-12-24 |
| Comune di Gualdo Tadino | ufficiale | 6 | https://comune.gualdo-tadino.pg.it/eventi/3687631/biancospino-music-festival-francesco-creato-musica | 2026-12-02 |
| Ricerca web: Perugia | aggregatore | 6 | https://eventiok.it/luoghi/teatro-brecht (+3 altre pagine) | 2026-12-31 |
| notizie.it Perugia | stampa | 6 | https://perugia.notizie.it/teatro-civico-di-norcia-gli-spettacoli-di-gennaio-e-la-stagione (+2 altre pagine) | 2027-01-01 |
| Umbria24 | stampa | 6 | https://www.umbria24.it/senza-categoria/perugia-si-accende-il-natale-nei-borghi-in-corso-cavour-le-luci-dartista-di-mimmo-paladino (+2 altre pagine) | 2026-12-05 |
| Assisi Eventi | aggregatore | 4 | https://www.assisieventi.it/ | 2026-11-04 |
| Perugia: perugiatoday.it, agenda eventi | stampa | 4 | https://www.perugiatoday.it/eventi | 2026-12-31 |
| Ricerca web: Spoleto | aggregatore | 2 | https://cinemasalapegasus.it/ | 2026-12-22 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.it/e/perugia-misteriosa-demoni-massoni-e-nozze-di-sangue-tickets-2003720843983 (+1 altre pagine) | 2026-12-22 |
| La Nazione | stampa | 2 | https://lanazione.it/umbria/cronaca/uto-ughi-in-concerto-al-8ddedaed (+1 altre pagine) | 2026-12-01 |
| Ricerca web: San Giustino | aggregatore | 2 | https://portaleventi.it/evento/lisola-di-natale-a-san-giustino | 2026-12-29 |
| Terrenostre (comunicato del Comune di Bastia Umbra) | stampa | 2 | https://terrenostre.info/2026/11/natale-2026-bastia-umbra-presentato-villaggio-delle-storie | 2026-12-12 |
| Eventi Assisi | ufficiale | 2 | https://visit-assisi.it/eventi/evento/natale-ad-assisi-2026-presepe-vivente-a-tordandrea (+1 altre pagine) | 2026-12-02 |
| Ricerca web: Città di Castello | aggregatore | 2 | https://xceed.me/it/foligno/event/mrc-bochka-boxing-day/249066 (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Città di Castello | aggregatore | 1 | https://www.aivents.it/it/eventi-per-regione/umbria | 2026-12-22 |
| CAI Gualdo Tadino - Eventi | organizzatore | 1 | https://caigualdotadino.it/?post_type=tribe_events&eventDisplay=list | 2026-11-05 |
| Ricerca web: Foligno | aggregatore | 1 | https://www.cinemaclarici.it/programmazione | 2026-12-22 |
| Eurochocolate (organizzatore) | organizzatore | 1 | https://www.eurochocolate.com/perugia2026 | 2026-11-03 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/orchestra-da-camera-di-perugia-ed-ettore-pagano-violoncello-tickets-2006490502105 | 2026-12-22 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/12/23/eraldo-affinati-presenta-nella-palude-del-padre-a-perugia | 2026-12-29 |
| Lago Trasimeno Consorzio URAT | aggregatore | 1 | https://www.lagotrasimeno.net/it/eventi | 2026-11-04 |
| La Voce del Territorio Umbro | stampa | 1 | https://www.lavocedelterritorio.it/citta-della-pieve-un-mese-di-eventi-per-il-natale | 2026-12-12 |
| Ricerca web: Foligno | aggregatore | 1 | https://www.rarecocktailhouse.com/eventi | 2026-12-22 |
| Ricerca web: Foligno | aggregatore | 1 | https://www.teatrosancarlofoligno.it/spettacoli/il-grande-gioco-delle-fiabe | 2026-12-22 |
| Ricerca web: Castiglione del Lago | aggregatore | 1 | https://travel.thewom.it/italia/umbria/luci-sul-trasimeno-natale.html | 2026-12-25 |
| Umbria Tourism | ufficiale | 1 | https://www.umbriatourism.it/it/w/natale-a-spello-evento | 2026-12-12 |

### Terni (TR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Stabile dell'Umbria | organizzatore | 91 | https://teatrostabile.umbria.it/calendario (+10 altre pagine) | 2026-12-30 |
| Comune di Orvieto – A Natale regalati Orvieto 2026 | ufficiale | 34 | https://comune.orvieto.tr.it/it/news/146710/a-natale-regalati-orvieto-10-sotto-lalbero-il-dono-di-una-citta-tutta-da-vivere (+6 altre pagine) | 2026-12-04 |
| Vivi Terni | ufficiale | 32 | https://turismo.comune.terni.it/eventi (+24 altre pagine) | 2026-12-31 |
| cheventi.it: Terni | aggregatore | 17 | https://www.cheventi.it/regioni/umbria/terni/terni (+15 altre pagine) | 2026-12-31 |
| Terni: ternitoday.it, agenda eventi | stampa | 16 | https://www.ternitoday.it/eventi (+2 altre pagine) | 2026-12-31 |
| OrvietoSì | stampa | 11 | https://orvietosi.it/2026/12/natale-a-san-venanzo-2026-proseguono-gli-eventi-delle-feste (+3 altre pagine) | 2026-12-12 |
| Umbria24 | stampa | 7 | https://www.umbria24.it/attualita/stella-di-miranda-luci-presepi-musica-ed-eventi-terni-accende-il-natale-dall8-dicembre (+2 altre pagine) | 2026-12-30 |
| Ricerca web: Terni | aggregatore | 5 | https://eventiok.it/luoghi/palaterni (+3 altre pagine) | 2026-12-31 |
| Piazza in Festa Umbria | aggregatore | 2 | https://umbria.piazzainfesta.it/eventi/sagre (+1 altre pagine) | 2026-12-31 |
| Bpage | aggregatore | 1 | https://bpage.it/maratona-san-valentino-terni | 2026-12-30 |
| cittando.com | stampa | 1 | https://www.cittando.com/it/italia/umbria/terni/cose-da-fare-a-terni/cioccolentino-2027 | 2026-12-30 |
| Feltrinelli Editore - appuntamenti | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/10/16/le-disavventure-della-verita-incontro-con-umberto-galimberti-a-orvieto | 2026-11-06 |
| San Valentino Terni | aggregatore | 1 | https://sanvalentino.terni.it/evento/cioccolentino-2027-terni | 2026-12-30 |
| Terni in Rete | stampa | 1 | https://terninrete.it/notizie-di-terni-umbrialibri-approda-a-terni-dal-20-al-22-novembre-il-programma | 2026-11-14 |
| Ticket Italia | aggregatore | 1 | https://ticketitalia.com/a-christmas-carol-teatro-manini-narni-16-dicembre-2026 | 2026-12-03 |

## Marche

### Pesaro e Urbino (PU)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| AMAT Marche | organizzatore | 113 | https://www.amatmarche.net/teatroltre-2027 (+17 altre pagine) | 2026-12-31 |
| Comune di Pesaro | ufficiale | 80 | https://www.comune.pesaro.pu.it/novita-in-comune/eventi (+9 altre pagine) | 2027-01-02 |
| cheventi.it: Pesaro | aggregatore | 23 | https://www.cheventi.it/regioni/marche/pesaro-e-urbino/pesaro (+20 altre pagine) | 2026-12-30 |
| marchespettacolo.com | aggregatore | 21 | https://marchespettacolo.com/events/prometeo-2 (+20 altre pagine) | 2026-12-31 |
| Programma 61a Fiera del Tartufo Bianco di Acqualagna | organizzatore | 15 | https://acqualagna.com/programma | 2026-11-15 |
| Amarche | aggregatore | 11 | https://amarche.it/eventi-marche | 2026-11-22 |
| ANSA | stampa | 9 | https://www.ansa.it/marche/notizie/2026/12/02/eventi-e-attrazioni-a-pesaro-per-natale-sabato-laccensione-dellalbero_db2133e1-82f5-422d-a86c-bfd705a6fd0f.html | 2026-12-06 |
| Ricerca web: Pesaro | aggregatore | 8 | https://eventiok.it/luoghi/vitrifrigo-arena (+4 altre pagine) | 2026-12-31 |
| Let's Marche, turismo Regione Marche | ufficiale | 8 | https://letsmarche.it/eventi (+2 altre pagine) | 2026-12-31 |
| Vivere Pesaro (UNPLI Pesaro Urbino) | stampa | 7 | https://www.viverepesaro.it/2026/12/10/mercatini-candele-e-borghi-da-fiaba-tutti-gli-appuntamenti-del-weekend-natalizio/227851 | 2026-12-13 |
| Il Resto del Carlino | stampa | 5 | https://www.ilrestodelcarlino.it/pesaro/cronaca/urbino-diventa-magica-per-il-71808aa9 (+3 altre pagine) | 2026-12-21 |
| Carnevale di Fano | organizzatore | 3 | https://www.carnevaledifano.com/carnevale-di-fano-2027-svelato-il-nuovo-manifesto-biglietti-a-prezzi-speciali-per-chi-li-acquista-entro-il-31-dicembre | 2026-12-30 |
| radiofano.com | stampa | 3 | https://radiofano.com/carnevale-di-fano-2027 | 2026-12-30 |
| Comune di Urbino | ufficiale | 2 | https://www.comune.urbino.pu.it/vivere-il-comune/eventi/e/spettacolo-teatrale/stagione-teatrale-2026-2027-55?cHash=d7f48b5da40605a444ff5c98bf2ff7c1 (+1 altre pagine) | 2026-11-10 |
| Ricerca web: Fano | aggregatore | 2 | https://marcheaccese.com/evento-10097 (+1 altre pagine) | 2026-12-22 |
| Teatri di Pesaro - prosa 2026.27 | organizzatore | 2 | https://www.teatridipesaro.it/categoria/prosa2026-27 | 2026-11-04 |
| Ricerca web: Pesaro | aggregatore | 1 | https://www.clubber.agency/eventi/omaggio-a-morricone-concerto-pesaro-e-urbino-2026-12-26 | 2026-12-21 |
| Codice Italia | aggregatore | 1 | https://codiceitalia.com/castello-di-natale-gradara-2026 | 2026-12-12 |
| Comune di Cagli | ufficiale | 1 | https://comune.cagli.ps.it/vivere-il-comune | 2026-11-13 |
| Comune di Fermignano | ufficiale | 1 | https://comune.fermignano.pu.it/eventi/3688700/natale-vivere-fermignano-2026 | 2026-12-07 |
| Ricerca web: Fano | aggregatore | 1 | https://faneventi.it/eventi | 2026-12-22 |
| Il Borghista, scheda evento | aggregatore | 1 | https://www.ilborghista.it/events/mercatino-di-natale-2026-12-mercatino-di-natale-2026-metauro-eventi-o-d-v-pro-loco-di-serrungarina | 2026-11-04 |
| Ricerca web: Fano | aggregatore | 1 | https://nellemarche.info/evento/il-diavolo-lacqua-santa-2 | 2026-12-22 |

### Ancona (AN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Ancona | ufficiale | 187 | https://comune.ancona.it/it/news/una-ricca-offerta-culturale-per-le-festivita-natalizie (+133 altre pagine) | 2027-01-01 |
| AMAT Marche | organizzatore | 84 | https://www.amatmarche.net/teatroltre-2027 (+10 altre pagine) | 2027-01-01 |
| marchespettacolo.com | aggregatore | 74 | https://marchespettacolo.com/events/nido (+73 altre pagine) | 2026-12-31 |
| cheventi.it: Ancona | aggregatore | 56 | https://www.cheventi.it/regioni/marche/ancona/ancona (+36 altre pagine) | 2027-01-01 |
| Comune di Fabriano | ufficiale | 33 | https://comune.fabriano.an.it/vivere-il-comune/eventi/carmen (+32 altre pagine) | 2026-12-29 |
| Marche Teatro - Stagione 2026-27 di Ancona Prosa-Danza | organizzatore | 32 | https://www.marcheteatro.it/stagione-2026-27-di-ancona-prosa-danza (+27 altre pagine) | 2026-12-30 |
| Comune di Castelfidardo | ufficiale | 28 | https://www.comune.castelfidardo.an.it/it/eventi (+24 altre pagine) | 2026-12-26 |
| Umanità Nova | stampa | 19 | https://umanitanova.org/events (+1 altre pagine) | 2026-12-10 |
| Comune di Filottrano | ufficiale | 13 | https://www.comune.filottrano.an.it/it/eventi/natale-a-filottrano-eventi-1-gennaio (+12 altre pagine) | 2026-12-27 |
| Amarche | aggregatore | 11 | https://amarche.it/eventi-marche | 2026-11-22 |
| Ancona: anconatoday.it, agenda eventi | stampa | 10 | https://www.anconatoday.it/eventi | 2026-12-31 |
| Ricerca web: Loreto | aggregatore | 9 | https://eventiok.it/eventi/stagione-teatro-comunale-loreto (+3 altre pagine) | 2027-01-01 |
| Senigallia Notizie | stampa | 9 | https://www.senigallianotizie.it/1327676671/gli-eventi-culturali-delle-festivita-a-senigallia | 2026-12-04 |
| Comune di Falconara Marittima | ufficiale | 7 | https://www.comune.falconara-marittima.an.it/area_letturaEvento/181548/pagsistema.html (+6 altre pagine) | 2026-12-05 |
| Let's Marche, turismo Regione Marche | ufficiale | 7 | https://letsmarche.it/eventi (+1 altre pagine) | 2026-12-31 |
| Fondazione Pergolesi Spontini - Calendario | organizzatore | 6 | https://www.fondazionepergolesispontini.com/calendario | 2026-11-05 |
| Il Resto del Carlino | stampa | 6 | https://www.ilrestodelcarlino.it/cosa-fare (+1 altre pagine) | 2026-12-01 |
| Non solo eventi Marche | aggregatore | 5 | https://www.nonsoloeventimarche.it/eventi-per-provincia.php?id=ancona&page=5 | 2026-11-04 |
| Teatro La Nuova Fenice - stagione 2026/27 | organizzatore | 5 | https://teatrolanuovafeniceosimo.it/stagione-26-27 | 2026-11-06 |
| Comune di Senigallia | ufficiale | 4 | https://www.comune.senigallia.an.it/tipi_evento/spettacolo-teatrale (+2 altre pagine) | 2026-11-28 |
| Ricerca web: Chiaravalle | aggregatore | 2 | https://centroitaliaevents.it/marche/ancona/chiaravalle/tag/Teatro (+1 altre pagine) | 2026-12-26 |
| Vivere Marche, comunicato del Sistema Regionale del Barocco Musicale | stampa | 2 | https://vivere.me/hhGS-k (+1 altre pagine) | 2026-12-02 |
| Ricerca web: Ancona | aggregatore | 1 | https://www.aivents.it/it/eventi/ancona/it-was-all-a-dream/6b21d6d148ab6585011bc244 | 2026-12-21 |
| notizie.it Ancona | stampa | 1 | https://ancona.notizie.it/eventi | 2026-12-29 |
| ANSA | stampa | 1 | https://www.ansa.it/marche/notizie/2026/11/26/jazz-allopera-la-lirica-incontra-il-jazz-in-un-concerto-ad-ancona_df943748-2e68-4c67-bd92-36c643ecdb1b.html | 2026-11-27 |
| Ricerca web: Fabriano | aggregatore | 1 | https://www.ciaotickets.com/it/biglietti/xmas-night-guest-boro-fabriano-an | 2026-12-23 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-liceo-galilei-ancona-17-gennaio-2004836642366 | 2026-12-26 |
| Ricerca web: Osimo | aggregatore | 1 | https://www.findglocal.com/IT/Osimo/342382669247817/Osimo-Turismo | 2027-01-01 |
| Ricerca web: Falconara Marittima | aggregatore | 1 | https://fuoriporta.app/feste/natale-al-parco-falconara-marittima-2026 | 2026-12-23 |
| Il Borghista - Falò D'Autunno 2026 | aggregatore | 1 | https://www.ilborghista.it/events/falo-dautunno-2026-pro-loco-chiaravallese | 2026-11-04 |
| Ricerca web: Jesi | aggregatore | 1 | https://marcheaccese.com/evento-9643 | 2026-12-22 |
| Ricerca web: Ancona | aggregatore | 1 | https://nellemarche.info/evento/il-mondo-delle-fiabe-special-christmas | 2026-12-21 |
| Ricerca web: Jesi | aggregatore | 1 | https://www.rockol.it/concerti-ancona-p-0jqrbmwkez7 | 2026-12-22 |
| Comune di Ancona (comunicato su Vivere Ancona) | ufficiale | 1 | https://www.vivereancona.it/2026/11/24/ancona-che-brilla-2026-sabato-28-novembre-si-accende-il-natale-dalla-nuova-piazza-della-repubblica/216075 | 2026-11-24 |

### Macerata (MC)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| AMAT Marche | organizzatore | 55 | https://www.amatmarche.net/recanati-2026-2027 (+8 altre pagine) | 2026-12-31 |
| il Resto del Carlino | stampa | 42 | https://ilrestodelcarlino.it/macerata/cronaca/dai-mercatini-ai-concerti-ecco-30561550 (+4 altre pagine) | 2026-12-14 |
| cheventi.it: Macerata | aggregatore | 32 | https://www.cheventi.it/regioni/marche/macerata/macerata (+24 altre pagine) | 2026-12-24 |
| Comune di Macerata | ufficiale | 22 | https://www.comune.macerata.it/vivere-il-comune/eventi (+12 altre pagine) | 2026-12-20 |
| Amarche | aggregatore | 12 | https://amarche.it/eventi-marche (+1 altre pagine) | 2027-01-01 |
| Ancona: anconatoday.it, agenda eventi | stampa | 10 | https://www.anconatoday.it/eventi | 2026-12-31 |
| Comune di Morrovalle | ufficiale | 9 | https://www.comune.morrovalle.mc.it/vivere-il-comune/eventi/morrovalle-in-bianco-e-nero-tre-giorni-di-teatro-voci-e-letture-per-raccontare-il-borgo (+4 altre pagine) | 2026-12-15 |
| Cronache Maceratesi – Un Natale da vivere a Potenza Picena | stampa | 9 | https://cronachemaceratesi.it/2026/12/02/un-natale-tra-blogger-e-tradizione-costruito-insieme-alle-associazioni/2132694 (+2 altre pagine) | 2026-12-14 |
| marchespettacolo.com | aggregatore | 9 | https://marchespettacolo.com/events/autoritratto-4 (+8 altre pagine) | 2026-12-31 |
| Comune di Camerino | ufficiale | 8 | https://www.comune.camerino.mc.it/vivere-il-comune/eventi/concerto-gospel (+7 altre pagine) | 2026-12-24 |
| Comune di Porto Recanati | ufficiale | 8 | https://www.comune.porto-recanati.mc.it/argomento/turismo (+7 altre pagine) | 2026-12-29 |
| Let's Marche, turismo Regione Marche | ufficiale | 8 | https://letsmarche.it/eventi (+2 altre pagine) | 2026-12-31 |
| Comune di Cingoli | ufficiale | 4 | https://www.comune.cingoli.mc.it/vivere-il-comune/eventi/salviamo-il-natale (+3 altre pagine) | 2026-12-24 |
| Comune di Matelica - Eventi | ufficiale | 4 | https://www.comune.matelica.mc.it/vivere_il_comune/eventi/evento_121.html (+3 altre pagine) | 2026-11-05 |
| Ricerca web: Macerata | aggregatore | 4 | https://eventiok.it/luoghi/teatro-velluti (+3 altre pagine) | 2027-01-01 |
| Comune di Recanati - Teatro Persiani, stagione 2026/27 | ufficiale | 3 | https://www.comune.recanati.mc.it/it/news/il-teatro-persiani-presenta-la-stagione-2026-27 | 2026-11-04 |
| Ricerca web: Porto Recanati | aggregatore | 3 | https://www.rivieradelconero.info/it/eventi | 2026-12-29 |
| Ricerca web: Cingoli | aggregatore | 2 | https://centroitaliaevents.it/marche/macerata/cingoli | 2026-12-29 |
| Comune di Montecassiano | ufficiale | 2 | https://www.comune.montecassiano.mc.it/vivere-il-comune/eventi/p-u-g-incontro-con-la-cittadinanza (+1 altre pagine) | 2026-12-29 |
| Comune di Pollenza | ufficiale | 2 | https://www.comune.pollenza.mc.it/vivere-il-comune/eventi/mani-amiche-2 (+1 altre pagine) | 2026-12-30 |
| Ricerca web: Civitanova Marche | aggregatore | 2 | https://marcheaccese.com/evento-9984 (+1 altre pagine) | 2026-12-22 |
| Non solo eventi Marche - Civitanova all'Opera | aggregatore | 2 | https://www.nonsoloeventimarche.it/eventi-per-provincia.php?id=macerata (+1 altre pagine) | 2026-11-05 |
| Ricerca web: San Severino Marche | aggregatore | 1 | https://agenparl.eu/2026/12/22/ufficio-stampacomune-sanseverinomarche-mc-it-com-stampa-n-873-giardino-di-luce-e-natale-2026-gli-appuntamenti-clou-delle-festivita-fino-a-lunedi-28-dicembre-foto | 2026-12-27 |
| Ricerca web: Civitanova Marche | aggregatore | 1 | https://angelipierre.it/eventi/ritmi-aspettando-capodanno-al-ristorante-anastasia-di-civitanova | 2026-12-22 |
| Ricerca web: Civitanova Marche | aggregatore | 1 | https://www.clubber.agency/eventi/discoextravaganza-macerata-2026-12-25 | 2026-12-22 |
| Comune di Civitanova Marche | ufficiale | 1 | https://www.comune.civitanova.mc.it/vivere-il-comune/eventi/festa-di-capodanno-civitanova-marche-31-dicembre-2026 | 2026-12-30 |
| Comune di Corridonia | ufficiale | 1 | https://www.comune.corridonia.mc.it/vivere-il-comune/eventi/rassegna-presepi-2026 | 2026-12-05 |
| Comune di Monte San Giusto | ufficiale | 1 | https://www.comune.montesangiusto.mc.it/vivere-il-comune/eventi/inaugurazione-mostra-presepi-artistici | 2026-12-05 |
| Comune di Treia | ufficiale | 1 | https://www.comune.treia.mc.it/vivere-il-comune/eventi/fierucola-delle-eccellenze-bioregionali-2 | 2026-12-06 |
| Corriere Adriatico | stampa | 1 | https://www.corriereadriatico.it/macerata/luminarie_feste_pista_di_ghiaccio_macerata_presenta_natale_capodanno_miss_epifania-9902934.html | 2026-11-24 |
| Ricerca web: Morrovalle | aggregatore | 1 | https://www.eventiesagre.it/cerca/cat/sez/mesi/Marche/MC/Morrovalle/rilib | 2026-12-30 |
| Ricerca web: Matelica | aggregatore | 1 | https://www.marcheinfesta.it/evento/50887/indossa-il-tempo.html | 2026-12-30 |
| Ricerca web: Corridonia | aggregatore | 1 | https://www.marchenews24.it/teatro-luigi-lanzi-corridonia-favolonia-140116.html | 2026-12-26 |

### Ascoli Piceno (AP)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| AMAT Marche | organizzatore | 58 | https://www.amatmarche.net/teatroltre-2027 (+6 altre pagine) | 2027-01-01 |
| cheventi.it: San Benedetto del Tronto | aggregatore | 44 | https://www.cheventi.it/regioni/marche/ascoli-piceno/san-benedetto-del-tronto (+25 altre pagine) | 2026-12-31 |
| Comune di Grottammare | ufficiale | 33 | https://www.comune.grottammare.ap.it/vivere-il-comune/eventi/segni-mollica (+32 altre pagine) | 2026-12-26 |
| Amarche | aggregatore | 14 | https://amarche.it/eventi-marche (+2 altre pagine) | 2027-01-01 |
| Comune di Monteprandone | ufficiale | 10 | https://comune.monteprandone.ap.it/eventi/3672700/via-incontri-letterari-auser-2026-2027 (+7 altre pagine) | 2027-01-01 |
| Piceno News 24 | stampa | 10 | https://picenonews24.it/san-benedetto-natale-tra-grandi-concerti-pista-di-ghiaccio-bosco-incantato-e-spettacoli-laser | 2026-12-13 |
| marchespettacolo.com | aggregatore | 9 | https://marchespettacolo.com/events/lospite (+8 altre pagine) | 2026-12-31 |
| Comune di Offida | ufficiale | 8 | https://www.comune.offida.ap.it/it/eventi/pista-di-pattinaggio (+7 altre pagine) | 2026-12-26 |
| Comune di Ascoli Piceno – Calendario eventi | ufficiale | 6 | https://www.comune.ap.it/flex/cm/pages/ServeBLOB.php/L/IT/IDPagina/151/UT/systemPrint | 2026-11-04 |
| Ricerca web: Ascoli Piceno | aggregatore | 4 | https://marche.piazzainfesta.it/ascoli-piceno | 2026-12-22 |
| Ricerca web: San Benedetto del Tronto | aggregatore | 3 | https://marcheaccese.com/evento-9465 (+2 altre pagine) | 2026-12-22 |
| Ricerca web: San Benedetto del Tronto | aggregatore | 2 | https://eventiok.it/eventi/sbt-christmas-holidays | 2027-01-01 |
| Ricerca web: Ascoli Piceno | aggregatore | 2 | https://www.eventivicino.it/mappa/marche/ap | 2026-12-22 |
| agriturismo-marche.it | stampa | 1 | https://agriturismo-marche.it/evento/carnevale-storico-di-offida-2027-bov-fint-e-vlurd | 2026-12-30 |
| Ricerca web: San Benedetto del Tronto | aggregatore | 1 | https://allevents.in/san-benedetto-del-tronto/this-weekend | 2027-01-01 |
| Ricerca web: Ascoli Piceno | aggregatore | 1 | https://www.ansa.it/marche/notizie/2026/12/21/ad-ascoli-piceno-il-concerto-di-natale-del-jericho-gospel-choir_28b795c2-abf3-45ef-8752-92dcb15ddefe.html | 2026-12-22 |
| Non solo eventi Marche | aggregatore | 1 | https://www.nonsoloeventimarche.it/eventi-per-provincia.php?id=ascoli-piceno | 2026-11-03 |
| Sagrahunters | aggregatore | 1 | https://www.sagrahunters.it/sagre/carnevale-storico-di-offida-2027 | 2026-12-30 |
| Ricerca web: San Benedetto del Tronto | aggregatore | 1 | https://www.ticketone.it/venue/palariviera-15439 | 2026-12-22 |
| Ricerca web: San Benedetto del Tronto | aggregatore | 1 | https://turismo.comunesbt.it/evento/laser-show | 2026-12-22 |
| Vivere San Benedetto (comunicato del Comune) | ufficiale | 1 | https://viveresanbenedetto.it/2026/12/01/grottammare-natale-a-teatro-riparte-con-la-regina-delle-nevi-domenica-6-dicembre-il-primo-spettacolo/221729 | 2026-12-02 |

### Fermo (FM)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Visit Fermo - Stagione teatrale 2026/27 | ufficiale | 82 | https://www.visitfermo.it/it/stagione-teatrale-2026-27 (+71 altre pagine) | 2026-12-31 |
| AMAT Marche | organizzatore | 36 | https://www.amatmarche.net/fermo-2026-27 (+4 altre pagine) | 2026-12-31 |
| Comune di Sant'Elpidio a Mare | ufficiale | 23 | https://comune.santelpidioamare.fm.it/notizie/3685821/nuovo-natale-cartellone-festivita-2026-2027 | 2026-12-08 |
| Amarche | aggregatore | 11 | https://amarche.it/eventi-marche | 2026-11-22 |
| cheventi.it: Fermo | aggregatore | 6 | https://www.cheventi.it/regioni/marche/fermo/fermo (+4 altre pagine) | 2026-12-17 |
| marchespettacolo.com | aggregatore | 6 | https://marchespettacolo.com/events/malinconico (+5 altre pagine) | 2026-12-31 |
| Corriere Adriatico | stampa | 4 | https://corriereadriatico.it/fermo/porto_sant_elpidio_festivita_comune_110mila_euro_varato_cartellone_93_eventi-9919104.html | 2026-12-08 |
| Ricerca web: Porto San Giorgio | aggregatore | 1 | https://www.ciaotickets.com/it/biglietti/nel-casino | 2026-12-25 |
| Turismo Marche (Regione Marche) | ufficiale | 1 | https://letsmarche.it/-/diamanti-a-tavola-festival-del-tartufo-bianco-pregiato-di-amandola-2026 | 2026-11-03 |
| Non solo eventi Marche - Stagione concertistica Amici della Musica | aggregatore | 1 | https://www.nonsoloeventimarche.it/dettaglio.php?id=stagione-concertistica-amici-della-musica---montegranaro | 2026-11-05 |
| Ricerca web: Porto San Giorgio | aggregatore | 1 | https://portaleventi.it/evento/natale-a-porto-san-giorgio-il-paese-dei-balocchi | 2026-12-25 |

## Lazio

### Viterbo (VT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Tuscia in Jazz for SLA | organizzatore | 27 | https://tusciainjazzforsla.it/tuscia-gospel-festival (+9 altre pagine) | 2026-12-30 |
| Viterbo Today | stampa | 23 | https://www.viterbotoday.it/eventi/natale-nel-borgo-programma-ronciglione-8-dicembre-2026-6-gennaio-2027.html (+4 altre pagine) | 2026-12-31 |
| cheventi.it: Viterbo | aggregatore | 13 | https://www.cheventi.it/regioni/lazio/viterbo/viterbo (+12 altre pagine) | 2026-12-30 |
| CHIARA! Magazine | stampa | 13 | https://chiaramagazine.it/articoli/cosa-fare-viterbo-6-gennaio-2027 (+1 altre pagine) | 2026-12-30 |
| NewTuscia | stampa | 13 | https://www.newtuscia.it/2026/12/10/orte-sabato-12-e-domenica-13-dicembre-arriva-xmas-on-the-rock (+3 altre pagine) | 2026-12-12 |
| Il Quotidiano del Lazio | stampa | 10 | https://www.ilquotidianodellazio.it/weekend-lazio-21-22-novembre-2026-sagre-mercatini-eventi.html | 2026-11-20 |
| Tusciaweb | stampa | 8 | https://tusciaweb.eu/2026/11/presepi-musica-unilluminazione-record-al-via-7-dicembre-la-luce-del-natale (+3 altre pagine) | 2026-12-30 |
| Carnevale di Ronciglione | organizzatore | 5 | https://www.carnevaledironciglione.org/it/programma-2026_26 | 2026-12-31 |
| EventiOK | aggregatore | 5 | https://eventiok.it/eventi/sogno-di-natale-ronciglione | 2026-12-11 |
| TusciaUp | stampa | 5 | https://www.tusciaup.com/la-magia-del-natale-a-caprarola-la-cultura-accende-le-feste-con-un-mese-di-spettacoli-fino-allepifania/390988 | 2026-12-13 |
| Civitafestival - Genesis Duo Project | organizzatore | 4 | https://www.civitafestival.it/sudditi-digitali (+3 altre pagine) | 2026-11-04 |
| Teatro dell'Unione di Viterbo | organizzatore | 4 | https://www.teatrounioneviterbo.it/la-stagione (+2 altre pagine) | 2026-11-04 |
| VisitLazio | ufficiale | 4 | https://www.visitlazio.com/eventi-lazio/aspettando-il-natale-a-tarquinia (+1 altre pagine) | 2026-12-30 |
| Viterbo Christmas Village | organizzatore | 3 | https://www.viterbochristmas.it/ (+1 altre pagine) | 2026-12-30 |
| Comune di Capranica | ufficiale | 2 | https://comune.capranica.vt.it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-30 |
| Comune di Viterbo | ufficiale | 2 | https://comune.viterbo.it/il-natale-a-viterbo-2026-2027 (+1 altre pagine) | 2026-12-06 |
| Sagre Lazio | aggregatore | 2 | https://www.sagrelazio.it/evento/nepi-citta-del-natale-2026 | 2026-12-11 |
| Ricerca web: Viterbo | aggregatore | 2 | https://xceed.me/it/viterbo/event/santa-house-sab-26-dic/257386 (+1 altre pagine) | 2026-12-22 |
| comune.ronciglione.vt.it | stampa | 1 | https://comune.ronciglione.vt.it/eventi/3690098/natale-borgo | 2026-12-30 |
| Ricerca web: Vetralla | aggregatore | 1 | https://eventi-italiani.it/eventi/eventi-vari/natale-vetrallese-a-vetralla-2026 | 2026-12-27 |
| fuoriporta.org | stampa | 1 | https://fuoriporta.org/eventi/soriano-nel-cimino-vt-il-natale-ha-un-castello-tutto-per-se-8-dic-6-gen | 2026-12-30 |
| lazioeventi.com | stampa | 1 | https://lazioeventi.com/eventi/sutri-il-regno-del-natale | 2026-12-30 |
| rivt.camcom.it | stampa | 1 | https://www.rivt.camcom.it/files/programma-viterbo-_12213.pdf | 2026-12-30 |
| sagr.it | aggregatore | 1 | https://sagr.it/lazio/tuscia-e-viterbo/eventi/natale-2026-pinocchio-nel-paese-delle-meraviglie | 2026-12-08 |

### Rieti (RI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Rieti | aggregatore | 24 | https://www.cheventi.it/regioni/lazio/rieti/rieti (+13 altre pagine) | 2026-12-29 |
| EventiOK | aggregatore | 16 | https://eventiok.it/eventi/natale-magliano-sabina (+2 altre pagine) | 2026-12-31 |
| CHIARA! Magazine | stampa | 12 | https://chiaramagazine.it/articoli/cosa-fare-rieti-6-gennaio-2027 (+3 altre pagine) | 2027-01-01 |
| Il Quotidiano del Lazio | stampa | 10 | https://www.ilquotidianodellazio.it/weekend-lazio-21-22-novembre-2026-sagre-mercatini-eventi.html | 2026-11-20 |
| e-borghi – Natale a Leonessa 2026 | aggregatore | 8 | https://e-borghi.com/eventi/leonessa/natale-a-leonessa-2026 | 2026-12-13 |
| VisitLazio | ufficiale | 8 | https://visitlazio.com/eventi-lazio/il-paese-di-babbo-natale-a-collalto-sabino-2 (+3 altre pagine) | 2026-12-30 |
| Format Rieti | stampa | 7 | https://www.formatrieti.it/2026/12/05/rieti-si-prepara-al-natale-2026-luminarie-musica-appuntamenti-fino-allepifania-capodanno-con-i-dik-dik (+1 altre pagine) | 2026-12-22 |
| Lazio Eventi | aggregatore | 5 | https://lazioeventi.com/eventi/natale-a-poggio-moiano | 2026-12-11 |
| AmeVe Blog (da Rieti Life) | stampa | 4 | https://ameve.eu/teatro-itinerante-in-sabina-5-borghi-diventano-palcoscenico | 2026-12-08 |
| Festorum | aggregatore | 4 | https://festorum.it/evento/natale-a-leonessa-2026 | 2026-12-08 |
| Il Messaggero (contenuto del Comune di Greccio) | stampa | 2 | https://ilmessaggero.it/partner/news/greccio_il_borgo_del_primo_presepe_si_prepara_al_natale_dal_28_novembre_la_mostra_mercato-9892986.html | 2026-11-23 |
| Reate Festival (Fondazione Flavio Vespasiano) | organizzatore | 2 | https://www.reatefestival.it/ultima-edizione.html | 2026-11-04 |
| Associazione Pro Canneto | organizzatore | 1 | https://cannetosabino.it/event/29a-festa-dellolio-nuovo | 2026-11-04 |
| Comune di Cittaducale | ufficiale | 1 | https://www.comune.cittaducale.ri.it/area_letturaEvento/181499/pagsistema.html | 2026-12-04 |
| Comune di Rieti | ufficiale | 1 | https://comune.rieti.it/novita/reate-festival-presentata-ledizione-2026 | 2026-11-04 |
| Go Sabina | aggregatore | 1 | https://www.gosabina.com/eventi/concerti/concerto-gospel-a-scandriglia/12962 | 2026-12-12 |
| Matrù web | stampa | 1 | https://matruweb.it/eventi-natale-2026-amatrice-accumoli-leonessa-posta-cittareale | 2026-12-13 |
| Ricerca web: Rieti | aggregatore | 1 | https://www.rietilife.com/2026/12/16/xmas-pitoni-tour-due-appuntamenti-musicali-per-il-natale-a-rieti-ingresso-gratuito | 2026-12-22 |
| rivt.camcom.it | stampa | 1 | https://www.rivt.camcom.it/files/programma-rieti-_12224.pdf | 2026-12-30 |
| Ricerca web: Rieti | aggregatore | 1 | https://volontariatolazio.it/semi-di-vita-a-rieti-uno-spettacolo-teatrale-e-musicale-dedicato-a-san-francesco-e-nazareno-strampelli | 2026-12-22 |

### Roma (RM)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| RomaToday – Eventi | stampa | 103 | https://www.romatoday.it/eventi (+38 altre pagine) | 2027-01-01 |
| Auditorium Parco della Musica | ufficiale | 91 | https://www.auditorium.com/it/eventi (+54 altre pagine) | 2027-01-01 |
| cheventi.it: Roma | aggregatore | 88 | https://www.cheventi.it/regioni/lazio/roma/roma (+70 altre pagine) | 2027-01-01 |
| Oggi Roma | aggregatore | 73 | https://www.oggiroma.it/eventi (+48 altre pagine) | 2027-01-01 |
| Culture Roma - Casa del Cinema 2025-2026 | ufficiale | 65 | https://culture.roma.it/manifestazione/casa-del-cinema-2025-2026 (+5 altre pagine) | 2026-12-31 |
| Teatro Manzoni | ufficiale | 60 | https://teatromanzoniroma.it/programma (+9 altre pagine) | 2026-12-29 |
| Comune di Ciampino | ufficiale | 56 | https://www.comune.ciampino.roma.it/it/eventi/proteggiti (+55 altre pagine) | 2026-12-31 |
| Geronimo's Pub | organizzatore | 53 | https://geronimoslive.com/live (+11 altre pagine) | 2027-01-01 |
| Pro Loco Città di Colleferro, agenda eventi | organizzatore | 53 | https://www.prolococolleferro.it/eventi (+45 altre pagine) | 2026-12-29 |
| RDS | stampa | 53 | https://www.rds.it/scopri/magazine/musica/concerti-2027-italia-calendario-date-artisti-stadi-palasport-biglietti | 2026-12-30 |
| Fonclea | organizzatore | 50 | https://fonclea.it/concerti.php | 2026-12-08 |
| Concerti Italia | aggregatore | 46 | https://www.concerti-italia.it/concerti/lazio/roma/aprile-2027 (+13 altre pagine) | 2026-12-30 |
| Teatro Brancaccio | organizzatore | 39 | https://www.teatrobrancaccio.it/ (+12 altre pagine) | 2026-12-29 |
| Musei in Comune Roma – eventi | ufficiale | 37 | https://www.museiincomuneroma.it/it/mostre_ed_eventi/eventi (+2 altre pagine) | 2027-01-01 |
| Turismo Roma – Romalive | ufficiale | 36 | https://www.turismoroma.it/it/romalive (+8 altre pagine) | 2026-12-31 |
| Teatro Ghione - spettacoli in programmazione | ufficiale | 32 | https://www.teatroghione.it/eventi (+2 altre pagine) | 2026-11-21 |
| Comune di Albano Laziale | ufficiale | 29 | https://comune.albanolaziale.rm.it/vivere-il-comune/eventi (+15 altre pagine) | 2027-01-01 |
| LatinaToday – Eventi | stampa | 28 | https://www.latinatoday.it/eventi | 2026-12-05 |
| CastellInforma - Frascati | aggregatore | 26 | https://www.castellinforma.it/home/?st=town&ts=Frascati (+3 altre pagine) | 2026-12-22 |
| Teatro Petrolini - Prossimi spettacoli | ufficiale | 26 | https://www.teatropetrolini.it/spettacoli (+11 altre pagine) | 2026-12-29 |
| Neo Club Roma | organizzatore | 24 | http://piovra.it/eventis.php | 2026-12-04 |
| Teatro Vittoria Roma | ufficiale | 24 | https://www.teatrovittoria.it/ (+3 altre pagine) | 2026-12-31 |
| Il Quotidiano del Lazio – Natale a Valmontone 2026 | stampa | 23 | https://ilquotidianodellazio.it/natale-valmontone-2026-programma-eventi-mercatini-presepi.html (+1 altre pagine) | 2026-12-14 |
| Olimpo Club | organizzatore | 23 | https://www.olimpoclub.com/eventi (+4 altre pagine) | 2026-12-29 |
| Boogie Club | organizzatore | 22 | https://www.boogieclub.it/eventi (+10 altre pagine) | 2026-12-30 |
| Civonline | stampa | 22 | https://www.civonline.it/news/cronaca/1359955/natale-2026-svelato-il-programma-ufficiale-oltre-un-mese-di-eventi-tra-tradizione-cultura-sport-e-solidarieta.html (+4 altre pagine) | 2026-12-13 |
| Umanità Nova | stampa | 21 | https://umanitanova.org/events (+1 altre pagine) | 2026-12-10 |
| Cross Roads Live Club | organizzatore | 20 | https://www.crossroadsliveclub.it/tutti-gli-eventi (+2 altre pagine) | 2026-12-29 |
| Ricerca «mostre in corso Roma gennaio 2027 museo fino » | aggregatore | 20 | https://www.romapop.it/eventi/roma/mostre (+11 altre pagine) | 2026-12-31 |
| Roma Sotterranea (programma visite) | organizzatore | 20 | https://www.visiteromasotterranea.it/tour/programs | 2026-11-06 |
| Lazio Eventi | stampa | 19 | https://lazioeventi.com/eventi/natale-a-civitavecchia (+1 altre pagine) | 2026-12-13 |
| Eventbrite | aggregatore | 18 | https://www.eventbrite.it/e/incontri-dautore-tickets-2006807089025 (+17 altre pagine) | 2026-12-29 |
| Funweek | stampa | 18 | https://www.funweek.it/roma-news-curiosita-eventi/roma-sotto-il-mercato-di-testaccio-ce-un-tesoro-archeologico-a-dicembre-visite-gratuite-tutti-i-weekend (+7 altre pagine) | 2026-12-31 |
| Ricerca «teatro spettacoli Roma gennaio 2027 in scena » | aggregatore | 18 | https://www.guidaroma.com/blog/befana-a-roma (+7 altre pagine) | 2026-12-31 |
| Comune di Civitavecchia | ufficiale | 17 | https://www.comune.civitavecchia.rm.it/it/eventi/convocazione-commissione-urbanistica-735720 (+16 altre pagine) | 2026-12-30 |
| Pentatonic | organizzatore | 17 | https://www.villaggiocultura.it/copia-di-home | 2026-12-10 |
| Alexanderplatz Jazz Club | organizzatore | 16 | https://www.alexanderplatzjazz.com/tutti-gli-eventi (+9 altre pagine) | 2026-12-30 |
| Castelli Notizie | stampa | 16 | https://www.castellinotizie.it/2026/12/06/velletri-natale-veliterno-2026-programma-eventi-pista-ghiaccio (+2 altre pagine) | 2026-12-13 |
| Roma Jazz Festival (programma) | organizzatore | 16 | https://romajazzfestival.it/programma | 2026-11-19 |
| Palazzo Esposizioni Roma | ufficiale | 15 | https://www.palazzoesposizioniroma.it/ (+3 altre pagine) | 2026-12-31 |
| Il Giornale dei Castelli Romani | stampa | 14 | https://www.giornaleinfocastelliromani.it/natale-a-nettuno-ecco-tutti-gli-eventi-e-la-programmazione-della-festa-piu-attesa | 2026-12-12 |
| Accademia Nazionale di Santa Cecilia – calendario concerti | ufficiale | 14 | https://santacecilia.it/concerti/calendario-concerti | 2026-11-06 |
| Teatro Belli - Home | ufficiale | 14 | https://www.teatrobelli.it/ (+1 altre pagine) | 2026-12-30 |
| Teatro di Roma - Teatro Torlonia | ufficiale | 14 | https://www.teatrodiroma.net/spettacoli/il-teatro-e-vita-la-stagione-2026-2027-del-teatro-di-roma/teatro-torlonia (+3 altre pagine) | 2026-11-06 |
| Monk Club | organizzatore | 13 | https://www.monkroma.it/programma | 2026-12-06 |
| Teatro Ambra Jovinelli - Figli | ufficiale | 12 | https://www.ambrajovinelli.org/figli-dal-9-al-20-dicembre-2026 | 2026-11-06 |
| Associazione Dimore Storiche Italiane | organizzatore | 11 | https://www.associazionedimorestoricheitaliane.it/ (+3 altre pagine) | 2026-12-31 |
| Feltrinelli Editore | organizzatore | 11 | https://www.feltrinellieditore.it/appuntamenti/2026/11/06/lorenzo-marone-presenta-i-sanacore-a-roma (+10 altre pagine) | 2027-01-01 |
| Eliseo Teatro - Meno di due | ufficiale | 10 | https://eliseoteatro.it/spettacoli/piccolo-eliseo-2026-2027/meno-di-due (+1 altre pagine) | 2026-11-06 |
| MAXXI | ufficiale | 10 | https://www.maxxi.art/events/categories/mostre (+6 altre pagine) | 2026-12-27 |
| Musei Capitolini | ufficiale | 9 | https://www.museicapitolini.org/it/calendario (+6 altre pagine) | 2027-01-01 |
| Romaeuropa Festival - programma | organizzatore | 9 | https://romaeuropa.net/programma | 2026-11-06 |
| Teatro Quirino - Stagione 2026-2027 | ufficiale | 9 | https://www.teatroquirino.it/stagione-2026-2027 (+1 altre pagine) | 2026-12-30 |
| Biblioteche di Roma - Eventi a Casa della Memoria e della Storia | ufficiale | 8 | https://www.bibliotechediroma.it/opac/news/eventi-a-casa-della-memoria-e-della-storia/30410 | 2026-12-28 |
| Comune di Anzio | ufficiale | 8 | https://www.comune.anzio.roma.it/vivere-il-comune/eventi (+2 altre pagine) | 2027-01-01 |
| Comune di Nettuno | ufficiale | 8 | https://www.comune.nettuno.roma.it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-29 |
| Comune di Valmontone | ufficiale | 8 | https://comune.valmontone.rm.it/evento/le-bolle-dei-bulli (+7 altre pagine) | 2026-12-29 |
| Teatro dell'Opera di Roma | ufficiale | 8 | https://operaroma.it/spettacoli/lo-schiaccianoci-2026-2027 (+1 altre pagine) | 2026-11-30 |
| Roma Tre Orchestra – Concerti 26-27 | organizzatore | 8 | https://r3o.org/stagione-artistica/concerti-26-27 | 2026-11-06 |
| Teatro Verde - Home | ufficiale | 8 | https://www.teatroverde.it/ | 2026-11-06 |
| Comune di Cerveteri | ufficiale | 7 | https://www.comune.cerveteri.rm.it/vivere-il-comune/eventi/cinenatale-caerite-2026 (+3 altre pagine) | 2027-01-01 |
| Ricerca «eventi per bambini e famiglie Roma domenica 2» | aggregatore | 7 | https://www.familygo.eu/vacanze-con-bambini/eventi/roma/roma_eventi_bambini | 2026-12-27 |
| Teatro dell'Opera di Roma – calendario stagione 2026/27 (PDF) | ufficiale | 7 | https://operaroma.b-cdn.net/wp-content/uploads/2026/06/TEATRO-DELLOPERA-DI-ROMA-STAGIONE_26-27_LOW.pdf | 2026-11-06 |
| Orion | organizzatore | 6 | https://www.orionliveclub.com/tutti-gli-eventi | 2026-12-11 |
| Sala Umberto - Stagione 2026-2027 | ufficiale | 6 | https://salaumberto.com/stagione-sezione/stagione-2026-2027 | 2026-11-06 |
| Teatro di Roma - biglietteria Vivaticket | ufficiale | 6 | https://teatrodiroma.vivaticket.it/ | 2026-11-06 |
| Teatro Tordinona - Programma | organizzatore | 6 | https://www.tordinonateatro.it/p/programma.html | 2026-11-06 |
| Cavalierenews | stampa | 5 | https://cavalierenews.it/roma-gran-finale-di-novembre-tra-musica-teatro-cinema-e-arte-tutti-gli-eventi-fino-al-3-dicembre-da-musei-in-musica-a-baricco | 2026-11-21 |
| Parco archeologico del Colosseo | ufficiale | 5 | https://colosseo.it/evento (+4 altre pagine) | 2026-11-28 |
| Comune di Fiumicino | ufficiale | 5 | https://comune.fiumicino.rm.it/it/eventi (+4 altre pagine) | 2026-11-23 |
| IUC – Stagione completa | organizzatore | 5 | https://www.concertiiuc.it/stagione-completa | 2026-11-06 |
| Eventbrite | aggregatore | 5 | https://www.eventbrite.com/e/biglietti-gospel-a-roma-5a-edizione-2003261983519 (+4 altre pagine) | 2026-12-29 |
| Fondazione Giovanni Pierluigi da Palestrina - Eventi | organizzatore | 5 | https://www.fondazionepierluigipalestrina.it/eventi | 2026-11-26 |
| Teatro Parioli Costanzo - Stagione 2026-27 | ufficiale | 5 | https://www.ilparioli.it/mec-category/stagione-teatrale-2026-27 | 2026-11-06 |
| Roma Unplugged Festival | organizzatore | 5 | https://www.romaunpluggedfestival.it/ | 2026-11-06 |
| Stampa Italiana | stampa | 5 | https://www.stampaitaliana.online/eventi/welfair-2026-fiera-sanita-roma (+4 altre pagine) | 2027-01-01 |
| Teatro Golden - Stagione 2026-2027 | ufficiale | 5 | https://www.teatrogolden.it/stagione-2026-2027 | 2026-11-06 |
| Teatro Trastevere - La stagione 26/27 | ufficiale | 5 | https://www.teatrotrastevere.it/la-stagione | 2026-11-06 |
| Ricerca «eventi Roma gennaio 2027 facebook instagram s» | aggregatore | 4 | https://www.elegancecafe.it/concerti-jazz-stasera-a-roma/omaggio-jobim-roma-15-gennaio-2027 (+3 altre pagine) | 2026-12-30 |
| Festival Liszt Albano | organizzatore | 4 | https://festivalisztalbano.it/ | 2026-11-04 |
| Fondazione Pro Musica e Arte Sacra – XXV Festival | organizzatore | 4 | https://www.fondazionepromusicaeartesacra.org/fondazione/xxiv-festival-internazionale | 2026-11-06 |
| Mondoreale | stampa | 4 | https://www.mondoreale.it/2026/10/anzio-nasce-anzio-che-legge-cinque-incontri-con-gli-autori-tra-ottobre-e-dicembre | 2026-11-04 |
| Museo Nazionale Romano | ufficiale | 4 | https://museonazionaleromano.it/evento/il-museo-in-scena (+1 altre pagine) | 2026-11-06 |
| Ricerca «eventi Roma weekend domenica 27 venerdì 1 sab» | aggregatore | 4 | https://roamroma.com/it/eventi (+1 altre pagine) | 2026-12-30 |
| Sagre Lazio | aggregatore | 4 | https://sagrelazio.it/evento/natale-campagnano-di-roma-2026 | 2026-12-12 |
| Ricerca «teatro spettacoli Roma febbraio 2027 in scena» | aggregatore | 4 | https://www.teatro.it/spettacoli/roma/della-visitazione/programmazione?page=5 (+1 altre pagine) | 2027-01-01 |
| Bellezze di Roma | aggregatore | 3 | https://bellezzediroma.it/mostre-roma | 2026-12-30 |
| Ricerca «concerti Roma gennaio 2027 febbraio 2027 date» | aggregatore | 3 | https://www.biglietti.com/luoghi/atlantico-roma (+1 altre pagine) | 2027-01-01 |
| Ricerca «teatro spettacoli Roma gennaio 2027 in scena » | aggregatore | 3 | https://www.capodannoroma.org/location/teatri | 2026-12-29 |
| Comune di Labico | ufficiale | 3 | https://www.comune.labico.rm.it/it/eventi/ciclocross-adventure-citta-di-labico-1a-edizione (+2 altre pagine) | 2026-12-27 |
| Ricerca web: Palestrina | aggregatore | 3 | https://www.dizona.it/roma/palestrina/eventi/natale-prenestino-2026 (+1 altre pagine) | 2026-12-28 |
| Ricerca «teatro spettacoli Roma febbraio 2027 in scena» | aggregatore | 3 | https://www.estateromana.com/spettacoli (+2 altre pagine) | 2027-01-01 |
| Parco Regionale dell'Appia Antica – eventi | ufficiale | 3 | https://eventi.parcoappiaantica.it/ | 2026-11-06 |
| RomaLike | stampa | 3 | https://romalike.it/2026/concerti-roma-7-13-dicembre-2026 | 2026-12-01 |
| Ricerca «teatro spettacoli Roma febbraio 2027 in scena» | aggregatore | 3 | https://www.romeing.it/it/teatro-opera-di-roma (+1 altre pagine) | 2027-01-01 |
| Ricerca web: Velletri | aggregatore | 3 | https://www.saimicadove.it/lazio/roma/velletri/teatro/weekend (+2 altre pagine) | 2026-12-31 |
| Ricerca «concerti Roma dicembre 2026 gennaio 2027 date» | aggregatore | 3 | https://www.ticketle.it/rome?page=2 (+1 altre pagine) | 2026-12-28 |
| Ricerca «concerti Roma gennaio 2027 febbraio 2027 date» | aggregatore | 3 | https://vareseguida.com/biglietti-per-i-migliori-concerti-di-roma | 2027-01-01 |
| Ricerca «cosa fare a Roma oggi domani eventi venerdì 1» | aggregatore | 3 | https://www.viaggiapiccoli.com/cosa-fare-roma-weekend-bambini | 2027-01-01 |
| Ricerca «festival feste Roma gennaio 2027 programma» | aggregatore | 3 | https://www.vivereroma.org/2026/12/24/roma-capodarte-2027-programma-del-1-gennaio-concerti-e-musei-gratis/238425 (+1 altre pagine) | 2026-12-29 |
| Ricerca «eventi per bambini e famiglie Roma venerdì 1 » | aggregatore | 2 | https://www.7colli.it/roma-gli-eventi-imperdibili-del-weekend-lungo-dal-1-al-3-gennaio-2027-tra-musica-cultura-e-sport-233706 (+1 altre pagine) | 2026-12-31 |
| Artsupp | aggregatore | 2 | https://blog.artsupp.com/mostre-a-roma-2027 | 2026-12-30 |
| Ricerca web: Marino | aggregatore | 2 | https://canaledieci.it/2026/12/22/camminando-con-san-francescos-tra-boschi-e-borghi-dei-castelli-romani (+1 altre pagine) | 2026-12-31 |
| Ricerca web: Roma | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-roma-1-gennaio-2027 | 2026-12-30 |
| Città metropolitana di Roma Capitale - Eventi | ufficiale | 2 | https://www.cittametropolitanaroma.it/vivere-il-territorio/eventi/artena-6a-sagra-della-polenta-e-della-pizza-di-polenta-km-0 (+1 altre pagine) | 2026-12-03 |
| Comune di Colleferro | ufficiale | 2 | https://www.comune.colleferro.rm.it/vivere-il-comune/eventi/concerto (+1 altre pagine) | 2026-12-05 |
| Comune di Lanuvio | ufficiale | 2 | https://www.comune.lanuvio.rm.it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-29 |
| Ricerca «eventi gratuiti Roma venerdì 1 sabato 2 domen» | aggregatore | 2 | https://www.il-colosseo.it/roma-gratis.php | 2027-01-01 |
| Il Tacco di Bacco - Guidonia Montecelio | aggregatore | 2 | https://iltaccodibacco.it/guidonia-montecelio (+1 altre pagine) | 2026-12-31 |
| I Musei di Roma | ufficiale | 2 | https://www.imuseidiroma.it/news/mostra-elisa-montessori | 2026-12-02 |
| Ricerca «teatro spettacoli Roma febbraio 2027 in scena» | aggregatore | 2 | https://www.lacapitale.it/articolo/teatro-arcobaleno-stagione-2026-2027-programma | 2027-01-01 |
| Ricerca «teatro spettacoli Roma gennaio 2027 in scena » | aggregatore | 2 | https://www.lsdi.it/9404/ops-a-roma-calendario-degli-spettacoli-fino-al-9-gennaio-2027 | 2026-12-28 |
| Museo di Roma in Trastevere - The Thin Line | ufficiale | 2 | https://www.museodiromaintrastevere.it/it/cartella-stampa/thin-line (+1 altre pagine) | 2026-11-06 |
| NewTuscia | stampa | 2 | https://www.newtuscia.it/2026/11/25/bracciano-tre-giorni-di-mercatini-presepi-e-musica-con-natale-dautore-dal-18-al-20-dicembre | 2026-12-09 |
| RomaIT | stampa | 2 | https://romait.it/roma-schiaccianoci-teatro-brancaccio-dicembre-2026.html | 2026-12-02 |
| Rome 15K - info gara | organizzatore | 2 | https://www.rome15k.com/15k-info | 2026-11-06 |
| Ricerca web: Tivoli | aggregatore | 2 | https://www.scopritivoli.it/author/redazione (+1 altre pagine) | 2026-12-31 |
| Ricerca «festival feste Roma gennaio 2027 programma» | aggregatore | 2 | https://secretroma.com/cosa-fare-gennaio-roma (+1 altre pagine) | 2026-12-28 |
| Ricerca «eventi Roma weekend venerdì 1 sabato 2 domeni» | aggregatore | 2 | https://www.staseraeventi.it/guide/cosa-fare-a-roma-nel-weekend-1-2-e-3-gennaio-2027 | 2027-01-01 |
| Ricerca «festival feste Roma febbraio 2027 programma» | aggregatore | 2 | https://www.tourist-in-rom.com/it/carnevale-a-roma | 2027-01-01 |
| Ricerca «concerti Roma dicembre 2026 gennaio 2027 date» | aggregatore | 2 | https://www.veraroma.com/musica/opera-roma.html | 2026-12-27 |
| Ricerca «concerti Roma dicembre 2026 gennaio 2027 date» | aggregatore | 1 | https://www.agendaonline.it/concerti-palazzo-dello-sport-roma-le-date-dei-tour | 2026-12-27 |
| Ricerca web: Albano Laziale | aggregatore | 1 | https://www.albanosillumina.com/ | 2026-12-22 |
| Auditorium Conciliazione – calendario | ufficiale | 1 | https://auditoriumconciliazione.it/ | 2026-11-06 |
| Gallerie Nazionali Barberini Corsini | ufficiale | 1 | https://barberinicorsini.org/evento/barberiniana-ii-tributo-alla-fioritura-delle-arti-romane-nella-prima-meta-del-xvii-secolo | 2026-11-06 |
| Ricerca web: Fiumicino | aggregatore | 1 | https://www.bbqfiumicino.com/dettagli-e-registrazioni/pranzo-del-1-gennaio-2027-a-fiumicino-sul-mare | 2026-12-31 |
| Ricerca web: Guidonia Montecelio | aggregatore | 1 | https://www.centrocommercialetiburtino.it/eventi/sfilata-majorette | 2026-12-21 |
| Ricerca web: Fonte Nuova | aggregatore | 1 | https://centroitaliaevents.it/lazio/roma/fonte-nuova/mercatino-di-natale-a-fonte-nuova.html | 2026-12-23 |
| Comune di Bracciano | ufficiale | 1 | https://www.comune.bracciano.rm.it/tipi_evento/evento-culturale | 2026-11-26 |
| Comune di Fonte Nuova | ufficiale | 1 | https://comune.fontenuova.rm.it/vivere-il-comune/eventi/consiglio-comunale-14 | 2026-11-20 |
| Ricerca «eventi gratuiti Roma venerdì 1 sabato 2 domen» | aggregatore | 1 | https://www.comune.roma.it/web/it/notizia/mun06-un-natale-da-favola-2027.page | 2026-12-31 |
| Comune di Tivoli | ufficiale | 1 | https://www.comune.tivoli.rm.it/evento/tivoli-la-citta-si-illumina | 2026-12-02 |
| Comune di Velletri | ufficiale | 1 | https://www.comune.velletri.rm.it/area_letturaEvento/181703/pagsistema.html | 2026-12-17 |
| Concerto di Natale in Cattedrale – sito ufficiale | organizzatore | 1 | https://www.concertodinataleincattedrale.it/ | 2026-11-06 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.co.uk/e/quasi-amicia-roma-tickets-2003955244080 | 2026-12-27 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.de/e/new-years-eve-at-ruby-giulia-tickets-2005972518803 | 2026-12-22 |
| Ricerca «teatro spettacoli Roma gennaio 2027 in scena » | aggregatore | 1 | https://www.ezrome.it/eventi-a-roma/cose-da-non-perdere-a-roma/117930-roma-capodarte-2027-la-grande-festa-del-1-gennaio | 2026-12-29 |
| FotoNerd | stampa | 1 | https://fotonerd.it/mostra-richard-avedon-roma-2026-2027 | 2026-12-28 |
| Gaeta.it | stampa | 1 | https://www.gaeta.it/natale-di-solidarieta-a-roma-il-7-dicembre-2026-torna-lo-spettacolo-benefico-allauditorium-della-conciliazione | 2026-12-04 |
| Galleria Borghese - sito ufficiale | ufficiale | 1 | https://galleriaborghese.cultura.gov.it/ | 2026-11-06 |
| Ricerca «mercatini fiere sagre Roma gennaio 2027» | aggregatore | 1 | https://www.giraitalia.com/weekend/lazio | 2026-12-31 |
| Ricerca web: Ladispoli | aggregatore | 1 | https://www.ilfaroonline.it/2026/12/18/natale-a-ladispoli-cinema-concerti-e-spettacoli-gratuiti-al-teatro-marco-vannini-il-programma/661690 | 2026-12-22 |
| Il Giornale del Lazio | stampa | 1 | https://ilgiornaledellazio.it/opera-quiz-al-teatro-di-documenti-un-viaggio-tra-le-meraviglie-del-melodramma-con-il-pubblico-protagonista | 2026-12-02 |
| Il Sistina - Mamma Mia 2026 | ufficiale | 1 | https://ilsistina.it/mamma-mia-2026 | 2026-11-06 |
| iMusicFun | stampa | 1 | https://www.imusicfun.it/top-news/capodanno-a-ladispoli-2027-in-piazza-arrivano-i-the-kolors-concerto-gratuito-il-31-dicembre | 2026-12-05 |
| Ricerca «festival feste Roma gennaio 2027 programma» | aggregatore | 1 | https://initalia.virgilio.it/sagre-feste-roma-gennaio-2027-137402 | 2026-12-28 |
| Ricerca «eventi per bambini e famiglie Roma venerdì 1 » | aggregatore | 1 | https://kuriuland.it/eventi/10-cose-gratis-da-fare-a-roma-capodanno-2027 | 2026-12-29 |
| Ricerca web: Anzio | aggregatore | 1 | https://www.laviniomare.com/events/mercato-contadino-anzio | 2026-12-22 |
| Ricerca web: Fiumicino | aggregatore | 1 | https://lazio.piazzainfesta.it/fiumicino/villaggio-di-natale-a-villa-guglielmi-133303 | 2026-12-21 |
| Ricerca «eventi per bambini e famiglie Roma domenica 2» | aggregatore | 1 | https://www.lextra.news/roma-natale-nei-musei-2026-programma-eventi-epifania-2027 | 2026-12-27 |
| MoaCasa | organizzatore | 1 | https://www.moacasa.com/ | 2026-11-06 |
| Palazzo Bonaparte - Mostre | organizzatore | 1 | https://www.mostrepalazzobonaparte.it/mostra-kandinsky.php | 2026-11-06 |
| Musei di Villa Torlonia - Elisa Montessori | ufficiale | 1 | https://www.museivillatorlonia.it/it/mostra-evento/elisa-montessori-nel-corso-del-tempo | 2026-11-06 |
| Museo Carlo Bilotti - Marina Bindella. Cosmografie | ufficiale | 1 | https://www.museocarlobilotti.it/it/mostra-evento/marina-bindella-cosmografie | 2026-11-06 |
| Museo di Roma - Keith Haring | ufficiale | 1 | https://www.museodiroma.it/it/mostra-evento/keith-haring | 2026-11-06 |
| Museo Napoleonico - Il barocco italiano a Dresda | ufficiale | 1 | https://www.museonapoleonico.it/it/mostra-evento/il-barocco-italiano-dresda-0 | 2026-11-06 |
| Operabase | stampa | 1 | https://www.operabase.com/productions/peter-pan-771018/it | 2026-11-30 |
| Più libri più liberi | organizzatore | 1 | https://plpl.it/ | 2026-11-06 |
| Ricerca web: Fiumicino | aggregatore | 1 | https://portaleventi.it/evento/mercatino-di-natale-a-fiumicino | 2026-12-21 |
| Primanotizie | stampa | 1 | https://primanotizie.it/2026/11/26/auditorium-parco-musica-celebra-natale | 2026-11-30 |
| Rinnovabili.it | stampa | 1 | https://www.rinnovabili.it/eventi/forum-italia-solare-2026-roma | 2026-11-14 |
| Roma Arte in Nuvola - Info utili | organizzatore | 1 | https://romaarteinnuvola.eu/informazioni | 2026-11-06 |
| Roma Urbs Mundi - percorso e regolamento | organizzatore | 1 | https://www.romaurbsmundi.it/2023/09/26/ecco-il-nuovo-percorso-della-roma-urbs-mundi | 2026-11-06 |
| Ricerca «teatro spettacoli Roma gennaio 2027 in scena » | aggregatore | 1 | https://www.romaweekend.it/articoli/teatro-roma | 2026-12-31 |
| Ricerca web: Santa Marinella | aggregatore | 1 | https://sagramap.com/evento/il-presepe-dei-rioni-di-santa-marinella | 2026-12-25 |
| Sito di Simone Cristicchi | organizzatore | 1 | https://www.simonecristicchi.it/events/franciscus-il-folle-che-parlava-agli-uccelli-roma-quirino-5-12 | 2026-11-30 |
| Sport e Salute - Corri Libera 2026 | ufficiale | 1 | https://www.sportesalute.eu/primo-piano/corri-libera-2026-roma-corre-contro-la-violenza-sulle-donne-il-15-novembre-torna-la-5-km-dal-colosseo-ai-fori-imperiali-lo-sport-diventa-una-corsa-collettiva-per-la-liberta.html | 2026-11-06 |
| Ricerca web: Monterotondo | aggregatore | 1 | https://tiburno.tv/2026/09/24/monterotondo-grande-prosa-in-scena-al-ramarini-l11esima-stagione-teatrale | 2027-01-01 |
| TrovaSagre | aggregatore | 1 | https://trovasagre.com/en/evento/festival-del-gusto-albano-laziale-rm-2026 | 2026-11-04 |
| Ricerca «eventi gratuiti Roma venerdì 1 sabato 2 domen» | aggregatore | 1 | https://www.universinet.it/roma-musei-gratis-3-gennaio-2027 | 2026-12-29 |
| Viaggiando Italia | stampa | 1 | https://www.viaggiando-italia.it/villaggio-di-natale-ladispoli-2026-un-mese-di-festa-tra-mercatini-spettacoli-e-mare-dinverno | 2026-11-05 |
| Ricerca web: Artena | aggregatore | 1 | https://www.virgilio.it/italia/artena/eventi | 2026-12-27 |
| Vivaticket - Christmas Garden | aggregatore | 1 | https://www.vivaticket.com/it/tour/christmas-garden/5108 | 2026-11-06 |

### Latina (LT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| LatinaToday – Eventi | stampa | 63 | https://www.latinatoday.it/eventi (+7 altre pagine) | 2027-01-01 |
| Teatro Gabriele D'Annunzio | ufficiale | 56 | https://www.teatrodannunziolatina.it/programmazione (+21 altre pagine) | 2027-01-01 |
| Piazzapaese | aggregatore | 50 | https://piazzapaese.it/ (+47 altre pagine) | 2026-12-30 |
| La Rotta di Ulisse (dalle locandine del Comune di Itri) | stampa | 50 | https://rottadiulisse.it/itri-d-inverno (+14 altre pagine) | 2027-01-01 |
| Scopri Gaeta | aggregatore | 34 | https://scoprigaeta.it/eventi-natale-gaeta-2026 (+12 altre pagine) | 2026-12-30 |
| cheventi.it: Latina | aggregatore | 30 | https://www.cheventi.it/regioni/lazio/latina/latina (+27 altre pagine) | 2026-12-30 |
| Scopri Formia | aggregatore | 28 | https://scopriformia.it/evento/voci-in-cammino-pomm-formia-2-3-6-gennaio-2027 (+23 altre pagine) | 2026-12-31 |
| Comune di Latina – Latina s'illumina 2026 | ufficiale | 25 | https://www.comune.latina.it/home/vivere/Natale-2026.html (+12 altre pagine) | 2026-12-30 |
| Vivi Minturno Scauri, calendario «La magia del Natale» | ufficiale | 25 | https://www.viviminturnoscauri.it/wp-content/uploads/2016/04/VMS_Natale_2026_CalendarioSettimanale_Social_30-10_5.pdf (+3 altre pagine) | 2026-12-27 |
| Lazio Eventi | stampa | 16 | https://lazioeventi.com/eventi/itri-dinverno (+4 altre pagine) | 2026-12-30 |
| Roma Jazz Festival (programma) | organizzatore | 16 | https://romajazzfestival.it/programma | 2026-11-19 |
| FattiVivo (dalla locandina della Pro Loco Sonnino) | aggregatore | 14 | https://www.fattivivo.com/eventi/natale-a-sonnino-2026-gli-eventi (+3 altre pagine) | 2026-12-30 |
| CHIARA! Magazine | stampa | 12 | https://chiaramagazine.it/articoli/cosa-fare-latina-6-gennaio-2027 (+3 altre pagine) | 2026-12-31 |
| Comune di Cisterna di Latina | ufficiale | 11 | https://www.comune.cisterna.latina.it/it/eventi/befana-in-vespa (+10 altre pagine) | 2026-12-31 |
| El Paso | organizzatore | 11 | https://www.elpasopub.com/eventi | 2026-12-04 |
| Pro Loco Sabaudia | aggregatore | 11 | https://www.prolocosabaudia.info/scheda-evento/natale-al-circeo | 2026-12-12 |
| Radio Onda Blu (programma della Pro Loco Circeo) | stampa | 11 | https://www.radiondablu.it/natale-al-circeo-il-programma-degli-eventi-dal-5-dicembre-al-9-gennaio | 2026-12-12 |
| Il Caffè | stampa | 10 | https://ilcaffe.tv/articolo/267880/latina-si-illumina-per-natale-dal-28-novembre-luci-mercatini-spettacoli-e-una-ruota-panoramica-ancora-piu-grande | 2026-12-06 |
| TuttoGolfo | stampa | 9 | https://www.tuttogolfo.it/golfo-di-gaeta/notizie-minturno/minturno-si-veste-di-magia-dal-5-dicembre-al-6-gennaio-un-ricco-calendario-di-eventi-per-celebrare-il-natale (+2 altre pagine) | 2026-12-29 |
| modernolatina.it | stampa | 8 | https://modernolatina.it/ (+3 altre pagine) | 2026-12-30 |
| Teatro Città di Fondi | ufficiale | 8 | https://teatrocittadifondininocanale.it/a-casa-tutti-bene-2026 (+7 altre pagine) | 2026-12-30 |
| Ministero della Cultura | aggregatore | 7 | https://cultura.gov.it/evento/1-gennaio-2027 (+5 altre pagine) | 2026-12-31 |
| Ricerca «teatro spettacoli Gaeta gennaio 2027 in scena» | aggregatore | 7 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-teatro-ariston-gaeta (+2 altre pagine) | 2026-12-28 |
| Mondoreale | stampa | 7 | https://www.mondoreale.it/2026/12/formia-natale-condiviso-2026-al-via-i-laboratori-per-bambini-e-ragazzi-il-programma-completo | 2026-12-29 |
| Ricerca «eventi per bambini e famiglie Gaeta venerdì 1» | aggregatore | 7 | https://scopririvieradiulisse.it/eventi | 2026-12-29 |
| Scopri Sperlonga | aggregatore | 7 | https://scoprisperlonga.it/natale-a-sperlonga (+6 altre pagine) | 2026-12-30 |
| Scopri Terracina – calendario eventi | aggregatore | 7 | https://scopriterracina.it/eventi (+6 altre pagine) | 2026-12-31 |
| sottoscala9.com | stampa | 7 | https://www.sottoscala9.com/ (+6 altre pagine) | 2026-12-30 |
| Telegolfo | stampa | 7 | https://www.telegolfo.com/minturno-camminata-tra-gli-olivi-7-8-novembre-2026 (+5 altre pagine) | 2026-12-31 |
| Ricerca web: Priverno | aggregatore | 6 | https://www.informazioni.it/lazio/latina/priverno/priverno-stagione-teatrale-2026-2027-appuntamenti-da-dicembre-a-aprile (+2 altre pagine) | 2026-12-31 |
| atcllazio.it | stampa | 5 | https://www.atcllazio.it/stagione-teatrale-2026-2027/fondi (+1 altre pagine) | 2027-01-01 |
| CheSagra – Radici di Natale | aggregatore | 5 | https://chesagra.it/lazio/lt/minturno/la-magia-del-natale (+2 altre pagine) | 2026-12-30 |
| Direzione regionale Musei nazionali Lazio | ufficiale | 5 | https://direzioneregionalemuseilazio.cultura.gov.it/eventi/7688 (+3 altre pagine) | 2027-01-01 |
| Fondi Città di Gusto | ufficiale | 5 | https://fondicittadigusto.it/winter-vibes-2026 | 2026-12-30 |
| Scopri Minturno – calendario eventi | aggregatore | 5 | https://scopriminturno.it/ (+4 altre pagine) | 2026-12-31 |
| teatrofellini.it | stampa | 5 | https://www.teatrofellini.it/spettacoli (+3 altre pagine) | 2026-12-30 |
| Ricerca «eventi Minturno Scauri weekend venerdì 1 saba» | aggregatore | 5 | https://www.velunite.it/it/calendario-2027/la-marittima-ciclostorica-del-bicicletterario-2027 (+1 altre pagine) | 2026-12-29 |
| Ricerca «festival feste Gaeta gennaio 2027 programma» | aggregatore | 4 | https://fuoriporta.app/feste/capodanno-a-gaeta-2026 (+2 altre pagine) | 2026-12-31 |
| ticketone.it | stampa | 4 | https://www.ticketone.it/event/barbara-durso-barbaramente-teatro-di-fondi-22451053 (+3 altre pagine) | 2026-12-30 |
| Arcidiocesi di Gaeta | ufficiale | 3 | https://www.arcidiocesigaeta.it/wp-content/uploads/sites/6/2026/11/Arcidiocesi-di-Gaeta-agenda-pastorale-diocesana-2026-2027-rev-29-11-26.pdf (+1 altre pagine) | 2026-12-30 |
| Comune di Minturno | ufficiale | 3 | https://comune.minturno.lt.it/ (+2 altre pagine) | 2026-12-30 |
| Comune di Priverno | ufficiale | 3 | https://comune.priverno.latina.it/eventi/natale-2026.html (+2 altre pagine) | 2026-12-22 |
| Ricerca «eventi per bambini e famiglie Formia venerdì » | aggregatore | 3 | https://www.gaeta.it/formia-open-day-al-vitruvio-pollione-12-incontri-fino-al-20-gennaio (+1 altre pagine) | 2026-12-29 |
| Luminarie di Gaeta – Favole di Luce | ufficiale | 3 | https://www.luminariegaeta.it/eventi | 2026-12-28 |
| Santi e Sagre | aggregatore | 3 | https://www.santiesagre.com/it/lazio/spigno-saturnia/radici-di-natale-a-spigno-saturnia | 2026-12-30 |
| VisitLazio – Regione Lazio | ufficiale | 3 | https://www.visitlazio.com/eventi-lazio/armonie-in-movimento-a-gaeta (+1 altre pagine) | 2026-11-13 |
| Comune di Formia | ufficiale | 2 | https://www.comune.formia.lt.it/eventi/Mostra--La-Meraviglia-prende-forma-.html (+1 altre pagine) | 2026-12-18 |
| Ricerca web: Aprilia | aggregatore | 2 | https://www.findglocal.com/IT/Formia/518889308155934/DLF-Formia (+1 altre pagine) | 2027-01-01 |
| Gaeta in Vacanza | aggregatore | 2 | https://gaetainvacanza.net/blog/eventi-gennaio | 2026-12-30 |
| Ricerca web: Priverno | aggregatore | 2 | https://www.gazzettinodelgolfo.it/priverno-apertura-campagna-abbonamenti-alla-stagione-teatrale (+1 altre pagine) | 2026-12-27 |
| Ricerca «cosa fare a Formia oggi domani eventi venerdì» | aggregatore | 2 | https://www.latinaquotidiano.it/formia-kids-winter-2026-2027-calendario-eventi (+1 altre pagine) | 2026-12-28 |
| Piazza in Festa | stampa | 2 | https://lazio.piazzainfesta.it/fondi/nati-per-leggere-144265 (+1 altre pagine) | 2026-12-30 |
| Portale Eventi – Mercatini di Natale a Terracina | aggregatore | 2 | https://portaleventi.it/evento/mercatini-di-natale-a-terracina (+1 altre pagine) | 2027-01-01 |
| Radio Luna | stampa | 2 | https://radioluna.it/news/2026/11/il-cuore-in-cammino-il-22-novembre-latina-in-marcia-contro-la-violenza-sulle-donne | 2026-11-20 |
| Comune di Minturno (canale Telegram) | ufficiale | 2 | https://t.me/comunediminturnocomunicazioni/1847 (+1 altre pagine) | 2026-12-18 |
| Ricerca «eventi Gaeta gennaio 2027 facebook instagram » | aggregatore | 2 | https://www.viaggiando-italia.it/favole-di-luce-a-gaeta-2026-2027 (+1 altre pagine) | 2026-12-31 |
| Ricerca «cosa fare a Gaeta oggi domani eventi venerdì » | aggregatore | 2 | http://www1.comune.gaeta.lt.it/news/news_action.php?ACTION=due&HOME=1&cod_archivio=1915 | 2026-12-29 |
| Ricerca web: Terracina | aggregatore | 1 | https://www.aivents.it/it/eventi/latina/kormorano/6b2089aa0fe3f850d6792b0a | 2026-12-22 |
| allevents.in | stampa | 1 | https://allevents.in/san-felice-circeo/quella-befana-di-circe-con-rebeltrek/200031152824826 | 2026-12-30 |
| Ricerca «mercatini fiere sagre Gaeta gennaio 2027» | aggregatore | 1 | https://centroitaliaevents.it/lazio/latina/gaeta | 2026-12-29 |
| Ricerca «eventi per bambini e famiglie Gaeta venerdì 1» | aggregatore | 1 | https://www.comune.gaeta.lt.it/it/news/torna-la-magia-di-favole-di-luce-dal-7-novembre-2026-al-10-gennaio-2027 | 2026-12-31 |
| Ricerca «festival feste Formia gennaio 2027 programma» | aggregatore | 1 | https://experience-app.com/eventi/lazio/latina/formia | 2026-12-28 |
| Ricerca «eventi Gaeta gennaio 2027 facebook instagram » | aggregatore | 1 | https://www.gaetanews24.it/news/gaeta-il-2027-si-apre-sulle-note-del-gospel-il-1-gennaio-in-piazza-xix-maggio-il-concerto-start-the-year-singing | 2026-12-31 |
| Ricerca «eventi Formia weekend venerdì 1 sabato 2 dome» | aggregatore | 1 | https://www.gironzola.com/eventi-a/formia | 2026-12-31 |
| h24 notizie | stampa | 1 | https://www.h24notizie.com/2026/12/16/fondi-al-museo-arriva-anamnesis-la-mostra-personale-di-fernando-fragione | 2026-12-31 |
| Ricerca «cosa fare a Formia oggi domani eventi domenic» | aggregatore | 1 | https://www.ildiariodidario.it/natale-2026-formia-si-accende-online-calendario-eventi-festivita/golfo-gaeta/redazione | 2026-12-27 |
| Ricerca «eventi Formia weekend domenica 27 venerdì 1 s» | aggregatore | 1 | https://www.initaly.it/it/articolo/natale-nei-borghi-di-formia-tra-presepi-e-tradizioni-47620 | 2026-12-27 |
| Ricerca «cosa fare a Formia oggi domani eventi venerdì» | aggregatore | 1 | https://www.latinaoggi.eu/news/eventi/324993/natale-a-formia-francesco-cicchella-in-piazza-a-capodanno-tutti-gli-eventi-fino-al-10-gennaio.html | 2026-12-28 |
| Ricerca web: Terracina | aggregatore | 1 | https://latinatu.it/4-giorni-di-musica-a-terracina-apre-lanxur-christmas-park | 2026-12-22 |
| maranola.lt | stampa | 1 | https://www.maranola.lt/ | 2026-12-30 |
| maratonamagacirce.it | stampa | 1 | http://maratonamagacirce.it/ | 2026-12-30 |
| mezzamaratonadilatina.it | stampa | 1 | https://mezzamaratonadilatina.it/ | 2026-12-30 |
| Ricerca web: Sezze | aggregatore | 1 | https://oazis.app/it/evento/seguendo-la-cometa-2026 | 2026-12-23 |
| Ricerca «cosa fare a Formia oggi domani eventi venerdì» | aggregatore | 1 | https://old.comune.formia.lt.it/lista-eventi | 2026-12-29 |
| Ricerca «cosa fare a Formia oggi domani eventi venerdì» | aggregatore | 1 | https://www.ponzaracconta.it/2026/12/15/fomia-il-calendario-degli-eventi-natalizi | 2026-12-30 |
| Ricerca web: Fondi | aggregatore | 1 | https://sagramap.com/evento/mercatini-dellartigianato-e-dellantiquariato-a-fondi | 2027-01-01 |
| sagrelazio.it | stampa | 1 | https://www.sagrelazio.it/evento/presepe-vivente-abbazia-di-fossanova-priverno | 2026-12-30 |
| sperlongana.it | stampa | 1 | https://sperlongana.it/eventi | 2026-12-30 |

### Frosinone (FR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Lazio Eventi (programma del Comune di Ferentino) | aggregatore | 22 | https://lazioeventi.com/eventi/natale-a-ferentino (+2 altre pagine) | 2026-12-22 |
| Visit Ciociaria | ufficiale | 21 | https://visitciociaria.com/eventi/sora-citta-del-natale-2026-programma-completo-degli-eventi (+7 altre pagine) | 2026-12-30 |
| CHIARA! Magazine | stampa | 19 | https://chiaramagazine.it/articoli/cosa-fare-frosinone-6-gennaio-2027 (+3 altre pagine) | 2026-12-30 |
| Comune di Fiuggi – Fiuggi Turismo | ufficiale | 19 | https://fiuggiturismo.com/eventi (+8 altre pagine) | 2026-12-31 |
| Comune di Cassino | ufficiale | 18 | https://www.comune.cassino.fr.it/it-it/vivere-il-comune/eventi/il-natale-a-cassino-e-magia-il-29-novembre-l-accensione-delle-luminarie-e-dell-albero-133792-1-711d3d837bed39ce8f01fdedb09c3230 (+9 altre pagine) | 2026-12-30 |
| Visit Atina | ufficiale | 15 | https://visitatina.com/notizie/atina-borgo-del-natale-2026 | 2026-12-12 |
| Frosinone Today (programma del Comune di Ceccano) | stampa | 14 | https://www.frosinonetoday.it/eventi/natale-a-ceccano-2026.html | 2026-12-13 |
| Visit Anagni | ufficiale | 14 | https://visitanagni.com/eventi-item.php?id=1523 (+1 altre pagine) | 2026-12-12 |
| cheventi.it: Cassino | aggregatore | 13 | https://www.cheventi.it/eventi/2026-pizza-no-limit-cassino-fr-3 (+12 altre pagine) | 2026-12-20 |
| CiociariaNews | stampa | 12 | https://www.ciociarianews.it/2026/12/08/eventi-natale-ad-arce-2026-27-dal-6-dicembre-allepifania-un-mese-di-appuntamenti | 2026-12-12 |
| Il Quotidiano del Lazio | stampa | 11 | https://www.ilquotidianodellazio.it/weekend-lazio-21-22-novembre-2026-sagre-mercatini-eventi.html (+1 altre pagine) | 2026-12-30 |
| Cinema Teatro Manzoni | ufficiale | 10 | https://manzoni.18tickets.it/ (+1 altre pagine) | 2026-12-30 |
| Ciociaria Oggi | stampa | 9 | https://www.ciociariaoggi.it/news/frosinone/320370/il-natale-del-capoluogo-si-accende-sara-magico.html | 2026-12-05 |
| Sora24 | stampa | 9 | https://www.sora24.it/eventi (+2 altre pagine) | 2026-12-25 |
| Comune di Veroli | ufficiale | 5 | https://www.comune.veroli.fr.it/eventi/Domeniche-al-cinema.html (+4 altre pagine) | 2026-11-26 |
| Comune di Fiuggi | ufficiale | 4 | https://comune.fiuggi.fr.it/eventi/3693491/fiuggi-christmas-village (+3 altre pagine) | 2026-12-17 |
| TuttoCassino | aggregatore | 4 | https://tuttocassino.it/eventi (+3 altre pagine) | 2027-01-01 |
| CheSagra – Radici di Natale | aggregatore | 3 | https://chesagra.it/lazio/lt/minturno/la-magia-del-natale | 2026-12-14 |
| Ministero della Cultura | ufficiale | 3 | https://cultura.gov.it/evento/4-novembre-2026-alla-torre-di-cicerone (+2 altre pagine) | 2026-11-03 |
| Il Tacco di Bacco - Eventi a Cassino | aggregatore | 3 | https://iltaccodibacco.it/cassino | 2026-11-04 |
| Ricerca web: Isola del Liri | aggregatore | 2 | https://ilborghista.it/events/cascata-di-vino-2026-3-edizione-proloco-citta-di-liri (+1 altre pagine) | 2026-12-28 |
| Ricerca web: Frosinone | aggregatore | 2 | http://lazio.piazzainfesta.it/frosinone/street-market-227376 (+1 altre pagine) | 2026-12-22 |
| VisitLazio – Regione Lazio | ufficiale | 2 | https://www.visitlazio.com/eventi-lazio/il-natale-monticiano-2026 (+1 altre pagine) | 2026-12-30 |
| Visit Valle di Comino | stampa | 2 | https://visitvalledicomino.com/en/eventi/2a-polentata-di-alvito-in-piazza-della-vittoria (+1 altre pagine) | 2026-12-03 |
| alatriturismo.it | stampa | 1 | https://www.alatriturismo.it/images/eventi/1875/40c766a7-1e19-4682-9d78-f3c61b443240.jpg | 2026-12-30 |
| Comune di Arce | ufficiale | 1 | https://www.comune.arce.fr.it/tipi_evento/evento-culturale | 2026-12-29 |
| comune.frosinone.it | stampa | 1 | https://comune.frosinone.it/novita/natale-a-frosinone-si-accendono-le-luci-il-6-dicembre-in-via-aldo-moro-il-7-allo-scalo | 2026-12-30 |
| Ricerca web: Cassino | aggregatore | 1 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-cinema-teatro-manzoni-cassino | 2026-12-23 |
| Eventi One | organizzatore | 1 | https://eventione.it/e/17/concerto-di-natale | 2026-12-03 |
| Ricerca web: Monte San Giovanni Campano | aggregatore | 1 | https://www.informazioni.it/lazio/frosinone/monte-san-giovanni-campano/monte-san-giovanni-campano-monte-music-malto-appuntamento-26-27-giugno-a-via-valle | 2026-12-27 |
| lacicala.org | stampa | 1 | https://www.lacicala.org/serrone-natale-2026-un-calendario-di-eventi-tra-presepi-concerti-spettacoli-e-tradizioni-11423 | 2026-12-30 |
| La Provincia Frosinone | stampa | 1 | https://laprovinciafrosinone.it/2026/11/04/creativita-e-territorio-alatri-si-accende-con-larte-di-esprimersi-luce-propria | 2026-11-04 |
| Parco Naturale dei Monti Aurunci | ufficiale | 1 | https://www.parcoaurunci.it/man_dettaglio.php?id=145236 | 2026-12-29 |
| Piazzapaese | aggregatore | 1 | https://piazzapaese.it/evento/bella-e-la-bestia-cassino-2027-01-03 | 2026-12-30 |
| Ricerca web: Frosinone | aggregatore | 1 | https://portaleventi.it/evento/un-natale-da-capoluogo-a-frosinone | 2026-12-22 |
| Teatro Comunale di Fiuggi | organizzatore | 1 | https://teatrofiuggi.it/ | 2026-12-02 |
| Trovasagre | aggregatore | 1 | https://trovasagre.com/evento/un-viale-di-sapori-piedimonte-san-germano-fr-2026 | 2026-11-20 |

## Abruzzo

### L'Aquila (AQ)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Stabile d'Abruzzo | organizzatore | 19 | https://teatrostabile.abruzzo.it/presentata-la-stagione-teatrale-aquilana-2027 (+4 altre pagine) | 2026-12-30 |
| Il Capoluogo | stampa | 17 | https://www.ilcapoluogo.it/2026/12/06/avezzano-60-appuntamenti-per-il-natale-2026 | 2026-12-11 |
| Visit Castel di Sangro (da ReteAbruzzo) | stampa | 11 | https://visitcasteldisangro.com/natale-rivisondoli-2026-eventi | 2026-12-13 |
| News Town L'Aquila | stampa | 9 | https://news-town.it/2026/12/05/eventi/natale-a-tagliacozzo-dal-6-dicembre-al-17-gennaio-ricco-calendario-di-eventi | 2026-12-08 |
| Associazione Dimore Storiche Italiane | organizzatore | 8 | https://www.associazionedimorestoricheitaliane.it/ | 2026-12-30 |
| Cavalierenews | stampa | 7 | https://cavalierenews.it/luco-dei-marsi-parte-incanto-di-natale-dal-13-dicembre-al-17-gennaio-programma-completo-tra-albero-in-piazza-concerti-befana-e-festa-del-mondo-agricolo-fucense | 2026-12-11 |
| CentroAbruzzoNews | stampa | 7 | https://www.centroabruzzonews.com/2026/12/sulmona-il-cartellone-natalizio-2026.html | 2026-12-09 |
| notizie.it L'Aquila | stampa | 6 | https://laquila.notizie.it/eventi (+1 altre pagine) | 2026-12-31 |
| Abruzzo24ore | stampa | 5 | https://abruzzo24ore.tv/news/Peppe-Servillo-e-Cristiano-Califano-portano-Napulitanata-a-Celano/215022.htm (+4 altre pagine) | 2026-12-14 |
| Abruzzo Daily | stampa | 5 | https://abruzzodaily.it/news/citta/laquila/laquila-il-concerto-di-simona-molinari-apre-il-cartellone-2026-2027-del-teatro-dei-99/12287 | 2026-12-30 |
| AbruzzoWeb | stampa | 5 | https://www.abruzzoweb.it/natale-a-pizzoli-eventi-allinsegna-della-solidarieta-con-musica-e-teatro (+2 altre pagine) | 2026-12-14 |
| i-ticket (biglietteria) | aggregatore | 5 | https://www.i-ticket.it/location/teatro-dei-marsi-avezzano | 2026-11-04 |
| LaquilaBlog | stampa | 5 | https://laquilablog.it/mercatini-di-natale-2026-a-laquila-e-provincia | 2026-12-08 |
| L'Aquila Congressi | organizzatore | 5 | https://www.laquilacongressi.it/evento (+4 altre pagine) | 2026-11-14 |
| SiViaggia | stampa | 4 | https://siviaggia.it/notizie/sagre-feste-abruzzo-novembre-2026/606004 | 2026-11-03 |
| Ricerca web: L'Aquila | aggregatore | 3 | https://www.eventbrite.it/e/biglietti-percorso-di-filosofia-attiva-2006717961442 (+2 altre pagine) | 2026-12-27 |
| Abruzzo Independent | stampa | 2 | https://abruzzoindependent.it/news/CostellAzioni-il-gran-finale-accende-il-Teatro-Comunale-Mannoia-Consoli-Santamaria-e-Minaccioni/27185.htm | 2026-11-30 |
| AbruzzoABC | aggregatore | 1 | https://abruzzoabc.it/evento/treno-storico-dei-mercatini-di-natale-da-sulmona | 2026-12-12 |
| Abruzzo Turismo (Regione Abruzzo) | ufficiale | 1 | https://abruzzoturismo.it/it/eventi/natale-nel-borgo-di-tussio-2026-prata-dansidonia-aq | 2026-12-03 |
| Barattelli Concerti | organizzatore | 1 | https://barattelli.it/home_slides/9319 | 2026-11-04 |
| Ricerca web: L'Aquila | aggregatore | 1 | https://www.cheventi.it/eventi/2026-one-of-the-strokes-live-al-biergarten-laquila-aq | 2026-12-21 |
| Comune di Celano | ufficiale | 1 | https://comune.celano.aq.it/novita/celano-un-natale-di-musica-cultura-e-tradizioni-oltre-un-mese-di-eventi-per-tutte-le-generazioni | 2026-12-12 |
| Ricerca web: Avezzano | aggregatore | 1 | https://eventi-italiani.it/eventi/teatro/roberto-saviano-evento-napoli-2027 | 2027-01-01 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/09/23/valentina-mira-presenta-tutto-il-furore-a-bitonto | 2026-11-16 |
| Sherrita Duran | organizzatore | 1 | https://sherrita.com/concerti/celano-27-dicembre-2026 | 2026-12-12 |
| Slowdrive Abruzzo | stampa | 1 | https://www.slowdriveabruzzo.it/eventi/serenata-di-capodanno-a-pettorano-sul-gizio | 2027-01-01 |

### Teramo (TE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Abruzzo24ore | stampa | 27 | https://abruzzo24ore.tv/news/Natale-a-Montorio-al-Vomano-presepi-concerti-e-tre-appuntamenti-con-Stu-Gold/215745.htm (+3 altre pagine) | 2026-12-11 |
| Abruzzonews | stampa | 26 | https://www.abruzzonews.eu/atri-citta-natale-2026-2027-eventi-programma-698774.html (+3 altre pagine) | 2026-12-28 |
| Slowdrive Abruzzo | stampa | 18 | https://www.slowdriveabruzzo.it/eventi/natale-a-tortoreto (+1 altre pagine) | 2027-01-01 |
| cheventi.it: Teramo | aggregatore | 7 | https://www.cheventi.it/eventi/2026-thc-diy-prod-night-mud-unsafe-rupe-teramo-te (+6 altre pagine) | 2026-12-28 |
| Comune di Atri | ufficiale | 6 | https://www.comune.atri.te.it/it/news/il-teatro-specchio-della-vita-sei-grandi-storie-per-la-stagione-di-prosa-2026-2027-del-teatro-comunale-di-atri (+1 altre pagine) | 2026-12-30 |
| Navuss | stampa | 6 | https://www.navuss.it/news/natale-teramano-62-eventi-in-citta-tutto-il-programma/7-19306.html | 2026-12-13 |
| Wallnews24 | stampa | 6 | https://wallnews24.it/giulianova-giulia-eventi-natale-2026-ecco-le-trenta-date-tra-lido-paese-e-frazioni | 2026-12-11 |
| AbruzzoABC – Natale ad Alba Adriatica 2026 | aggregatore | 4 | https://abruzzoabc.it/evento/natale-alba-adriatica-villa-flaiani (+1 altre pagine) | 2026-12-23 |
| Comune di Mosciano Sant'Angelo | ufficiale | 4 | https://www.comune.mosciano.te.it/eventi/natale-in-gospel/20-53.html (+3 altre pagine) | 2026-12-22 |
| Regione Abruzzo - Abruzzo Turismo | ufficiale | 3 | https://www.abruzzoturismo.it/it/eventi/dieci-anni-dal-sisma-2016-2026-dentro-il-restauro-teramo-e-provincia-dellaquila (+1 altre pagine) | 2026-11-03 |
| Ricerca web: Roseto degli Abruzzi | aggregatore | 1 | https://abruzzoinvacanza.net/blog/eventi-in-abruzzo-dicembre | 2026-12-23 |
| Ricerca web: Teramo | aggregatore | 1 | https://angelipierre.it/eventi/natale-al-cerchio-nove-club-teramo-25-dicembre-2026 | 2026-12-22 |
| Ricerca web: Teramo | aggregatore | 1 | https://bandtop.it/events/mud-unsafe-rupe-live-garage-7-9-26-dicembre-2026 | 2026-12-22 |
| Ricerca web: Silvi | aggregatore | 1 | https://www.eventipescara.it/natale-2026-a-silvi-tutto-sul-magico-programma | 2026-12-25 |
| Ricerca web: Teramo | aggregatore | 1 | https://www.faitango.it/event-page-177887/nochecita-de-montmartre | 2026-12-22 |
| Ricerca web: Teramo | aggregatore | 1 | https://sagramap.com/evento/natale-teramano-teramo | 2026-12-31 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/caccia-allaffare-a-montorio-al-vomano-2-e-3-gennaio-2027-in-piazza-diamante | 2027-01-01 |

### Pescara (PE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| IlPescara | stampa | 48 | https://www.ilpescara.it/eventi (+2 altre pagine) | 2026-12-30 |
| Visit Città Sant'Angelo | organizzatore | 30 | https://visitcittasantangelo.it/evento (+13 altre pagine) | 2026-12-28 |
| cheventi.it: Pescara | aggregatore | 26 | https://www.cheventi.it/regioni/abruzzo/pescara/pescara (+14 altre pagine) | 2026-12-29 |
| Comune di Montesilvano | ufficiale | 11 | https://www.comune.montesilvano.pe.it/Novita/Notizie/Montesilvano-XMAS-Fest-2026 | 2026-12-09 |
| Società del Teatro e della Musica Luigi Barbara | organizzatore | 11 | https://socteatromusica.it/ (+1 altre pagine) | 2027-01-01 |
| Abruzzo Popolare | stampa | 10 | https://www.abruzzopopolare.com/2026/11/14/calendario-eventi-natalizi-a-pescara | 2026-12-06 |
| Comune di Pescara – FLA 2026 | ufficiale | 8 | https://www.comune.pescara.it/novita/dal-5-all8-novembre-gli-eventi-del-fla-2026-quattro-giorni-per-farsi-nuove-domande | 2026-11-06 |
| Eventi Pescara | stampa | 4 | https://www.eventipescara.it/eventipescaraedintorni/eventi-a-breve (+3 altre pagine) | 2026-12-31 |
| SiViaggia | stampa | 4 | https://siviaggia.it/notizie/sagre-feste-abruzzo-novembre-2026/606004 | 2026-11-03 |
| La Dolce Vita (calendario Natale a Pescara 2026) | stampa | 3 | https://www.ladolcevita.tv/natale-pescara-2026-eventi-calendario | 2026-12-04 |
| Ricerca web: Montesilvano | aggregatore | 2 | https://abruzzo.piazzainfesta.it/montesilvano/gran-gala-dello-sport-136234 (+1 altre pagine) | 2026-12-22 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.it/e/biglietti-christmas-inside-note-di-festa-solidarieta-e-condivisione-2006691614638 (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Cepagatti | aggregatore | 1 | https://www.abruzzonews.eu/eventi-natale-2026-cepagatti-programma-completo-698511.html | 2026-12-29 |
| Regione Abruzzo - Abruzzo Turismo | ufficiale | 1 | https://www.abruzzoturismo.it/it/eventi/will-eisner-art-life-life-comics-pescara | 2026-11-03 |
| Comune di Manoppello | ufficiale | 1 | https://www.comune.manoppello.pe.it/it/eventi/natale-a-manoppello-736908 | 2027-01-01 |
| Fondazione Pescarabruzzo | ufficiale | 1 | https://fondazionepescarabruzzo.it/will-eisner-al-clap-museum-la-mostra-inaugura-sabato-28-novembre | 2026-11-04 |
| NewsAbruzzo | stampa | 1 | https://www.newsabruzzo.it/2026/12/pescara-appuntamenti-natalizi-dal-4-dicembre-a-pescara | 2026-12-05 |
| Ricerca web: Montesilvano | aggregatore | 1 | https://portaleventi.it/evento/mettici-il-cuore-a-montesilvano | 2026-12-22 |

### Chieti (CH)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Chieti: chietitoday.it, agenda eventi | stampa | 22 | https://www.chietitoday.it/eventi (+2 altre pagine) | 2026-12-31 |
| Teatro Marrucino di Chieti, prosa | ufficiale | 20 | https://www.teatromarrucino.eu/ (+7 altre pagine) | 2026-12-30 |
| Vedere Vasto (da Comune di Vasto) | stampa | 12 | https://www.vederevasto.it/eventi-natale-vasto-2026-il-calendario-completo | 2026-12-09 |
| AbruzzoLive | stampa | 11 | https://abruzzolive.it/chieti-si-accende-per-natale-presentato-il-programma-degli-eventi | 2026-12-04 |
| cheventi.it: Chieti | aggregatore | 9 | https://www.cheventi.it/eventi/2026-standard-showdown-chieti-ch-6 (+8 altre pagine) | 2026-12-22 |
| Eventi Pescara | stampa | 9 | https://www.eventipescara.it/natale-2026-a-francavilla-ecco-il-calendario-completo | 2026-12-13 |
| Cityrumors Abruzzo (cartellone del Comune di Ortona) | stampa | 6 | https://www.cityrumorsabruzzo.it/chieti/segui-la-luce-vivi-il-natale-a-ortona-ecco-il-cartellone-degli-eventi-delle-festivita.html | 2026-12-08 |
| Comune di Lanciano | ufficiale | 6 | https://www.comune.lanciano.ch.it/Vivere-il-comune/Eventi/Trent-anni-in-un-canto (+5 altre pagine) | 2027-01-01 |
| Comune di Chieti | ufficiale | 5 | https://comune.chieti.it/novita/chieti-presenta-il-cartellone-degli-eventi-natalizi-tante-novit-eccole | 2026-12-06 |
| Teatro Fenaroli Lanciano | ufficiale | 5 | https://www.teatrofenaroli.it/ | 2026-11-04 |
| Comune di San Salvo – San Salvo si veste di magia | ufficiale | 4 | https://comune.sansalvo.ch.it/notizie/3692989/san-salvo-si-veste-magia | 2026-12-14 |
| SiViaggia | stampa | 4 | https://siviaggia.it/notizie/sagre-feste-abruzzo-novembre-2026/606004 | 2026-11-03 |
| Ricerca web: San Giovanni Teatino | aggregatore | 3 | https://www.abruzzonews.eu/concerti-chieti (+2 altre pagine) | 2026-12-27 |
| Ricerca web: Chieti | aggregatore | 2 | https://www.cittando.com/it/eventi/chieti/questo-weekend | 2026-12-22 |
| Ricerca web: Vasto | aggregatore | 2 | https://www.teatro.it/spettacoli/vasto/palasport/programmazione | 2027-01-01 |
| Abruzzo24ore – Natale nel quartiere Santa Rita a Lanciano | stampa | 1 | https://abruzzo24ore.tv/news/Lanciano-Natale-nel-quartiere-Santa-Rita-tra-mercatini-musica-e-presepe-vivente/215577.htm | 2026-12-14 |
| Ricerca web: Ortona | aggregatore | 1 | https://www.abruzzopopolare.com/2026/12/02/natale-a-ortona-musica-spettacoli-e-tradizioni | 2026-12-23 |
| Ricerca web: Atessa | aggregatore | 1 | https://chiaroquotidiano.it/2026/12/28/atessa-saluta-il-2026-con-la-magia-del-natale-della-cartoons-orchestra | 2026-12-29 |
| Chocofestival Chieti (sito ufficiale) | organizzatore | 1 | https://www.chocofestival.it/ | 2026-11-04 |
| Ricerca web: Chieti | aggregatore | 1 | https://festscanner.com/it/event/daniele-baldelli-pres-la-notte-degli-angeli-chieti-2026-12-25 | 2026-12-22 |
| Ricerca web: Chieti | aggregatore | 1 | https://portaleventi.it/evento/natale-di-vasco-con-i-kom-a-chieti | 2026-12-22 |
| Ricerca web: San Giovanni Teatino | aggregatore | 1 | https://san-giovanni-teatino.virgilio.it/eventi | 2026-12-27 |
| Slowdrive Abruzzo | stampa | 1 | https://www.slowdriveabruzzo.it/eventi/tombola-umana-san-salvo | 2027-01-01 |
| Ricerca web: Vasto | aggregatore | 1 | https://teatrorossetti.it/ | 2027-01-01 |
| TgMax | stampa | 1 | https://tgmax.it/lanciano-serata-al-fenaroli-in-memoria-di-lorenzo-costantini | 2026-12-11 |
| Ricerca web: Vasto | aggregatore | 1 | https://vastoweb.com/2026/12/comunita/a-vasto-un-concerto-di-beneficenza-domenica-27-dicembre | 2026-12-22 |

## Molise

### Campobasso (CB)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| MyNews - Natale a Termoli 2026, il programma completo | stampa | 40 | https://mynews.it/natale-a-termoli-2026-oltre-un-mese-di-eventi-luci-musica-e-novita-tra-il-borgo-e-il-centro (+2 altre pagine) | 2026-12-30 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| Piazza in Festa Molise | aggregatore | 14 | https://molise.piazzainfesta.it/ (+4 altre pagine) | 2026-12-31 |
| Primonumero | stampa | 12 | https://www.primonumero.it/2026/12/la-gioia-del-natale-campobasso-accende-le-feste-un-mese-di-eventi-per-tutti-i-gusti/1530917857 | 2026-12-12 |
| Ricerca web: Campobasso | aggregatore | 6 | https://eventimolise.it/event (+5 altre pagine) | 2026-12-22 |
| isNews | stampa | 5 | https://www.isnews.it/2026/12/04/al-via-la-gioia-del-natale-oltre-cento-appuntamenti-per-le-feste-natalizie-e-di-fine-anno (+1 altre pagine) | 2026-12-22 |
| MACTE (Fondazione MACTE) | ufficiale | 4 | https://www.fondazionemacte.com/it/programma (+1 altre pagine) | 2026-12-26 |
| Nel Molise | stampa | 4 | https://nelmolise.it/2026/12/il-carnevale-di-larino-in-gara-per-il-carnevale-dellanno-2027-il-carnevale-piu-amato-ditalia-ecco-come-votare | 2026-12-31 |
| Molisenews24 | stampa | 3 | https://www.molisenews24.it/eventi-molise-3-novembre-2026-140315.html | 2026-11-03 |
| PrimoPiano Molise - Il cartellone «La gioia del Natale» di Campobasso | stampa | 3 | https://primopianomolise.it/citta/campobasso/160132/oltre-100-eventi-per-stare-insieme-e-fare-comunita-ecco-il-cartellone-per-le-feste | 2026-12-07 |
| cheventi.it: Termoli | aggregatore | 2 | https://www.cheventi.it/eventi/2026-capodanno-in-molise-termoli-cb (+1 altre pagine) | 2026-12-12 |
| notizie.it Campobasso | stampa | 1 | https://campobasso.notizie.it/lupara-borgo-del-presepe-quattro-appuntamenti-di-natale | 2026-12-29 |
| Festival in Italia | aggregatore | 1 | https://www.festivalinitalia.it/festival/presepe-vivente-san-polo-matese | 2026-12-08 |
| Il Sole 24 Ore | stampa | 1 | https://ilsole24ore.com/art/la-fiaba-accesa-larino-AJNQnwYC | 2026-12-11 |
| Molise Network | stampa | 1 | https://www.molisenetwork.net/2026/10/08/gildone-giro-di-san-martino-sapori-musica-tradizione | 2026-11-03 |

### Isernia (IS)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Piazza in Festa Molise | aggregatore | 14 | https://molise.piazzainfesta.it/ (+4 altre pagine) | 2026-12-31 |
| isNews Molise - stagione 2026-2027 dell'Auditorium | stampa | 13 | https://www.isnews.it/2026/10/24/isernia-presentata-la-stagione-2026-2027-dellauditorium-10-settembre-1943 (+1 altre pagine) | 2026-12-31 |
| Molisenews24 | stampa | 10 | https://www.molisenews24.it/isernia-auditorium-2026-27-da-lor3n-a-fiorella-mannoia-141285.html (+2 altre pagine) | 2026-12-31 |
| cheventi.it: Isernia | aggregatore | 7 | https://www.cheventi.it/regioni/molise/isernia/isernia (+3 altre pagine) | 2026-11-23 |
| Informamolise | stampa | 2 | https://informamolise.com/post/appuntamenti-del-dicembre-del-fuoco-di-agnone-ricco-calendario-tra-cultura-musica-ed-enogastronomi | 2026-12-08 |
| La 'Ndocciata di Agnone (Comune, associazione e Pro Loco) | organizzatore | 2 | https://www.ndocciataagnone.it/2026/11/01/torna-il-mese-del-fuoco-di-agnone-svelate-le-date-2026-della-ndocciata-e-della-festa-dei-fuochi-rituali-2 | 2026-11-04 |
| notizie.it Campobasso | stampa | 1 | https://campobasso.notizie.it/molise-mostre-e-rassegne-tra-dicembre-e-gennaio-le-date | 2027-01-01 |
| Sagritaly | aggregatore | 1 | https://sagritaly.com/territorio/eventi-e-sagre/i-presepi-nel-presepe | 2026-12-08 |

## Campania

### Caserta (CE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Pubblico Campano | organizzatore | 101 | https://www.teatropubblicocampano.com/spettacoli/2026-2027-il-solito-napoletano (+33 altre pagine) | 2027-01-01 |
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| CasertaNews – Eventi | stampa | 50 | https://www.casertanews.it/eventi (+4 altre pagine) | 2026-12-26 |
| Comune di Aversa – calendario «Natale ad Aversa 2026» | ufficiale | 36 | https://media.larampa.news/2026/12/Natale_ad_Aversa_2026_revisionato-1.docx.pdf | 2026-12-08 |
| Pro Loco Aversa Normanna | organizzatore | 33 | https://prolocoaversa.it/evento (+30 altre pagine) | 2026-12-31 |
| cheventi.it: Caserta | aggregatore | 26 | https://www.cheventi.it/regioni/campania/caserta/caserta (+21 altre pagine) | 2026-12-30 |
| Reggia di Caserta | ufficiale | 17 | https://reggiadicaserta.cultura.gov.it/iniziative (+14 altre pagine) | 2026-12-30 |
| Comune di Carinaro | ufficiale | 16 | https://www.comune.carinaro.ce.it/it-it/vivere-il-comune/eventi (+7 altre pagine) | 2026-12-27 |
| Natale a Caserta 2026 (La Mia Campania) | stampa | 12 | https://news.lamiacampania.it/it/eventi/natale-a-caserta-2026-borbonatale-tra-mercatini-luminarie-concerti-ed-eventi-nei-borghi | 2026-12-13 |
| BelvedereNews | stampa | 7 | https://belvederenews.net/xxi-mostra-darte-presepiale-si-rinnova-la-tradizione-del-presepe-con-un-ricco-programma-di-eventi-inserito-nel-programma-del-natale-a-maddaloni | 2026-12-08 |
| Napoli da Vivere | stampa | 7 | https://www.napolidavivere.it/2026/12/11/sagre-feste-e-mercatini-di-natale-dal-10-al-13-dicembre-2026 | 2026-12-12 |
| Ricerca web: Aversa | aggregatore | 6 | https://culturace.it/teatroalcolico | 2026-12-22 |
| Ricerca web: Santa Maria a Vico | aggregatore | 5 | https://campaniaevents.eu/location/santa-maria-a-vico/?post_type=event (+2 altre pagine) | 2027-01-01 |
| Napolike | stampa | 5 | https://www.napolike.it/reggia-di-caserta-visite-guidate-e-trekking-fino-a-dicembre-2026 | 2026-11-03 |
| Radio Caserta TV | stampa | 5 | https://radiocasertatv.it/dopo-anni-di-attesa-caserta-si-riprende-il-capodanno-presentato-stamattina-il-natale-a-caserta-2026-dal-7-dicembre-un-cartellone-ricco-di-eventi-per-animare-il-centro-e-sostenere-il-commercio-local (+1 altre pagine) | 2026-12-05 |
| Trovanapoli (calendario Reggia in Musica) | stampa | 5 | https://trovanapoli.it/news/reggia-di-caserta-reggia-in-musica-concerti-fino-26-dicembre-2026 (+1 altre pagine) | 2026-12-30 |
| Ricerca web: Marcianise | aggregatore | 4 | https://www.biglietti.com/luoghi/teatro-ariston-marcianise | 2026-12-22 |
| Ministero della Cultura | ufficiale | 4 | https://cultura.gov.it/evento/anfiteatro-campano-aperture-gratuite-il-10-e-il-4-novembre (+3 altre pagine) | 2026-11-03 |
| Ricerca web: Sant'Arpino | aggregatore | 4 | https://eventi-italiani.it/eventi/concerti/semplicemente-andre-al-teatro-lendi-di-santarpino (+1 altre pagine) | 2026-12-27 |
| TorreSette | stampa | 4 | https://www.torresette.news/rubriche/eventi/2026/12/27/notte-bianca-caserta-svelato-il-programma-tre-giorni-di-musica-spettacoli-ed-eventi | 2026-12-29 |
| Comune di Trentola Ducenta | ufficiale | 3 | https://www.comune.trentoladucenta.ce.it/it/eventi/accendiamo-le-luci (+2 altre pagine) | 2026-11-22 |
| Caserta Focus | stampa | 2 | https://casertafocus.net/home/?Itemid=135&catid=13:caserta-dintorni&id=79154:natale-2026-evento-pro-telethon-al-teatro-garibaldi-il-16-dicembre-musica-e-solidarieta-a-santa-maria-capua-vetere&option=com_content&view=article (+1 altre pagine) | 2026-12-08 |
| Itinerari nel Gusto | aggregatore | 2 | https://www.itinerarinelgusto.it/eventi/grape-a-riardo-8636 (+1 altre pagine) | 2026-11-03 |
| Ricerca web: Casagiove | aggregatore | 1 | https://www.agenzianova.com/news/campania-a-casagiove-in-scena-orphans-a-napoli-omaggio-a-roberto-de-simone | 2026-12-27 |
| Caserta Web | stampa | 1 | https://casertaweb.com/notizie/immacolata-alla-reggia-di-caserta-apertura-straordinaria-l8-dicembre-e-concerto-in-cappella-palatina | 2026-12-01 |
| Ricerca web: Caserta | aggregatore | 1 | https://codiceitalia.com/il-medico-dei-maiali-caserta-bizzarri-montanari-2027 | 2026-12-31 |
| Comune di Capua | ufficiale | 1 | https://comune.capua.ce.it/it/novita/page/avviso-pubblico-per-la-presentazione-di-istanza-di-occupazione-temporanea-di-suolo-pubblico-delle-postazioni-disponibili-per-commercio-alimentare-e-non-alimentare-per-il-periodo-4-febbraio-9-febbraio-2027-140a-edizione-del-carnevale-di-capua | 2026-12-30 |
| Comune di San Nicola la Strada | ufficiale | 1 | https://www.comune.sannicolalastrada.ce.it/it/eventi/un-albero-per-non-dimenticare | 2026-12-22 |
| Ricerca web: Aversa | aggregatore | 1 | https://www.disconapoli.it/serata/euphoria-christmas-edition-ai-magazzini-fermi | 2026-12-22 |
| Ricerca web: Sant'Arpino | aggregatore | 1 | https://www.etes.it/categories/2 | 2026-12-27 |
| Ricerca web: Mondragone | aggregatore | 1 | https://eventioggi.eu/inserzione/natale-a-mondragone-2026-programma-del-villaggio-delle-feste-dal-5-dicembre-al-6-gennaio | 2026-12-23 |
| Ricerca web: Santa Maria a Vico | aggregatore | 1 | https://www.fullsong.it/concerti/santa-maria-a-vico | 2026-12-27 |
| il Tacco di Bacco - Aron Quartet | aggregatore | 1 | https://iltaccodibacco.it/en/campania/eventi/333154.html | 2026-11-04 |
| Ricerca web: Sessa Aurunca | aggregatore | 1 | https://www.initaly.it/it/articolo/a-sessa-aurunca-arriva-la-mostra-fuoco-e-fiamme-48658 | 2026-12-24 |
| Omniadigitale | stampa | 1 | https://www.omniadigitale.it/cultural-christmas-villages-castel-volturno | 2026-12-12 |
| Ricerca web: Gricignano di Aversa | aggregatore | 1 | https://pupia.tv/it/aree/campania/caserta-provincia/gricignano-di-aversa/page/8 | 2026-12-29 |
| sagrahunters.it | stampa | 1 | https://www.sagrahunters.it/sagre/festa-di-sant-antuono-macerata-campania-2027 | 2026-12-30 |
| Ricerca web: Caserta | aggregatore | 1 | https://www.sarnonotizie.it/reggia-di-caserta-gratis-3-gennaio-2027 | 2026-12-31 |
| scripomarket.com | aggregatore | 1 | https://scripomarket.com/evento/caserta-scambio-23-24-gennaio-2027 | 2027-01-01 |
| Ricerca web: Aversa | aggregatore | 1 | https://www.turismocampano.it/eventi/natale-ad-aversa-aversa-2026 | 2026-12-22 |

### Benevento (BN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Pubblico Campano | organizzatore | 19 | https://www.teatropubblicocampano.com/spettacoli/2026-2027-la-sciantosa (+3 altre pagine) | 2026-12-30 |
| Anteprima24 | stampa | 7 | https://anteprima24.it/benevento/natale-foglianise-calendario-eventi | 2026-12-11 |
| Lab TV | stampa | 7 | https://labtv.net/cultura/eventi/2026/11/25/san-giorgio-del-sannio-si-accende-con-la-magia-del-natale-un-ricco-calendario-di-eventi-tra-tradizione-musica-e-solidarieta | 2026-12-11 |
| Napoli da Vivere | stampa | 7 | https://www.napolidavivere.it/2026/12/11/sagre-feste-e-mercatini-di-natale-dal-10-al-13-dicembre-2026 | 2026-12-12 |
| Notizie Benevento | stampa | 7 | https://notiziebenevento.it/notizia/benevento-incanto-di-natale-2026-giunta-600mila-euro (+2 altre pagine) | 2026-12-22 |
| L'Eco del Sannio | stampa | 6 | https://www.ecodelsannio.it/2026/10/10/teatro-comunale-di-benevento-la-stagione-2026-2027-nel-segno-dei-grandi-interpreti-da-gabriele-lavia-a-sergio-rubini-fino-ai-sessantanni-di-carriera-di-amedeo-minghi | 2026-12-30 |
| Infosannio News | stampa | 6 | https://infosannionews.it/attualita/2026/benevento-torna-percorsi-di-luce-al-via-la-3-edizione-della-rassegna-tra-arte-musica-teatro-e-spiritualita.html | 2026-12-02 |
| Teatro San Marco Benevento | ufficiale | 6 | https://teatrosanmarco.com/2026/08/05/partita-la-campagna-abbonamenti-per-la-stagione-del-teatro-san-marco-di-benevento (+1 altre pagine) | 2026-12-31 |
| BeneventoNews24 | stampa | 4 | https://www.beneventonews24.it/2026/09/22/benevento-accademia-di-santa-sofia-otto-mesi-di-musica-teatro-e-danza | 2026-12-31 |
| Benevento Centro | stampa | 2 | https://www.beneventocentro.it/eventi/come-d-incanto-il-natale-al-castello-di-ceppaloni (+1 altre pagine) | 2026-11-30 |
| Solot Compagnia Stabile di Benevento | organizzatore | 2 | https://solot.it/stagione-teatrale/obiettivo-t-2026-2027/rainbow (+1 altre pagine) | 2026-12-30 |
| ANSA | stampa | 1 | https://ansa.it/campania/notizie/2026/10/28/al-castello-di-limatola-tornano-i-mercatini-di-natale-tra-fiabe-e-magie_2beaf6ac-c8ed-4df4-b394-1d6f52e36d60.html | 2026-11-23 |
| Benevento Turismo – Comune di Benevento | ufficiale | 1 | https://beneventoturismo.it/incanto-di-natale-ecco-il-cartellone-della-rassegna | 2026-11-03 |
| binews.it | stampa | 1 | https://www.binews.it/attualita/ceppaloni-il-natale-torna-come-dincanto-spettacoli-e-mercatini-tra-il-castello-e-il-borgo | 2026-11-03 |
| Piazza in Festa - Telese Terme | aggregatore | 1 | https://campania.piazzainfesta.it/en/telese-terme/christmas-events-2026-2027-185033 | 2026-12-13 |
| cheventi.it: Benevento | aggregatore | 1 | https://www.cheventi.it/eventi/2026-amedeo-colella-e-i-guarracini-sei-regine-sfortunate-benevento-bn | 2026-11-21 |
| Ministero della Cultura | ufficiale | 1 | https://cultura.gov.it/evento/teatro-romano-di-benevento-4-novembre-2026 | 2026-11-03 |
| eCampania | stampa | 1 | https://www.ecampania.it/evento/eventi/512859/santagata-de-goti-si-accende-per-il-natale-torna-sotto-una-buona-stella.html | 2026-11-03 |
| Magico Natale a Telese Terme | aggregatore | 1 | https://festivalinitalia.it/festival/magico-natale-telese-terme | 2026-12-19 |
| Ricerca web: Sant'Agata de' Goti | aggregatore | 1 | https://www.fremondoweb.com/eventi-nel-sannio/santagata-de-goti-oltre-15mila-presenze-per-sotto-una-buona-stella | 2026-12-29 |
| Pro Loco Castelvenere | organizzatore | 1 | https://www.prolococastelvenere.it/2026/10/27/festa-del-novello-castagne-e-grottone-7-8-novembre-2026 | 2026-11-03 |

### Napoli (NA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Pubblico Campano | organizzatore | 107 | https://www.teatropubblicocampano.com/spettacoli/2026-2027-il-solito-napoletano (+33 altre pagine) | 2027-01-01 |
| cheventi.it: Napoli | aggregatore | 73 | https://www.cheventi.it/regioni/campania/napoli/napoli (+59 altre pagine) | 2026-12-31 |
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Teatro Trianon Viviani | ufficiale | 59 | https://www.teatrotrianon.org/programmazione (+1 altre pagine) | 2026-12-29 |
| NapoliToday – Eventi | stampa | 53 | https://www.napolitoday.it/eventi | 2026-12-31 |
| RDS | stampa | 53 | https://www.rds.it/scopri/magazine/musica/concerti-2027-italia-calendario-date-artisti-stadi-palasport-biglietti | 2026-12-30 |
| Comune di Napoli | ufficiale | 35 | https://www.comune.napoli.it/novita/il-natale-nelle-municipalita-promosso-e-sostenuto-dallassessorato-al-turismo-e-alle-attivita-produttive (+2 altre pagine) | 2026-12-13 |
| Comune di Sorrento – programma natalizio | ufficiale | 30 | https://comune.sorrento.na.it/it/novita/page/sorrento-il-programma-di-appuntamenti-natalizi (+5 altre pagine) | 2026-12-11 |
| Comune di Piano di Sorrento | ufficiale | 27 | https://comune.pianodisorrento.na.it/it/news/rassegna-degli-eventi-natalizi-napul-e-natale (+23 altre pagine) | 2026-12-28 |
| Concerti Italia – Napoli | aggregatore | 23 | https://www.concerti-italia.it/concerti/campania/napoli | 2027-01-01 |
| Duel Club | organizzatore | 23 | https://duelclub.it/events (+7 altre pagine) | 2027-01-01 |
| Comune di Anacapri | ufficiale | 22 | https://www.comune.anacapri.na.it/it/eventi/anacapri-canta (+21 altre pagine) | 2026-12-24 |
| Ricerca web: Napoli | aggregatore | 19 | https://campaniaevents.eu/event/avanspettacolo-in-scena-al-teatro-toto-di-napoli (+8 altre pagine) | 2027-01-01 |
| Napoli da Vivere | stampa | 18 | https://napolidavivere.it/2026/12/09/natale-a-ercolano-2026 (+2 altre pagine) | 2026-12-12 |
| Teatro di San Carlo - calendario spettacoli | ufficiale | 18 | https://www.teatrosancarlo.it/spettacoli (+3 altre pagine) | 2026-11-30 |
| ecampania.it | aggregatore | 16 | https://www.ecampania.it/evento/eventi/544853/procida-festeggia-il-natale-un-villaggio-fino-al-10-gennaio-e-la-pista-sul-ghiaccio-a-marina-grande.html (+1 altre pagine) | 2026-12-12 |
| Comune di Quarto | ufficiale | 14 | https://comune.quarto.na.it/vivere-il-comune/eventi/?scaduti=true (+13 altre pagine) | 2026-12-31 |
| Eventbrite | aggregatore | 14 | https://www.eventbrite.it/e/dove-sono-tickets-2005173251172 (+13 altre pagine) | 2026-12-31 |
| TorreSette – Natale a Oplonti 2026 | stampa | 14 | https://torresette.news/attualita/2026/12/07/torre-annunziata-natale-a-oplonti-2026-ecco-il-programma-completo-degli-eventi (+1 altre pagine) | 2026-12-14 |
| ilbotteghino - concerti in Campania | aggregatore | 13 | https://ilbotteghino.com/concerti-in-campania | 2026-11-06 |
| Teatro Elicantropo Napoli | ufficiale | 13 | https://www.teatroelicantropo.com/stagione-2026-2027 (+1 altre pagine) | 2026-12-30 |
| Comune di Melito di Napoli | ufficiale | 11 | https://comune.melito.na.it/vivere-il-comune/eventi (+10 altre pagine) | 2026-12-12 |
| Comune di Sant'Agnello | ufficiale | 11 | https://www.comune.sant-agnello.na.it/vivere-il-comune/eventi/programma-degli-eventi-viviamo-il-natale-a-santagnello-2026-2027 (+8 altre pagine) | 2026-12-30 |
| Ministero della Cultura | ufficiale | 11 | https://cultura.gov.it/evento/4-novembre-al-mann-2026 (+10 altre pagine) | 2027-01-01 |
| AboutSorrento (programma del Comune) | stampa | 9 | https://aboutsorrento.com/cosa-vedere/santagnello/natale-sant-agnello-2026-viviamo-il-natale-programma | 2026-12-03 |
| Feltrinelli Editore | organizzatore | 9 | https://www.feltrinellieditore.it/appuntamenti/2026/11/13/incontro-con-fumettibrutti-a-napoli (+8 altre pagine) | 2026-12-05 |
| Teatro Augusteo - concerti/eventi 2026/27 | ufficiale | 9 | https://www.teatroaugusteo.it/1/concerti_eventi_2026_27_1363682.html | 2026-11-06 |
| Associazione Dimore Storiche Italiane | organizzatore | 8 | https://www.associazionedimorestoricheitaliane.it/ | 2026-12-30 |
| Città della Scienza – Calendario eventi | ufficiale | 8 | https://www.cittadellascienza.it/calendario-eventi (+2 altre pagine) | 2026-11-06 |
| Comune di Forio | ufficiale | 8 | https://www.comune.forio.na.it/en-us/vivere-il-comune/eventi (+4 altre pagine) | 2026-12-24 |
| Eventbrite | aggregatore | 7 | https://www.eventbrite.com/e/una-risata-in-piu-tickets-2006376644554 (+6 altre pagine) | 2026-12-26 |
| LaPresse | stampa | 7 | https://www.lapresse.it/cultura/2026/12/03/capodanno-2026-a-napoli | 2026-12-04 |
| Museo Madre Napoli | ufficiale | 7 | https://www.madrenapoli.it/mostre (+4 altre pagine) | 2026-12-29 |
| Vesuvio Live (programma Comune di Napoli) | stampa | 7 | https://vesuviolive.it/eventi/548203-natale-napoli-2026-eventi-gratis-sacro-sud-altri-natali-programma (+1 altre pagine) | 2026-12-31 |
| 2anews – Natale a Giugliano «La città si ritrova» | stampa | 6 | https://2anews.it/natale-a-giugliano-al-via-il-cartellone-la-citta-si-ritrova-un-mese-di-eventi-tra-il-centro-e-la-fascia-costiera | 2026-12-14 |
| CulturaSpettacolo | stampa | 6 | https://culturaspettacolo.it/2026/11/30/dicembre-a-sala-ichos-2026-il-teatro-racconta-interroga-e-fa-sognare-dall11-al-20-dicembre-2026-al-teatro-sala-ichos-di-napoli-san-giovanni-a-teduccio | 2026-12-02 |
| Parco Archeologico di Ercolano - Ministero della Cultura | ufficiale | 6 | https://ercolano.cultura.gov.it/ultimi-sabato-disponibili-prenotazioni-ancora-aperte | 2026-11-05 |
| Il Roma | stampa | 6 | https://www.ilroma.net/sezioni/736/eventi (+2 altre pagine) | 2027-01-01 |
| Nuova Orchestra Scarlatti | organizzatore | 6 | https://www.nuovaorchestrascarlatti.it/eventi | 2026-12-27 |
| Ricerca web: Acerra | aggregatore | 5 | https://campania.piazzainfesta.it/acerra (+4 altre pagine) | 2026-12-22 |
| Museo e Real Bosco di Capodimonte | ufficiale | 5 | https://capodimonte.cultura.gov.it/dal-30-giugno-al-13-dicembre-2026-il-festival-movimentale-al-museo-e-real-bosco-di-capodimonte (+1 altre pagine) | 2026-11-06 |
| Ricerca web: Saviano | aggregatore | 5 | https://www.glartent.com/IT/Saviano/104263904614922/Teatro-Auditorium-di-Saviano | 2026-12-25 |
| ilmattino.it | stampa | 5 | https://www.ilmattino.it/napoli/area_metropolitana/saviano_carnavale_se_chiammava_47_edizione_si_parte_16_gennaio_fucarone-9980289.html | 2026-12-31 |
| Marigliano.net | stampa | 5 | https://www.marigliano.net/2026/12/carnevale-di-saviano-2027-tutte-le-date-delle-sfilate-dei-carri-allegorici/127789 | 2026-12-31 |
| Teatro di Napoli | ufficiale | 5 | https://www.teatrodinapoli.it/stagione (+2 altre pagine) | 2026-11-30 |
| Comune di Casoria – Natale, eventi a Casoria e Arpino | ufficiale | 4 | https://comune.casoria.na.it/novita/natale-eventi-a-casoria-e-arpino | 2026-12-14 |
| Il Taccuino di Bacco - Eventi Mugnano di Napoli e dintorni | aggregatore | 4 | https://iltaccodibacco.it/mugnano-di-napoli (+2 altre pagine) | 2027-01-01 |
| Comune di Pompei | ufficiale | 4 | https://pompeiisites.org/event/neurosis-anfiteatro-degli-scavi (+3 altre pagine) | 2026-12-29 |
| Ricerca web: Piano di Sorrento | aggregatore | 4 | https://www.sorrentoweb.com/eventi (+1 altre pagine) | 2026-12-27 |
| Teatro Diana Napoli | ufficiale | 4 | https://teatrodiana.it/ | 2026-11-06 |
| Teatro Politeama - Napoli | ufficiale | 4 | https://www.teatropoliteama.it/ | 2026-11-06 |
| Comune di Pozzuoli | ufficiale | 3 | https://www.comune.pozzuoli.na.it/it/eventi/cinema-per-bambini-the-polar-express (+2 altre pagine) | 2026-12-31 |
| Calendario Eventi isola d'Ischia | aggregatore | 3 | https://eventi.ischia.it/calendario/eventi (+1 altre pagine) | 2026-12-25 |
| Ricerca web: Cardito | aggregatore | 3 | https://napoliclick.it/cardito-si-accende-per-le-feste-musica-tradizione-e-sport-inclusivo-fino-allepifania | 2026-12-24 |
| Ricerca web: Ischia | aggregatore | 3 | https://news.ischia.it/eventi-ad-ischia/Giorni/12-25-2026/241 | 2026-12-25 |
| Pomigliano Teatro Festival – Racconti d'Inverno Atto II | organizzatore | 3 | https://pomiglianoteatrofestival.it/pomigliano-teatro-festival-2026-racconti-dinverno-atto-secondo | 2026-12-14 |
| Vivaticket - Teatro San Carlo | ufficiale | 3 | https://teatrosancarlo.vivaticket.it/en/location/teatro-san-carlo/16565 (+1 altre pagine) | 2026-11-30 |
| Ricerca web: Casalnuovo di Napoli | aggregatore | 2 | https://www.biglietti.com/luoghi/cine-teatro-magic-vision-casalnuovo-di-napoli | 2026-12-22 |
| Ricerca web: San Giorgio a Cremano | aggregatore | 2 | https://www.clappit.com/biglietti/lanovabeat-orchestra-26-dicembre-2026-macadam-cantiere-delle-arti-viaggianti-san-giorgio-a-cremano-43912.html (+1 altre pagine) | 2026-12-22 |
| Comune di Castellammare di Stabia | ufficiale | 2 | https://comune.castellammare-di-stabia.napoli.it/tipi_evento/evento-culturale (+1 altre pagine) | 2026-12-31 |
| Comune di Torre del Greco | ufficiale | 2 | https://comune.torredelgreco.na.it/vivere-il-comune/eventi/natale-2026-a-torre-del-greco | 2026-12-29 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.co.uk/e/quasi-amicia-napoli-tickets-2006065788776 (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Forio | aggregatore | 2 | https://fuoriporta.app/feste/a-natale-vola-a-forio-2026 (+1 altre pagine) | 2026-12-25 |
| Ricerca web: Giugliano in Campania | aggregatore | 2 | https://primafilaticket.it/eventi | 2026-12-21 |
| Ricerca web: Somma Vesuviana | aggregatore | 2 | https://www.teatro.it/spettacoli/torre-annunziata/biglietti (+1 altre pagine) | 2027-01-01 |
| Università Federico II - Notizie | ufficiale | 2 | https://www.unina.it/it/w/corpi-spazi-suoni-luce-il-cinema-di-mario-martone (+1 altre pagine) | 2026-11-06 |
| Ricerca web: Ischia | aggregatore | 2 | https://www.visitischia.info/eventi/categoria/natale-ad-ischia/2026-11 | 2026-12-25 |
| Ricerca web: Caivano | aggregatore | 1 | https://www.aeroitalia.com/evento/116377/etta-segrate-2027-02-26 | 2026-12-22 |
| Ricerca web: Torre Annunziata | aggregatore | 1 | https://www.ansa.it/campania/notizie/2026/12/18/natale-si-rinnova-lappuntamento-col-presepe-vivente-napoletano-folkloristico_799f4f30-c81c-406c-ba30-adcdcf878b32.html | 2026-12-22 |
| Ricerca web: Ercolano | aggregatore | 1 | https://arte.icrewplay.com/ercolano-capodanno-2027-orari-biglietti | 2026-12-31 |
| Arte.it - Arte e Resistenza a Napoli | aggregatore | 1 | https://www.arte.it/calendario-arte/napoli/mostra-arte-e-resistenza-a-napoli-il-percorso-creativo-di-marino-mazzacurati-104479 | 2026-11-06 |
| Ricerca web: Pozzuoli | aggregatore | 1 | https://www.ballanapoli.it/eventi/henge-at-rec-estella-boersma-jasss-jesooria-rec-club-26-12-2026 | 2026-12-21 |
| Ricerca web: Castellammare di Stabia | aggregatore | 1 | https://www.casadelcontemporaneo.it/event-pro/a-figliata | 2026-12-21 |
| Ricerca web: Caivano | aggregatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-napoli-1-gennaio-2027 | 2027-01-01 |
| Ricerca web: Casalnuovo di Napoli | aggregatore | 1 | https://www.chiesacristianadisangiorgio.it/events/show/note-di-natale | 2026-12-22 |
| Ricerca web: San Giorgio a Cremano | aggregatore | 1 | https://www.comune.sangiorgioacremano.na.it/sito/evento/217501-concerto-accordi-dinverno | 2026-12-22 |
| Ricerca web: Marano di Napoli | aggregatore | 1 | https://www.cronachedellacampania.it/2026/12/marano-settimo-concerto-pino-forever-palco-musica-inclusione | 2026-12-22 |
| Ricerca web: Acerra | aggregatore | 1 | https://culturace.it/evento/ritorno-cantare-serata-karaoke | 2026-12-22 |
| Lo Strillone | stampa | 1 | https://lostrillone.tv/news/cronaca/541990/presepe-vivente-si-ripete-da-50-anni-a-campora-le-date-e-i-sapori-del-percorso.html | 2026-11-30 |
| NapoliTime | stampa | 1 | https://napolitime.it/129467-vigilia-dellimmacolata-a-napoli-al-teatro-toto-va-in-scena-canta-napoli-3-0.html | 2026-12-01 |
| Ocean Film Festival World Tour Italia - date e biglietti | organizzatore | 1 | https://www.oceanfilmfestivalitalia.it/date-e-biglietti.html | 2026-11-06 |
| Palazzo Reale di Napoli | ufficiale | 1 | https://palazzorealedinapoli.org/evento/casa-corriere-festiaval-2026 | 2026-11-06 |
| Ricerca web: Sant'Anastasia | aggregatore | 1 | https://www.primamusic.it/2026/12/21/presepe-vivente-giocondi-anima-borgo | 2026-12-23 |
| Primanotizie (comunicato su Palazzo Reale di Napoli) | stampa | 1 | https://primanotizie.it/2026/11/26/palazzo-reale-napoli-inaugura-mostra-2 | 2026-11-30 |
| Quotidiano Nazionale | stampa | 1 | https://www.quotidiano.net/eventi/a-napoli-il-confronto-sui-porti-del-futuro-c584vy81 | 2026-11-14 |
| sagramap.com | stampa | 1 | https://sagramap.com/evento/carnevale-strianese-striano | 2026-12-30 |
| Ricerca web: Quarto | aggregatore | 1 | https://www.saimicadove.it/campania/napoli/quarto/teatro/stagione-teatrale-teatro-corona | 2027-01-01 |
| Ricerca web: Ercolano | aggregatore | 1 | https://www.salsavida.com/it/event/italy/naples-italy/sabato-latino-at-zeno-latino | 2026-12-22 |
| Spazio Mosaico - scheda evento | organizzatore | 1 | https://www.spaziomosaico.it/evento/oltre-gli-stereotipi-25-novembre-boscotrecase | 2026-11-04 |
| Comune di Napoli – Speciale Natale 2026 | ufficiale | 1 | https://static-www.comune.napoli.it/wp-content/uploads/2026/02/CittaComune-Speciale-Natale-2026.pdf | 2026-12-28 |
| Ricerca web: Torre Annunziata | aggregatore | 1 | https://www.turismocampano.it/eventi/natale-a-oplonti-a-torre-annunziata-torre-annunziata-2026 | 2026-12-22 |
| Ricerca web: Giugliano in Campania | aggregatore | 1 | https://vintagery.it/mercatini/eventi/fair-priced-vintage-giugliano-giugliano-in-campania-2027 | 2026-12-31 |
| Ricerca web: Torre del Greco | aggregatore | 1 | https://www.volwer.it/natale-torre-del-greco-eventi-mostre | 2026-12-31 |

### Avellino (AV)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Sistema Irpinia (Provincia di Avellino) | ufficiale | 28 | https://sistemairpinia.provincia.avellino.it/it/eventi/montella-ecco-la-rassegna-le-botteghe-di-natale (+11 altre pagine) | 2026-12-31 |
| AvellinoToday – Mo' vene Natale a Grottaminarda | stampa | 18 | https://avellinotoday.it/eventi/eventi-natalizi-grottaminarda.html (+1 altre pagine) | 2026-12-13 |
| Ottopagine | stampa | 11 | https://www.ottopagine.it/av/attualita/445586/natale-2026-ecco-il-cartellone-ad-avellino-10-km-di-luci-e-100-eventi.shtml | 2026-12-04 |
| Comune di Atripalda - Atripalda Letteraria | ufficiale | 8 | https://www.comune.atripalda.av.it/it/eventi/atripalda-letteraria (+1 altre pagine) | 2026-11-13 |
| eCampania | stampa | 8 | https://www.ecampania.it/evento/eventi/547931/a-pratola-serra-torna-incanto-di-natale.html | 2026-12-13 |
| Biglietti.com | aggregatore | 6 | https://www.biglietti.com/luoghi/teatro-carlo-gesualdo-avellino | 2026-12-30 |
| Comune di Grottaminarda | ufficiale | 6 | https://www.comune.grottaminarda.av.it/it/eventi/voci-nel-tempo (+5 altre pagine) | 2026-12-30 |
| Ricerca web: Avellino | aggregatore | 4 | https://campaniaevents.eu/location/avellino | 2026-12-31 |
| Ricerca web: Avellino | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-avellino-1-gennaio-2027 | 2026-12-31 |
| Agendaonline.it | aggregatore | 1 | https://www.agendaonline.it/teatro-carlo-gesualdo-avellino | 2026-11-04 |
| Ricerca web: Avellino | aggregatore | 1 | https://allonsy.live/it/citta/avellino | 2026-12-22 |
| Ricerca web: Mercogliano | aggregatore | 1 | https://www.capodanno31.com/offerte/capodanno-gran-cenone-con-delitto-alla-osteria-oste-contadino-av | 2026-12-28 |
| cheventi.it: Avellino | aggregatore | 1 | https://www.cheventi.it/eventi/2026-giuseppe-ninno-mandrake-citofonare-casa-imbarazzi-teatro-carlo-gesualdo-avellino-av | 2026-11-21 |
| Comune di Montoro | ufficiale | 1 | https://www.comune.montoro.av.it/it/eventi/stimmung | 2026-12-29 |
| Concerti Italia | aggregatore | 1 | https://www.concerti-italia.it/concerti/sal-da-vinci-in-concerto-a-avellino-07-novembre-2026-biglietti-e-info | 2026-11-04 |
| Corriere dell'Irpinia | stampa | 1 | https://corriereirpinia.it/torre-le-nocelle-si-accende-con-la-magia-dei-mercatini-di-natale | 2026-11-30 |
| Ricerca web: Solofra | aggregatore | 1 | https://www.eventbrite.it/e/innovazione-in-distretto-nuovo-appuntamento-a-solofra-tickets-2005500002494?aff=ebdssbcategorybrowse | 2026-12-28 |
| Feltrinelli Editore | organizzatore | 1 | https://www.feltrinellieditore.it/appuntamenti/2026/11/06/lorenzo-marone-presenta-i-sanacore-a-avellino | 2026-11-11 |
| Irpinia News | stampa | 1 | https://irpinianews.it/lauro-torna-la-magia-del-presepe-vivente-il-19-e-20-dicembre-lattesissima-xi-edizione-di-quanno-nascette-ninno | 2026-12-02 |
| Ricerca web: Avellino | aggregatore | 1 | https://oazis.app/it/evento/avellino-d-inverno-3 | 2026-12-31 |
| Ricerca web: Solofra | aggregatore | 1 | https://www.saimicadove.it/campania/avellino/solofra/concerti/franco-ricciardi-pop-medina-solofra | 2026-12-28 |
| Viaggiapiccoli | stampa | 1 | https://www.viaggiapiccoli.com/mercatini-di-natale-in-campania | 2026-12-01 |

### Salerno (SA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Teatro Pubblico Campano | organizzatore | 109 | https://www.teatropubblicocampano.com/spettacoli/2026-2027-il-solito-napoletano (+35 altre pagine) | 2026-12-30 |
| Salerno Cultura | ufficiale | 54 | https://cultura.comune.salerno.it/eventi (+4 altre pagine) | 2026-12-30 |
| cheventi.it: Salerno | aggregatore | 40 | https://www.cheventi.it/regioni/campania/salerno/salerno (+31 altre pagine) | 2026-12-27 |
| SalernoToday – Eventi | stampa | 33 | https://www.salernotoday.it/eventi (+1 altre pagine) | 2027-01-01 |
| eCampania | stampa | 25 | https://www.ecampania.it/evento/eventi/543561/il-natale-2026-di-agropoli-giorno-per-giorno-ecco-il-programma.html (+1 altre pagine) | 2026-12-13 |
| Battipaglia News (calendario del Comune di Battipaglia) | stampa | 13 | https://www.battipaglianews.it/politica/dal-comune/battipaglia-eventi-di-novembre-stasera-tammorre-senza-frontiere-in-via-italia-e-musica-al-salotto-comunale-il-calendario (+1 altre pagine) | 2026-12-08 |
| Hotel Ristorante Il Ceppo – eventi nel Cilento | aggregatore | 11 | https://www.hotelristoranteilceppo.com/hotel-agropoli/eventi-agropoli.asp | 2026-12-11 |
| Salernonotizie | stampa | 9 | https://salernonotizie.it/2026/12/01/teatro-arbostella-a-dicembre-risate-e-sfumature-noir-con-gaetano-troiano (+2 altre pagine) | 2026-12-02 |
| Ricerca web: Salerno | aggregatore | 8 | https://campaniaevents.eu/location/salerno/page/3 (+1 altre pagine) | 2026-12-31 |
| Cava Turismo | stampa | 7 | https://www.cavaturismo.it/2026/11/18/cava-de-tirreni-si-accende-per-il-natale-al-via-il-cartellone-del-natale-2026-tra-luci-cultura-musica-e-tradizioni | 2026-12-11 |
| Comune di Pagani | ufficiale | 7 | https://www.comune.pagani.sa.it/it/eventi/children-s-christmas (+6 altre pagine) | 2026-12-14 |
| Il Vescovado / NCA News | stampa | 7 | https://www.ncanews.it/it/eventi-e-spettacoli-38/natale-a-maiori-2026-oltre-un-mese-di-eventi-tra-183142/article | 2026-12-12 |
| Visit Amalfi (programma ufficiale del Comune) | ufficiale | 7 | https://www.visitamalfi.info/il-natale-ad-amalfi-ha-un-suono-una-luce-e-un-ritmo-tutto-suo-il-programma-ufficiale | 2026-12-08 |
| Ricerca web: Cava de' Tirreni | aggregatore | 4 | http://campania.piazzainfesta.it/scafati/presepe-vivente-tipico-del-settecento-189531 (+3 altre pagine) | 2026-12-22 |
| Il Tacco di Bacco | aggregatore | 4 | https://iltaccodibacco.it/agropoli | 2026-11-04 |
| Ricerca web: Pontecagnano Faiano | aggregatore | 4 | https://pontecagnanofaiano.iswebcloud.it/area_letturaNotizia/639876/pagsistema.html | 2026-12-23 |
| carnevaliditalia.it | stampa | 3 | https://carnevaliditalia.it/bozzetti-carnevale-di-maiori-2027 | 2026-12-30 |
| Feltrinelli Editore | organizzatore | 3 | https://www.feltrinellieditore.it/appuntamenti/2026/12/21/maria-nadotti-presenta-trauma-infinito-a-salerno (+2 altre pagine) | 2026-12-30 |
| SagraMap | aggregatore | 3 | https://sagramap.com/evento/gran-carnevale-di-maiori | 2026-12-30 |
| Ricerca web: Scafati | aggregatore | 3 | https://www.turismocampano.it/eventi/natale-a-scafati-scafati-2026 (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Battipaglia | aggregatore | 1 | https://www.cilentano.it/lenergia-travolgente-del-gospel-e-la-magia-del-natale-accendono-battipaglia-il-27-dicembre-arriva-il-coro-armonia | 2026-12-22 |
| Comune di Capaccio Paestum | ufficiale | 1 | https://comune.capaccio.sa.it/vivere-il-comune/eventi/paestum-experience-2026-cartellone-degli-eventi | 2026-11-27 |
| Ricerca web: Cava de' Tirreni | aggregatore | 1 | https://www.comune.cavadetirreni.sa.it/vivere-cava-de-tirreni/eventi/notte-bianca-2027 | 2026-12-31 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/biglietti-santi-francesi-live-a-salerno-unica-data-al-sud-2005922019759 | 2026-12-22 |
| Ricerca web: Sala Consilina | aggregatore | 1 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-teatro-comunale-mario-scarpetta-sala-consilina | 2026-12-28 |
| Il Borghista | aggregatore | 1 | https://www.ilborghista.it/events/49-sagra-della-castagna-e-dei-prodotti-del-sottobosco-2026-associazione-pro-loco-acerno | 2026-11-03 |
| Ricerca web: Sarno | aggregatore | 1 | https://informazione.campania.it/salerno/248916-sarno-con-i-ditelo-voi-si-apre-la-stagione-al-teatro-de-lise.html | 2026-12-23 |
| Luci d'Artista (lucidartista.it) | stampa | 1 | https://www.lucidartista.it/salerno-mostra-darte-presepiale-dal-07-novembre-2026-al-10-gennaio-2027.html | 2026-11-03 |
| Ricerca web: Salerno | aggregatore | 1 | https://oazis.app/en/event/gran-gala-di-capodanno-2027-al-teatro-municipale-giuseppe | 2026-12-31 |
| Parrocchia Gesù Risorto (Diocesi di Salerno) | organizzatore | 1 | https://parrocchiagesurisorto.it/wordpress/coro-diocesano-concerto-di-natale-2026-xiv-edizione | 2026-11-30 |
| Ricerca web: Battipaglia | aggregatore | 1 | https://www.postoriservato.it/elenco-date.html | 2026-12-22 |
| Ricerca web: Campagna | aggregatore | 1 | https://sagr.it/campania/cilento/eventi/presepe-vivente-a-campagna | 2026-12-25 |
| Ricerca web: Sarno | aggregatore | 1 | https://www.sciscianonotizie.it/sarno-il-natale-si-accende-al-teatro-luigi-de-lise-tre-grandi-appuntamenti-tra-comicita-e-tradizione-con-i-ditelo-voi-gianfranco-gallo-e-la-coppia-tartaglia-mazza | 2026-12-23 |

## Puglia

### Foggia (FG)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| eventidelgargano.it | stampa | 43 | https://eventidelgargano.it/evento/carnevale-di-manfredonia (+40 altre pagine) | 2026-12-30 |
| Puglia Culture | organizzatore | 40 | https://www.pugliaculture.it/ricerca-eventi/?parola_chiave=&citta=&categoria=&dal_giorno=&al_giorno=&pagina_corrente=circuito (+34 altre pagine) | 2027-01-01 |
| StatoQuotidiano | stampa | 37 | https://www.statoquotidiano.it/10/12/2026/monte-santangelo-oltre-50-eventi-per-il-christmas-festival/1372294 (+8 altre pagine) | 2026-12-30 |
| Regione Puglia – «Segui le stelle. Festeggia in Puglia» | ufficiale | 22 | https://enimed.regione.puglia.it/web/press-regione/-/-segui-le-stelle.-festeggia-in-puglia-presentata-la-campagna-regionale-e-il-programma-delle-feste-negli-otto-capoluoghi-della-regione | 2026-12-04 |
| ManfredoniaEventi | aggregatore | 21 | https://www.manfredoniaeventi.com/guide/natale-2026-manfredonia-gargano-eventi-programma (+3 altre pagine) | 2026-12-22 |
| cheventi.it: Foggia | aggregatore | 18 | https://www.cheventi.it/regioni/puglia/foggia (+17 altre pagine) | 2026-12-27 |
| Foggia: foggiatoday.it, agenda eventi | stampa | 17 | https://www.foggiatoday.it/eventi (+2 altre pagine) | 2026-12-31 |
| Eventi San Severo | stampa | 13 | https://www.eventisansevero.it/agenda/58-stagione-concertistica-amici-della-musica-2027 (+1 altre pagine) | 2026-12-31 |
| Teatro Umberto Giordano - Calendario | ufficiale | 11 | https://www.teatrogiordano.it/calendario.html | 2026-11-04 |
| Comune di San Giovanni Rotondo | ufficiale | 10 | https://comune.sangiovannirotondo.fg.it/it/eventi (+9 altre pagine) | 2026-12-31 |
| Viverecerignola – Villaggio di Babbo Natale e Natale al Borgo | stampa | 9 | https://vivere.me/hn7m-k | 2026-12-14 |
| Corriere Salentino | stampa | 5 | https://www.corrieresalentino.it/2026/12/torna-la-santa-allegrezza-canti-leggende-e-riti-del-natale-di-e-con-enza-pagliara-e-dario-muci-e-con-gianluca-longo-e-il-maestro-puparo-dario-de-micheli | 2026-12-04 |
| Foggia Reporter | stampa | 5 | https://foggiareporter.it/troia-34-appuntamenti-per-vivere-la-magia-delle-feste.html | 2026-12-12 |
| Telebari | stampa | 5 | https://telebari.it/spettacoli/272537-musica-presepi-e-mercatini-ecco-segui-le-stelle-il-programma-degli-eventi-natalizi-in-puglia.html | 2026-11-29 |
| Ricerca web: Cerignola | aggregatore | 2 | https://www.cerignolaviva.it/notizie/a-cerignola-il-2027-si-apre-con-il-concerto-di-mario-biondi | 2026-12-31 |
| Eventbrite | aggregatore | 2 | https://www.eventbrite.it/e/lo-struscio-tickets-2005855683345 (+1 altre pagine) | 2026-12-22 |
| Feltrinelli Editore | organizzatore | 2 | https://www.feltrinellieditore.it/appuntamenti/2026/11/10/lorenzo-marone-presenta-i-sanacore-a-lucera (+1 altre pagine) | 2026-12-05 |
| Ricerca web: Foggia | aggregatore | 2 | https://www.latestata.it/agenda-cittadina/concerto/foggia-musica-felix-2027-programma-abbonamenti-biglietti | 2026-12-31 |
| LuceraByNight | stampa | 2 | https://lucerabynight.it/artecultura-aps-un-anno-di-eventi-tra-musica-e-solidarieta | 2026-11-05 |
| Puglia Live | stampa | 2 | https://www.puglialive.net/evento/29-e-30-dicembre-a-manfredonia-arriva-il-circo-delle-meraviglie-il-primo-circo-gonfiabile-al-mondo (+1 altre pagine) | 2026-12-30 |
| Teatro Comunale Saverio Mercadante - Stagione 2026/2027 | ufficiale | 2 | https://www.teatromercadantecerignola.it/ | 2026-11-04 |
| VisitManfredonia - Orari e info | aggregatore | 2 | https://www.visitmanfredonia.com/orari-e-info | 2026-11-05 |
| Ricerca web: Foggia | aggregatore | 1 | https://andiamoinpuglia.it/eventi/i-fantasmi-di-dickens-foggia-2026 | 2026-12-21 |
| Ricerca web: Apricena | aggregatore | 1 | https://www.concerti-italia.it/concerti/claudio-baglioni-in-concerto-a-apricena-17-agosto-2027-biglietti-e-info | 2026-12-27 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/despacito-tickets-2007566417196 | 2026-12-22 |
| Ricerca web: Foggia | aggregatore | 1 | https://www.fccrotone.it/news/foggiacrotone-info-biglietti-settore-ospiti | 2026-12-31 |
| Ricerca web: Manfredonia | aggregatore | 1 | https://www.ilsipontino.net/torna-a-manfredonia-la-magia-di-sound-of-light-un-concerto-a-lume-di-candele-per-il-natale | 2026-12-22 |
| Ricerca web: Monte Sant'Angelo | aggregatore | 1 | https://iltaccodibacco.it/montesantangelo/danonperdere | 2026-12-27 |
| Ricerca web: San Severo | aggregatore | 1 | https://localtourism.it/it/evd/san-severo-stagione-teatrale-2026-27 | 2026-12-31 |
| PlayNews24 (comunicato stampa) | stampa | 1 | https://playnews24.com/2026/11/05/orta-nova-sound-lab-domenica-8-novembre-sfilata-e-concerto-con-la-storica-banda-di-rutigliano | 2026-11-06 |
| RutiglianoOnline (comunicato stampa) | stampa | 1 | https://www.rutiglianoonline.it/notizie/attualita/15491-la-storica-banda-di-rutigliano-protagonista-all-orta-nova-sound-lab.html | 2026-11-06 |
| Ricerca web: Monte Sant'Angelo | aggregatore | 1 | https://sagramap.com/evento/monte-santangelo-christmas-festival | 2026-12-27 |
| Ricerca web: Foggia | aggregatore | 1 | https://www.teatro.it/spettacoli/foggia/umberto-giordano/2026-2027/pinuccio-inferno-italia | 2026-12-21 |
| Ricerca web: Foggia | aggregatore | 1 | https://todopuglia.it/eventi/victoria-station-foggia-3017 | 2026-12-21 |
| Ricerca web: Lucera | aggregatore | 1 | https://www.visitlucera.it/mezzo-secolo-di-musica-e-tradizione-sabato-26-dicembre-a-lucera-la-50a-edizione-del-concerto-di-natale-della-corale-santa-cecilia-don-e-di-giovine | 2026-12-23 |

### Bari (BA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Puglia Culture | organizzatore | 136 | https://www.pugliaculture.it/rassegna/bari-umano-collettivo-stagione-teatrale-2026-27 (+125 altre pagine) | 2026-12-30 |
| cheventi.it: Bari | aggregatore | 86 | https://www.cheventi.it/regioni/puglia/bari/bari (+65 altre pagine) | 2027-01-01 |
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Fondazione Teatro Petruzzelli | ufficiale | 51 | https://www.fondazionepetruzzelli.it/category/eventi (+3 altre pagine) | 2026-12-29 |
| Il Tacco di Bacco | aggregatore | 32 | https://iltaccodibacco.it/puglia/eventi/340095.html (+6 altre pagine) | 2026-12-11 |
| La Gazzetta del Mezzogiorno | stampa | 26 | https://lagazzettadelmezzogiorno.it/news/gazzetta-weekend/2242115/ecco-cosa-fare-in-puglia-e-basilicata-nel-weekend-dall-11-al-13-dicembre-2026.html (+2 altre pagine) | 2026-12-31 |
| Demodè Club | organizzatore | 23 | https://demodeclub.it/eventi (+5 altre pagine) | 2026-12-31 |
| Bari: baritoday.it, agenda eventi | stampa | 22 | https://www.baritoday.it/eventi (+2 altre pagine) | 2027-01-01 |
| Regione Puglia – «Segui le stelle. Festeggia in Puglia» | ufficiale | 22 | https://enimed.regione.puglia.it/web/press-regione/-/-segui-le-stelle.-festeggia-in-puglia-presentata-la-campagna-regionale-e-il-programma-delle-feste-negli-otto-capoluoghi-della-regione | 2026-12-04 |
| Comune di Altamura | ufficiale | 19 | https://www.comune.altamura.ba.it/it/eventi (+16 altre pagine) | 2026-11-26 |
| PugliaLive | stampa | 18 | https://www.puglialive.net/mola-di-bari-apre-le-porte-alla-magia-con-la-casa-del-natale-100-occasioni-per-vivere-insieme-le-festivita-2026-2027 (+6 altre pagine) | 2026-12-30 |
| MolfettaLive - Torna a Molfetta il Festival Viator | stampa | 10 | https://molfettalive.it/2026/11/02/torna-a-molfetta-il-festival-viator | 2026-11-05 |
| Eventbrite | aggregatore | 9 | https://www.eventbrite.it/o/080-stand-for-bari-122039581701 (+8 altre pagine) | 2026-12-22 |
| Comune di Bitonto | ufficiale | 8 | https://www.comune.bitonto.ba.it/it/eventi (+7 altre pagine) | 2026-12-31 |
| AltamuraLive (programma «Un Magico Natale 2026») | stampa | 7 | https://altamuralive.it/2026/12/04/un-magico-natale-2026-il-programma-delle-feste-ad-altamura | 2026-12-09 |
| CoratoLive | stampa | 7 | https://coratolive.it/2026/12/09/natale-a-corato-orizzonti-puglia-presenta-10-appuntamenti-fra-cultura-musica-e-solidarieta (+1 altre pagine) | 2026-12-11 |
| Polignano a Mare eventi | aggregatore | 7 | https://www.polignanoamare.eu/eventi-polignano-a-mare.php?evento=natale-a-polignano-a-mare | 2026-12-11 |
| Visit Mola di Bari | ufficiale | 7 | https://www.visitmoladibari.it/evento (+4 altre pagine) | 2026-11-27 |
| Antenna Sud | stampa | 6 | https://antennasud.com/puglia-culture-una-settimana-di-teatro-tra-grandi-nomi-e-prime-nazionali | 2026-11-21 |
| Carnevale di Putignano | organizzatore | 6 | https://www.carnevalediputignano.it/carnevale-di-putignano-2027-ecco-le-date-della-633a-edizione | 2026-12-30 |
| Comune di Monopoli | ufficiale | 6 | https://www.comune.monopoli.ba.it/Vivere-il-Comune/Eventi/Partenze-la-stagione-teatrale-del-Radar-2026-2027 (+5 altre pagine) | 2026-12-29 |
| Noi Notizie (comunicato del Comune) | stampa | 6 | https://noinotizie.it/10-12-2026/polignano-a-mare-accende-il-natale | 2026-12-11 |
| Teatro Palatour Frecciarossa - Stagione 2026/27 | ufficiale | 6 | https://palatour.it/ | 2026-11-04 |
| EnjoyLive | stampa | 5 | https://www.enjoylive.travel/it/bari-petruzzelli-programma | 2026-11-30 |
| Telebari | stampa | 5 | https://telebari.it/spettacoli/272537-musica-presepi-e-mercatini-ecco-segui-le-stelle-il-programma-degli-eventi-natalizi-in-puglia.html | 2026-11-29 |
| Amici della Musica di Monopoli - Stagione concertistica | organizzatore | 4 | https://www.amicimusicamonopoli.com/brochure | 2026-11-05 |
| notizie.it Bari | stampa | 4 | https://bari.notizie.it/eventi | 2027-01-01 |
| L'Opinionista | stampa | 4 | https://lopinionista.it/concerti-dicembre-2026-232689.html | 2026-12-01 |
| Trullo Rosy – guida a Locorotondo | stampa | 4 | https://trullo-rosy.it/guide/luci-di-natale-locorotondo | 2026-12-13 |
| Buonasera24 | stampa | 3 | https://www.buonasera24.it/news/speciale-festivita/934803/cosa-fare-in-puglia-concerti-festival-sagre-e-spettacoli-da-taranto-a-bari.html | 2026-11-24 |
| Comune di Alberobello | ufficiale | 3 | https://www.comune.alberobello.ba.it/vivere-il-comune/eventi/alberobello-inaugura-il-natale-nei-viali-dellex-hotel-dei-trulli (+2 altre pagine) | 2026-11-28 |
| Corato News24 City | stampa | 3 | https://corato.news24.city/2026/11/27/carnevale-coratino-2027-al-via-le-iscrizioni-per-la-47a-edizione | 2026-12-31 |
| prolococorato.it | stampa | 3 | https://www.prolococorato.it/2026/11/26/regolamento-carnevale-coratino-2027-47-edizione | 2026-12-31 |
| Puglia.com | stampa | 3 | https://puglia.com/carnevale-putignano-2027-festa-delle-propaggini-sfilate-febbraio | 2026-12-31 |
| Ricerca web: Corato | aggregatore | 3 | http://puglia.piazzainfesta.it/corato/se-frisc-quaratin-215424 (+1 altre pagine) | 2026-12-22 |
| Comune di Polignano a Mare | ufficiale | 2 | https://www.comune.polignanoamare.ba.it/Vivere-il-Comune/Eventi/La-notte-di-San-Silvestro-in-piazza (+1 altre pagine) | 2026-12-29 |
| Comune di Rutigliano | ufficiale | 2 | https://www.comune.rutigliano.ba.it/vivere-il-comune/eventi/lo-spazio-delle-donne (+1 altre pagine) | 2026-12-22 |
| Ricerca web: Corato | aggregatore | 2 | https://eventi-italiani.it/eventi/arte-e-cultura/sconfinare-venerdi-culturali-corato | 2027-01-01 |
| Ricerca web: Alberobello | aggregatore | 2 | https://www.fullsong.it/concerti/Alberobello | 2026-12-29 |
| giraitalia.com | stampa | 2 | https://www.giraitalia.com/carnevale/puglia | 2026-12-30 |
| Pugliareporter | stampa | 2 | https://www.pugliareporter.com/2026/11/25/puglia-segui-le-stelle-festeggia-in-puglia-presentata-la-campagna-regionale-e-del-programma-delle-feste-negli-otto-capoluoghi-della-regione | 2026-12-06 |
| SiViaggia | stampa | 2 | https://siviaggia.it/notizie/sagre-feste-puglia-novembre-2026/606020 | 2026-11-03 |
| Ricerca web: Bari | aggregatore | 2 | https://www.ticketone.it/city/bari-221/venue/teatro-petruzzelli-19364 | 2026-12-21 |
| Ricerca web: Bitonto | aggregatore | 1 | https://www.affaritaliani.it/puglia/eleganzissima-drusilla-foer-al-teatro-coviello-bitonto-e-teatro-apollo-lecce-778595.html | 2026-12-31 |
| Comune di Casamassima - Homepage | ufficiale | 1 | https://www.comune.casamassima.ba.it/ | 2026-11-04 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/omaggio-a-fabrizio-de-andre-con-i-maltesi-28-anniversario-tickets-2006753121607 | 2026-12-22 |
| Ricerca web: Molfetta | aggregatore | 1 | https://ilfattodimolfetta.it/2026/12/23/molfetta-gran-concerto-capodanno-2027-sant-achille | 2026-12-31 |
| Ricerca web: Monopoli | aggregatore | 1 | https://oazis.app/it/evento/serie-c-26-27-monopoli-altamura | 2027-01-01 |
| Palazzo Fontana - Eventi | aggregatore | 1 | https://palazzofontana.it/eventi | 2026-11-05 |
| Ricerca web: Corato | aggregatore | 1 | https://portaleventi.it/evento/il-villaggio-di-babbo-natale-a-corato | 2026-12-22 |
| Ricerca web: Polignano a Mare | aggregatore | 1 | https://www.pugliainfesta.it/evento/18782/christmas-night.html | 2026-12-25 |
| Rinnovabili.it | stampa | 1 | https://www.rinnovabili.it/eventi/accadueo-2026 | 2026-11-14 |
| Ricerca web: Corato | aggregatore | 1 | https://www.teatro.it/spettacoli/corato/comunale/2026-2027/compagnia-nando-e-maila-ets-sonata-per-tubi | 2026-12-22 |
| Ricerca web: Bitonto | aggregatore | 1 | https://teatropubblicopugliese.vivaticket.it/ | 2026-12-31 |
| TEDx - pagina dell'evento | organizzatore | 1 | https://www.ted.com/tedx/events/67474 | 2026-11-04 |
| Ricerca web: Bitritto | aggregatore | 1 | https://telenorba.it/2026/10/05/rocky-the-musical-arriva-a-bitritto-appuntamento-il-14-e-15-gennaio-2027-al-palatour | 2026-12-29 |
| Ricerca web: Altamura | aggregatore | 1 | https://www.viaggiareinpuglia.it/it/dettaglio-evento/babbo-natale-va-pensione | 2026-12-21 |
| WeMeet - Sagra del Cardoncello | aggregatore | 1 | https://www.weroad.it/wemeet/eventi/gravina-in-puglia/sagra-del-cardoncello-394d381e-f8c6-4434-8237-156e4023f43b | 2026-11-05 |
| Ricerca web: Altamura | aggregatore | 1 | https://xceed.me/it/bari/event/xmas-night-nucle/256044 | 2026-12-21 |

### Taranto (TA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Puglia Culture | organizzatore | 79 | https://www.pugliaculture.it/evento/incontri-e-laboratori-e-teatro-dombra (+67 altre pagine) | 2027-01-01 |
| Comune di Martina Franca | ufficiale | 41 | https://www.comune.martinafranca.ta.it/Vivere-il-comune/Eventi/ARMONIE-DI-NATALE-2026 (+36 altre pagine) | 2026-12-29 |
| cheventi.it: Taranto | aggregatore | 32 | https://www.cheventi.it/regioni/puglia/taranto/taranto (+13 altre pagine) | 2026-12-31 |
| Bari: baritoday.it, agenda eventi | stampa | 16 | https://www.baritoday.it/eventi | 2027-01-01 |
| La Gazzetta del Mezzogiorno | stampa | 14 | https://lagazzettadelmezzogiorno.it/news/gazzetta-weekend/2242115/ecco-cosa-fare-in-puglia-e-basilicata-nel-weekend-dall-11-al-13-dicembre-2026.html | 2026-12-11 |
| Manduria e dintorni (programma del Comune di Manduria) | stampa | 12 | https://manduriaedintorniap.com/2026/12/01/programma-di-natale-2026-a-manduria | 2026-12-08 |
| Quotidiano di Puglia | stampa | 11 | https://www.quotidianodipuglia.it/speciali/natale_in_puglia/taranto_natale_eventi_concerti_presepi_mercatini_programma-9946710.html | 2026-12-13 |
| Il Tacco di Bacco - Laterza | aggregatore | 9 | https://iltaccodibacco.it/puglia/eventi/333186.html (+3 altre pagine) | 2026-12-23 |
| Antenna Sud | stampa | 6 | https://antennasud.com/puglia-culture-una-settimana-di-teatro-tra-grandi-nomi-e-prime-nazionali | 2026-11-21 |
| Corriere di Puglia e Lucania | stampa | 6 | https://corrierepl.it/2026/11/19/taranto-jazz-festival-anche-dinverno | 2026-11-21 |
| MArTA - Museo Archeologico Nazionale di Taranto | ufficiale | 4 | https://museotaranto.cultura.gov.it/it/eventi/visite-guidate-novembre | 2026-11-04 |
| Senza Colonne News | stampa | 4 | https://www.senzacolonnenews.it/spettacolo/item/puglia-gli-eventi-di-oggi-21-novembre-mario-biondi-a-lecce-caravaggio-a-bari-lda-alla-fiera-del-carciofo-e-sagre-nel-weekend.html | 2026-11-21 |
| Buonasera24 | stampa | 3 | https://www.buonasera24.it/news/speciale-festivita/934803/cosa-fare-in-puglia-concerti-festival-sagre-e-spettacoli-da-taranto-a-bari.html | 2026-11-24 |
| Comune di Maruggio | ufficiale | 3 | https://comune.maruggio.ta.it/vivere-il-comune | 2027-01-01 |
| sagramap.com | stampa | 2 | https://sagramap.com/evento/carnevale-di-massafra | 2026-12-30 |
| ViviWebTv | stampa | 2 | https://viviwebtv.it/articolo/approvato-il-programma-del-74-carnevale-di-massafra_110470 | 2026-12-30 |
| Andiamo in Puglia (da Visit Massafra) | aggregatore | 1 | https://andiamoinpuglia.it/eventi/il-palazzo-incantato-di-babbo-natale-massafra-2026 | 2026-12-08 |
| DettagliDiGrottaglie | stampa | 1 | https://www.dettaglidigrottaglie.it/blog/2026/08/30/pianofestival | 2026-11-05 |
| Ricerca web: Martina Franca | aggregatore | 1 | https://www.frantoiorossoipogeo.it/biglietti/mestizo-ensemble-acustico | 2026-12-22 |
| Il Ragazzo della Via Gluck - scheda della data di Martina Franca | aggregatore | 1 | https://ilragazzodellaviagluck.com/eventi/martina-franca-teatro-nuovo-2026-11-22.html | 2026-11-05 |
| Ricerca web: Taranto | aggregatore | 1 | https://www.liveticket.it/evento.aspx?CallingPageUrl=http%3A%2F%2Fwww.liveticket.it%2Famicidellamusicataranto&Id=693910&InstantBuy=1 | 2026-12-21 |
| Ricerca web: Taranto | aggregatore | 1 | http://puglia.piazzainfesta.it/taranto/candlelight-disney-journeys-190834 | 2026-12-21 |

### Brindisi (BR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Francavilla Fontana | ufficiale | 44 | https://francavillafontana.comune.digital/eventi (+40 altre pagine) | 2026-12-31 |
| Puglia Culture | organizzatore | 43 | https://www.pugliaculture.it/evento/lei-lear (+42 altre pagine) | 2026-12-30 |
| Regione Puglia – «Segui le stelle. Festeggia in Puglia» | ufficiale | 22 | https://enimed.regione.puglia.it/web/press-regione/-/-segui-le-stelle.-festeggia-in-puglia-presentata-la-campagna-regionale-e-il-programma-delle-feste-negli-otto-capoluoghi-della-regione | 2026-12-04 |
| cheventi.it: Brindisi | aggregatore | 18 | https://www.cheventi.it/regioni/puglia/brindisi/fasano (+12 altre pagine) | 2026-12-30 |
| Quotidiano di Puglia – Natale 2026 a Brindisi e provincia | stampa | 18 | https://www.quotidianodipuglia.it/speciali/natale_in_puglia/brindisi_natale_feste_tradizione_cosa_fare-9946690.html | 2026-12-14 |
| La Gazzetta del Mezzogiorno | stampa | 14 | https://lagazzettadelmezzogiorno.it/news/gazzetta-weekend/2242115/ecco-cosa-fare-in-puglia-e-basilicata-nel-weekend-dall-11-al-13-dicembre-2026.html | 2026-12-11 |
| Comune di Fasano | ufficiale | 10 | https://www.comune.fasano.br.it/pagina133703_eventi.html | 2026-12-05 |
| Antenna Sud | stampa | 6 | https://antennasud.com/puglia-culture-una-settimana-di-teatro-tra-grandi-nomi-e-prime-nazionali | 2026-11-21 |
| il Tacco di Bacco | aggregatore | 6 | https://iltaccodibacco.it/ostuni (+2 altre pagine) | 2026-12-25 |
| Comune di Brindisi – stagione 2026-27 del Nuovo Teatro Verdi | ufficiale | 5 | https://www.comune.brindisi.it/novita/nuovo-teatro-verdi-presentata-la-stagione-2026-27-una-costellazione-di-storie | 2026-11-04 |
| Corriere Salentino | stampa | 5 | https://www.corrieresalentino.it/2026/12/torna-la-santa-allegrezza-canti-leggende-e-riti-del-natale-di-e-con-enza-pagliara-e-dario-muci-e-con-gianluca-longo-e-il-maestro-puparo-dario-de-micheli | 2026-12-04 |
| Fondazione Nuovo Teatro Verdi – programma stagione 2026-2027 | organizzatore | 4 | https://www.nuovoteatroverdi.com/programma-stagione-artistica-2026-2027 | 2026-11-03 |
| PugliaLive, eventi | stampa | 4 | https://www.puglialive.net/eventi (+1 altre pagine) | 2026-12-31 |
| Idea Radio nel Mondo | aggregatore | 3 | https://www.idearadionelmondo.it/2026/12/10/torre-santa-susanna-natale-a-torre-2026-programma-eventi (+2 altre pagine) | 2026-12-29 |
| Ricerca web: Fasano | aggregatore | 3 | https://www.teatrosocialefasano.it/eventi | 2026-12-22 |
| Ricerca web: Cisternino | aggregatore | 3 | https://trullo-rosy.it/guide/natale-a-cisternino | 2026-12-28 |
| Ricerca web: San Pietro Vernotico | aggregatore | 3 | https://www.vivalapuglia.it/eventi/natale-sampietrano-a-san-pietro-vernotico (+1 altre pagine) | 2026-12-27 |
| Comune di Francavilla Fontana - Stagione teatrale 2026/27 | ufficiale | 2 | https://www.comune.francavillafontana.br.it/Novita/Notizie/Il-programma-della-stagione-teatrale-2026-27-a-Teatro-Italia | 2026-11-05 |
| Ricerca web: San Vito dei Normanni | aggregatore | 2 | https://www.giornaledipuglia.com/2026/11/san-vito-dei-normanni-al-tex-una-nuova.html (+1 altre pagine) | 2027-01-01 |
| Vivere Fasano | stampa | 2 | https://www.viverefasano.it/2026/12/12/fasano-a-natale-2026-il-programma-di-oggi-sabato-12-dicembre-e-tutti-gli-appuntamenti-continuativi-tra-presepi-visite-guidate-e-mercatini/229672 | 2026-12-13 |
| Ricerca web: Fasano | aggregatore | 1 | https://www.apuliaticket.it/evento/fasano/presepe-vivente-pezze-di-greco-38a-edizione/43 | 2026-12-22 |
| Brindisi: brindisireport.it, agenda eventi | stampa | 1 | https://www.brindisireport.it/eventi | 2027-01-01 |
| Ricerca web: Francavilla Fontana | aggregatore | 1 | https://www.brindisitime.it/francavilla-fontana-una-nuova-stagione-teatrale-tra-grandi-interpreti-emozioni-e-storie-del-nostro-tempo | 2026-12-22 |
| Comune di Latiano | ufficiale | 1 | http://www.comune.latiano.br.it/eventi/SVEGLIAMI--QUANDO-SETTEMBRE-FINISCE-.html | 2026-11-27 |
| Comune di Ostuni | ufficiale | 1 | https://www.comune.ostuni.br.it/vivere-il-comune/eventi/ostuni-citta-che-legge-a-voce-alta | 2026-11-16 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/il-tuo-futuro-ha-piu-gusto-tickets-2004806023785 | 2026-12-26 |
| Ricerca web: Francavilla Fontana | aggregatore | 1 | https://www.findglocal.com/IT/C%C3%A9glie-Mess%C3%A1pica/226862230690607/New-Music-Promotion | 2027-01-01 |
| Ricerca web: Fasano | aggregatore | 1 | https://www.jazzfriends.it/concerti | 2026-12-22 |
| Ricerca web: Francavilla Fontana | aggregatore | 1 | https://www.lostrillonenews.it/news/216257695238/cristiano-godano-chiude-il-2026-del-circo-di-francavilla-fontana-con-il-suono-della-rabbia | 2026-12-22 |
| Ricerca web: San Vito dei Normanni | aggregatore | 1 | https://oazis.app/en/event/il-voto-di-anna | 2026-12-24 |
| Ricerca web: Carovigno | aggregatore | 1 | https://salentoilprotagonista.it/presepe-vivente-2026-carovigno | 2026-12-25 |
| VisitLatiano - Novembre 2026 | organizzatore | 1 | https://www.visitlatiano.it/2026/11 | 2026-11-05 |

### Lecce (LE)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Puglia Culture | organizzatore | 59 | https://www.pugliaculture.it/evento/laboratorio-sullinterculturalita (+54 altre pagine) | 2026-12-30 |
| cheventi.it: Lecce | aggregatore | 34 | https://www.cheventi.it/regioni/puglia/lecce/lecce (+17 altre pagine) | 2027-01-01 |
| Regione Puglia – «Segui le stelle. Festeggia in Puglia» | ufficiale | 22 | https://enimed.regione.puglia.it/web/press-regione/-/-segui-le-stelle.-festeggia-in-puglia-presentata-la-campagna-regionale-e-il-programma-delle-feste-negli-otto-capoluoghi-della-regione | 2026-12-04 |
| Comune di Gallipoli | ufficiale | 20 | https://www.comune.gallipoli.le.it/vivere-il-comune/attivita/eventi-in-evidenza/item/armonia-e-in-canto-di-natale-gli-ultimi-appuntamenti-natalizi (+3 altre pagine) | 2026-12-27 |
| Corriere Salentino | stampa | 18 | https://corrieresalentino.it/2026/11/teatri-locomotive-la-rassegna-dalle-mille-anime (+3 altre pagine) | 2026-12-12 |
| Quotidiano di Puglia – Eventi di Natale 2026 nel Salento | stampa | 16 | https://quotidianodipuglia.it/speciali/natale_in_puglia/natale_puglia_decorazioni_alberi_natale_borghi-9946680.html | 2026-12-14 |
| La Gazzetta del Mezzogiorno | stampa | 14 | https://lagazzettadelmezzogiorno.it/news/gazzetta-weekend/2242115/ecco-cosa-fare-in-puglia-e-basilicata-nel-weekend-dall-11-al-13-dicembre-2026.html | 2026-12-11 |
| Ricerca web: Ugento | aggregatore | 12 | https://ozanews.it/eventi/comune/ugento (+7 altre pagine) | 2027-01-01 |
| PugliaLive, eventi | stampa | 10 | https://puglialive.net/da-venerdi-4-a-martedi-8-dicembre-lecce-femina-la-mia-voce-e-il-mondo-intero-al-castello-carlo-v-tra-concerti-laboratori-teatro-installazioni-e-attivita-per-tutta-la-famiglia (+3 altre pagine) | 2026-12-31 |
| Teatro Politeama Greco | ufficiale | 5 | https://www.politeamagreco.it/programmazione.asp | 2026-11-04 |
| L'Opinionista | stampa | 4 | https://lopinionista.it/concerti-dicembre-2026-232689.html | 2026-12-01 |
| Senza Colonne News | stampa | 4 | https://www.senzacolonnenews.it/spettacolo/item/puglia-gli-eventi-di-oggi-21-novembre-mario-biondi-a-lecce-caravaggio-a-bari-lda-alla-fiera-del-carciofo-e-sagre-nel-weekend.html | 2026-11-21 |
| Comune di Galatone | ufficiale | 3 | https://www.comune.galatone.le.it/vivere-il-comune/eventi/galatone-dautunno-gusto-arti-e-mestieri (+2 altre pagine) | 2026-11-27 |
| Comune di Trepuzzi | ufficiale | 3 | https://comune.trepuzzi.le.it/tipi_evento/evento-sociale (+2 altre pagine) | 2026-12-09 |
| Ricerca web: Leverano | aggregatore | 3 | https://iltaccodibacco.it/leverano/concerti (+2 altre pagine) | 2026-12-27 |
| Mercatino del Gusto - San Martino e la Luce 2026 | organizzatore | 3 | https://www.mercatinodelgusto.it/ | 2026-11-05 |
| Feltrinelli Editore | organizzatore | 2 | https://www.feltrinellieditore.it/appuntamenti/2026/11/06/massimo-dalema-presenta-eravamo-comunisti-a-lecce (+1 altre pagine) | 2026-12-05 |
| lecceprima.it | stampa | 2 | https://www.lecceprima.it/eventi/un-natale-per-tutti-leverano-1-dicembre-2026.html (+1 altre pagine) | 2026-12-30 |
| Ricerca web: Lecce | aggregatore | 2 | https://oazis.app/it/evento/solonauta-lecce (+1 altre pagine) | 2026-12-31 |
| Puglia Planet | stampa | 2 | https://pugliaplanet.com/2026/11/18/american-christmas-gospel-al-teatro-apollo-arriva-il-gospel-americano | 2026-11-29 |
| SiViaggia | stampa | 2 | https://siviaggia.it/notizie/sagre-feste-puglia-novembre-2026/606020 | 2026-11-03 |
| Ricerca web: Lecce | aggregatore | 2 | https://xceed.me/it/lecce/venue/inverso | 2026-12-21 |
| Ricerca web: Casarano | aggregatore | 1 | https://www.artistidistradapuglia.it/natale-a-casarano-2026-2027-calendario-eventi-e-mercatini | 2026-12-24 |
| Ricerca web: Tricase | aggregatore | 1 | https://auroraartspace.it/ | 2026-12-25 |
| Ricerca web: Lecce | aggregatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-lecce-weekend-26-27-dicembre-2026 | 2026-12-21 |
| Ricerca web: Monteroni di Lecce | aggregatore | 1 | https://www.comune.monteroni.le.it/tipi_evento/spettacolo-teatrale | 2026-12-27 |
| Comune di Novoli | ufficiale | 1 | https://comune.novoli.le.it/notizia/festeggiamenti-civili-e-religiosi-in-onore-di-s-antonio-abate-nel-comune-di-novoli-le-per-lanno-2027-avviso-pubblico-per-levento-fieristico | 2026-12-30 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/capodanno-grand-hotel-tiziano-lecce-tickets-2005576860378 | 2026-12-26 |
| LeccéSette - Festival di Santa Cecilia | stampa | 1 | https://www.leccesette.it/news/226886061574/festival-di-santa-cecilia-il-22-novembre-2026-a-lecce | 2026-11-05 |
| Ricerca web: Nardò | aggregatore | 1 | https://www.nardonews24.it/2026/12/10/la-favola-di-natale-a-nardo-musica-magia-spettacoli-e-mercatini-tutti-gli-appuntamenti-in-programma | 2026-12-23 |
| Provincia di Lecce | ufficiale | 1 | https://www.provincia.le.it/san-martino-in-piazza-a-palazzo-adorno-la-presentazione-della-sagra-culturale-in-programma-a-monteroni-di-lecce | 2026-11-05 |
| Ricerca web: Lecce | aggregatore | 1 | https://puglia.piazzainfesta.it/lecce/la-municipal-alle-officine-cantelmo-175606 | 2026-12-21 |
| PugliaIn | stampa | 1 | https://pugliain.net/311637-natale-san-cesario-casa-babbo-natale | 2026-12-01 |
| Ricerca web: Lecce | aggregatore | 1 | https://www.saimicadove.it/puglia/lecce/lecce/teatro/back-to-hawkins-lecce | 2026-12-31 |
| Salento Sagre ed Eventi | aggregatore | 1 | https://salentosagreeventi.it/events/san-martino-in-piazza-monteroni-di-lecce-2026 | 2026-11-05 |
| Ricerca web: Maglie | aggregatore | 1 | https://www.ticketsms.it/event/Festival-90-2000-Maglie-Living-26-12-2026 | 2026-12-26 |
| WeMeet - Passeggiata sotto le stelle cadenti (Comune di Nardò) | aggregatore | 1 | https://www.weroad.it/wemeet/eventi/comune-di-nardo/passeggiata-sotto-le-stelle-cadenti-alla-palude-del-capitano-1c60abab-2451-475d-9691-927394a4f90e | 2026-11-05 |

### Barletta-Andria-Trani (BT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Puglia Culture | organizzatore | 56 | https://www.pugliaculture.it/ricerca-eventi/?parola_chiave=&citta=&categoria=&dal_giorno=&al_giorno=&pagina_corrente=circuito (+52 altre pagine) | 2027-01-01 |
| Regione Puglia – «Segui le stelle. Festeggia in Puglia» | ufficiale | 22 | https://enimed.regione.puglia.it/web/press-regione/-/-segui-le-stelle.-festeggia-in-puglia-presentata-la-campagna-regionale-e-il-programma-delle-feste-negli-otto-capoluoghi-della-regione | 2026-12-04 |
| cheventi.it: Trani | aggregatore | 18 | https://www.cheventi.it/eventi/2026-the-bumps-trani-bt (+17 altre pagine) | 2027-01-01 |
| La Gazzetta del Mezzogiorno | stampa | 14 | https://lagazzettadelmezzogiorno.it/news/gazzetta-weekend/2242115/ecco-cosa-fare-in-puglia-e-basilicata-nel-weekend-dall-11-al-13-dicembre-2026.html | 2026-12-11 |
| Spazio Duende | organizzatore | 9 | https://spazioduende.it/eventi/elenco (+5 altre pagine) | 2026-12-29 |
| Antenna Sud | stampa | 6 | https://antennasud.com/puglia-culture-una-settimana-di-teatro-tra-grandi-nomi-e-prime-nazionali | 2026-11-21 |
| il Tacco di Bacco | aggregatore | 5 | https://iltaccodibacco.it/barletta | 2026-11-04 |
| Telebari | stampa | 5 | https://telebari.it/spettacoli/272537-musica-presepi-e-mercatini-ecco-segui-le-stelle-il-programma-degli-eventi-natalizi-in-puglia.html | 2026-11-29 |
| Ricerca web: Barletta | aggregatore | 3 | https://2night.it/5e0f64-/natale-2026-atrio-22.html (+2 altre pagine) | 2026-12-22 |
| Buonasera24 | stampa | 3 | https://www.buonasera24.it/news/speciale-festivita/934803/cosa-fare-in-puglia-concerti-festival-sagre-e-spettacoli-da-taranto-a-bari.html | 2026-11-24 |
| Festival Pianistico Internazionale del Mediterraneo | organizzatore | 3 | https://www.pianofestivalmediterraneo.com/edizione-2026 | 2026-11-04 |
| Ricerca web: Andria | aggregatore | 3 | http://puglia.piazzainfesta.it/andria/la-spada-e-l-incanto-218125 (+1 altre pagine) | 2026-12-22 |
| Puglia Live | stampa | 3 | https://www.puglialive.net/evento/31-dicembre-capodanno-al-teatro-curci-di-barletta-dado-angelo-mellone-e-andrea-perroni (+2 altre pagine) | 2026-12-30 |
| Ricerca web: Andria | aggregatore | 2 | https://comune.andria.bt.it/it/news/1895666 (+1 altre pagine) | 2026-12-31 |
| Pugliareporter | stampa | 2 | https://www.pugliareporter.com/2026/11/25/puglia-segui-le-stelle-festeggia-in-puglia-presentata-la-campagna-regionale-e-del-programma-delle-feste-negli-otto-capoluoghi-della-regione | 2026-12-06 |
| Ricerca web: Barletta | aggregatore | 2 | https://xceed.me/it/barletta/venue/atrio22 (+1 altre pagine) | 2026-12-21 |
| Ricerca web: Barletta | aggregatore | 1 | https://www.barlettaviva.it/notizie/peppe-iodice-al-teatro-curci-con-ho-visto-maradona-appuntamento-il-27-dicembre | 2026-12-21 |
| Ricerca web: Andria | aggregatore | 1 | https://www.biglietti.com/luoghi/spazio-duende-andria | 2026-12-21 |
| Social del 2027-01-03 (2) | organizzatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-barletta-andria-trani-3-gennaio-2027 | 2027-01-01 |
| Ricerca web: Andria | aggregatore | 1 | https://www.clubber.agency/eventi/vincenzo-schettini-concerto-barletta-andria-trani-2026-12-27 | 2026-12-21 |
| Cultura.gov.it - 4 novembre 2026 al Museo Archeologico di Canosa | ufficiale | 1 | https://cultura.gov.it/evento/4-novembre-2026-al-museo-nazionale-archeologico-di-canosa | 2026-11-04 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/3112-capodanno-2027-plaza-barletta-velvet-tickets-2007205903891 | 2026-12-26 |
| Ricerca web: Barletta | aggregatore | 1 | https://eventi-italiani.it/eventi/teatro/stagione-teatrale-teatro-curci-barletta | 2026-12-31 |
| Ricerca web: Bisceglie | aggregatore | 1 | https://www.giraitalia.com/festival/puglia/il-borgo-natale-bisceglie-9 | 2026-12-22 |
| Ricerca web: Barletta | aggregatore | 1 | https://www.mailticket.it/evento/55776/cabaret-con-pino-campagna | 2026-12-21 |
| Ricerca web: Bisceglie | aggregatore | 1 | https://portaleventi.it/evento/presepe-vivente-del-700-napoletano-a-bisceglie | 2026-12-22 |
| Ricerca web: Barletta | aggregatore | 1 | https://www.pugliaviva.it/network/l-altra-scena-a-barletta-sabato-26-dicembre-ad-atrio22-la-comicita-travolgente-di-pino-campagna | 2026-12-21 |
| Ricerca web: Trani | aggregatore | 1 | https://www.traniviva.it/notizie/lo-spettacolo-multimediale-la-vita-in-musica-inaugura-il-2027-a-palazzo-delle-arti-beltrani-per-il-cartellone-natale-ad-arte | 2026-12-31 |
| Ricerca web: Barletta | aggregatore | 1 | https://www.viaggiareinpuglia.it/it/dettaglio-evento/christmasongs-note-natale-swing-soul-colonne-sonore | 2026-12-21 |

## Basilicata

### Potenza (PZ)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Programma «Natale in Città 2026-27» del Comune di Potenza (PDF) | stampa | 40 | https://www.antennasud.com/media/2026/11/Programma-Natale_2026-27.pdf | 2026-12-07 |
| La Gazzetta del Mezzogiorno | stampa | 21 | https://lagazzettadelmezzogiorno.it/news/gazzetta-weekend/2242115/ecco-cosa-fare-in-puglia-e-basilicata-nel-weekend-dall-11-al-13-dicembre-2026.html (+1 altre pagine) | 2026-12-11 |
| Ebas – Eventi in Basilicata | aggregatore | 15 | https://www.ebas.it/eventi (+1 altre pagine) | 2027-01-01 |
| Cineteatro Don Bosco | organizzatore | 9 | https://www.cineteatrodonbosco.com/teatro/sartoria-teatrale | 2026-12-30 |
| Città delle 100 scale festival (programma 2026) | organizzatore | 8 | https://www.cittacentoscale.it/ita/programma-2026 (+1 altre pagine) | 2026-11-03 |
| cheventi.it: Potenza | aggregatore | 3 | https://www.cheventi.it/regioni/basilicata/potenza/potenza (+2 altre pagine) | 2026-12-08 |
| TravelNoStop | stampa | 3 | https://travelnostop.com/basilicata/eventi/a-rotonda-al-via-natale-al-paese-tra-suoni-sapori-e-tradizioni_707140 | 2026-12-11 |
| Ricerca web: Potenza | aggregatore | 2 | https://buzzeventmap.com/eventi/potenza/potenza/musica | 2026-12-31 |
| Clappit (biglietteria) | aggregatore | 2 | https://www.clappit.com/biglietti/massima-potenza-iii-15-novembre-2026-palasport-avigliano-avigliano-40298.html (+1 altre pagine) | 2026-12-21 |
| Comune di Marsicovetere | ufficiale | 2 | https://www.comune.marsicovetere.pz.it/it/vivere/eventi (+1 altre pagine) | 2026-11-30 |
| Ricerca web: Potenza | aggregatore | 2 | https://portaleventi.it/evento/villaggio-natale-solidale-a-potenza | 2026-12-21 |
| SiViaggia | stampa | 2 | https://siviaggia.it/notizie/natale-basilicata-2026/611431 | 2026-12-08 |
| Carnevale di Satriano di Lucania | organizzatore | 1 | https://carnevaledisatriano.it/tag/residenza | 2026-12-30 |
| Comune di Rionero in Vulture | ufficiale | 1 | https://www.comune.rioneroinvulture.pz.it/allevents | 2026-12-07 |
| Comune di Venosa | ufficiale | 1 | https://www.comune.venosa.pz.it/schedaEventoDetail/inaugurazione-del-punto-lettura-nati-per-leggere- | 2026-11-11 |
| Il Borghista | aggregatore | 1 | https://www.ilborghista.it/events/sagra-della-strazzata-festival-dei-grani-antichi | 2026-11-04 |
| Il Mattino di Basilicata | stampa | 1 | https://ilmattinoquotidiano.it/news/basilicata-free/304396/natale-nelle-dolomiti-lucane-castelmezzano-si-trasforma-in-un-presepe-a-cielo-aperto.html | 2026-12-11 |
| il Tacco di Bacco | aggregatore | 1 | https://iltaccodibacco.it/basilicata/eventi | 2026-12-30 |
| notizie.it Potenza | stampa | 1 | https://potenza.notizie.it/eventi | 2026-12-22 |
| Ricerca web: Lavello | aggregatore | 1 | https://www.sassilive.it/cultura-e-spettacoli/terza-pagina/vivi-lavello-2-edizione-programma-evento | 2026-12-27 |
| Ricerca web: Melfi | aggregatore | 1 | https://www.vulturenews.net/santo-stefano-in-musica-a-melfi-concerto-gratuito-in-cattedrale-ecco-lappuntamento | 2026-12-25 |

### Matera (MT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Matera | aggregatore | 22 | https://www.cheventi.it/eventi/2026-e-tu-luna-matera-mt (+21 altre pagine) | 2027-01-01 |
| La Gazzetta del Mezzogiorno | stampa | 21 | https://lagazzettadelmezzogiorno.it/news/gazzetta-weekend/2242115/ecco-cosa-fare-in-puglia-e-basilicata-nel-weekend-dall-11-al-13-dicembre-2026.html (+2 altre pagine) | 2026-12-12 |
| Ebas – Eventi in Basilicata | aggregatore | 15 | https://www.ebas.it/eventi (+1 altre pagine) | 2027-01-01 |
| Matera Welcome Events | ufficiale | 10 | https://events.materawelcome.it/home (+1 altre pagine) | 2027-01-01 |
| Radio Senise Centrale | stampa | 8 | https://www.radiosenisecentrale.it/news/2026/10/09/matera-presentata-la-stagione-eventi-musicali-2026-2027-15-concerti-da-serena-autieri-ad-alberto-fortis | 2026-12-30 |
| Basilicata Media | stampa | 5 | https://basilicatamedia.it/natale-matera-2026-born-for-christmas-eventi | 2026-12-06 |
| Comune di Ferrandina | ufficiale | 4 | https://comune.ferrandina.mt.it/tipi_evento/evento-culturale (+2 altre pagine) | 2026-11-26 |
| Arte Basilicata – Eventi in Basilicata (calendario) | aggregatore | 3 | https://artebasilicata.it/eventi | 2026-11-03 |
| SassiLive | stampa | 2 | https://www.sassilive.it/events/danza-acrobatica-matera-christmas-village-piazza-vittorio-veneto-matera (+1 altre pagine) | 2026-12-22 |
| ansa.it | stampa | 1 | https://ansa.it/basilicata/notizie/2026/12/28/carnevale-di-montescaglioso-2027-cristina-davena-tra-gli-ospiti_ca1ac953-d72e-4f6a-8953-50cb30c32b14.html | 2026-12-30 |
| Clubber | aggregatore | 1 | https://www.clubber.agency/teatro/matera/i-ditelo-voi-tour-se-potrei-matera | 2026-12-31 |
| Corriere di Puglia e Lucania | stampa | 1 | https://corrierepl.it/2026/12/28/carnevale-di-montescaglioso | 2026-12-30 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/complesso-rupestre-madonna-delle-virtu-e-san-nicola-dei-greci-tickets-2005371779977 | 2026-12-27 |
| FestivalIndex | aggregatore | 1 | https://festivalindex.com/it-it/events/76832-concerto-e-festeggiamenti-di-capodanno-a-matera-2026 | 2026-12-04 |
| Il Tacco di Bacco | aggregatore | 1 | https://iltaccodibacco.it/basilicata/eventi/338542.html | 2026-11-29 |
| itinerarinelgusto.it | stampa | 1 | https://www.itinerarinelgusto.it/sagre-e-feste/sagra-del-campanaccio-di-san-mauro-forte-2159 | 2026-12-31 |
| Fondazione Matera Basilicata 2019 | organizzatore | 1 | https://www.matera-basilicata2019.it/2026/10/05/matera-2026-weekend-tra-arte-mediterraneo-e-dialogo | 2026-11-04 |
| OndaRock | stampa | 1 | https://ondarock.it/news/2026-open-sound-festival-alva-noto-adrian-sherwood-dimartino-matera-miglionico | 2026-12-02 |
| Ricerca web: Policoro | aggregatore | 1 | https://portaleventi.it/evento/natale-a-policoro | 2026-12-25 |
| Presepe Vivente nei Sassi di Matera | organizzatore | 1 | https://www.presepematera.it/ | 2026-11-04 |
| Telenorba - Mediterranean Playground | stampa | 1 | https://telenorba.it/2026/11/05/alla-scoperta-dei-giochi-antichi-con-il-mediterranean-playground-dal-6-all8-novembre-a-matera | 2026-11-05 |
| trmtv.it | stampa | 1 | https://www.trmtv.it/cultura/2026_12_26/597638.html | 2026-12-30 |

## Calabria

### Cosenza (CS)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Ci vediamo in Calabria | aggregatore | 39 | https://www.civediamoincalabria.it/eventi/concerti-in-calabria-2027-il-calendario-mese-per-mese (+1 altre pagine) | 2026-12-30 |
| cheventi.it: Cosenza | aggregatore | 26 | https://www.cheventi.it/eventi/2026-natale-al-museo-cosenza-cs (+13 altre pagine) | 2026-12-28 |
| Comune di Cosenza | ufficiale | 13 | https://www.comune.cosenza.it/it/vivere/eventi/presentazione-libro (+11 altre pagine) | 2026-12-07 |
| Cosenza Channel | stampa | 11 | https://www.cosenzachannel.it/cultura/altro-teatro-2026-2027-cosenza-cartellone-rendano-unical-r1ys6fcf | 2026-12-30 |
| CSV Cosenza | organizzatore | 7 | https://csvcosenza.it/tutto-un-altro-natale-8-spettacoli-di-solidarieta-a-cosenza-e-provincia | 2026-12-12 |
| Comune di Trebisacce | ufficiale | 6 | https://www.comune.trebisacce.cs.it/Eventi | 2026-12-28 |
| Calabria Straordinaria - Rassegna L'Altro Teatro | ufficiale | 5 | https://calabriastraordinaria.it/eventi/rassegna-laltro-teatro-teatro-rendano (+2 altre pagine) | 2026-11-04 |
| Comune di Rende | ufficiale | 5 | https://www.comune.rende.cs.it/vivere-il-comune/eventi/dattoli-si-riattiva (+4 altre pagine) | 2026-12-04 |
| Comune di Cassano all'Ionio | ufficiale | 3 | https://www.comune.cassanoalloionio.cs.it/it/eventi/la-cassano-che-non-ti-aspetti (+2 altre pagine) | 2027-01-01 |
| Cosenzapp | stampa | 3 | https://www.cosenzapp.it/capodanno-2027-calabria-cosenza-rai-radio2 | 2026-12-05 |
| LaC News24 | stampa | 3 | https://www.lacnews24.it/lacalabriavisione/eventi/assaporagionando-2026-parte-la-macchina-organizzativa-per-la-vetrina-delle-eccellenze-j5d4w181 (+2 altre pagine) | 2026-11-30 |
| Ricerca web: Amantea | aggregatore | 2 | https://calabria.jblasa.com/cosenza/eventi-sila/sila-winter-fest (+1 altre pagine) | 2026-12-27 |
| CalabriaOk (nota del Comune di Castrovillari) | stampa | 2 | https://www.calabriaok.it/castrovillari-si-veste-di-luce-inaugurate-le-luminarie-e-il-programma-del-natale-2026 | 2026-12-08 |
| Ricerca web: Corigliano-Rossano | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-cosenza-capodanno-epifania-2027 | 2026-12-31 |
| Ricerca web: Bisignano | aggregatore | 2 | https://www.cosenzaok.it/santa-sofia-depiro-viaggio-nel-mondo-delle-fiabe-con-educart-bashke (+1 altre pagine) | 2026-12-30 |
| Ricerca web: Cosenza | aggregatore | 2 | https://www.ticketone.it/venue/teatro-rendano-19504 | 2026-12-21 |
| Comune di Mendicino | ufficiale | 1 | https://www.comune.mendicino.cs.it/vivere-il-comune/eventi | 2026-12-09 |
| Comune di Spezzano Albanese | ufficiale | 1 | https://www.comune.spezzano-albanese.cs.it/vivere-il-comune/eventi/gjitonia | 2026-12-05 |
| Il Reggino | stampa | 1 | https://www.ilreggino.it/eventi/lassociazione-dimore-storiche-lancia-la-prima-edizione-nazionale-di-cortili-aperti-ecco-cosa-vedere-in-calabria-lalc9zwx | 2026-12-04 |
| Ricerca web: Cosenza | aggregatore | 1 | https://www.liveticket.it/evento.aspx?CallingPageUrl=http%3A%2F%2Fwww.liveticket.it%2Fassociazionequintieri&Id=693541&InstantBuy=1 | 2026-12-21 |
| Ricerca web: Corigliano-Rossano | aggregatore | 1 | https://www.orchestrasinfonicabrutia.com/events/christmas-brass-ottoni-e-percussioni-della-brutia | 2026-12-21 |
| Ricerca web: Montalto Uffugo | aggregatore | 1 | https://sagramap.com/evento/presepe-vivente-la-piccola-betlemme-di-montalto-uffugo | 2026-12-25 |
| Ricerca web: Rende | aggregatore | 1 | https://www.ticketmaster.it/biglietti/superclassico-di-natale-mood-social-club-rende-25-12-2026/event/w0tj59p26g0j | 2026-12-23 |

### Catanzaro (CZ)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Ci vediamo in Calabria | aggregatore | 58 | https://www.civediamoincalabria.it/eventi/concerti-in-calabria-2027-il-calendario-mese-per-mese (+3 altre pagine) | 2026-12-30 |
| Comune di Lamezia Terme | ufficiale | 58 | https://www.comune.lamezia-terme.cz.it/it/eventi/bugonia (+57 altre pagine) | 2026-12-30 |
| Comune di Catanzaro - Natale a Catanzaro 2026-27, calendario | ufficiale | 29 | https://www.comune.catanzaro.it/novita/natale-a-catanzaro-2026-27-dal-5-dicembre-al-6-gennaio-oltre-quaranta-appuntamenti-in-tutta-la-citta | 2026-12-07 |
| cheventi.it: Catanzaro | aggregatore | 17 | https://www.cheventi.it/eventi/2026-duo-zhu-rugani-catanzaro-cz (+16 altre pagine) | 2026-12-30 |
| Fondazione Politeama Catanzaro | ufficiale | 14 | https://www.politeamacatanzaro.net/stagione-artistica-2026-2027 (+1 altre pagine) | 2026-12-30 |
| AMA Calabria | organizzatore | 13 | https://www.amaeventi.org/evento/archimede-cc (+12 altre pagine) | 2027-01-01 |
| Catanzaro Channel | stampa | 10 | https://www.catanzarochannel.it/eventi/amaroni-un-natale-diverso-luci-sorrisi-tradizioni-e-solidarieta-yns3lflc (+9 altre pagine) | 2027-01-01 |
| Il Dispaccio | stampa | 7 | https://ildispaccio.it/calabria/catanzaro/2026/12/04/natale-a-catanzaro-2026-27-dal-5-dicembre-al-6-gennaio-oltre-quaranta-appuntamenti-in-tutta-la-citta | 2026-12-05 |
| Calabria Straordinaria (Regione Calabria) | ufficiale | 4 | https://calabriastraordinaria.it/eventi/lardito-rosso (+3 altre pagine) | 2026-11-03 |
| notizie.it Catanzaro | stampa | 3 | https://catanzaro.notizie.it/eventi | 2026-12-26 |
| Cosenzapp | stampa | 3 | https://www.cosenzapp.it/capodanno-2027-calabria-cosenza-rai-radio2 | 2026-12-05 |
| Ricerca web: Catanzaro | aggregatore | 2 | https://www.oraricinema.com/cinema/catanzaro/cinema-teatro-comunale | 2026-12-21 |
| ANSA | stampa | 1 | https://www.ansa.it/calabria/notizie/2026/12/04/natale-si-accende-a-catanzaro-da-paola-turci-a-marina-rei-oltre-40-eventi_ecf78173-da3a-4f51-adb0-6b55464a839b.html | 2026-12-04 |
| CatanzaroInforma | stampa | 1 | https://catanzaroinforma.it/arte-e-cultura/2026/12/01/we-pray-la-forza-del-gospel-incontra-la-solidarieta-al-teatro-comunale-di-catanzaro/435381 | 2026-12-02 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-godblesscomputersfabio-nirta-percorso-sonoro-mimmo-rotella-monumentale-2007904108239 | 2026-12-26 |
| Ricerca web: Catanzaro | aggregatore | 1 | https://www.ilcomunalecz.it/category/news-comunale | 2026-12-21 |
| Ricerca web: Catanzaro | aggregatore | 1 | https://www.infooggi.it/articolo/capodanno-2027-a-catanzaro-tra-divieti-in-centro-e-navette-per-il-concerto/159855 | 2026-12-31 |
| LaC News24 | stampa | 1 | https://www.lacnews24.it/lacalabriavisione/eventi/tuttobrunori-canzoni-e-monologhi-tutto-pronto-per-il-mini-tour-teatrale-di-brunori-sas-in-calabria-irtevuwn | 2026-11-21 |
| Ricerca web: Lamezia Terme | aggregatore | 1 | https://www.lametino.it/ultimora/lamezia-il-comune-annuncia-un-altro-concerto-appuntamento-il-3-gennaio-in-piazza-5-dicembre.html | 2026-12-31 |

### Reggio Calabria (RC)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Ci vediamo in Calabria | aggregatore | 101 | https://www.civediamoincalabria.it/eventi/teatro-cilea-di-reggio-calabria-spettacoli-2027-mese-per-mese (+20 altre pagine) | 2027-01-01 |
| Comune di Locri | ufficiale | 55 | https://locri.comune.digital/eventi (+48 altre pagine) | 2027-01-01 |
| CityNow - Reggio s'accende, il programma del Comune per il Natale 2026 (comunicato) | stampa | 46 | https://citynow.it/reggio-s-accende-programma-comune-natale-2026 (+6 altre pagine) | 2026-12-30 |
| Il Dispaccio | stampa | 11 | https://ildispaccio.it/agora/agora-reggio-calabria/2026/12/01/al-via-dal-4-dicembre-natale-a-roccella (+1 altre pagine) | 2026-12-09 |
| Il Reggino | stampa | 8 | https://www.ilreggino.it/eventi (+7 altre pagine) | 2026-12-30 |
| Calabria Straordinaria | ufficiale | 6 | https://calabriastraordinaria.it/eventi/i-treni-del-torrone (+1 altre pagine) | 2026-11-04 |
| sagrahunters.it | stampa | 5 | https://sagrahunters.it/blog/sagre-di-gennaio-2027 | 2026-12-31 |
| candle.odeonrc.it | stampa | 4 | https://candle.odeonrc.it/ | 2026-12-30 |
| Vivere Gioia Tauro – La Gioia del Natale | stampa | 4 | https://vivere.me/hnVj-k | 2026-12-14 |
| Il Calabria Jblasa - Eventi in Calabria | aggregatore | 3 | https://calabria.jblasa.com/calabria/eventi-in-calabria (+1 altre pagine) | 2026-12-26 |
| Comune di Gioiosa Ionica | ufficiale | 3 | https://www.comune.gioiosaionica.rc.it/it/eventi/natale-al-castello (+2 altre pagine) | 2026-12-23 |
| Reggio Calabria: reggiotoday.it, agenda eventi | stampa | 2 | https://www.reggiotoday.it/eventi | 2026-12-31 |
| Ricerca web: Cittanova | aggregatore | 2 | https://sagramap.com/evento/mostra-presepi-di-cittanova (+1 altre pagine) | 2026-12-30 |
| StrettoWeb | stampa | 2 | https://www.strettoweb.com/2026/12/reggio-calabria-dai-deserti-americani-al-concetto-di-casa-la-mostra-fotografica-di-martina-albertazzi/2187802 (+1 altre pagine) | 2026-12-06 |
| Calabria Magnifica | stampa | 1 | https://calabriamagnifica.it/musica-e-spettacolo/capodanno-a-reggio-calabria-gianna-nannini-in-concerto-a-piazza-indipendenza | 2026-12-04 |
| CN24TV | stampa | 1 | https://cn24tv.it/news/magia-natalizia-a-gallico-marina-con-il-borgo-dei-presepi-e-il-villaggio-delle-feste | 2026-12-02 |
| Comune di Reggio di Calabria | ufficiale | 1 | https://www.comune.reggio-calabria.it/Eventi/Details/12 | 2026-11-26 |
| Comune di Rosarno | ufficiale | 1 | https://comune.rosarno.rc.it/notizie/Fiera-di-Sant-Antonio-2026.html | 2026-12-31 |
| Corriere della Calabria | stampa | 1 | https://corrieredellacalabria.it/2026/11/26/capodanno-2027-a-reggio-calabria-ora-e-ufficiale-gianna-nannini-si-esibira-in-piazza-indipendenza | 2026-12-04 |
| Ministero della Cultura | ufficiale | 1 | https://cultura.gov.it/evento/Mercoled%C3%AC%204%20novembre%20-%20ingresso%20gratuito%20al%20MArRC | 2026-11-03 |

### Crotone (KR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Crotone | ufficiale | 34 | https://www.comune.crotone.it/vivere-il-comune/eventi (+30 altre pagine) | 2026-12-30 |
| Ci vediamo in Calabria | aggregatore | 28 | https://www.civediamoincalabria.it/eventi/concerti-in-calabria-2027-il-calendario-mese-per-mese | 2026-12-30 |
| Calabria Straordinaria - Teatro Scaramuzza | ufficiale | 14 | https://calabriastraordinaria.it/eventi/stagione-teatrale-teatro-vincenzo-scaramuzza | 2026-11-04 |
| Il Dispaccio | stampa | 8 | https://ildispaccio.it/calabria/crotone/2026/12/02/crotone-natale-al-centro-il-calendario-degli-appuntamenti-delle-festivita-natalizie | 2026-12-05 |
| CrotoneOk | stampa | 6 | https://www.crotoneok.it/cotronei-torna-la-stagione-teatrale-sei-appuntamenti-nel-2027 | 2026-12-31 |
| cheventi.it: Crotone | aggregatore | 2 | https://www.cheventi.it/regioni/calabria/crotone/crotone (+1 altre pagine) | 2026-12-01 |
| Visit Crotone | ufficiale | 2 | https://visit.crotone.it/natale-al-centro-2 | 2026-12-31 |
| Ricerca web: Crotone | aggregatore | 1 | https://portaleventi.it/evento/natale-al-centro-a-crotone | 2026-12-22 |

### Vibo Valentia (VV)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Ci vediamo in Calabria | aggregatore | 28 | https://www.civediamoincalabria.it/eventi/concerti-in-calabria-2027-il-calendario-mese-per-mese | 2026-12-30 |
| Calabria Straordinaria - Stagione Teatrale del Teatro Comunale di Vibo Valentia | ufficiale | 10 | https://calabriastraordinaria.it/eventi/stagione-teatrale-vibo-valentia (+1 altre pagine) | 2026-11-04 |
| Il Vibonese | stampa | 6 | https://www.ilvibonese.it/eventi (+5 altre pagine) | 2026-12-30 |
| cheventi.it: Vibo Valentia | aggregatore | 4 | https://www.cheventi.it/eventi/2026-alberto-greco-vibo-valentia-vv (+3 altre pagine) | 2026-12-02 |
| Tropea Tourism | stampa | 3 | https://www.tropea-tourism.com/tropea-borgo-incantato-il-centro-storico-si-prepara-al-natale | 2026-12-11 |
| Il Dispaccio | stampa | 1 | https://ildispaccio.it/agora/agora-vibo-valentia/2026/12/04/al-via-vibo-citta-del-natale-un-mese-di-festa-musica-e-magia-per-tutta-la-famiglia-programma | 2026-12-05 |
| Ricerca web: Vibo Valentia | aggregatore | 1 | https://www.informacalabria.it/vibo-gran-gala-musica | 2026-12-23 |
| Ntacalabria | stampa | 1 | https://www.ntacalabria.it/vibo-valentia/tropea-il-2-gennaio-fantastica-tropea-2027.html | 2026-12-31 |

## Sicilia

### Trapani (TP)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Balarm.it | aggregatore | 65 | http://www.balarm.it/tutti-gli-eventi-in-sicilia-di-novembre-2026 (+3 altre pagine) | 2026-12-08 |
| SiciliaSpettacoli.it | aggregatore | 23 | https://www.siciliaspettacoli.it/cartellone/?when=all&prov=TP (+9 altre pagine) | 2027-01-01 |
| Il Fatto Nisseno (comunicato del Comune di Erice) | stampa | 13 | https://ilfattonisseno.it/2026/12/ericenatale-il-borgo-dei-presepi-accende-un-mese-di-feste-dal-5-dicembre-al-6-gennaio-musica-arte-contemporanea-e-tradizione | 2026-12-11 |
| Comune di Marsala | ufficiale | 12 | https://www.comune.marsala.tp.it/it/eventi/fratelli-mancuso (+11 altre pagine) | 2026-11-10 |
| Tp24 | stampa | 12 | https://tp24.it/2026/12/05/cultura/mercatini-natalizi-cassatelle-musica-e-archeologia-il-weekend-in-provincia-di-trapani/243133 (+3 altre pagine) | 2026-12-22 |
| Comune di Mazara del Vallo | ufficiale | 9 | https://www.comune.mazaradelvallo.tp.it/it/eventi/natale-a-borgo-blu (+8 altre pagine) | 2026-12-28 |
| Comune di Trapani | ufficiale | 9 | https://comune.trapani.it/evento/i-mercatini-di-natale-di-desteenazione (+4 altre pagine) | 2026-12-29 |
| cheventi.it: Marsala | aggregatore | 8 | https://www.cheventi.it/regioni/sicilia/trapani/marsala (+7 altre pagine) | 2026-12-22 |
| West of Sicily | aggregatore | 7 | https://www.westofsicily.com/it/eventi/mazara-del-vallo/accendiamo-il-natale-2026-2027-a-mazara-del-vallo-il-programma-degli-eventi | 2026-12-09 |
| Ricerca web: Alcamo | aggregatore | 6 | https://www.moesco.it/eventi/opera-dei-pupi-al-castello-dei-conti-di-modica-2026 (+1 altre pagine) | 2026-12-22 |
| CastelvetranoSelinunte.it | stampa | 5 | https://castelvetranoselinunte.it/castelvetrano-un-natale-tra-pinocchio-e-selinunte-il-programma | 2026-12-12 |
| Comune di Valderice | ufficiale | 5 | https://www.comune.valderice.tp.it/it/eventi/divino-al-molino (+4 altre pagine) | 2026-11-15 |
| Ricerca web: Salemi | aggregatore | 3 | https://www.cataniablog.it/salemi-a-natale-2026-eventi-e-programma-fino-al-6-gennaio-2027.html | 2026-12-29 |
| Comune di Alcamo | ufficiale | 3 | https://www.comune.alcamo.tp.it/it/eventi/un-centro-di-note (+2 altre pagine) | 2026-12-31 |
| Castellammare del Golfo in vacanza - Eventi a novembre 2026 | aggregatore | 1 | https://castellammaredelgolfoinvacanza.it/blog/eventi-a-castellammare-del-golfo-novembre | 2026-11-04 |
| Ricerca web: Alcamo | aggregatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-trapani-6-gennaio-2027 | 2027-01-01 |
| Comune di Campobello di Mazara | ufficiale | 1 | https://www.comune.campobellodimazara.tp.it/vivere-il-comune | 2026-12-30 |
| Comune di Castellammare del Golfo | ufficiale | 1 | https://www.comune.castellammare.tp.it/vivere-il-comune/eventi/cartellone-grandi-eventi-2026 | 2026-11-17 |
| Comune di Salemi | ufficiale | 1 | https://www.comune.salemi.trapani.it/it/eventi/borghi-di-natale-2026-salemi-un-borgo-di-luce | 2026-12-23 |
| Ricerca web: Mazara del Vallo | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-patrimonio-storico-ed-efficienza-dellinvolucro-2005529887882?aff=ebdssbthingstodo | 2026-12-31 |
| Ricerca web: Marsala | aggregatore | 1 | https://www.eventicomunemarsala.it/eventi | 2026-12-31 |
| Ricerca web: Mazara del Vallo | aggregatore | 1 | https://portaleventi.it/evento/accendiamo-il-natale-a-mazara-del-vallo | 2026-12-22 |
| Prima Pagina Castelvetrano | stampa | 1 | https://www.primapaginacastelvetrano.it/torna-a-castelvetrano-la-celebrazione-della-festa-dellimmacolata | 2026-11-04 |
| younipa.it | aggregatore | 1 | https://www.younipa.it/event/presepe-vivente-di-custonaci-42a-edizione-grotta-mangiapane-4 | 2026-12-30 |

### Palermo (PA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Balarm.it | aggregatore | 56 | http://www.balarm.it/tutti-gli-eventi-in-sicilia-di-novembre-2026 (+1 altre pagine) | 2027-01-01 |
| younipa.it | aggregatore | 47 | https://www.younipa.it/event/piano-young (+46 altre pagine) | 2027-01-01 |
| Comune di Bagheria | ufficiale | 43 | https://www.comune.bagheria.pa.it/it/eventi (+26 altre pagine) | 2026-12-30 |
| cheventi.it: Palermo | aggregatore | 41 | https://www.cheventi.it/regioni/sicilia/palermo/palermo (+17 altre pagine) | 2026-12-31 |
| Teatro Biondo Palermo | ufficiale | 23 | https://teatrobiondo.it/calendario (+3 altre pagine) | 2026-12-29 |
| Palermo: palermotoday.it, agenda eventi | stampa | 22 | https://www.palermotoday.it/eventi (+1 altre pagine) | 2026-12-31 |
| Visit Cefalù (programma del Comune) | ufficiale | 22 | https://www.visitcefalu.com/blog/magico-natale-a-cefalu-2026 (+4 altre pagine) | 2026-12-29 |
| Comune di Cefalù | ufficiale | 17 | https://comune.cefalu.pa.it/novita/magico-natale-a-cefalu-il-programma-delle-iniziative (+1 altre pagine) | 2026-12-13 |
| Palermomania | stampa | 13 | https://www.palermomania.it/news/appuntamenti/palermo-dicembre-in-musica-al-cinematocasa-dieci-concerti-tra-jazz-canzoni-natalizie-e-swing-di-capodanno-139431.html (+1 altre pagine) | 2026-12-05 |
| SiciliaSpettacoli – Teatro Regina Margherita | aggregatore | 11 | https://www.siciliaspettacoli.it/eventi-oggi (+4 altre pagine) | 2026-12-30 |
| Comune di Palermo | ufficiale | 7 | https://www.comune.palermo.it/ (+6 altre pagine) | 2026-12-30 |
| Eventbrite | aggregatore | 6 | https://www.eventbrite.it/e/biglietti-dj-set-by-v-cataldo-2006490191175 (+5 altre pagine) | 2026-12-22 |
| Teatro Massimo di Palermo | ufficiale | 6 | https://www.teatromassimo.it/ | 2026-11-04 |
| Eventbrite | aggregatore | 3 | https://www.eventbrite.com/e/fuoriclubbing-citta-tickets-2006709288501 (+2 altre pagine) | 2026-12-22 |
| Regione Sicilia (guida) | stampa | 3 | https://regionesicilia.org/natale-a-palermo-2026 | 2026-12-06 |
| Portale del Turismo - Comune di Palermo | ufficiale | 3 | https://turismo.comune.palermo.it/palermo-welcome-accade-a-palermo-dettaglio.php?id=2117 (+1 altre pagine) | 2026-11-06 |
| Biglietti.com | stampa | 2 | https://biglietti.com/luoghi/politeama-garibaldi-palermo | 2026-11-30 |
| Ricerca web: Altofonte | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-palermo-1-gennaio-2027 (+1 altre pagine) | 2026-12-30 |
| Ricerca web: Partinico | aggregatore | 2 | https://livesicilia.it/natale-a-monreale-2026-programma-eventi (+1 altre pagine) | 2026-12-23 |
| Quotidiano di Sicilia | stampa | 2 | https://qds.it/ruoli-secondari-spettacolo-ferzan-ozpetek-abc-catania-palermo | 2026-12-01 |
| Ricerca web: Palermo | aggregatore | 2 | https://www.ticketone.it/city/palermo-223/venue/teatro-massimo-18396 (+1 altre pagine) | 2026-12-30 |
| Visit Sicily – Regione Siciliana | ufficiale | 2 | https://www.visitsicily.info/evento-new/sfincione-fest-2026 (+1 altre pagine) | 2026-11-03 |
| Social del 2027-01-03 (1) | organizzatore | 1 | https://allevents.in/palermo/dom-3-gennaio-musica-live-con-i-the-store/200031401794710 | 2027-01-01 |
| Ricerca web: Bagheria | aggregatore | 1 | https://www.bagheriaexperience.it/ | 2026-12-31 |
| BeSicily | stampa | 1 | https://besicilymag.it/2026/12/lifestyle/blufi-casa-del-natale-presepe-artistico-meccanico | 2026-12-02 |
| Ricerca web: Terrasini | aggregatore | 1 | https://www.blogsicilia.it/palermo/sax-rock-e-dj-set-tre-spettacoli-per-il-capodanno-a-al-birrificio-bruno-ribadi-di-terrasini/1351414 | 2026-12-28 |
| Comune di San Cipirello | ufficiale | 1 | https://www.comune.sancipirello.pa.it/ | 2026-12-02 |
| Ricerca web: Bagheria | aggregatore | 1 | https://www.moesco.it/eventi/buon-compleanno-guttuso-musica-natalizia-con-bequadro-a-villa-cattolica-2026 | 2026-12-22 |
| Ricerca web: Monreale | aggregatore | 1 | https://www.monrealelive.it/2026/11/30/dall8-al-30-dicembre-ce-il-mercatino-di-natale-a-monreale-tre-settimane-di-eventi-in-piazza | 2026-12-22 |
| Sagrahunters | aggregatore | 1 | https://www.sagrahunters.it/sagre/carnevale-di-termini-imerese-2027 | 2026-12-30 |
| Ricerca web: Palermo | aggregatore | 1 | https://www.saimicadove.it/sicilia/palermo/palermo/concerti/concerto-capodanno-kids-2027 | 2026-12-30 |
| Sfincione Fest | organizzatore | 1 | https://sfincionefest.it/ | 2026-11-03 |
| Sherbeth Festival | organizzatore | 1 | https://sherbeth.it/ | 2026-11-03 |
| Sicilianews24 | stampa | 1 | https://www.sicilianews24.it/palermo-si-accende-il-natale-albero-di-13-metri-al-massimo-e-oltre-100-vigili-per-capodanno-850809.html | 2026-12-05 |
| Ricerca web: Misilmeri | aggregatore | 1 | https://trainetic.io/it/gare/iv-trofeo-atletica-misilmeri-bocchiaro-ricambi-memorial | 2026-12-23 |
| Ricerca web: Palermo | aggregatore | 1 | https://www.vivaticket.com/it/ticket/gospel/315597 | 2026-12-21 |

### Messina (ME)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| cheventi.it: Messina | aggregatore | 25 | https://www.cheventi.it/regioni/sicilia/messina/messina (+8 altre pagine) | 2026-12-27 |
| Sicilia Orientale | aggregatore | 15 | https://www.siciliaorientale.com/eventi (+1 altre pagine) | 2027-01-01 |
| CityNow | stampa | 14 | https://www.citynow.it/eventi | 2026-12-30 |
| Normanno.com | stampa | 14 | https://normanno.com/eventi/natale-a-messina-2026-tutti-gli-eventi-dall-8-gicembre-al-6-gennaio | 2026-12-08 |
| SiciliaSpettacoli – cartellone Messina | aggregatore | 12 | https://www.siciliaspettacoli.it/eventi-gratis-in-sicilia (+10 altre pagine) | 2026-12-31 |
| Messina: messinatoday.it, agenda eventi | stampa | 11 | https://www.messinatoday.it/eventi (+1 altre pagine) | 2026-12-31 |
| Ricerca web: Messina | aggregatore | 9 | https://www.vivaticket.com/it/venue/teatro-vittorio-emanuele/510814061 | 2026-12-30 |
| AmeVe Blog (da MessinaToday) – Messina si accende | stampa | 8 | https://ameve.eu/messina-si-accende-luci-concerti-e-mercatini-per-il-natale | 2026-12-14 |
| StrettoWeb | stampa | 6 | https://www.strettoweb.com/2026/12/natale-a-messina-da-rocco-hunt-a-sal-da-vinci-il-programma-dei-concerti-e-del-capodanno-dettagli/2189320 (+1 altre pagine) | 2026-12-04 |
| Comune di Terme Vigliatore | ufficiale | 5 | https://comune.termevigliatore.me.it/vivere-il-comune/tipo-evento/processione (+3 altre pagine) | 2026-12-29 |
| Ricerca web: Taormina | aggregatore | 5 | https://www.younipa.it/eventi/?prov=messina (+2 altre pagine) | 2026-12-30 |
| Balarm.it | aggregatore | 4 | https://www.balarm.it/tutti-gli-eventi-a-messina-e-provincia-di-novembre-2026 | 2026-11-04 |
| Comune di Torregrotta | ufficiale | 4 | https://www.comune.torregrotta.me.it/ | 2026-12-17 |
| Ricerca web: Taormina | aggregatore | 4 | https://www.ticketle.it/taormina | 2026-12-29 |
| Il Cittadino di Messina – Taormina, il Natale con la vista più bella | stampa | 2 | https://ilcittadinodimessina.it/attualita/taormina-il-natale-con-la-vista-piu-bella-presentato-il-programma-2026-tra-grandi-eventi-cultura-e-destagionalizzazione | 2026-12-14 |
| Ricerca web: Messina | aggregatore | 2 | https://www.teamworld.it/concerti-festival/concerti-2027-italia-biglietti | 2026-12-30 |
| Ricerca web: Barcellona Pozzo di Gotto | aggregatore | 1 | https://24live.it/2026/12/10/qualcuno-era-il-signor-g-lomaggio-a-giorgio-gaber-al-circolo-delle-lucertole | 2026-12-22 |
| BuzzEventMap | aggregatore | 1 | https://buzzeventmap.com/event/c435ed95-c9f4-477f-9c50-b512e71502d9 | 2026-12-31 |
| Comune di Patti | ufficiale | 1 | https://www.comune.patti.me.it/Vivere-il-comune/Eventi/Patti-accende-la-magia-del-Natale | 2026-12-29 |
| Comune di Villafranca Tirrena | ufficiale | 1 | https://www.comune.villafrancatirrena.me.it/vivere-il-comune/eventi/corteo-storico-festa-san-nicola-5-dicembre.aspx | 2026-11-15 |
| Ricerca web: Barcellona Pozzo di Gotto | aggregatore | 1 | https://eventi.milazzo.life/evento/i-dolci-sapori-di-barcellona-pozzo-di-gotto-c250807 | 2027-01-01 |
| Ricerca web: Barcellona Pozzo di Gotto | aggregatore | 1 | https://mandanici.organizzatori.18tickets.it/event/187452 | 2026-12-22 |
| Comune di Milazzo - presentazione della decima edizione | ufficiale | 1 | https://www.milazzoincomune.it/2026/11/04/presentata-la-decima-edizione-della-san-martino-fest-una-festa-di-comunita-nel-segno-della-solidarieta | 2026-11-05 |
| Ricerca web: Barcellona Pozzo di Gotto | aggregatore | 1 | https://sicilia.piazzainfesta.it/barcellona-pozzo-di-gotto/presepe-vivente-217027 | 2026-12-22 |
| Ricerca web: Capo d'Orlando | aggregatore | 1 | https://www.welcomecapodorlando.it/natale-a-capo-dorlando-2026-programma-completo-eventi-e-mercatini | 2026-12-27 |

### Agrigento (AG)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| SiciliaSpettacoli.it | stampa | 23 | https://www.siciliaspettacoli.it/eventi-oggi (+16 altre pagine) | 2026-12-30 |
| Il Mediterraneo 24 | stampa | 14 | https://www.ilmediterraneo24.it/cultura/sambuca-al-teatro-lidea-la-nuova-stagione-da-fo-e-pirandello-allinclusione-di-educolab | 2026-12-30 |
| Agrigento: agrigentonotizie.it, agenda eventi | stampa | 12 | https://www.agrigentonotizie.it/eventi | 2027-01-01 |
| Comune di Canicattì | ufficiale | 8 | https://www.comune.canicatti.ag.it/it/events (+7 altre pagine) | 2027-01-01 |
| Comune di Ribera | ufficiale | 8 | https://www.comune.ribera.ag.it/vivere-il-comune/eventi (+1 altre pagine) | 2026-12-30 |
| Il Fatto Nisseno | stampa | 8 | https://ilfattonisseno.it/2026/12/weekend-nellagrigentino-tra-sagre-concerti-e-mercatini (+1 altre pagine) | 2026-12-13 |
| Comune di Grotte | ufficiale | 7 | https://www.comune.grotte.ag.it/it/eventi/la-sicilia-scomparsa (+6 altre pagine) | 2026-12-30 |
| Spettacolo.eu | stampa | 7 | https://www.spettacolo.eu/teatro-pirandello-agrigento-stagione-2026-2027 | 2026-12-30 |
| lasicilia.it | stampa | 6 | https://lasicilia.it/news/cronaca/3079969/carnevale-di-sciacca-2027-pronte-le-date-e-il-budget-sul-piatto-quasi-300mila-euro.html | 2026-12-30 |
| Carnevale di Sciacca | organizzatore | 5 | https://carnevalesciacca.it/wp-content/uploads/2026/11/PROGRAMMA-CARNEVALE-DI-SCIACCA-2027.pdf | 2026-12-30 |
| Ricerca web: Canicattì | aggregatore | 5 | https://www.liveticket.it/evento.aspx?Id=698974 (+1 altre pagine) | 2026-12-22 |
| cheventi.it: Agrigento | aggregatore | 4 | https://www.cheventi.it/eventi/2026-roy-paladini-mj-show-cine-teatro-odeon-canicatti-ag (+3 altre pagine) | 2026-12-22 |
| Comune di Campobello di Licata | ufficiale | 3 | https://www.comune.campobellodilicata.ag.it/it/eventi/festa-san-giuseppe (+2 altre pagine) | 2027-01-01 |
| AnyTicket - biglietteria del Teatro Pirandello | organizzatore | 2 | https://www.anyticket.it/anyticketprod/Default.aspx?partner=PIRA | 2026-11-04 |
| risoluto.it | stampa | 2 | https://risoluto.it/sciacca/capodanno-sciacca-musica-spettacoli-piazza (+1 altre pagine) | 2027-01-01 |
| Canzoni.it - Concerti Canicattì | aggregatore | 1 | https://www.canzoni.it/concerti/italia/agrigento/canicatti | 2026-11-04 |
| Ricerca web: Agrigento | aggregatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-agrigento-1-gennaio-2027 | 2026-12-31 |
| Comune di Agrigento | ufficiale | 1 | https://comune.agrigento.it/eventi/giornata-mondiale-del-ricordo-delle-vittime-della-strada | 2026-11-13 |
| Comune di Ravanusa | ufficiale | 1 | https://www.comune.ravanusa.ag.it/vivere-il-comune/eventi/il-presepe-vivente-delle-antiche-tradizioni-a-ravanusa | 2026-11-08 |
| comunicalo.it | stampa | 1 | https://comunicalo.it/2026/12/28/cattolica-eraclea-capodanno-con-lello-analfino-in-piazza-roma | 2026-12-30 |
| corrieredisciacca.it | stampa | 1 | https://corrieredisciacca.it/carnevale-di-sciacca-2027-8-carri-in-concorso-e-300-mila-euro-di-premi-stanziati-dallimposta-di-soggiorno | 2026-12-30 |
| custonaciweb.it | stampa | 1 | https://custonaciweb.it/events/presepe-vivente-cammarata | 2026-12-30 |
| Ricerca web: Sciacca | aggregatore | 1 | https://www.eventbrite.it/e/tour-guidato-nella-street-art-tickets-2005776938818 | 2026-12-22 |
| Fondazione Teatro Pirandello | ufficiale | 1 | https://fondazioneteatropirandello.it/2026/05/teatro-pirandello-ecco-la-nuova-stagione-2026-2027 | 2026-11-04 |
| Ricerca web: Licata | aggregatore | 1 | https://oazis.app/it/evento/mille-rose | 2027-01-01 |
| Sharing Sicily | stampa | 1 | https://www.sharingsicily.com/sagre-eventi-sicilia | 2026-12-01 |
| siciliatv.org | stampa | 1 | https://www.siciliatv.org/2026/12/28/favara-grande-partecipazione-per-natale-a-san-franci-altre-due-serate-il-3-e-il-6-gennaio | 2026-12-30 |
| younipa.it | aggregatore | 1 | https://www.younipa.it/event/natale-alla-kolymbethra-presepe-contadino-e-novene-fai-5 | 2026-12-30 |

### Caltanissetta (CL)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Comune di Caltanissetta | ufficiale | 64 | https://comune.caltanissetta.it/it/news/caltanissetta-citta-del-natale-2026-il-programma-ufficiale-degli-eventi-delle-festivita (+44 altre pagine) | 2026-12-31 |
| SiciliaSpettacoli.it | stampa | 26 | https://www.siciliaspettacoli.it/cartellone/?when=all&prov=CL (+9 altre pagine) | 2026-12-31 |
| cheventi.it: Caltanissetta | aggregatore | 8 | https://www.cheventi.it/regioni/sicilia/caltanissetta/caltanissetta (+7 altre pagine) | 2026-12-14 |
| Comunia - Stagione Teatrale 2026-2027 Teatro Antidoto | aggregatore | 2 | https://comuniaitalia.it/event/stagione-teatrale-2026-2027-teatro-antidoto-a-gela | 2026-11-05 |
| Caltanissetta Informa | stampa | 1 | https://www.caltanissettainforma.it/caltanissetta-torna-la-stagione-delle-fiabe-quattro-appuntamenti-a-teatro-per-bambini-e-famiglie | 2026-11-04 |
| DalVivo | aggregatore | 1 | https://www.dalvivo.media/eventi/la-stagione-teatrale-nazionale-2026-2027-caltanissetta | 2026-11-04 |
| Il Borghista - Sagra della Guastedda a Mussomeli | aggregatore | 1 | https://www.ilborghista.it/events/sagra-della-guastedda-mussomeli-cl | 2026-11-05 |
| Il Fatto Nisseno | stampa | 1 | https://ilfattonisseno.it/2026/12/sutera-ufficializzate-le-date-del-presepe-vivente-2026-2027-la-prima-e-il-26-dicembre-lultima-il-6-gennaio | 2026-12-02 |
| La Milano (Caltanissetta) | stampa | 1 | https://lamilano.it/caltanissetta/caltanissetta-citta-del-natale-2026-un-mese-di-mercatini-presepi-concerti-e-spettacoli | 2026-12-02 |
| Ricerca web: Gela | aggregatore | 1 | https://portaleventi.it/evento/nativita-vivente-a-gela | 2026-12-21 |
| Ricerca web: Gela | aggregatore | 1 | https://sagramap.com/evento/natale-a-betlemme-presepe-vivente-di-gela | 2026-12-21 |
| SpazioCrypto | stampa | 1 | https://www.spaziocrypto.com/eventi/sicily-crypto-summit-2026-recap-evento-caltanissetta | 2026-12-31 |

### Enna (EN)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| ViviEnna | stampa | 22 | https://www.vivienna.it/2026/12/04/enna-un-natale-di-eventi-e-una-stagione-teatrale-alle-stelle-ecco-tutti-gli-appuntamenti (+1 altre pagine) | 2026-12-30 |
| Sicilia Orientale | aggregatore | 20 | https://www.siciliaorientale.com/eventi (+1 altre pagine) | 2027-01-01 |
| siciliaspettacoli.it | stampa | 10 | https://www.siciliaspettacoli.it/evento/natale-a-centuripe-cinque-tappe-tra-teatro-e-tradizioni (+5 altre pagine) | 2027-01-01 |
| SagraMap (da Radio Luce) | aggregatore | 8 | https://sagramap.com/evento/ennatale-a-enna (+1 altre pagine) | 2026-12-12 |
| Centuripe Città Imperiale | ufficiale | 5 | https://www.centuripecittaimperiale.it/news/natale-a-centuripe-2026-2027 | 2026-12-30 |
| La Gazzetta Ennese | stampa | 4 | https://lagazzettaennese.it/natale-fundrisi-2026-programma-eventi-quartiere | 2026-12-12 |
| AENNA - portale turistico del Comune di Enna | ufficiale | 3 | https://aenna.it/eventi-in-citta/?lang=it (+1 altre pagine) | 2026-11-04 |
| cheventi.it: Enna | aggregatore | 3 | https://www.cheventi.it/eventi/2026-fundro-la-valle-dei-mulini-enna-en (+2 altre pagine) | 2026-12-05 |
| Ricerca web: Enna | aggregatore | 3 | https://ennapress.it/leonforte-il-2-gennaio-concerto-di-capodanno (+2 altre pagine) | 2026-12-30 |
| Balarm - eventi ad Enna dicembre 2026 | aggregatore | 1 | https://www.balarm.it/tutti-gli-eventi-ad-enna-e-provincia-di-dicembre-2026 | 2026-11-05 |
| Hello Agira | aggregatore | 1 | https://helloagira.it/it/sagra-cassatella | 2026-11-04 |

### Catania (CT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Balarm.it | aggregatore | 55 | http://www.balarm.it/tutti-gli-eventi-in-sicilia-di-novembre-2026 | 2026-11-04 |
| carnevaliditalia.it | stampa | 33 | https://www.carnevaliditalia.it/le-date-dei-principali-carnevali-italiani-2027 | 2026-12-31 |
| cheventi.it: Catania | aggregatore | 26 | https://www.cheventi.it/regioni/sicilia/catania/catania (+12 altre pagine) | 2026-12-31 |
| Sicilia Orientale | aggregatore | 26 | https://www.siciliaorientale.com/eventi (+4 altre pagine) | 2027-01-01 |
| ACatania – Natale e Capodanno a Catania 2026 | aggregatore | 20 | https://www.acatania.it/natale-e-capodanno-catania (+5 altre pagine) | 2026-12-31 |
| Teatro Massimo Bellini di Catania | ufficiale | 13 | https://www.teatromassimobellini.it/eventi (+9 altre pagine) | 2026-12-29 |
| Catania: cataniatoday.it, agenda eventi | stampa | 10 | https://www.cataniatoday.it/eventi | 2026-12-30 |
| Comune di Aci Castello | ufficiale | 7 | https://www.comune.acicastello.ct.it/vivere-il-comune/eventi/aci-castello-natale-sul-mare-dei-ciclopi (+2 altre pagine) | 2027-01-01 |
| carnevaleacireale.eu | stampa | 6 | https://www.carnevaleacireale.eu/it/bandi-di-concorso/GetFile/64 | 2026-12-30 |
| Ciaotickets | aggregatore | 6 | https://ciaotickets.com/it/biglietti/carnevale-di-acireale-2027 | 2026-12-30 |
| LiveSicilia | stampa | 6 | https://livesicilia.it/natale-catania-2026-programma-eventi-consiglio-comunale | 2026-12-06 |
| Comune di Gravina di Catania | ufficiale | 5 | https://www.comune.gravina-di-catania.ct.it/it/eventi/concerto-di-natale-735779 (+4 altre pagine) | 2026-11-27 |
| Eventbrite | aggregatore | 5 | https://www.eventbrite.it/e/biglietti-fusion-live-experience-2004862097503 (+4 altre pagine) | 2026-12-22 |
| Quotidiano di Sicilia | stampa | 5 | https://qds.it/ruoli-secondari-spettacolo-ferzan-ozpetek-abc-catania-palermo (+3 altre pagine) | 2026-12-22 |
| Comune di Caltagirone | ufficiale | 3 | https://www.comune.caltagirone.ct.it/it/eventi/un-ulivo-per-la-pace (+2 altre pagine) | 2026-12-26 |
| Comune di Palagonia | ufficiale | 3 | http://www.comune.palagonia.ct.it/eventi/2026-8.html (+2 altre pagine) | 2026-12-22 |
| Eventbrite | aggregatore | 3 | https://www.eventbrite.com/e/cenone-discoteca-capodanno-ma-catania-2027-tickets-2005530088482 (+2 altre pagine) | 2026-12-22 |
| SiciliaSpettacoli.it | stampa | 3 | https://www.siciliaspettacoli.it/evento/filippo-caccamo-al-metropolitan-con-fuori-di-tela (+2 altre pagine) | 2026-12-30 |
| Mercati Generali | organizzatore | 2 | https://www.mercatigenerali.org/?page_id=5209 | 2026-11-20 |
| Ricerca web: Randazzo | aggregatore | 2 | https://oazis.app/it/evento/noemi-buchi-catania (+1 altre pagine) | 2026-12-30 |
| Ricerca web: Belpasso | aggregatore | 2 | https://sagramap.com/evento/carnevale-di-belpasso (+1 altre pagine) | 2026-12-25 |
| younipa.it | aggregatore | 2 | https://www.younipa.it/event/concerto-di-capodanno-teatro-massimo-bellini-di-catania (+1 altre pagine) | 2026-12-30 |
| LiveUnict | stampa | 1 | https://catania.liveuniversity.it/2026/12/02/festa-sant-agata-2027-programma-novita-candelore-librino-unesco | 2026-12-30 |
| Comune di Acireale | ufficiale | 1 | https://www.comune.acireale.ct.it/it/eventi/festa-del-compatrono-san-sebastiano | 2026-11-19 |
| Comune di Adrano | ufficiale | 1 | https://www.comune.adrano.ct.it/vivere-il-comune/eventi/armonie-natalizie-2026 | 2026-11-26 |
| Comune di Biancavilla | ufficiale | 1 | https://www.comune.biancavilla.ct.it/it/eventi/festivita-natalizie-2026 | 2026-12-09 |
| Comune di Nicolosi | ufficiale | 1 | https://www.comune.nicolosi.ct.it/vivere-il-comune/eventi/profumi-e-sapori-dautunno-2026 | 2026-11-17 |
| Comune di Pedara | ufficiale | 1 | https://www.comune.pedara.ct.it/it/eventi/contro-la-violenza-1522 | 2026-12-06 |
| Comune di San Gregorio di Catania | ufficiale | 1 | https://www.comune.sangregoriodicatania.ct.it/it/eventi/il-natale-a-san-gregorio | 2026-12-04 |
| Comune di Sant'Agata li Battiati | ufficiale | 1 | https://www.comune.sant-agata-li-battiati.ct.it/it/eventi/raccolta-indumenti-usati | 2026-12-03 |
| Ricerca web: Randazzo | aggregatore | 1 | https://eventi-italiani.it/eventi/movida/capodanno-2027-sfizi-di-sicilia-randazzo | 2026-12-29 |
| Ricerca web: Paternò | aggregatore | 1 | https://www.ilfattosiciliano.it/paterno-domenica-il-gran-concerto-di-capodanno-2027 | 2027-01-01 |
| Ricerca web: Aci Castello | aggregatore | 1 | https://www.nuovosud.it/articoli/333290-spettacolo-catania/natale-2026-ad-aci-castello-il-programma-degli-eventi-dal-12 | 2026-12-25 |
| Ricerca web: Paternò | aggregatore | 1 | http://sicilia.piazzainfesta.it/paterno-ct/presepe-vivente-224768 | 2026-12-22 |
| Sposipersempre.it - SposinLove 2026 Misterbianco | aggregatore | 1 | https://www.sposipersempre.it/fiere-sposi/fiere-sposi-sicilia/sposinlove-misterbianco-catania.html | 2026-11-05 |
| Ricerca web: Catania | aggregatore | 1 | https://www.teatro.it/spettacoli/catania/metropolitan/2026-2027/tim-burton-intimate-music-experience | 2026-12-21 |
| Ricerca web: Catania | aggregatore | 1 | https://www.ticketone.it/city/catania-1936/this-month | 2026-12-21 |
| Visit Sicily (portale regionale di eventi) | aggregatore | 1 | https://www.visitsicily.info/evento-new/magie-barocche-2026 | 2026-11-03 |
| VivaSicilia - Festa dell’Immacolata Grammichele | aggregatore | 1 | https://www.vivasicilia.com/festa-dell-immacolata-grammichele | 2026-11-05 |

### Ragusa (RG)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Balarm.it | aggregatore | 59 | http://www.balarm.it/tutti-gli-eventi-in-sicilia-di-novembre-2026 (+1 altre pagine) | 2026-11-04 |
| Comune di Ragusa | ufficiale | 43 | https://www.comune.ragusa.it/it/eventi (+32 altre pagine) | 2026-12-30 |
| Sicilia Orientale | aggregatore | 20 | https://www.siciliaorientale.com/eventi (+1 altre pagine) | 2027-01-01 |
| SiciliaSpettacoli.it | stampa | 17 | https://www.siciliaspettacoli.it/cartellone/?when=all&prov=RG (+4 altre pagine) | 2027-01-01 |
| cheventi.it: Ragusa | aggregatore | 15 | https://www.cheventi.it/regioni/sicilia/ragusa/ragusa (+9 altre pagine) | 2026-12-28 |
| RagusaOggi | aggregatore | 14 | https://www.ragusaoggi.it/comiso-al-teatro-naselli-otto-serate-montalbano-con-pirrotta-e-corrado-tedeschi (+3 altre pagine) | 2026-12-31 |
| Fondazione Teatro Garibaldi Modica | organizzatore | 13 | https://www.fondazioneteatrogaribaldi.it/grandi-interpreti-e-produzioni-di-primo-piano-si-alza-il-sipario-del-teatro-garibaldi-di-modica-con-le-nuove-stagioni-di-prosa-e-musica | 2026-12-30 |
| Ragusa Welcome | aggregatore | 12 | https://www.ragusawelcome.com/it/scopri-ragusa/eventi/2026/dicembre-2026/il-natale-2026-a-ragusa-21-31-dicembre-2026 (+3 altre pagine) | 2026-12-31 |
| younipa.it | aggregatore | 6 | https://www.younipa.it/event/tonino-carotone-gran-reserva-live-ragusa (+5 altre pagine) | 2026-12-30 |
| Quotidiano di Ragusa | stampa | 5 | https://www.quotidianodiragusa.it/2026/12/11/modica/chocomodica-natale-programma-dicembre | 2026-12-12 |
| Comune di Santa Croce Camerina | ufficiale | 4 | https://comune.santa-croce-camerina.rg.it/vivere-il-comune/eventi (+3 altre pagine) | 2026-12-23 |
| La Sicilia | stampa | 4 | https://ragusa.lasicilia.it/news/attualita/3095570/ibla-magia-del-natale-il-ponte-dell-immacolata-accende-il-cuore-della-citta-antica.html | 2026-12-07 |
| Ricerca web: Vittoria | aggregatore | 2 | https://www.liveticket.it/santabriganti | 2026-12-22 |
| Antica Ibla - Centro commerciale naturale | aggregatore | 1 | https://www.ccnanticaibla.com/eventi/categoria/in-programma | 2026-11-04 |
| Ricerca web: Ragusa | aggregatore | 1 | https://chiaramagazine.it/articoli/cosa-fare-ragusa-1-gennaio-2027 | 2026-12-31 |
| Comune di Comiso | ufficiale | 1 | https://www.comune.comiso.rg.it/vivere-il-comune/eventi/convocazione-consiglio-comunale-del-22-dicembre-2026 | 2026-12-22 |
| Comune di Vittoria | ufficiale | 1 | https://www.comune.vittoria.rg.it/Vivere-il-comune/Eventi/NATALE-IN-FESTA-E-IN-ARTE-ARTE-MUSICA-TEATRO-TRADIZIONI-2026-2027 | 2026-12-29 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.it/e/biglietti-ammazzacantautore-carlo-corallo-live-al-colorificio-letterario-2006637795664 | 2026-12-27 |
| Ricerca web: Pozzallo | aggregatore | 1 | https://trovaeventi.com/sicilia/en/pozzallo-ragusa-27-dicembre-2026-cabrera-fest-rievocazione-storica-ingresso-libero | 2026-12-24 |

### Siracusa (SR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| carnevaliditalia.it | stampa | 60 | https://www.carnevaliditalia.it/calendario-carnevali-2027 | 2026-12-30 |
| Siracusa News | stampa | 36 | https://siracusanews.it/augusta-accende-il-natale-tra-musica-tradizioni-solidarieta-e-grandi-spettacoli (+3 altre pagine) | 2026-12-11 |
| Sicilia Orientale | aggregatore | 23 | https://www.siciliaorientale.com/eventi (+2 altre pagine) | 2027-01-01 |
| cheventi.it: Siracusa | aggregatore | 12 | https://www.cheventi.it/eventi/2026-tombolata-di-beneficenza (+11 altre pagine) | 2026-12-17 |
| SiciliaSpettacoli – cartellone Siracusa | aggregatore | 10 | https://www.siciliaspettacoli.it/cartellone/?when=all&prov=SR (+3 altre pagine) | 2027-01-01 |
| PCM Pubblicità - programma Autunno d'Arte (manifesto del Comune) | stampa | 8 | https://www.pcmpubblicita.com/lavori/autunno-darte-augusta-2026-programma-eventi | 2026-11-04 |
| Comune di Augusta | ufficiale | 6 | https://www.comune.augusta.sr.it/events/elenco/?ical=1 (+2 altre pagine) | 2026-12-27 |
| Comune di Noto | ufficiale | 5 | https://www.comune.noto.sr.it/it/eventi/fuori-cornice (+4 altre pagine) | 2026-12-26 |
| sagrahunters.it | stampa | 5 | https://sagrahunters.it/blog/sagre-di-gennaio-2027 | 2026-12-31 |
| younipa.it | aggregatore | 4 | https://www.younipa.it/event/gran-gala-lirico-di-capodanno-brucoli-augusta (+3 altre pagine) | 2026-12-30 |
| Comune di Lentini | ufficiale | 3 | https://www.comune.lentini.sr.it/vivere-il-comune/evento/1125-1-expo-motori (+2 altre pagine) | 2026-12-25 |
| Teatro Massimo Città di Siracusa | organizzatore | 3 | https://www.teatromassimosiracusa.it/stagione-teatrale-2026-27 | 2026-11-04 |
| Ricerca web: Siracusa | aggregatore | 2 | https://chiaramagazine.it/articoli/cosa-fare-siracusa-1-gennaio-2027 (+1 altre pagine) | 2026-12-31 |
| Siracusa Press | stampa | 2 | https://siracusapress.it/attualita/siracusa-gen-rosso-spiritual-e-la-camerata-polifonica-siciliana-alla-chiesa-dello-spirito-santo | 2026-11-30 |
| Ricerca web: Siracusa | aggregatore | 2 | https://www.ticketone.it/cityd/siracusa-1131 | 2026-12-31 |
| You Love Sicilia | stampa | 2 | https://youlovesicilia.it/natale-siracusa-2026-mercatini-santa-lucia-presepi | 2026-12-08 |
| Balarm.it | aggregatore | 1 | https://www.balarm.it/tutti-gli-eventi-a-siracusa-e-provincia-di-novembre-2026 | 2026-11-04 |
| Comune di Floridia | ufficiale | 1 | https://www.comune.floridia.sr.it/ | 2026-12-15 |
| Ricerca web: Siracusa | aggregatore | 1 | https://comuniaitalia.it/event/concerto-di-capodanno-21 | 2026-12-31 |
| Eventbrite | aggregatore | 1 | https://www.eventbrite.com/e/capodanno-in-navigazione-chef-marco-falcone-uccalamma-tickets-2006927658652 | 2026-12-22 |
| Ricerca web: Siracusa | aggregatore | 1 | https://www.eventbrite.it/b/italy--siracusa/music | 2026-12-31 |
| Fondazione FS – Treno del Barocco (8 dicembre 2026) | organizzatore | 1 | https://www.fondazionefs.it/en/itineraries/2026/12/8/treno-del-barocco.html | 2026-11-03 |
| Ricerca web: Siracusa | aggregatore | 1 | https://www.liveticket.it/evento.aspx?Id=644365 | 2026-12-21 |
| SagraMap | aggregatore | 1 | https://sagramap.com/evento/carnevale-di-avola | 2026-12-30 |
| Siracusa Next 24 | stampa | 1 | https://www.siracusanext24.it/palazzolo-acreide-in-festa-per-san-sebastiano-dal-19-al-27-gennaio-il-programma-tra-fede-processione-e-carita | 2026-12-31 |
| Ricerca web: Melilli | aggregatore | 1 | https://www.vivaticket.com/it/ticket/melilli-citta-dei-presepi-natale-2026-presepe-vivente-villasmundo/326204 | 2026-12-27 |

## Sardegna

### Sassari (SS)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| L'Unione Sarda | stampa | 35 | https://unionesarda.it/news-sardegna/sassari-provincia/musica-cabaret-e-magia-per-i-piu-piccoli-al-via-la-rassegna-natalizia-del-teatro-di-ittiri-lplvk9ix (+14 altre pagine) | 2026-12-31 |
| CeDAC Sardegna | organizzatore | 31 | https://www.cedacsardegna.it/sassari (+3 altre pagine) | 2027-01-01 |
| Alghero Turismo - calendario eventi | ufficiale | 20 | https://algheroturismo.eu/eventi-alghero (+19 altre pagine) | 2027-01-01 |
| S&H Magazine | stampa | 17 | https://shmag.it/eventi/06_12_2026/eventi-sardegna-7-13-dicembre-2026 | 2026-12-08 |
| SassariToday | stampa | 12 | https://www.sassaritoday.it/eventi/teatro/famiglie-a-teatro-sassari-programma-completo.html | 2026-12-30 |
| ANSA | stampa | 11 | https://www.ansa.it/sardegna/notizie/2026/12/02/sassari-si-accende-per-il-natale-piu-di-200-eventi-dal-centro-alle_ad5ab5fd-bc94-4e05-8324-3bc9a3b0d783.html (+1 altre pagine) | 2026-12-08 |
| Giraitalia | aggregatore | 10 | https://www.giraitalia.com/link__eventi-mese/regione__sardegna/mese__2026-12 | 2026-11-12 |
| Sardegna Eventi 24 | aggregatore | 10 | https://sardegnaeventi24.it/ | 2026-11-12 |
| Sassari Notizie | stampa | 10 | https://www.sassarinotizie.com/2026/12/11/sassari-destinazione-natale-tutti-gli-appuntamenti-di-sabato-12-dicembre (+1 altre pagine) | 2026-12-12 |
| Sardiniapost | stampa | 9 | https://sardiniapost.it/economia/capodanno-in-sardegna-19-piazze-in-festa-e-15-milioni-di-investimenti-cuccureddu-consolidiamo-la-leadership-dellisola | 2026-12-13 |
| Spettacolisardegna.it | aggregatore | 5 | https://www.spettacolisardegna.it/eventi | 2026-11-09 |
| Turismo Sassari – Calendario eventi | ufficiale | 4 | https://turismosassari.it/calendario-eventi (+3 altre pagine) | 2026-11-04 |
| Sardegna Turismo | ufficiale | 3 | https://www.sardegnaturismo.it/it/eventi/cap-dany-de-lalguer (+2 altre pagine) | 2026-12-30 |
| laltra ribalta | stampa | 2 | https://laltraribalta.it/2026/11/19/sassari-e-to-be-in-jazz-nozze-dargento-per-i-concerti-aperitivo | 2026-12-08 |
| cityandcity.it | stampa | 1 | https://www.cityandcity.it/al-teatro-astra-di-sassari-va-in-scena-una-cenerentola | 2026-12-30 |
| Everas | aggregatore | 1 | https://www.everas.it/eventi/rigoletto-di-verdi-muuveens | 2026-12-04 |
| La Nuova Sardegna | stampa | 1 | https://www.lanuovasardegna.it/alghero/cronaca/2026/11/26/news/cap-d-any-di-alghero-su-canale-5-sul-palco-gigi-d-alessio-e-altri-cantanti-1.100947589 | 2026-12-06 |

### Gallura Nord-Est Sardegna (OT)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| S&H Magazine | stampa | 33 | https://shmag.it/eventi/06_12_2026/eventi-sardegna-7-13-dicembre-2026 (+1 altre pagine) | 2026-12-08 |
| CeDAC Sardegna | organizzatore | 14 | https://www.cedacsardegna.it/tempio-pausania (+1 altre pagine) | 2026-12-30 |
| Giraitalia | aggregatore | 10 | https://www.giraitalia.com/link__eventi-mese/regione__sardegna/mese__2026-12 | 2026-11-12 |
| Sardiniapost | stampa | 9 | https://sardiniapost.it/economia/capodanno-in-sardegna-19-piazze-in-festa-e-15-milioni-di-investimenti-cuccureddu-consolidiamo-la-leadership-dellisola | 2026-12-13 |
| Sardegna Turismo | ufficiale | 8 | https://www.sardegnaturismo.it/eventi (+1 altre pagine) | 2026-12-30 |
| Comune di Arzachena | ufficiale | 4 | https://www.comune.arzachena.ss.it/novita/news/natale-2026-ad-arzachena-la-mappa-delle-feste-giorno-per-giorno-tra-centro-e-borghi | 2026-12-08 |
| Olbia Città del Natale (Comune di Olbia) | ufficiale | 3 | https://olbiacittadelnatale.it/ | 2026-11-04 |
| Paradisola | stampa | 3 | https://paradisola.it/eventi-sardegna/calendario | 2026-12-01 |
| Consorzio di Portorotondo | stampa | 2 | https://consorziodiportorotondo.it/evento/natale-ad-olbia | 2026-11-04 |
| Salude & Trigu | aggregatore | 2 | https://saludetrigu.it/ | 2026-11-04 |
| comune.tempiopausania.ss.it | stampa | 1 | https://comune.tempiopausania.ss.it/notizie/3675344/carnevale-tempiese-2027-pro-loco-aps-individuata | 2026-12-30 |
| Olbia.it | stampa | 1 | https://olbia.it/tempio-pausania-il-comune-sceglie-la-pro-loco-per-il-carnevale-2027 | 2026-12-30 |
| SpettacoliSardegna | stampa | 1 | https://www.spettacolisardegna.it/olbia-citta-del-natale | 2026-12-08 |
| L'Unione Sarda | stampa | 1 | https://www.unionesarda.it/news-sardegna/agenda/ad-arzachena-il-2027-si-apre-con-larte-contemporanea-dkuxx5s6 | 2026-12-30 |

### Nuoro (NU)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| CeDAC Sardegna | organizzatore | 34 | https://www.cedacsardegna.it/macomer (+4 altre pagine) | 2027-01-01 |
| S&H Magazine | stampa | 17 | https://shmag.it/eventi/06_12_2026/eventi-sardegna-7-13-dicembre-2026 | 2026-12-08 |
| Sardiniapost | stampa | 12 | https://sardiniapost.it/economia/capodanno-in-sardegna-19-piazze-in-festa-e-15-milioni-di-investimenti-cuccureddu-consolidiamo-la-leadership-dellisola (+1 altre pagine) | 2026-12-13 |
| Giraitalia | aggregatore | 10 | https://www.giraitalia.com/link__eventi-mese/regione__sardegna/mese__2026-12 | 2026-11-12 |
| Sardegna Eventi 24 | aggregatore | 10 | https://sardegnaeventi24.it/ | 2026-11-12 |
| Sardegna Turismo | ufficiale | 10 | https://www.sardegnaturismo.it/eventi (+3 altre pagine) | 2026-11-26 |
| CagliariToday | stampa | 7 | https://cagliaritoday.it/eventi/teatro/teatro-circo-maccus-eventi-sardegna-bambini-natale-2026.html | 2026-12-13 |
| regionesardegna.org | stampa | 3 | https://regionesardegna.org/eventi-sardegna-gennaio | 2026-12-31 |
| SiViaggia | stampa | 3 | https://siviaggia.it/notizie/sagre-feste-sardegna-novembre-2026/606022 | 2026-11-03 |
| Itinerari nell'Arte | aggregatore | 2 | https://www.itinerarinellarte.it/it/eventi/sardegna | 2026-11-12 |
| Sardinia All Year | aggregatore | 2 | https://sardiniaallyear.com/it/carnevale-mamoiada-fuochi-sant-antonio | 2026-12-31 |
| sagramap.com | stampa | 1 | https://sagramap.com/evento/carnevale-di-mamoiada-mamuthones-e-issohadores | 2026-12-30 |
| Sardegna Live | stampa | 1 | https://sardegnalive.net/in-sardegna/lughe-e-istella-a-nuoro-una-luce-per-il-natale-b4wa1p1j | 2026-11-30 |
| L'Unione Sarda | stampa | 1 | https://unionesarda.it/news-sardegna/nuoro-provincia/macomer-inaugura-il-villaggio-di-natale-appuntamento-l8-dicembre-eidt2ein | 2026-12-11 |

### Oristano (OR)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| L'Unione Sarda | stampa | 23 | https://unionesarda.it/news-sardegna/agenda/terralba-sino-al-20-dicembre-il-villaggio-delle-feste-con-le-vie-del-natale-2026-u2kxk52h (+6 altre pagine) | 2026-12-31 |
| S&H Magazine | stampa | 17 | https://shmag.it/eventi/06_12_2026/eventi-sardegna-7-13-dicembre-2026 | 2026-12-08 |
| Sardiniapost | stampa | 9 | https://sardiniapost.it/economia/capodanno-in-sardegna-19-piazze-in-festa-e-15-milioni-di-investimenti-cuccureddu-consolidiamo-la-leadership-dellisola | 2026-12-13 |
| CagliariToday | stampa | 8 | https://cagliaritoday.it/eventi/teatro/teatro-circo-maccus-eventi-sardegna-bambini-natale-2026.html (+1 altre pagine) | 2026-12-13 |
| CeDAC Sardegna | organizzatore | 8 | https://www.cedacsardegna.it/oristano | 2026-12-30 |
| Sardegna Turismo | ufficiale | 7 | https://www.sardegnaturismo.it/eventi | 2026-11-26 |
| Oristano Turismo - eventi | aggregatore | 3 | https://www.oristanoinfo.it/eventi-oristano | 2026-11-04 |
| Paradisola | stampa | 3 | https://paradisola.it/eventi-sardegna/calendario | 2026-12-01 |
| SiViaggia | stampa | 3 | https://siviaggia.it/notizie/sagre-feste-sardegna-novembre-2026/606022 | 2026-11-03 |
| Comune di Oristano | ufficiale | 2 | https://comune.oristano.it/it/novita/notizia/Rinnovato-il-Comitato-Sartiglia.-Carlo-Pala-confermato-presidente | 2026-12-30 |

### Ogliastra (OG)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| CeDAC Sardegna | organizzatore | 9 | https://www.cedacsardegna.it/lanusei | 2026-12-30 |
| Sardiniapost | stampa | 9 | https://sardiniapost.it/economia/capodanno-in-sardegna-19-piazze-in-festa-e-15-milioni-di-investimenti-cuccureddu-consolidiamo-la-leadership-dellisola | 2026-12-13 |
| Paradisola | aggregatore | 3 | https://www.paradisola.it/eventi-sardegna/calendario (+1 altre pagine) | 2026-12-30 |
| Sardegna Live | stampa | 1 | https://www.sardegnalive.net/in-sardegna/ogliastra/urzulei-tra-montagne-e-tradizioni-il-21-e-22-novembre-due-giorni-di-festa-tra-musica-folklore-e-sapori-dellogliastra-oorbyr3e | 2026-11-16 |
| Sardegna Turismo | ufficiale | 1 | https://www.sardegnaturismo.it/it/eventi/legarti | 2026-12-30 |
| Spettacolisardegna | aggregatore | 1 | https://www.spettacolisardegna.it/events/castagne-e-vino-nuovo-lanusei-6-8-novembre | 2026-11-04 |
| Vistanet Ogliastra | stampa | 1 | https://www.vistanet.it/ogliastra/2026/12/01/natale-a-tortoli-dai-mercatini-al-capodanno-con-j-ax-ecco-il-programma-completo-delle-feste | 2026-12-30 |

### Medio Campidano (VS)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| CeDAC Sardegna | organizzatore | 18 | https://www.cedacsardegna.it/sanluri (+1 altre pagine) | 2026-12-30 |
| Comune di Sanluri | ufficiale | 13 | https://www.comune.sanluri.su.it/novita/natale-2026-tutte-le-iniziative (+1 altre pagine) | 2026-12-11 |
| CagliariToday | stampa | 7 | https://cagliaritoday.it/eventi/teatro/teatro-circo-maccus-eventi-sardegna-bambini-natale-2026.html | 2026-12-13 |
| Paradisola | aggregatore | 2 | https://www.paradisola.it/eventi-sardegna/calendario | 2026-11-04 |

### Cagliari (CA)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| CeDAC Sardegna | organizzatore | 32 | https://www.cedacsardegna.it/assemini (+6 altre pagine) | 2027-01-01 |
| S&H Magazine | stampa | 30 | https://shmag.it/eventi/06_12_2026/eventi-sardegna-7-13-dicembre-2026 (+3 altre pagine) | 2026-12-11 |
| La Musica Classica in Italia | stampa | 18 | https://concertisticlassica.com/cagliari-teatro-lirico-stagione-2027 | 2026-12-30 |
| Teatro Lirico di Cagliari | organizzatore | 15 | https://www.liricocagliari.it/evento/rigoletto (+4 altre pagine) | 2026-11-26 |
| CagliariToday | stampa | 13 | https://cagliaritoday.it/eventi/teatro/teatro-circo-maccus-eventi-sardegna-bambini-natale-2026.html (+2 altre pagine) | 2026-12-13 |
| Sardegna Eventi 24 | aggregatore | 11 | https://sardegnaeventi24.it/ (+1 altre pagine) | 2026-12-04 |
| Giraitalia | aggregatore | 10 | https://www.giraitalia.com/link__eventi-mese/regione__sardegna/mese__2026-12 | 2026-11-12 |
| L'Unione Sarda - Al via «Natale a Quartu» | stampa | 7 | https://www.unionesarda.it/news-sardegna/provincia-cagliari/al-via-natale-a-quartu-un-mese-di-appuntamenti-fra-luci-teatro-e-musica-lfip9jod (+3 altre pagine) | 2027-01-01 |
| Spettacolisardegna.it | aggregatore | 5 | https://www.spettacolisardegna.it/eventi | 2026-11-09 |
| ANSA | stampa | 3 | https://ansa.it/sardegna/notizie/2026/12/07/il-gospel-in-sardegna-per-natale-con-vincent-bohanan-the-victorious-army_58b144c8-d5f0-4855-bbd2-18f47e69abde.html | 2026-12-08 |
| Bflat | organizzatore | 3 | http://www.bflat.it/programmazione-dett.asp?ID=2289 (+2 altre pagine) | 2026-11-28 |
| Paradisola | stampa | 3 | https://paradisola.it/eventi-sardegna/calendario | 2026-12-01 |
| Sardegna Turismo | ufficiale | 3 | https://www.sardegnaturismo.it/it/eventi/natale-muraverese (+2 altre pagine) | 2026-12-31 |
| Capodanno in Sardegna | aggregatore | 2 | https://www.capodannosardegna.it/blog/capodanno-cagliari-2027-negrita | 2026-12-04 |
| Itinerari nell'Arte | aggregatore | 2 | https://www.itinerarinellarte.it/it/eventi/sardegna | 2026-11-12 |
| Cagliari FestivalScienza – Eventi in programma 2026 | organizzatore | 1 | https://festivalscienzacagliari.it/festivalscienza/2026-eventi-in-programma | 2026-11-03 |
| notizie.it Sardegna | stampa | 1 | https://sardegna.notizie.it/spettacolo-di-ferretti-a-cagliari-percuotendo-in-cadenza-20-febbraio-2027 | 2026-12-02 |
| Sardinia Post | stampa | 1 | https://sardiniapost.it/cronaca/fiera-natale-torna-a-cagliari-sette-giornate-con-170-espositori-concerti-e-attivita-per-le-famiglie | 2026-12-01 |

### Sulcis Iglesiente (CI)

| Fonte | Tipo | Eventi | Pagina da riaprire | Ultima lettura |
|---|---|---:|---|---|
| Sardegna Turismo | ufficiale | 19 | https://www.sardegnaturismo.it/it/eventi/natale-carbonia (+2 altre pagine) | 2026-12-30 |
| CeDAC Sardegna | organizzatore | 15 | https://www.cedacsardegna.it/carbonia (+1 altre pagine) | 2027-01-01 |
| Sardiniapost | stampa | 12 | https://sardiniapost.it/economia/capodanno-in-sardegna-19-piazze-in-festa-e-15-milioni-di-investimenti-cuccureddu-consolidiamo-la-leadership-dellisola (+1 altre pagine) | 2026-12-13 |
| Sardegna Eventi 24 | aggregatore | 10 | https://sardegnaeventi24.it/ | 2026-11-12 |
| Carbonia Turismo – Comune di Carbonia | ufficiale | 3 | https://carboniaturismo.it/it/events/mese | 2026-11-04 |

## Instagram e Facebook

4029 fonti sono post di Instagram o Facebook, letti dal controllo automatico (`ricerca/instagram-account.json`, `scripts/controlla-instagram.mjs`). Si trovano in `ricerca/fonti.json`. Non si riaprono a mano: non accedere mai con l'account personale.

## Pagine che non si sono lette

Provate dagli agenti e non utilizzabili. Non riprovare con gli stessi strumenti: cerca una fonte alternativa (Comune, Pro Loco, teatro, portale turistico) o aspetta che il sito cambi. Gli errori `bot_blocked`, `login_required` e le pagine «vuote» sono quasi sempre siti che caricano il contenuto con JavaScript o bloccano i robot.

### vuota (11)

- https://www.aristongaeta.it/
- https://www.ateneomusicabasilicata.it/
- https://camec.sp.it/mostre-ed-eventi/eventi-al-camec
- https://cultura.comune.parma.it/
- https://fondazionevillanovafranca.it/strade-dello-zafferano-2026-a-villanovafranca-aperte-le-adesioni-per-l8-novembre
- https://www.fuoriquadro.net/
- https://www.indafondazione.org/calendario-2026
- https://teatrogalli.it/
- https://www.umbriaeventi.com/
- https://www.visitasondrio.it/eventi
- https://www.visitmolise.eu/eventi

### errore:target_http_error (3)

- https://www.comune.grosseto.it/notizia/grosseto-ricorda-lalluvione-del-1966-mostre-fotografie-e-testimonianze-per-il-60-anniversario
- https://www.iblamagiadelnatale.it/
- https://scontent-sjc3-1.cdninstagram.com/placeholder-per-test

### errore:target_unreachable (3)

- https://www.ohbejohbej.it/
- https://orchestrasinfonicasiciliana.it/it/attivita/stagione
- https://www.teatrocurci.it/

### errore:bot_blocked (2)

- https://www.lanuovariviera.it/category/eventi
- https://www.sangavinomonreale.net/2026/10/31/loro-rosso-apre-le-porte-di-villanovafranca-l8-novembre-inizia-il-festival-le-strade-dello-zafferano-di-sardegna-dop

### errore:proxy_error (1)

- https://www.comune.bari.it/-/umano-collettivo-presentata-la-stagione-teatrale-di-bari-2026/27-al-teatro-piccinni-il-nuovo-cartellone-tra-grandi-ritorni-talenti-pugliesi-e-nuove-visioni

### errore: 403 (1)

- https://opac.cubinrete.it/library/Biblioteca-di-Peschiera-Borromeo/cal/CDF-aHR0cHM6Ly9jdWJpLmNvc2VkYWZhcmUubmV0L2V2ZW50aS9jb25mZXJlbnplL2luY29udHJvLWwtYXV0b3JlL2F1dHVubm8tbGV0dGVyYXJpby0yMDI2LTY1NjE3Lmh0bWw

### errore:invalid_url (1)

- https://rdap.nic.it/domain/livelocal.it

### errore:page_not_found (1)

- https://rdap.verisign.com/com/v1/domain/livelocal.eu

### errore:empty_content (1)

- https://scontent-sjc3-1.cdninstagram.com/v/t51.82787-15/867127526_18103064687647731_5887217326824062461_n.jpg?stp=dst-jpg_e35_tt6&_nc_cat=105&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiRkVFRC5iZXN0X2ltYWdlX3VybGdlbi5DMyJ9&_nc_ohc=9QSna3obqIAQ7kNvwEmQL7G&_nc_oc=AdpmhmvZDoGa4kvJy5DixJDn4j6HIsJsJuvG-OTyMlDXyRbTImAaaOssfpTly_lMFhg&_nc_zt=23&_nc_ht=scontent-sjc3-1.cdninstagram.com&edm=AL-3X8kEAAAA&_nc_gid=bc4iPGnAw0YmAQ1-zL_HaA&oh=00_AQTsA73Xi4Wdy5ZnEA0c4UAGqIjihCjvPfouqmGZeJRLEA&oe=6AF00002

### errore:timeout (1)

- https://www.visitbergamo.net/eventi

## Pagine aperte che non hanno dato eventi

97 pagine sono state lette ma non hanno prodotto eventi (data o luogo mancanti, già passati, già presenti, fuori zona). Elenco in `ricerca/fonti.json` (`eventi: 0`, `esito: letta`): utile per non riaprirle inutilmente.
