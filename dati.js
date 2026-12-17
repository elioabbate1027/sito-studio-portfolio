/* ==========================================================================
   DATI E CONFIGURAZIONE STUDIO PROFESSIONALE / PORTFOLIO
   Modifica questo file (o chiedi all'AI seguendo PROMPT.md) per adattarlo
   al tuo studio (avvocato, commercialista, architetto, consulente o portfolio).
   ========================================================================== */

const ATTIVITA = Object.freeze({
  demoTema: true, // Imposta false sul sito reale per nascondere il selettore "Tema demo"
  accessibilitaWidget: true, // Imposta false per nascondere il pannello Accessibilità locale
  nome: "Studio Bianchi & Partners",
  sottotitolo: "Consulenza & Progettazione",
  titoloPagina: "Studio Bianchi & Partners | Sito Demo Studio e Portfolio",
  indirizzo: "Corso Garibaldi 18, 43121 Parma (PR)",
  telefonoDisplay: "+39 0521 000 000",
  telefonoHref: "tel:+390521000000",
  whatsappHref: "", // metti il link wa.me (es. "https://wa.me/390521000000") per far comparire il pulsante WhatsApp nei contatti
  email: "segreteria@esempio-studio.it",
  pec: "pec@pec.esempio-studio.it",
  piva: "IT00000000000",
  albo: "Iscrizione Ordine n. 0000",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=Parma",
  linkedinHref: "https://www.linkedin.com/",
});

const COMPETENZE = [
  {
    numero: "01",
    titolo: "Consulenza Strategica",
    testo: "Analisi preliminare, pareri tecnici e affiancamento decisionale per imprese, professionisti e privati.",
  },
  {
    numero: "02",
    titolo: "Progettazione & Sviluppo",
    testo: "Gestione completa dell'incarico dall'impostazione iniziale fino alla consegna e verifica finale.",
  },
  {
    numero: "03",
    titolo: "Contrattualistica & Tutela",
    testo: "Redazione, revisione e negoziazione di accordi, capitolati e documentazione formale.",
  },
  {
    numero: "04",
    titolo: "Compliance & Revisione",
    testo: "Verifiche periodiche, adeguamenti normativi e predisposizione di report chiari per la direzione.",
  },
];

const PROGETTI = [
  {
    id: "caso-1",
    categoria: "Consulenza",
    anno: "2026",
    titolo: "Ristrutturazione Societaria",
    sintesi: "Riassetto organizzativo e passaggio generazionale per PMI manifatturiera con 45 dipendenti.",
    immagine: "img/caso-1.svg",
    sfida: "Allineare governance, deleghe operative e tutela del patrimonio familiare prima dell'ingresso della seconda generazione.",
    soluzione: "Mappatura societaria completa, nuovo statuto, patti parasociali e piano operativo in 4 fasi trimestrali.",
    risultato: "Transizione completata nei tempi previsti senza interruzioni operative.",
  },
  {
    id: "caso-2",
    categoria: "Progetti",
    anno: "2026",
    titolo: "Riqualificazione Sede Urbana",
    sintesi: "Progetto architettonico e direzione lavori per il recupero di un edificio direzionale di 1.100 m².",
    immagine: "img/caso-2.svg",
    sfida: "Trasformare un immobile degli anni '70 in uno studio contemporaneo ad alta efficienza energetica.",
    soluzione: "Involucro ad alte prestazioni, distribuzione flessibile degli spazi e materiali naturali a bassa manutenzione.",
    risultato: "Classe energetica A3 raggiunta e riduzione del 58% dei consumi annui.",
  },
  {
    id: "caso-3",
    categoria: "Consulenza",
    anno: "2025",
    titolo: "Piano Fiscale & Controllo",
    sintesi: "Impostazione del controllo di gestione mensile e pianificazione fiscale per gruppo multi-sede.",
    immagine: "img/caso-3.svg",
    sfida: "Mancanza di visibilità sui margini per commessa e scadenze finanziarie non coordinate.",
    soluzione: "Cruscotto trimestrale dei flussi di cassa, budget per centro di costo e calendario fiscale condiviso.",
    risultato: "Riduzione del 22% degli scostamenti di cassa e chiusura bilanci anticipata di 30 giorni.",
  },
  {
    id: "caso-4",
    categoria: "Compliance",
    anno: "2025",
    titolo: "Adeguamento Normativo & Audit",
    sintesi: "Revisione procedure interne, contratti fornitori e conformità documentale per azienda di servizi.",
    immagine: "img/caso-4.svg",
    sfida: "Uniformare modulistica e responsabilità tra tre sedi operative prima della verifica di certificazione.",
    soluzione: "Audit interno completo, manuale operativo snello e formazione mirata dei referenti di area.",
    risultato: "Superamento della verifica esterna con zero non conformità.",
  },
];

const TEAM = [
  {
    iniziali: "MB",
    nome: "Dott. Marco Bianchi",
    ruolo: "Socio Fondatore — Strategia & Consulenza",
    bio: "Oltre 20 anni di esperienza nell'affiancamento a imprese, studi e proprietà nella gestione di operazioni complesse.",
  },
  {
    iniziali: "EC",
    nome: "Arch. Elena Conti",
    ruolo: "Partner — Progettazione & Direzione Lavori",
    bio: "Specializzata in riqualificazione funzionale, coordinamento tecnico e gestione integrata delle commesse.",
  },
  {
    iniziali: "LR",
    nome: "Avv. Luca Rinaldi",
    ruolo: "Partner — Contrattualistica & Compliance",
    bio: "Si occupa di accordi commerciali, governance societaria e adeguamento normativo per PMI e professionisti.",
  },
];

const METODO = [
  { passo: "01", titolo: "Colloquio conoscitivo", testo: "Ascoltiamo esigenze, obiettivi e vincoli per definire subito il perimetro dell'incarico." },
  { passo: "02", titolo: "Proposta chiara", testo: "Presentiamo un piano operativo con fasi, tempi stimati e compenso trasparente." },
  { passo: "03", titolo: "Esecuzione e supporto", testo: "Seguiamo ogni passaggio con aggiornamenti periodici e un unico referente dedicato." },
];

/* Orari di apertura (indice 0 = domenica, come Date#getDay).
   Le fasce sono in minuti dalla mezzanotte: 540 = 09:00, 1140 = 19:00. */
const OPENING_HOURS = Object.freeze([
  { name: "Domenica", short: "Dom", ranges: [] },
  { name: "Lunedì", short: "Lun", ranges: [[540, 780], [900, 1140]] },
  { name: "Martedì", short: "Mar", ranges: [[540, 780], [900, 1140]] },
  { name: "Mercoledì", short: "Mer", ranges: [[540, 780], [900, 1140]] },
  { name: "Giovedì", short: "Gio", ranges: [[540, 780], [900, 1140]] },
  { name: "Venerdì", short: "Ven", ranges: [[540, 780], [900, 1140]] },
  { name: "Sabato", short: "Sab", ranges: [] },
]);

/* Chiusure straordinarie (ferie, festivi): lo stato "Aperto ora" ne tiene conto.
   Formato: { da: "AAAA-MM-GG", a: "AAAA-MM-GG", motivo: "ferie estive" }  (se è un solo giorno basta "da"). */
const CHIUSURE = [
];
