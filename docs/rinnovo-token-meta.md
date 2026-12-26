# Token Meta (META_TOKEN): dal 26 dicembre 2026 è senza scadenza

`META_TOKEN` è un token di **utente di sistema**, generato con scadenza «Mai»: non va rinnovato. Provato il 26/12/2026 con l'Action «Controlla Instagram» (esecuzione n. 170: 40 account letti).

- **Dove:** business.facebook.com → Impostazioni → portfolio `livelocal21` → Utenti di sistema → `livelocal-lettura` (ruolo Employee).
- **Risorse assegnate:** Pagina «livelocal» con Instagram `livelocal21` (solo Insight), app «LiveLocalEventi» (solo test). L'app ora appartiene al portfolio.
- **Permessi:** `instagram_basic`, `instagram_manage_insights`, `pages_read_engagement`, `pages_show_list`, `ads_read` (Meta lo chiede quando l'accesso alla Pagina arriva dal portfolio).
- **Smette di funzionare solo se** viene revocato, se si toglie l'app o l'utente di sistema dal portfolio, o se Meta lo annulla. In quel caso «Controlla Instagram» fallisce con l'errore 190 e GitHub manda un'email.
- **Per rifarlo:** stessa pagina → «Genera token» → LiveLocalEventi → scadenza «Mai» → i cinque permessi → copia → GitHub → Settings → Secrets and variables → Actions → `META_TOKEN` → Update. Il token non va mai in chat né nel repository.
- In `ricerca/scadenze.json` la data 2099-12-31 vuol dire «non scade».

L'Action settimanale descritta qui sotto non serve più: resta solo come riserva, se un giorno si tornasse a un token da 60 giorni.

---

# Riserva: rinnovo automatico di un token da 60 giorni

Ogni lunedì l'Action «Rinnova il token di Meta» controlla quando scade `META_TOKEN`. Se mancano meno di 25 giorni lo scambia con uno nuovo (da 60 giorni), lo salva nel segreto e aggiorna la data in `ricerca/scadenze.json`. Se qualcosa non va, l'Action fallisce e GitHub manda un'email: in quel caso si rinnova a mano (`docs/collegamento-facebook-instagram.md`).

## Cosa fa Giuseppe (una volta, da browser, meglio «Sito desktop»)
1. **Segreto dell'app Meta**: developers.facebook.com → le tue app → «LiveLocalEventi» → Impostazioni → Di base → copia «ID app» e «Chiave segreta dell'app» (tocca «Mostra»).
2. GitHub → repository `livelocal` → Settings → Secrets and variables → Actions → «New repository secret», due volte: `META_APP_ID` (l'ID) e `META_APP_SECRET` (la chiave segreta).
3. **Token per salvare segreti**: GitHub → tua foto → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Nome `livelocal-segreti`, scadenza 1 anno, solo il repository `livelocal`, permesso **Secrets: Read and write** (nient'altro). Copialo e salvalo come segreto `GH_SEGRETI` (stesso modo del punto 2). Va rifatto entro un anno: la scadenza è in `ricerca/scadenze.json`.
4. Prova: Actions → «Rinnova il token di Meta» → Run workflow → spunta «Rinnova anche se il token non sta per scadere». Se finisce verde, il rinnovo funziona.

Nessuna di queste chiavi va in chat o nel repository.
