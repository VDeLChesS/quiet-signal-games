/* Builds the cards, filters and pop-up from js/projects.js. */
{
  const STATUS = {
    live: "Live",
    testing: "In testing",
    development: "In development"
  };

  const $ = selector => document.querySelector(selector);
  const cards = $("#cards");
  const filters = $("#filters");
  const popup = $("#popup");
  const calmMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let currentFilter = "all";

  // Makes text from projects.js safe to place inside HTML.
  function esc(text) {
    const codes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
    return String(text ?? "").replace(/[&<>"']/g, c => codes[c]);
  }

  function statusBadge(project) {
    return `<span class="status ${esc(project.status)}">${esc(STATUS[project.status])}</span>`;
  }

  // The "Game" or "App" label, with a gamepad or phone icon.
  function typeBadge(project) {
    const icon = project.type === "Game"
      ? `<path d="M7 7h10a5 5 0 0 1 5 5.5c0 5-3.5 6-5.5 3.5h-9C5.5 18.5 2 17.5 2 12.5A5 5 0 0 1 7 7zM8 10v4M6 12h4M15.5 12h.01M18 12h.01"/>`
      : `<path d="M8 2.5h8A1.5 1.5 0 0 1 17.5 4v16a1.5 1.5 0 0 1-1.5 1.5H8A1.5 1.5 0 0 1 6.5 20V4A1.5 1.5 0 0 1 8 2.5zM11 18.5h2"/>`;
    return `<span class="type"><svg viewBox="0 0 24 24" aria-hidden="true">${icon}</svg>${esc(project.type)}</span>`;
  }

  function formatDate(date) {
    return new Date(date + "T00:00").toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric"
    });
  }

  /* ---------- Cards ---------- */

  function cardHtml(project) {
    const shot = project.screenshots[0];
    return `
      <a class="card" href="#${esc(project.id)}" data-id="${esc(project.id)}">
        <span class="stage${project.wide ? " wide" : ""}" style="background:${esc(project.color)}">
          <img src="${esc(shot.src)}" alt="${esc(shot.alt)}">
          ${typeBadge(project)}
        </span>
        <span class="row"><strong>${esc(project.name)}</strong>${statusBadge(project)}</span>
        <span class="tagline">${esc(project.tagline)}</span>
      </a>`;
  }

  function showCards() {
    const list = PROJECTS.filter(p => currentFilter === "all" || p.status === currentFilter);
    cards.innerHTML = list.map(cardHtml).join("");
    cards.querySelectorAll(".card").forEach(addSlideshow);
  }

  // Cycles through the screenshots while the mouse is over a card.
  function addSlideshow(card) {
    const shots = PROJECTS.find(p => p.id === card.dataset.id).screenshots;
    const img = card.querySelector("img");
    let timer;
    let index = 0;

    function show(i) {
      index = i % shots.length;
      img.src = shots[index].src;
      img.alt = shots[index].alt;
    }

    card.addEventListener("pointerenter", event => {
      if (event.pointerType !== "mouse" || calmMotion.matches || shots.length < 2) return;
      shots.forEach(shot => { new Image().src = shot.src; });
      show(1);
      timer = setInterval(() => show(index + 1), 1100);
    });
    card.addEventListener("pointerleave", () => {
      clearInterval(timer);
      show(0);
    });
  }

  /* ---------- Filters ---------- */

  function showFilters() {
    // Only offer statuses that at least one project uses.
    const used = Object.keys(STATUS).filter(s => PROJECTS.some(p => p.status === s));
    filters.innerHTML = ["all", ...used].map(s => `
      <button type="button" data-filter="${s}" aria-pressed="${s === currentFilter}">
        ${s === "all" ? "All" : STATUS[s]}
      </button>`).join("");
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("button");
    if (!button) return;
    currentFilter = button.dataset.filter;
    filters.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b === button));
    showCards();
  });

  /* ---------- Pop-up ---------- */

  // Links are shown for live projects only.
  function linksHtml(project) {
    const { play, web } = project.links ?? {};
    if (project.status !== "live" || (!play && !web)) {
      return `<p class="soon">Coming soon</p>`;
    }
    const link = (url, label) =>
      url ? `<a class="button" href="${esc(url)}" target="_blank" rel="noopener">${label}</a>` : "";
    return link(play, "Get it on Google Play") + link(web, "Open in browser");
  }

  // Leaves out the whole section when there is nothing to show.
  function section(title, content) {
    return content ? `<h3>${title}</h3>${content}` : "";
  }

  function popupHtml(project) {
    const features = (project.features ?? []).map(f => `<li>${esc(f)}</li>`).join("");
    const updates = (project.updates ?? []).map(u =>
      `<li><time datetime="${esc(u.date)}">${formatDate(u.date)}</time> ${esc(u.text)}</li>`).join("");
    const shots = project.screenshots.map(s =>
      `<li><img src="${esc(s.src)}" alt="${esc(s.alt)}"></li>`).join("");
    const arrows = project.screenshots.length > 1 ? `
      <div class="arrows">
        <button type="button" data-step="-1">Previous</button>
        <button type="button" data-step="1">Next</button>
      </div>` : "";

    return `
      <button type="button" class="close" data-close aria-label="Close">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>
      </button>
      <div class="gallery" style="background:${esc(project.color)}">
        <ul class="shots" tabindex="0" aria-label="Screenshots">${shots}</ul>
        ${arrows}
      </div>
      <div class="details">
        <p class="meta">${typeBadge(project)} ${statusBadge(project)}</p>
        <h2 id="popup-title">${esc(project.name)}</h2>
        <p>${esc(project.description)}</p>
        <div class="links">${linksHtml(project)}</div>
        ${section("Features", features && `<ul>${features}</ul>`)}
        ${section(project.type === "Game" ? "Gameplay" : "How it works",
          project.gameplay && `<p>${esc(project.gameplay)}</p>`)}
        ${section("Updates", updates && `<ul class="updates">${updates}</ul>`)}
      </div>`;
  }

  function stepGallery(direction) {
    const shots = popup.querySelector(".shots");
    shots.scrollBy({
      left: direction * shots.clientWidth,
      behavior: calmMotion.matches ? "auto" : "smooth"
    });
  }

  // The address decides what is open: #rootbound opens that project.
  // This makes projects shareable and lets the Back button close the pop-up.
  function syncWithAddress() {
    const project = PROJECTS.find(p => p.id === location.hash.slice(1));
    if (!project) {
      if (popup.open) popup.close();
      return;
    }
    popup.innerHTML = popupHtml(project);
    popup.classList.toggle("wide", Boolean(project.wide));
    if (!popup.open) popup.showModal();
    popup.scrollTop = 0;
  }

  popup.addEventListener("click", event => {
    const step = event.target.closest("[data-step]");
    if (step) stepGallery(Number(step.dataset.step));
    // A click on the dialog itself is a click on the dark area around it.
    if (event.target === popup || event.target.closest("[data-close]")) popup.close();
  });

  popup.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      stepGallery(event.key === "ArrowRight" ? 1 : -1);
    }
  });

  // Runs for every way of closing, including the Escape key.
  popup.addEventListener("close", () => {
    if (PROJECTS.some(p => p.id === location.hash.slice(1))) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });

  /* ---------- Start ---------- */

  $("#sample-note").hidden = !PROJECTS.some(p => p.sample);
  $("#policies").innerHTML = PROJECTS.filter(p => p.privacy)
    .map(p => `<a href="${esc(p.privacy)}">${esc(p.name)} privacy policy</a>`).join("");
  if (SUPPORT_LINK) {
    $("#donate").href = SUPPORT_LINK;
    document.querySelectorAll("[data-donate]").forEach(el => { el.hidden = false; });
  }
  showFilters();
  showCards();
  syncWithAddress();
  addEventListener("hashchange", syncWithAddress);
}
