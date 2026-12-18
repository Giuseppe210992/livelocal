# Lettura di Search Console nel rapporto serale

`scripts/search-console.mjs` legge, in sola lettura, clic, impressioni e un campione di 20 pagine evento (indicizzate o no) e le aggiunge al rapporto serale. Senza il segreto `GSC_CHIAVE` non fa nulla.

## Cosa fa Giuseppe (una volta, da browser; meglio «Sito desktop» di Chrome su Android)
1. Apri https://console.cloud.google.com/ con l'account di Search Console → in alto «Seleziona progetto» → «Nuovo progetto», nome `livelocal` → Crea.
2. Menu → «API e servizi» → «Libreria» → cerca **Google Search Console API** → Abilita.
3. Menu → «IAM e amministrazione» → «Account di servizio» → «Crea account di servizio», nome `livelocal-lettura` → Fine (nessun ruolo).
4. Apri l'account creato → scheda «Chiavi» → «Aggiungi chiave» → «Crea nuova chiave» → **JSON** → Crea (si scarica un file). Copia anche l'indirizzo email dell'account (finisce con `.iam.gserviceaccount.com`).
5. Search Console → proprietà `https://livelocal.roomandrelax.it/` → Impostazioni → «Utenti e autorizzazioni» → «Aggiungi utente» → incolla l'email → permesso **Limitato** (basta) → Aggiungi.
6. GitHub → repository `livelocal` → Settings → Secrets and variables → Actions → «New repository secret» → nome `GSC_CHIAVE`, valore: **tutto il contenuto** del file JSON. Poi cancella il file dal telefono.
La chiave non va mai in chat né nel repository.

Dalla sera dopo, il rapporto giornaliero contiene la sezione «Google Search Console».
