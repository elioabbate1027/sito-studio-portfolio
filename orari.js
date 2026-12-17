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

  function orario(minuti) {
    return String(Math.floor(minuti / 60)).padStart(2, "0") + ":" + String(minuti % 60).padStart(2, "0");
  }

  function testoFasce(fasce) {
    if (!fasce.length) return "Chiuso";
    return fasce.map(([da, a]) => orario(da) + "–" + orario(a)).join(" e ");
  }

  /* data locale in formato AAAA-MM-GG, senza passare dall'ora di Greenwich */
  function iso(data) {
    return data.getFullYear() + "-" + String(data.getMonth() + 1).padStart(2, "0") + "-" + String(data.getDate()).padStart(2, "0");
  }

  function chiusuraStraordinaria(data) {
    const oggi = iso(data);
    return CHIUSURE_FISSE.some((c) => oggi >= c.da && oggi <= (c.a || c.da));
  }

  function statoOra(adesso) {
    const minuti = adesso.getHours() * 60 + adesso.getMinutes();
    const oggi = OPENING_HOURS[adesso.getDay()].ranges;
    if (chiusuraStraordinaria(adesso)) return { aperto: false, testo: "Chiuso oggi (chiusura straordinaria)" };
    if (oggi.some(([da, a]) => minuti >= da && minuti < a)) return { aperto: true, testo: "Aperto ora" };
    /* stessa giornata: se c'è una fascia più tardi, riapre oggi */
    const dopoOggi = oggi.find(([da]) => minuti < da);
    if (dopoOggi) return { aperto: false, testo: "Chiuso · riapre oggi alle " + orario(dopoOggi[0]) };
    /* altrimenti il primo giorno successivo con orari */
    for (let i = 1; i <= 7; i++) {
      const giorno = (adesso.getDay() + i) % 7;
      const fasce = OPENING_HOURS[giorno].ranges;
      if (!fasce.length) continue;
      const quando = i === 1 ? "domani" : GIORNI[giorno].toLowerCase();
      return { aperto: false, testo: "Chiuso · riapre " + quando + " alle " + orario(fasce[0][0]) };
    }
    return { aperto: false, testo: "Chiuso" };
  }

  function disegna() {
    const adesso = new Date();
    if (tabella) {
      tabella.innerHTML = OPENING_HOURS.map((giorno, i) => {
        const classe = i === adesso.getDay() ? ' class="orari__oggi"' : "";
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
