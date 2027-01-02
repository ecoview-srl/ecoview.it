# faunAM (fase pilota)

Citizen science sulla fauna di Abruzzo e Molise: `ecoview.it/faunam`.

- Firebase: progetto `faunam-8c712`, Firestore a Milano, accesso e-mail/password su invito.
- `firestore.rules` è la copia delle regole pubblicate nella console: se cambiano, vanno aggiornate in entrambi i posti.
- Validatori: documento `ruoli/{uid}` creato dalla console Firebase.
- `avvistamenti` e `foto` sono privati (autore e validatore); `pubblico` contiene il riepilogo per cella, ricalcolato quando un validatore è collegato.
- Griglia EEA 10 km, EPSG:3035 (`griglia.json`). Confini: ISTAT via openpolis, CC-BY 4.0.
- Fonti degli elenchi: check-list Gruppo Snowfinch (uccelli d'Abruzzo, 2025), Aves Aprutii 2025, SHI Abruzzo-Molise, Calanchi di Atri 2005 (chirotteri), PNALM, Loy et al. 2019, atlante erpetologico del Molise.
- `noindex` in `index.html`: da togliere al lancio.
