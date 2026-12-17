# Sito Studio Professionale & Portfolio (AI-Ready Starter)

Template statico open source (HTML, CSS, JavaScript vanilla) pensato per **studi professionali** (avvocati, commercialisti, architetti, consulenti) e **portfolio personali** — pronto per essere personalizzato a mano oppure **direttamente da un'AI** (Claude, ChatGPT, Antigravity, Cursor).

- **Demo live (GitHub Pages):** https://elioabbate1027.github.io/sito-studio-professionale/

## Caratteristiche principali
- **Struttura per professionisti:** aree di competenza, **casi studio / progetti filtrabili per categoria** con scheda modale (*Sfida, Soluzione, Risultato*), sezione Team/Chi sono, Metodo di lavoro in 3 fasi e contatti con PEC/Albo.
- **Zero dipendenze / zero tracker:** 100% file statici, font locali in [`font/`](font/), nessun cookie di profilazione.
- **Un solo posto per nome e contatti (`compila.js`):** i valori in [`dati.js`](dati.js) — nome, indirizzo, telefono, PEC, albo — sono riportati in tutte le pagine da [`compila.js`](compila.js): non serve ricopiarli nell'HTML.
- **Palette scura, stampa e condivisione:** nel pannello *Tema demo* c'è anche una palette notte con contrasti verificati; `@media print` fa uscire la pagina in bianco e nero senza menu e pannelli; il pulsante *Condividi* usa la condivisione nativa del telefono.
- **Intervista AI aggiornata:** [`PROMPT.md`](PROMPT.md), [`CLAUDE.md`](CLAUDE.md) e [`AGENTS.md`](AGENTS.md) guidano l'assistente sulle domande da fare (dati, orari, WhatsApp, dominio di pubblicazione, immagini) e su cosa aggiornare, dati strutturati e anteprima delle condivisioni compresi. Per le immagini ti indirizza alla pagina `strumenti/anteprima.html`, che le crea con un pulsante.
- **Orari e WhatsApp:** orari, chiusure straordinarie e scritta *Aperto ora* si gestiscono da [`dati.js`](dati.js) (`OPENING_HOURS`, `CHIUSURE`); mettendo un indirizzo in `whatsappHref` compare il pulsante WhatsApp nei contatti.
- **Selettore Tema demo (`tema-demo.js`):** 4 palette editoriali (WCAG AA), 3 stili tipografici e 3 forme degli angoli con pulsante *"Copia CSS :root"* (disattivabile con `demoTema: false` in [`dati.js`](dati.js)).
- **Pannello Accessibilità locale (`accessibilita.js`):** dimensione testo, alto contrasto, riduci animazioni, evidenzia link (disattivabile con `accessibilitaWidget: false`).
- **Foto reali pronte per il web:** aggiungi le foto dei tuoi progetti o dello studio in [`img/`](img/) ed esegui `python3 scripts/ottimizza_foto.py`.

## Come usarlo con l'AI
1. Clona il repository:
   ```bash
   git clone https://github.com/elioabbate1027/sito-studio-professionale.git
   cd sito-studio-professionale
   ```
2. Apri la cartella con la tua AI preferita e chiedi:
   > *"Leggi `PROMPT.md` e personalizza questo sito per il mio studio / portfolio."*

## Anteprima locale
```bash
python3 -m http.server 8000
```

## Cosa sostituire prima di pubblicare
- [ ] **`dati.js`**: nome, indirizzo, telefono, email, PEC, P.IVA, albo e link social. Compaiono in tutte le pagine da soli, grazie a [`compila.js`](compila.js).
- [ ] **`img/`**: sostituisci i segnaposto `.svg` con le foto dei tuoi casi e del team (max ~1600 px) e lancia `python3 scripts/ottimizza_foto.py`.
- [ ] **Anteprima e icone:** apri [`strumenti/anteprima.html`](strumenti/anteprima.html) nel browser (doppio clic sul file), premi *Scarica* e metti i file che ottieni al posto di `og.png` e di `img/icon-*.png`: la pagina spiega ogni passaggio. Prima di pubblicare puoi anche cancellare la cartella `strumenti/`.
- [ ] **Link social**: in `dati.js`, campo `linkedinHref`.
- [ ] **`<title>`, meta description, canonical e `og:url`**: in `index.html` e `privacy.html`, cerca `esempio` e `elioabbate1027.github.io`.
- [ ] **`privacy.html`**: titolare del trattamento e riferimenti reali.
- [ ] **Pannelli demo**: metti `demoTema: false` e `accessibilitaWidget: false` in `dati.js` se non li vuoi sul sito pubblicato.
- [ ] **File non necessari**: puoi cancellare `PROMPT.md`, `CLAUDE.md` e `AGENTS.md`.
- [ ] **GitHub Pages**: repo → *Settings* → *Pages* → *Deploy from a branch* → `main` e cartella `/ (root)`.

## Licenza
Distribuito con licenza [MIT](LICENSE) per il codice.
I font in [`font/`](font/) sono di terze parti e usano la SIL Open Font License 1.1:
vedi [`font/LICENZE-FONT.txt`](font/LICENZE-FONT.txt).

---

## Tutti i template della suite
| Caso d'uso | Repository | Demo live |
|---|---|---|
| **Attività locali, negozi, ristoranti e laboratori** | [sito-della-tua-attivita](https://github.com/elioabbate1027/sito-della-tua-attivita) | [Demo](https://elioabbate1027.github.io/sito-della-tua-attivita/) |
| **Aziende & Industrie B2B** | [sito-azienda-b2b](https://github.com/elioabbate1027/sito-azienda-b2b) | [Demo](https://elioabbate1027.github.io/sito-azienda-b2b/) |
| **Studi Professionali & Casi Studio** *(questo repo)* | [sito-studio-professionale](https://github.com/elioabbate1027/sito-studio-professionale) | [Demo](https://elioabbate1027.github.io/sito-studio-professionale/) |
| **Portfolio Personale** | [sito-portfolio-personale](https://github.com/elioabbate1027/sito-portfolio-personale) | [Demo](https://elioabbate1027.github.io/sito-portfolio-personale/) |
