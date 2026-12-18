# Rinnovo automatico del token Meta

Ogni lunedì l'Action «Rinnova il token di Meta» controlla quando scade `META_TOKEN`. Se mancano meno di 25 giorni lo scambia con uno nuovo (da 60 giorni), lo salva nel segreto e aggiorna la data in `ricerca/scadenze.json`. Se qualcosa non va, l'Action fallisce e GitHub manda un'email: in quel caso si rinnova a mano (`docs/collegamento-facebook-instagram.md`).

## Cosa fa Giuseppe (una volta, da browser, meglio «Sito desktop»)
1. **Segreto dell'app Meta**: developers.facebook.com → le tue app → «LiveLocalEventi» → Impostazioni → Di base → copia «ID app» e «Chiave segreta dell'app» (tocca «Mostra»).
2. GitHub → repository `livelocal` → Settings → Secrets and variables → Actions → «New repository secret», due volte: `META_APP_ID` (l'ID) e `META_APP_SECRET` (la chiave segreta).
3. **Token per salvare segreti**: GitHub → tua foto → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token. Nome `livelocal-segreti`, scadenza 1 anno, solo il repository `livelocal`, permesso **Secrets: Read and write** (nient'altro). Copialo e salvalo come segreto `GH_SEGRETI` (stesso modo del punto 2). Va rifatto entro un anno: la scadenza è in `ricerca/scadenze.json`.
4. Prova: Actions → «Rinnova il token di Meta» → Run workflow → spunta «Rinnova anche se il token non sta per scadere». Se finisce verde, il rinnovo funziona.

Nessuna di queste chiavi va in chat o nel repository.
