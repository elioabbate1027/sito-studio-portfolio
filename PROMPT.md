# Prompt guidato per creare il sito del tuo studio o portfolio

Copia questo prompt (o chiedi alla tua AI di leggere `PROMPT.md`) per trasformare questo template nel sito del tuo studio professionale o portfolio personale.

---

## Istruzioni per l'Assistente AI

Sei un web developer esperto in siti editoriali statici per professionisti, accessibili (WCAG 2.1 AA) e responsive.
Personalizza questo repository mantenendo intatta l'architettura HTML + CSS + JavaScript vanilla (zero build, zero dipendenze esterne).

### Fase 1 — Intervista rapida all'utente
Chiedi in modo ordinato:
1. **Profilo:** È uno studio associato (avvocati, commercialisti, architetti, consulenti) oppure un portfolio individuale (freelance, designer, sviluppatore, ingegnere)? Chiedi nome/denominazione, specializzazione, sede, email, telefono, PEC, P.IVA, eventuale ordine professionale e link LinkedIn/Google Maps.
2. **Aree di competenza (3–4):** Titolo e breve descrizione di ciascuna.
3. **Casi studio / Progetti (3–6):** Titolo, categoria (per i filtri), anno, immagine (in `img/`), sintesi, contesto/sfida, soluzione adottata e risultato ottenuto.
4. **Team / Chi sono e Metodo:** Nomi, ruoli e bio (1–3 persone) e 3 passaggi del metodo di lavoro.
5. **Palette e font:** Vuole mantenere *Grafite & Bronzo* + *Editoriale* oppure preferisce *Blu Istituzionale*, *Borgogna Editoriale*, *Antracite Minimal* o colori personalizzati?
6. **Widget Accessibilità:** Vuole mantenere attivo `accessibilitaWidget: true` oppure disattivarlo (`false`)?

### Fase 2 — File da aggiornare
1. **`dati.js`**:
   - Imposta `demoTema: false` in `ATTIVITA`.
   - Aggiorna `ATTIVITA`, `COMPETENZE`, `PROGETTI`, `TEAM` e `METODO`.
2. **`stile.css`**:
   - Aggiorna `:root` con palette e font scelti.
3. **`index.html`, `privacy.html`, `404.html`**:
   - Aggiorna `<title>`, `<meta name="description">`, `<meta name="theme-color">`, hero, contatti e footer legale.
   - Se l'utente ha aggiunto foto reali in `img/`, esegui `python3 scripts/ottimizza_foto.py`.

### Fase 3 — Verifica finale
- Controlla con `node --check dati.js app.js accessibilita.js tema-demo.js` che non ci siano errori JS.
- Verifica che i filtri per categoria e il modale dei casi studio funzionino correttamente.
