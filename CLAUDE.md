# Istruzioni per l'agente (Claude / Antigravity / Cursor / Codex)

Repository template statico (HTML, CSS, JS vanilla) per **studi professionali (avvocati, commercialisti, architetti, consulenti) e portfolio**.

## Quando l'utente chiede di personalizzare il sito
Segui [PROMPT.md](PROMPT.md): fai prima le domande dell'intervista rapida, poi aggiorna `dati.js`, `stile.css`, `index.html`, `privacy.html` e `404.html`.

## Architettura
- `dati.js`: `ATTIVITA`, `COMPETENZE`, `PROGETTI` (con `categoria`, `sfida`, `soluzione`, `risultato`), `TEAM`, `METODO`, flag `demoTema` e `accessibilitaWidget`.
- `app.js`: rendering sezioni, filtri dinamici per categoria, modale caso studio (`#case-modal`), menu mobile, copia telefono su desktop.
- `tema-demo.js`: selettore live di 4 palette editoriali e 3 stili font (attivo solo se `ATTIVITA.demoTema === true`).
- `accessibilita.js`: pannello locale accessibilità (dimensione testo, alto contrasto, riduci animazioni, evidenzia link; zero tracker).
- `scripts/ottimizza_foto.py`: ottimizza foto reali (`.jpg`, `.png`, `.webp`) inserite in `img/`.
- `stile.css`: design system basato su variabili CSS in `:root` e font locali in `font/`.
