# faunAM (fase pilota)

Citizen science sulla fauna di Abruzzo e Molise: `ecoview.it/faunam`.

- Firebase: progetto `faunam-8c712`, Firestore a Milano, accesso e-mail/password su invito.
- `firestore.rules` è la copia delle regole pubblicate nella console: se cambiano, vanno aggiornate in entrambi i posti.
- Validatori: documento `ruoli/{uid}` creato dalla console Firebase.
- `avvistamenti` e `foto` sono privati (autore e validatore); `pubblico` contiene il riepilogo per cella, ricalcolato quando un validatore è collegato.
- Griglia EEA 10 km, EPSG:3035 (`griglia.json`). Confini: ISTAT via openpolis, CC-BY 4.0.
- Fonti degli elenchi: check-list Gruppo Snowfinch (uccelli d'Abruzzo, 2025), Aves Aprutii 2025, SHI Abruzzo-Molise, Calanchi di Atri 2005 (chirotteri), PNALM, Loy et al. 2019, atlante erpetologico del Molise.
- `noindex` in `index.html`: da togliere al lancio.

## Progetti: Road Kill Abruzzo e Molise

`/roadkillam/` è la pagina pubblica del progetto. Non ha un database suo: i dati stanno in `avvistamenti` con `progetto: 'roadkill'`,
quindi quelli validati entrano anche nella griglia di faunAM. Il client del validatore scrive in `pubblico/roadkill` i punti esatti,
senza nomi; la pagina legge solo quel documento. Le foto pregresse sono in `roadkillam/foto/` (campo `link`).
`segnalatore` è chi ha fatto l'osservazione quando non ha un account. Il file di importazione contiene nomi: non va messo nel repository.
