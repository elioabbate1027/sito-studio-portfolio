/* ==========================================================================
   LOGICA INTERATTIVA STUDIO PROFESSIONALE & PORTFOLIO
   ========================================================================== */
(function () {
  function esc(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---- Competenze ---- */
  const compEl = document.getElementById("griglia-competenze");
  if (compEl && typeof COMPETENZE !== "undefined") {
    compEl.innerHTML = COMPETENZE.map(
      (c) =>
        `<article class="practice-card">` +
        `<span class="practice-card__num">${esc(c.numero)}</span>` +
        `<h3>${esc(c.titolo)}</h3>` +
        `<p>${esc(c.testo)}</p>` +
        `</article>`
    ).join("");
  }

  /* ---- Filtro e griglia Casi Studio / Progetti ---- */
  const filtersEl = document.getElementById("filtri-progetti");
  const casesEl = document.getElementById("griglia-progetti");
  let activeFilter = "Tutti";

  function renderCases() {
    if (!casesEl || typeof PROGETTI === "undefined") return;
    const list = activeFilter === "Tutti" ? PROGETTI : PROGETTI.filter((p) => p.categoria === activeFilter);
    casesEl.innerHTML = list
      .map(
        (p) =>
          `<article class="case-card">` +
          `<div class="case-card__media"><img src="${esc(p.immagine)}" alt="${esc(p.titolo)}" width="800" height="500" loading="lazy"></div>` +
          `<div class="case-card__body">` +
          `<div class="case-card__meta"><span>${esc(p.categoria)}</span><span>${esc(p.anno)}</span></div>` +
          `<h3>${esc(p.titolo)}</h3>` +
          `<p>${esc(p.sintesi)}</p>` +
          `<button type="button" class="case-card__btn" data-case-open="${esc(p.id)}">Approfondisci caso &rarr;</button>` +
          `</div></article>`
      )
      .join("");
  }

  if (filtersEl && typeof PROGETTI !== "undefined") {
    const cats = ["Tutti", ...new Set(PROGETTI.map((p) => p.categoria))];
    filtersEl.innerHTML = cats
      .map((cat) => `<button type="button" class="filter-pill" data-filter="${esc(cat)}" aria-pressed="${cat === activeFilter}">${esc(cat)}</button>`)
      .join("");
    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      activeFilter = btn.dataset.filter;
      filtersEl.querySelectorAll("[data-filter]").forEach((el) => el.setAttribute("aria-pressed", String(el.dataset.filter === activeFilter)));
      renderCases();
    });
    renderCases();
  }

  /* ---- Team & Metodo ---- */
  const teamEl = document.getElementById("griglia-team");
  if (teamEl && typeof TEAM !== "undefined") {
    teamEl.innerHTML = TEAM.map(
      (t) =>
        `<article class="team-card">` +
        `<div class="team-card__avatar" aria-hidden="true">${esc(t.iniziali)}</div>` +
        `<h3>${esc(t.nome)}</h3>` +
        `<p class="team-card__role">${esc(t.ruolo)}</p>` +
        `<p class="team-card__bio">${esc(t.bio)}</p>` +
        `</article>`
    ).join("");
  }

  const methodEl = document.getElementById("lista-metodo");
  if (methodEl && typeof METODO !== "undefined") {
    methodEl.innerHTML = METODO.map(
      (m) =>
        `<div class="method-step">` +
        `<span class="method-step__num">${esc(m.passo)}</span>` +
        `<div><h3>${esc(m.titolo)}</h3><p>${esc(m.testo)}</p></div>` +
        `</div>`
    ).join("");
  }

  /* ---- Menu mobile ---- */
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const menu = document.getElementById("menu");
  if (menuBtn && menu) {
    /* il menu copre la pagina: il contenuto sotto non deve restare raggiungibile.
       I selettori si leggono a ogni apertura perché il pannello Tema e quello
       Accessibilità vengono creati dopo questo script. */
    const SFONDO = "a.skip, main, footer, .a11y-widget, .demo-tema";
    const inertSfondo = (on) => document.querySelectorAll(SFONDO).forEach((el) => { el.inert = on; });
    const closeMenu = () => {
      menu.hidden = true;
      menuBtn.setAttribute("aria-expanded", "false");
      menuBtn.setAttribute("aria-label", "Apri il menu");
      document.documentElement.classList.remove("is-menu-open");
      inertSfondo(false);
    };
    menuBtn.addEventListener("click", () => {
      const opening = menu.hidden;
      menu.hidden = !opening;
      menuBtn.setAttribute("aria-expanded", String(opening));
      menuBtn.setAttribute("aria-label", opening ? "Chiudi il menu" : "Apri il menu");
      document.documentElement.classList.toggle("is-menu-open", opening);
      inertSfondo(opening);
    });
    menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
    window.matchMedia("(min-width: 1021px)").addEventListener("change", (e) => { if (e.matches && !menu.hidden) closeMenu(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !menu.hidden) { closeMenu(); menuBtn.focus(); }
    });
  }

  /* ---- Modale Caso Studio ---- */
  const modal = document.getElementById("case-modal");
  if (modal && typeof PROGETTI !== "undefined") {
    const mImg = modal.querySelector("[data-case-img]");
    const mMeta = modal.querySelector("[data-case-meta]");
    const mTitle = modal.querySelector("[data-case-title]");
    const mChallenge = modal.querySelector("[data-case-challenge]");
    const mSolution = modal.querySelector("[data-case-solution]");
    const mResult = modal.querySelector("[data-case-result]");
    const closeBtn = modal.querySelector("[data-case-close]");
    const ctaBtn = modal.querySelector("[data-case-cta]");
    let lastTrigger = null;

    function openCase(id, trigger) {
      const item = PROGETTI.find((x) => x.id === id);
      if (!item) return;
      lastTrigger = trigger || document.activeElement;
      mImg.src = item.immagine;
      mImg.alt = item.titolo;
      mMeta.textContent = `${item.categoria} · ${item.anno}`;
      mTitle.textContent = item.titolo;
      mChallenge.textContent = item.sfida;
      mSolution.textContent = item.soluzione;
      mResult.textContent = item.risultato;
      modal.hidden = false;
      document.querySelectorAll("a.skip, header, main, footer").forEach((el) => { el.inert = true; });
      document.documentElement.classList.add("is-locked");
      closeBtn.focus();
    }

    function closeCase(restoreFocus = true) {
      if (modal.hidden) return;
      modal.hidden = true;
      document.querySelectorAll("a.skip, header, main, footer").forEach((el) => { el.inert = false; });
      document.documentElement.classList.remove("is-locked");
      if (restoreFocus && lastTrigger && lastTrigger.focus) lastTrigger.focus();
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-case-open]");
      if (btn) openCase(btn.dataset.caseOpen, btn);
    });
    closeBtn.addEventListener("click", () => closeCase(true));
    modal.querySelector(".case-modal__backdrop").addEventListener("click", () => closeCase(true));
    ctaBtn.addEventListener("click", () => closeCase(false));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.hidden) closeCase();
    });
  }

  /* ---- Desktop: click su tel: copia il numero ---- */
  if (!window.matchMedia("(pointer:coarse)").matches) {
    let timer;
    document.addEventListener("click", (e) => {
      const tel = e.target.closest('a[href^="tel:"]');
      if (!tel) return;
      e.preventDefault();
      const num = ATTIVITA.telefonoDisplay;
      try { navigator.clipboard.writeText(num).catch(() => {}); } catch (_) {}
      let el = document.getElementById("avviso");
      if (!el) {
        el = document.createElement("div");
        el.id = "avviso";
        el.setAttribute("role", "status");
        document.body.appendChild(el);
      }
      el.textContent = "Telefono copiato: " + num;
      el.classList.add("on");
      clearTimeout(timer);
      timer = setTimeout(() => el.classList.remove("on"), 3200);
    });
  }
})();
