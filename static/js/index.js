(() => {
  "use strict";
  const config = window.MEDUET_CONFIG || { images: {}, bibtex: "" };
  const nav = document.getElementById("section-nav");
  const menu = document.getElementById("menu-toggle");
  const researchDropdown = document.getElementById("research-dropdown");
  const researchToggle = document.getElementById("research-toggle");
  const researchMenu = document.getElementById("research-menu");
  const closeResearch = () => { researchMenu.hidden = true; researchToggle.setAttribute("aria-expanded", "false"); };
  const openResearch = () => { closeMenu(); researchMenu.hidden = false; researchToggle.setAttribute("aria-expanded", "true"); };
  researchToggle.addEventListener("click", () => { if (researchMenu.hidden) openResearch(); else closeResearch(); });
  researchToggle.addEventListener("keydown", event => {
    if (event.key === "ArrowDown") { event.preventDefault(); openResearch(); researchMenu.querySelector("a").focus(); }
  });
  researchDropdown.addEventListener("focusout", event => { if (!researchDropdown.contains(event.relatedTarget)) closeResearch(); });
  researchMenu.addEventListener("click", event => { if (event.target.closest("a")) closeResearch(); });
  document.addEventListener("click", event => { if (!researchDropdown.contains(event.target)) closeResearch(); });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && !researchMenu.hidden) { closeResearch(); researchToggle.focus(); }
  });
  const links = Array.from(nav.querySelectorAll(".nav-link"));
  const targets = links.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
  const closeMenu = () => { nav.classList.remove("is-open"); menu.setAttribute("aria-expanded", "false"); };
  menu.addEventListener("click", () => { closeResearch(); const open = nav.classList.toggle("is-open"); menu.setAttribute("aria-expanded", String(open)); });
  nav.addEventListener("click", event => { if (event.target.closest("a")) closeMenu(); });
  document.addEventListener("click", event => { if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && nav.classList.contains("is-open")) { closeMenu(); menu.focus(); } });
  let scheduled = false;
  function updateReadingPosition() {
    scheduled = false;
    const threshold = window.innerWidth <= 1050 ? 160 : 110;
    let active = targets[0];
    targets.forEach(target => { if (target.getBoundingClientRect().top <= threshold) active = target; });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = targets[targets.length - 1];
    links.forEach(link => { if (link.hash === `#${active.id}`) link.setAttribute("aria-current", "location"); else link.removeAttribute("aria-current"); });
    const total = document.documentElement.scrollHeight - window.innerHeight;
    document.getElementById("reading-progress").style.width = `${total > 0 ? Math.min(100, window.scrollY / total * 100) : 0}%`;
  }
  function scheduleUpdate() { if (!scheduled) { scheduled = true; requestAnimationFrame(updateReadingPosition); } }
  document.querySelectorAll(".exploration-item").forEach(item => {
    item.addEventListener("toggle", scheduleUpdate);
  });
  const qualitativeTabs = Array.from(document.querySelectorAll('.qualitative-tabs [role="tab"]'));
  function selectQualitativeTab(selectedTab) {
    qualitativeTabs.forEach(tab => {
      const selected = tab === selectedTab;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !selected;
    });
    scheduleUpdate();
  }
  qualitativeTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectQualitativeTab(tab));
    tab.addEventListener("keydown", event => {
      let next;
      if (event.key === "ArrowRight") next = (index + 1) % qualitativeTabs.length;
      else if (event.key === "ArrowLeft") next = (index - 1 + qualitativeTabs.length) % qualitativeTabs.length;
      else if (event.key === "Home") next = 0;
      else if (event.key === "End") next = qualitativeTabs.length - 1;
      else return;
      event.preventDefault();
      selectQualitativeTab(qualitativeTabs[next]);
      qualitativeTabs[next].focus({ preventScroll: true });
    });
  });
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", () => { scheduleUpdate(); if (window.innerWidth > 1050) closeMenu(); });
  updateReadingPosition();
  const dialog = document.getElementById("figure-dialog");
  const expanded = document.getElementById("expanded-figure");
  const expandedCaption = document.getElementById("expanded-caption");
  const originalFigure = document.getElementById("original-figure");
  let previousFocus;
  const closeFigure = () => dialog.close();
  dialog.querySelector("button").addEventListener("click", closeFigure);
  dialog.addEventListener("click", event => { if (event.target === dialog) closeFigure(); });
  dialog.addEventListener("close", () => { document.body.style.overflow = ""; previousFocus?.focus({ preventScroll: true }); });
  document.querySelectorAll("[data-image]").forEach(slot => {
    const source = config.images?.[slot.dataset.image]?.trim();
    if (!source) return;
    const figure = slot.closest("figure");
    const title = slot.querySelector("strong")?.textContent || "Research figure";
    const caption = figure.querySelector("figcaption")?.textContent || slot.closest("article")?.querySelector("p")?.textContent || title;
    const img = new Image(); img.alt = caption; img.decoding = "async";
    img.addEventListener("load", () => {
      img.width = img.naturalWidth; img.height = img.naturalHeight;
      const button = document.createElement("button"); button.type = "button"; button.className = "figure-button";
      button.setAttribute("aria-label", `Expand ${title}`); button.title = "Click to enlarge"; button.append(img);
      button.addEventListener("click", () => {
        previousFocus = button; expanded.src = img.src; expanded.alt = caption; expandedCaption.textContent = caption;
        originalFigure.href = img.src;
        dialog.showModal(); document.body.style.overflow = "hidden";
      });
      slot.replaceChildren(button); slot.classList.add("has-image"); scheduleUpdate();
    });
    // A missing or incorrect path leaves the designed placeholder in place.
    img.addEventListener("error", () => { console.warn(`MeDUET: could not load figure '${slot.dataset.image}'. Check config.js.`); });
    img.src = source;
  });
  const bibtex = config.bibtex?.trim() || "";
  const copy = document.getElementById("copy-citation");
  const citation = document.getElementById("bibtex");
  const copyLabel = copy.querySelector(".copy-label");
  citation.textContent = bibtex; copy.hidden = !bibtex;
  if (bibtex) citation.parentElement.setAttribute("aria-label", "BibTeX citation");
  copy.addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(bibtex); document.getElementById("copy-status").textContent = "Citation copied."; copyLabel.textContent = "Copied"; setTimeout(() => { copyLabel.textContent = "Copy"; }, 1800); }
    catch { const range = document.createRange(); range.selectNodeContents(citation); const selection = window.getSelection(); selection.removeAllRanges(); selection.addRange(range); document.getElementById("copy-status").textContent = "Citation selected. Use your browser's copy command."; }
  });
})();

