# Istruzioni per l'agente (Claude / Antigravity / Cursor / Codex)

Repository template statico (HTML, CSS, JS vanilla) per **studi professionali (avvocati, commercialisti, architetti, consulenti) e portfolio**.

## Quando l'utente chiede di personalizzare il sito
Segui [PROMPT.md](PROMPT.md): prima l'intervista (dati, orari, WhatsApp, dominio, immagini), poi aggiorna `dati.js`, `stile.css`, gli HTML e — se cambiano nome o colori — `og.png`, le icone e `site.webmanifest`.

## Da dove arrivano i testi
- `dati.js` è la fonte unica di nome, indirizzo, telefono, PEC, P.IVA, albo, orari e chiusure.
- `compila.js` (ultimo script caricato) riporta quei valori nell'HTML a ogni caricamento, sostituendo i testi del demo elencati in `COPPIE`. Basta aggiornare `dati.js`; aggiornare anche l'HTML serve per chi non ha JavaScript e per i motori di ricerca, e rende inattiva (innocua) la voce corrispondente in `COPPIE`.
- I testi lunghi (hero, sezioni, footer) vivono negli HTML e si modificano a mano.

## Architettura
- `dati.js`: `ATTIVITA` (con `whatsappHref`), `OPENING_HOURS`, `CHIUSURE`, `COMPETENZE`, `PROGETTI` (con `categoria`, `sfida`, `soluzione`, `risultato`), `TEAM`, `METODO`, flag `demoTema` e `accessibilitaWidget`.
- `app.js`: rendering delle sezioni, filtri per categoria, modale caso studio (`#case-modal`), menu mobile (con `inert` sul contenuto sotto), copia telefono su desktop.
- `orari.js`: tabella degli orari e scritta "Aperto ora" da `OPENING_HOURS` e `CHIUSURE`.
- `compila.js`: riallinea nome e contatti su tutte le pagine, aggiorna i dati strutturati se restano JSON validi, fa funzionare il pulsante *Condividi* e quello WhatsApp.
- `tema-demo.js`: 4 palette editoriali + la scura *Notte Bronzo*, 3 stili font e 3 forme degli angoli (attivo solo con `ATTIVITA.demoTema === true`).
- `accessibilita.js`: pannello locale accessibilità (testo, contrasto, riduci animazioni, evidenzia link; zero tracker).
- `stile.css`: design system a variabili in `:root`, font locali in `font/`, foglio di stampa `@media print` in fondo.
- Forma degli angoli: `--shape-k` moltiplica i raggi (1 = com'è ora), `--shape-pill` vale per i pulsanti; il pannello *Tema demo* ha la voce *Forma*.
- `site.webmanifest` + `img/icon-*.png` + `og.png`: icona su telefono e anteprima nelle condivisioni.
- `strumenti/anteprima.html`: pagina di servizio, non fa parte del sito. Genera `og.png` e le icone dal nome e dai colori reali, con pulsanti di scaricamento. Per le immagini rimanda sempre l'utente qui: non chiedergli comandi, programmi o immagini già pronte.
- `scripts/ottimizza_foto.py`: ridimensiona le foto in `img/` (sovrascrive: fare una copia prima).

## Regole di compatibilità
- Zero framework, zero bundler, zero dipendenze esterne; nessun build step.
- Ordine degli script: `dati.js`, `tema-demo.js`, `accessibilita.js`, `app.js`, `orari.js`, `compila.js` — `compila.js` per ultimo.
- `accessibilita.js` è identico nei 4 template della suite: non riscriverlo.
- Percorsi relativi (`img/...`, `stile.css`, `index.html`) per funzionare anche in sottocartella.
- WCAG 2.1 AA: contrasti (testo 4.5:1, outline 3:1), `aria-*`, tastiera, `prefers-reduced-motion`.
- Non usare `.sr-only` su `<caption>`: i browser non lo nascondono, usa `aria-label` sulla tabella.
- Il blocco JSON-LD deve restare JSON valido.
