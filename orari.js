/* ==========================================================================
   ORARI DI APERTURA E STATO "APERTO ORA"

   Legge OPENING_HOURS e CHIUSURE da dati.js, riempie la tabella dentro
   <tbody data-orari> e aggiorna la scritta dentro <p data-stato>.
   Gli orari sono in minuti dalla mezzanotte; l'indice 0 e' domenica,
   come Date#getDay().

   Se nella pagina non c'e' nessuno dei due elementi, il file non fa nulla.
   ========================================================================== */
(function () {
  if (typeof OPENING_HOURS === "undefined") return;

  const tabella = document.querySelector("[data-orari]");
  const stato = document.querySelector("[data-stato]");
  if (!tabella && !stato) return;

  const CHIUSURE_FISSE = typeof CHIUSURE !== "undefined" ? CHIUSURE : [];
  const GIORNI = ["Domenica", "Lunedì", "Martedì", "Mercoledì", "Giovedì", "Venerdì", "Sabato"];
  /* Riferimento al fuso dell'attività: così "Aperto ora" è giusto anche per chi
     visita il sito da un altro paese. */
  const FUSO = new Intl.DateTimeFormat("it-IT", {
    timeZone: "Europe/Rome", weekday: "short", hour: "2-digit", minute: "2-digit",
    year: "numeric", month: "2-digit", day: "2-digit", hourCycle: "h23",
  });

  function orario(minuti) {
    return String(Math.floor(minuti / 60)).padStart(2, "0") + ":" + String(minuti % 60).padStart(2, "0");
  }

  function testoFasce(fasce) {
    if (!fasce.length) return "Chiuso";
    return fasce.map(([da, a]) => orario(da) + "–" + orario(a)).join(" e ");
  }

  /* Giorno (0 = domenica), minuti dalla mezzanotte e data AAAA-MM-GG di "adesso" nel fuso dell'attività. */
  function adessoARoma(adesso) {
    const p = {};
    FUSO.formatToParts(adesso).forEach((x) => { p[x.type] = x.value; });
    const giorno = Math.max(0, OPENING_HOURS.findIndex((g) => g.short.toLowerCase() === p.weekday.toLowerCase()));
    return { giorno: giorno, minuti: Number(p.hour) * 60 + Number(p.minute), iso: p.year + "-" + p.month + "-" + p.day };
  }

  function chiusaData(dataIso) {
    return CHIUSURE_FISSE.some((c) => dataIso >= c.da && dataIso <= (c.a || c.da));
  }

  /* Data AAAA-MM-GG spostata di n giorni: conta solo il calendario, nessun fuso da gestire. */
  function isoPiuGiorni(baseIso, n) {
    const [y, m, d] = baseIso.split("-").map(Number);
    const dt = new Date(Date.UTC(y, m - 1, d + n));
    return dt.getUTCFullYear() + "-" + String(dt.getUTCMonth() + 1).padStart(2, "0") + "-" + String(dt.getUTCDate()).padStart(2, "0");
  }

  function statoOra(adesso) {
    const ora = adessoARoma(adesso);
    const oggi = OPENING_HOURS[ora.giorno].ranges;
    if (chiusaData(ora.iso)) return { aperto: false, testo: "Chiuso oggi (chiusura straordinaria)" };
    if (oggi.some(([da, a]) => ora.minuti >= da && ora.minuti < a)) return { aperto: true, testo: "Aperto ora" };
    /* stessa giornata: se c'è una fascia più tardi, riapre oggi */
    const dopoOggi = oggi.find(([da]) => ora.minuti < da);
    if (dopoOggi) return { aperto: false, testo: "Chiuso · riapre oggi alle " + orario(dopoOggi[0]) };
    /* altrimenti il primo giorno successivo aperto, saltando le chiusure straordinarie */
    for (let i = 1; i <= 7; i++) {
      const giorno = (ora.giorno + i) % 7;
      const fasce = OPENING_HOURS[giorno].ranges;
      if (!fasce.length || chiusaData(isoPiuGiorni(ora.iso, i))) continue;
      const quando = i === 1 ? "domani" : GIORNI[giorno].toLowerCase();
      return { aperto: false, testo: "Chiuso · riapre " + quando + " alle " + orario(fasce[0][0]) };
    }
    return { aperto: false, testo: "Chiuso" };
  }

  function disegna() {
    const adesso = new Date();
    const oggiIdx = adessoARoma(adesso).giorno;
    if (tabella) {
      tabella.innerHTML = OPENING_HOURS.map((giorno, i) => {
        const classe = i === oggiIdx ? ' class="orari__oggi"' : "";
        return "<tr" + classe + "><th scope=\"row\">" + giorno.name + "</th><td>" + testoFasce(giorno.ranges) + "</td></tr>";
      }).join("");
    }
    if (stato) {
      const valore = statoOra(adesso);
      stato.textContent = valore.testo;
      stato.className = valore.aperto ? "stato stato--aperto" : "stato stato--chiuso";
    }
  }

  disegna();
  setInterval(disegna, 60000);
  document.addEventListener("visibilitychange", disegna);
})();
