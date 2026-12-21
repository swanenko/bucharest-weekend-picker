// Bucharest Weekend Picker — Data-driven swipe engine for GitHub Pages.
// Edit data/places.json and data/config.json to swap places, text, themes, or photos.

const ICONS = {
  flame: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c1 4-2 6-2 9a4 4 0 0 0 8 0c0-3-2-5-3-7 3 2 5 5.5 5 9a8 8 0 1 1-16 0c0-4.2 3.3-7.6 8-11z"/></svg>`,
  landmark: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4M10 4h4M5 12l7-5 7 5v9H5z"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/></svg>`,
  columns: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10l9-6 9 6H3zM4 20h16M6 10v10M10 10v10M14 10v10M18 10v10"/></svg>`,
  leaf: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/></svg>`,
  lotus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20c-4 0-7-2.2-9-6 2.6-.7 4.8.2 6.5 2"/><path d="M12 20c4 0 7-2.2 9-6-2.6-.7-4.8.2-6.5 2"/><path d="M12 20c-3.2-2.2-4.5-6.2-3.5-10.2 1.7.7 2.8 1.9 3.5 3.4"/><path d="M12 20c3.2-2.2 4.5-6.2 3.5-10.2-1.7.7-2.8 1.9-3.5 3.4"/><path d="M12 20c-2-3.2-2-8.2 0-14 2 5.8 2 10.8 0 14z"/></svg>`,
  cup: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V8zM6 2v3M10 2v3M14 2v3"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8a2 2 0 0 0 1.3 1.3L21 12l-5.8 1.9a2 2 0 0 0-1.3 1.3L12 21l-1.9-5.8a2 2 0 0 0-1.3-1.3L3 12l5.8-1.9a2 2 0 0 0 1.3-1.3L12 3z"/></svg>`,
  cocktail: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 22h8M12 11v11M19 3l-7 8-7-8h14z"/></svg>`,
  pot: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h20M4 12v5a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4v-5M8 7c0-1 1-1.5 1-2.5M12 7c0-1 1-1.5 1-2.5M16 7c0-1 1-1.5 1-2.5"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>`
};

const state = {
  config: null,
  places: [],
  catMap: new Map(),
  decisions: {}, // { [placeId]: 'like' | 'pass' }
  history: [],   // [{ id, prev }]
  activeCategory: "all",
  activeTab: "liked",
  view: "deck",
  compare: null  // { name: string, picks: Set<string> }
};

const $ = (id) => document.getElementById(id);

function escapeHtml(str = "") {
  return String(str).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}

function resolveAssetUrl(rawPath) {
  if (!rawPath) return "";
  const val = String(rawPath).trim();
  if (/^(https?:)?\/\//i.test(val) || val.startsWith("data:") || val.includes("/")) {
    return val;
  }
  const base = state.config?.imagesBasePath || "assets/images/";
  return base.endsWith("/") ? base + val : `${base}/${val}`;
}

function getCat(id) {
  return state.catMap.get(id) || {
    id, label: id, shortLabel: id,
    color: "#455B76",
    gradient: "linear-gradient(135deg, #253447, #5B789A)",
    icon: "globe"
  };
}

function ukPlacesWord(n) {
  const abs = Math.abs(n) % 100;
  const last = abs % 10;
  if (abs > 10 && abs < 20) return "місць";
  if (last === 1) return "місце";
  if (last >= 2 && last <= 4) return "місця";
  return "місць";
}

function loadState() {
  try {
    const key = state.config.storageKey || "bucharest_weekend_picker_ua_v3";
    const saved = JSON.parse(localStorage.getItem(key) || "{}");
    if (saved.decisions && typeof saved.decisions === "object") {
      state.decisions = saved.decisions;
    }
    if (saved.name) $("share-name").value = saved.name;
  } catch {
    // Ignore storage errors (private mode, etc.)
  }
}

function saveState() {
  try {
    const key = state.config.storageKey || "bucharest_weekend_picker_ua_v3";
    localStorage.setItem(key, JSON.stringify({
      decisions: state.decisions,
      name: $("share-name").value.trim()
    }));
  } catch {
    // Ignore storage errors
  }
}

function parseCompareHash() {
  if (!state.config.features?.enableUrlSharing) return;
  const hash = location.hash.replace(/^#/, "");
  if (!hash) return;
  const params = new URLSearchParams(hash);
  const rawPicks = params.get("picks");
  if (!rawPicks) return;
  const validIds = new Set(state.places.map((p) => p.id));
  const picks = new Set(
    rawPicks.split(",").map((s) => s.trim()).filter((id) => validIds.has(id))
  );
  if (picks.size === 0) return;
  state.compare = {
    name: (params.get("n") || "Партнер").slice(0, 24),
    picks
  };
  renderCompareBanner();
}

function renderCompareBanner() {
  const banner = $("compare-banner");
  if (!state.compare) {
    banner.classList.add("hidden");
    $("tab-mutual-btn").classList.add("hidden");
    return;
  }
  const prefix = state.config.ui?.compareBannerPrefix || "Порівняння з вибором:";
  const count = state.compare.picks.size;
  $("compare-banner-text").textContent =
    `${prefix} ${state.compare.name} (${count} ${ukPlacesWord(count)}) — спільні збіги підсвічені в підсумку.`;
  banner.classList.remove("hidden");
  $("tab-mutual-btn").classList.remove("hidden");
}

function applyTheme() {
  const t = state.config.theme || {};
  const root = document.documentElement.style;
  if (t.canvas) root.setProperty("--canvas", t.canvas);
  if (t.surface) root.setProperty("--surface", t.surface);
  if (t.ink) root.setProperty("--ink", t.ink);
  if (t.muted) root.setProperty("--muted", t.muted);
  if (t.border) root.setProperty("--border", t.border);
  if (t.like) root.setProperty("--like", t.like);
  if (t.pass) root.setProperty("--pass", t.pass);
  if (t.accent) root.setProperty("--accent", t.accent);

  document.title = state.config.appTitle || "Вихідні в Бухаресті";
  $("app-title").textContent = state.config.appTitle || "Вихідні в Бухаресті";
  $("app-subtitle").textContent = state.config.appSubtitle || "";
  $("summary-title").textContent = state.config.ui?.summaryTitle || "Ваш вибір на вихідні";
}

function filteredPlaces() {
  if (state.activeCategory === "all") return state.places;
  return state.places.filter((p) => p.category === state.activeCategory);
}

function remainingQueue() {
  return filteredPlaces().filter((p) => !state.decisions[p.id]);
}

function renderCategoryFilter() {
  const nav = $("category-filter");
  if (!state.config.features?.showCategoryFilter) {
    nav.classList.add("hidden");
    return;
  }
  const counts = new Map();
  for (const p of state.places) {
    counts.set(p.category, (counts.get(p.category) || 0) + 1);
  }
  const chips = [
    `<button class="filter-chip ${state.activeCategory === "all" ? "active" : ""}" data-cat="all" type="button">Усі (${state.places.length})</button>`
  ];
  for (const cat of state.config.categories || []) {
    const n = counts.get(cat.id) || 0;
    if (!n) continue;
    chips.push(
      `<button class="filter-chip ${state.activeCategory === cat.id ? "active" : ""}" data-cat="${escapeHtml(cat.id)}" type="button">${escapeHtml(cat.shortLabel || cat.label)} (${n})</button>`
    );
  }
  nav.innerHTML = chips.join("");
  nav.classList.remove("hidden");
}

function updateProgress() {
  const list = filteredPlaces();
  const decidedInFilter = list.filter((p) => state.decisions[p.id]).length;
  const pct = list.length ? Math.round((decidedInFilter / list.length) * 100) : 0;
  $("progress-bar").style.width = `${pct}%`;
  $("progress-count").textContent = `${decidedInFilter} / ${list.length} переглянуто`;

  const totalLiked = state.places.filter((p) => state.decisions[p.id] === "like").length;
  $("liked-badge").textContent = totalLiked;
  $("btn-undo").disabled = state.history.length === 0;
}

function attachPhotoFallback(imgEl, mediaEl, place) {
  const primary = resolveAssetUrl(place.image);
  const fallback = resolveAssetUrl(place.imageFallback);
  let stage = 0;

  imgEl.addEventListener("load", () => {
    imgEl.classList.add("loaded");
    mediaEl?.classList.add("has-photo");
  });

  imgEl.addEventListener("error", () => {
    if (stage === 0 && fallback && fallback !== primary) {
      stage = 1;
      imgEl.src = fallback;
    } else {
      imgEl.remove();
      mediaEl?.classList.remove("has-photo");
    }
  });

  if (primary) {
    imgEl.src = primary;
  } else if (fallback) {
    stage = 1;
    imgEl.src = fallback;
  } else {
    imgEl.remove();
  }
}

function buildCardElement(place, roleClass) {
  const cat = getCat(place.category);
  const el = document.createElement("article");
  el.className = `swipe-card ${roleClass}`;
  el.dataset.id = place.id;
  el.style.setProperty("--cat-color", cat.color);
  el.style.setProperty("--cat-grad", cat.gradient);

  const tagsHtml = (place.tags || []).slice(0, 4).map((t) => {
    const hi = /rare in ua|closed sat|2025|2026|best match|russian|ukrainian|рідкість в уа|зачинено|найкращий вибір|російською|українською/i.test(t);
    return `<span class="tag${hi ? " highlight" : ""}">${escapeHtml(t)}</span>`;
  }).join("");

  const creditHtml = state.config.features?.showPhotoCredit && place.imageCredit
    ? (place.imageSourceUrl
      ? `<a class="photo-credit" href="${escapeHtml(place.imageSourceUrl)}" target="_blank" rel="noopener noreferrer">Фото: ${escapeHtml(place.imageCredit)}</a>`
      : `<span class="photo-credit">Фото: ${escapeHtml(place.imageCredit)}</span>`)
    : "";

  const mapsLink = place.mapsUrl
    ? `<a class="card-link" href="${escapeHtml(place.mapsUrl)}" target="_blank" rel="noopener noreferrer">Google Maps ↗</a>`
    : `<span></span>`;
  const siteLink = place.websiteUrl
    ? `<a class="card-link" href="${escapeHtml(place.websiteUrl)}" target="_blank" rel="noopener noreferrer">Сайт / Джерело ↗</a>`
    : `<button class="card-link text-btn" type="button" data-open-info="${escapeHtml(place.id)}">Деталі</button>`;

  el.innerHTML = `
    <div class="stamp like">${escapeHtml(state.config.ui?.likeLabel || "ХОЧУ")}</div>
    <div class="stamp pass">${escapeHtml(state.config.ui?.passLabel || "МІМО")}</div>
    <div class="card-media">
      <div class="card-fallback-icon">${ICONS[cat.icon] || ICONS.globe}</div>
      <img class="card-photo" alt="${escapeHtml(place.name)}" referrerpolicy="no-referrer" decoding="async" />
      <div class="card-scrim"></div>
      <div class="card-top-row">
        <span class="cat-badge"><span class="cat-dot"></span>${escapeHtml(cat.label)}</span>
        ${place.price ? `<span class="price-badge">${escapeHtml(place.price)}</span>` : ""}
      </div>
      <div class="card-title-block">
        <h2>${escapeHtml(place.name)}</h2>
        ${place.address ? `<p class="card-address">${ICONS.pin}<span>${escapeHtml(place.address)}</span></p>` : ""}
      </div>
      ${creditHtml}
    </div>
    <div class="card-body">
      <div class="tags-row">${tagsHtml}</div>
      <p class="card-summary">${escapeHtml(place.summary || "")}</p>
      ${place.hours ? `<div class="card-hours">${ICONS.clock}<span>${escapeHtml(place.hours)}</span></div>` : ""}
      ${place.caveat ? `<div class="caveat-box">${escapeHtml(place.caveat)}</div>` : ""}
      <div class="card-footer-links">${mapsLink}${siteLink}</div>
    </div>
  `;

  const img = el.querySelector(".card-photo");
  const media = el.querySelector(".card-media");
  attachPhotoFallback(img, media, place);
  return el;
}

function preloadUpcoming(queue) {
  const count = state.config.features?.preloadAhead ?? 3;
  queue.slice(1, 1 + count).forEach((place) => {
    const url = resolveAssetUrl(place.image);
    if (!url) return;
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.src = url;
  });
}

function renderDeck() {
  const stage = $("card-stage");
  const queue = remainingQueue();
  updateProgress();

  if (queue.length === 0) {
    stage.innerHTML = `
      <div class="state-card" style="height:100%;max-width:none;">
        <div style="font-size:2.4rem;">🎉</div>
        <h2>${escapeHtml(state.config.ui?.emptyTitle || "Усе переглянуто!")}</h2>
        <p class="subtitle">${escapeHtml(state.config.ui?.emptySubtitle || "Перевірте свій вибір і надішліть лінк, щоб знайти збіги.")}</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center;margin-top:6px;">
          <button class="pill-btn primary" type="button" id="btn-empty-summary">Переглянути підсумок</button>
          ${state.activeCategory !== "all" ? `<button class="pill-btn secondary" type="button" id="btn-empty-all">Показати всі категорії</button>` : ""}
        </div>
      </div>
    `;
    $("btn-empty-summary")?.addEventListener("click", () => switchView("summary"));
    $("btn-empty-all")?.addEventListener("click", () => {
      state.activeCategory = "all";
      renderCategoryFilter();
      renderDeck();
    });
    $("controls").classList.add("hidden");
    stage.classList.remove("hidden");
    return;
  }

  $("controls").classList.remove("hidden");
  stage.classList.remove("hidden");
  stage.innerHTML = "";

  const visible = queue.slice(0, 3).reverse();
  visible.forEach((place, idx) => {
    const distFromTop = visible.length - 1 - idx;
    const role = distFromTop === 0 ? "is-top" : distFromTop === 1 ? "is-second" : "is-third";
    const cardEl = buildCardElement(place, role);
    stage.appendChild(cardEl);
    if (distFromTop === 0) attachDragHandlers(cardEl, place);
  });

  preloadUpcoming(queue);
}

let isAnimating = false;

function commitDecision(place, verdict, cardEl = null) {
  if (!place || isAnimating) return;
  const el = cardEl || $("card-stage").querySelector(".swipe-card.is-top");

  const finalize = () => {
    state.history.push({ id: place.id, prev: state.decisions[place.id] || null });
    state.decisions[place.id] = verdict;
    saveState();
    isAnimating = false;
    renderDeck();
  };

  if (!el) {
    finalize();
    return;
  }

  isAnimating = true;
  const dir = verdict === "like" ? 1 : -1;
  const likeStamp = el.querySelector(".stamp.like");
  const passStamp = el.querySelector(".stamp.pass");
  if (likeStamp) likeStamp.style.opacity = verdict === "like" ? "1" : "0";
  if (passStamp) passStamp.style.opacity = verdict === "pass" ? "1" : "0";

  el.classList.remove("dragging");
  el.style.transition = "transform 0.3s ease-out, opacity 0.28s ease-out";
  el.style.transform = `translate3d(${dir * window.innerWidth * 0.9}px, 40px, 0) rotate(${dir * 20}deg)`;
  el.style.opacity = "0";
  window.setTimeout(finalize, 260);
}

function undoLast() {
  if (isAnimating || state.history.length === 0) return;
  const last = state.history.pop();
  if (last.prev) state.decisions[last.id] = last.prev;
  else delete state.decisions[last.id];
  saveState();
  showToast("Останній свайп скасовано");
  renderDeck();
}

function attachDragHandlers(cardEl, place) {
  let startX = 0, startY = 0, startTime = 0, dx = 0, dy = 0, dragging = false;
  const likeStamp = cardEl.querySelector(".stamp.like");
  const passStamp = cardEl.querySelector(".stamp.pass");

  cardEl.addEventListener("pointerdown", (e) => {
    if (isAnimating || e.target.closest("a, button")) return;
    dragging = true;
    startX = e.clientX;
    startY = e.clientY;
    startTime = Date.now();
    dx = 0; dy = 0;
    cardEl.setPointerCapture(e.pointerId);
    cardEl.classList.add("dragging");
  });

  cardEl.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    dx = e.clientX - startX;
    dy = e.clientY - startY;
    const rot = Math.max(-18, Math.min(18, dx / 18));
    cardEl.style.transform = `translate3d(${dx}px, ${dy * 0.35}px, 0) rotate(${rot}deg)`;
    const progress = Math.min(1, Math.abs(dx) / 95);
    if (dx > 0) {
      likeStamp.style.opacity = String(progress);
      passStamp.style.opacity = "0";
    } else {
      passStamp.style.opacity = String(progress);
      likeStamp.style.opacity = "0";
    }
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const dt = Math.max(1, Date.now() - startTime);
    const velocity = Math.abs(dx) / dt;
    const threshold = Math.min(110, cardEl.offsetWidth * 0.28);

    if (dx > threshold || (dx > 45 && velocity > 0.45)) {
      commitDecision(place, "like", cardEl);
    } else if (dx < -threshold || (dx < -45 && velocity > 0.45)) {
      commitDecision(place, "pass", cardEl);
    } else {
      cardEl.classList.remove("dragging");
      cardEl.style.transform = "";
      likeStamp.style.opacity = "0";
      passStamp.style.opacity = "0";
    }
  };

  cardEl.addEventListener("pointerup", endDrag);
  cardEl.addEventListener("pointercancel", endDrag);
}

function openDetailsModal(place) {
  if (!place) return;
  const cat = getCat(place.category);
  const modal = $("details-modal");
  const content = $("modal-content");
  const tagsHtml = (place.tags || []).map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("");

  content.innerHTML = `
    <div class="modal-hero" style="--cat-grad:${cat.gradient}">
      <img alt="${escapeHtml(place.name)}" referrerpolicy="no-referrer" />
      <button class="modal-close" type="button" aria-label="Закрити">×</button>
    </div>
    <div class="modal-body">
      <div class="tags-row">
        <span class="tag highlight">${escapeHtml(cat.label)}</span>
        ${place.price ? `<span class="tag">${escapeHtml(place.price)}</span>` : ""}
      </div>
      <h2>${escapeHtml(place.name)}</h2>
      ${place.address ? `<div class="card-hours">${ICONS.pin}<span>${escapeHtml(place.address)}</span></div>` : ""}
      ${place.hours ? `<div class="card-hours">${ICONS.clock}<span>${escapeHtml(place.hours)}</span></div>` : ""}
      <p style="margin:4px 0 0;line-height:1.5;font-size:0.94rem;">${escapeHtml(place.summary || "")}</p>
      ${place.caveat ? `<div class="caveat-box" style="-webkit-line-clamp:unset;">${escapeHtml(place.caveat)}</div>` : ""}
      <div class="tags-row">${tagsHtml}</div>
      ${place.imageCredit ? `<p class="small-note">Фото: ${escapeHtml(place.imageCredit)}</p>` : ""}
      <div class="modal-links">
        ${place.mapsUrl ? `<a class="pill-btn primary" style="text-decoration:none;" href="${escapeHtml(place.mapsUrl)}" target="_blank" rel="noopener noreferrer">Відкрити в Google Maps ↗</a>` : ""}
        ${place.websiteUrl ? `<a class="pill-btn secondary" style="text-decoration:none;" href="${escapeHtml(place.websiteUrl)}" target="_blank" rel="noopener noreferrer">Сайт / Джерело ↗</a>` : ""}
      </div>
    </div>
  `;

  attachPhotoFallback(content.querySelector("img"), content.querySelector(".modal-hero"), place);
  content.querySelector(".modal-close").addEventListener("click", () => modal.close());
  modal.showModal();
}

function switchView(viewName) {
  state.view = viewName;
  if (viewName === "summary") {
    $("deck-view").classList.add("hidden");
    $("progress-wrap").classList.add("hidden");
    $("category-filter").classList.add("hidden");
    $("summary-view").classList.remove("hidden");
    if (state.compare && state.activeTab === "liked") {
      const mutualCount = getTabItems("mutual").length;
      if (mutualCount > 0) state.activeTab = "mutual";
    }
    renderSummary();
  } else {
    $("summary-view").classList.add("hidden");
    $("deck-view").classList.remove("hidden");
    $("progress-wrap").classList.remove("hidden");
    if (state.config.features?.showCategoryFilter) $("category-filter").classList.remove("hidden");
    renderDeck();
  }
}

function getTabItems(tab) {
  if (tab === "liked") return state.places.filter((p) => state.decisions[p.id] === "like");
  if (tab === "passed") return state.places.filter((p) => state.decisions[p.id] === "pass");
  if (tab === "unseen") return state.places.filter((p) => !state.decisions[p.id]);
  if (tab === "mutual" && state.compare) {
    return state.places.filter((p) => state.decisions[p.id] === "like" && state.compare.picks.has(p.id));
  }
  return [];
}

function renderSummary() {
  const liked = getTabItems("liked");
  const passed = getTabItems("passed");
  const unseen = getTabItems("unseen");
  const mutual = state.compare ? getTabItems("mutual") : [];

  $("tab-count-liked").textContent = liked.length;
  $("tab-count-passed").textContent = passed.length;
  $("tab-count-unseen").textContent = unseen.length;
  $("tab-count-mutual").textContent = mutual.length;

  let statsText = `${liked.length} хочу · ${passed.length} мімо · ${unseen.length} непереглянуто`;
  if (state.compare) statsText += ` · ${mutual.length} спільних (${state.compare.name})`;
  $("summary-stats").textContent = statsText;

  document.querySelectorAll("#summary-tabs .tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === state.activeTab);
  });

  const items = getTabItems(state.activeTab);
  const grid = $("summary-list");
  if (items.length === 0) {
    grid.innerHTML = `<div class="state-card" style="grid-column:1/-1;max-width:none;min-height:180px;"><h3>Тут поки порожньо</h3><p class="small-note">Свайпніть більше місць або оберіть іншу вкладку вище.</p></div>`;
    return;
  }

  grid.innerHTML = "";
  for (const place of items) {
    const cat = getCat(place.category);
    const verdict = state.decisions[place.id] || null;
    const isMutual = !!(state.compare && verdict === "like" && state.compare.picks.has(place.id));
    const card = document.createElement("article");
    card.className = `summary-card${isMutual ? " is-mutual" : ""}`;
    card.innerHTML = `
      <div class="summary-thumb" style="--cat-grad:${cat.gradient}">
        <img alt="${escapeHtml(place.name)}" referrerpolicy="no-referrer" loading="lazy" />
        ${isMutual ? `<span class="mutual-pill">Спільний збіг</span>` : ""}
      </div>
      <div class="summary-card-body">
        <div class="summary-meta">${escapeHtml(cat.label)}${place.price ? ` · ${escapeHtml(place.price)}` : ""}</div>
        <h3>${escapeHtml(place.name)}</h3>
        ${place.address ? `<div class="summary-meta">${escapeHtml(place.address)}</div>` : ""}
        <div class="summary-actions">
          <div style="display:flex;gap:6px;">
            <button class="toggle-btn${verdict === "like" ? " liked" : ""}" data-set="like" data-id="${escapeHtml(place.id)}" type="button">Хочу</button>
            <button class="toggle-btn${verdict === "pass" ? " passed" : ""}" data-set="pass" data-id="${escapeHtml(place.id)}" type="button">Мімо</button>
          </div>
          ${place.mapsUrl ? `<a class="card-link" href="${escapeHtml(place.mapsUrl)}" target="_blank" rel="noopener noreferrer">Мапа ↗</a>` : ""}
        </div>
      </div>
    `;
    attachPhotoFallback(card.querySelector("img"), null, place);
    card.querySelector(".summary-thumb").addEventListener("click", () => openDetailsModal(place));
    card.querySelector("h3").addEventListener("click", () => openDetailsModal(place));
    card.querySelectorAll("[data-set]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.decisions[btn.dataset.id] = btn.dataset.set;
        saveState();
        updateProgress();
        renderSummary();
      });
    });
    grid.appendChild(card);
  }
}

function buildShareUrl() {
  const likedIds = state.places.filter((p) => state.decisions[p.id] === "like").map((p) => p.id);
  const base = `${location.origin}${location.pathname}`;
  const params = new URLSearchParams();
  params.set("picks", likedIds.join(","));
  const name = $("share-name").value.trim();
  if (name) params.set("n", name);
  return `${base}#${params.toString()}`;
}

function buildMarkdownSummary() {
  const liked = getTabItems("liked");
  const name = $("share-name").value.trim();
  const title = name ? `${state.config.appTitle} — вибір (${name})` : state.config.appTitle;
  const lines = [`# ${title}`, "", `Усього обрано: **${liked.length}**`, ""];

  const byCat = new Map();
  liked.forEach((p) => {
    if (!byCat.has(p.category)) byCat.set(p.category, []);
    byCat.get(p.category).push(p);
  });

  for (const cat of state.config.categories || []) {
    const items = byCat.get(cat.id);
    if (!items?.length) continue;
    lines.push(`## ${cat.label}`);
    for (const p of items) {
      const extras = [p.address, p.price, p.hours].filter(Boolean).join(" · ");
      lines.push(`- [ ] **${p.name}**${extras ? ` — ${extras}` : ""}${p.mapsUrl ? ` ([Maps](${p.mapsUrl}))` : ""}`);
    }
    lines.push("");
  }
  return lines.join("\n");
}

function downloadFile(filename, content, mime) {
  const blob = new Blob([content], { type: mime });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
}

let toastTimer;
function showToast(msg) {
  const el = $("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2000);
}

async function copyText(text, okMsg) {
  try {
    await navigator.clipboard.writeText(text);
    showToast(okMsg);
  } catch {
    prompt("Скопіюйте це:", text);
  }
}

function bindEvents() {
  $("btn-pass").addEventListener("click", () => commitDecision(remainingQueue()[0], "pass"));
  $("btn-like").addEventListener("click", () => commitDecision(remainingQueue()[0], "like"));
  $("btn-undo").addEventListener("click", undoLast);
  $("btn-info").addEventListener("click", () => openDetailsModal(remainingQueue()[0]));

  $("card-stage").addEventListener("click", (e) => {
    const infoBtn = e.target.closest("[data-open-info]");
    if (!infoBtn) return;
    const found = state.places.find((p) => p.id === infoBtn.dataset.openInfo);
    openDetailsModal(found);
  });
  $("btn-jump-summary").addEventListener("click", () => switchView("summary"));
  $("btn-back-deck").addEventListener("click", () => switchView("deck"));

  $("category-filter").addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (!chip) return;
    state.activeCategory = chip.dataset.cat;
    renderCategoryFilter();
    renderDeck();
  });

  $("summary-tabs").addEventListener("click", (e) => {
    const tab = e.target.closest(".tab");
    if (!tab) return;
    state.activeTab = tab.dataset.tab;
    renderSummary();
  });

  $("share-name").addEventListener("input", saveState);

  $("btn-share-link").addEventListener("click", () => {
    if (getTabItems("liked").length === 0) {
      showToast("Спочатку вподобайте хоча б одне місце!");
      return;
    }
    copyText(buildShareUrl(), "Лінк скопійовано!");
  });

  $("btn-copy-text").addEventListener("click", () => {
    copyText(buildMarkdownSummary(), "Список скопійовано в буфер!");
  });

  $("btn-export-md").addEventListener("click", () => {
    downloadFile("bucharest-picks.md", buildMarkdownSummary(), "text/markdown;charset=utf-8");
    showToast("Завантажено bucharest-picks.md");
  });

  $("btn-export-json").addEventListener("click", () => {
    const payload = {
      name: $("share-name").value.trim() || null,
      exportedAt: new Date().toISOString(),
      liked: getTabItems("liked").map((p) => p.id),
      passed: getTabItems("passed").map((p) => p.id)
    };
    downloadFile("bucharest-picks.json", JSON.stringify(payload, null, 2), "application/json");
    showToast("Експортовано bucharest-picks.json");
  });

  $("btn-reset").addEventListener("click", () => {
    if (!confirm("Скинути всі позначки «Хочу» та «Мімо»?")) return;
    state.decisions = {};
    state.history = [];
    saveState();
    updateProgress();
    renderSummary();
    showToast("Прогрес скинуто");
  });

  $("btn-clear-compare").addEventListener("click", () => {
    state.compare = null;
    history.replaceState(null, "", location.pathname + location.search);
    if (state.activeTab === "mutual") state.activeTab = "liked";
    renderCompareBanner();
    if (state.view === "summary") renderSummary();
  });

  $("details-modal").addEventListener("click", (e) => {
    if (e.target === $("details-modal")) $("details-modal").close();
  });

  document.addEventListener("keydown", (e) => {
    if (!state.config?.features?.enableKeyboardShortcuts) return;
    if (e.target.matches("input, textarea") || $("details-modal").open) return;

    if (e.key.toLowerCase() === "s") {
      switchView(state.view === "summary" ? "deck" : "summary");
      return;
    }
    if (state.view !== "deck") return;

    if (e.key === "ArrowLeft") { e.preventDefault(); commitDecision(remainingQueue()[0], "pass"); }
    else if (e.key === "ArrowRight") { e.preventDefault(); commitDecision(remainingQueue()[0], "like"); }
    else if (e.key.toLowerCase() === "z" || e.key === "Backspace") { e.preventDefault(); undoLast(); }
    else if (e.key.toLowerCase() === "i") { e.preventDefault(); openDetailsModal(remainingQueue()[0]); }
  });
}

async function init() {
  try {
    const [cfgRes, placesRes] = await Promise.all([
      fetch("data/config.json"),
      fetch("data/places.json")
    ]);
    if (!cfgRes.ok || !placesRes.ok) {
      throw new Error(`HTTP-помилка завантаження даних (${cfgRes.status}/${placesRes.status})`);
    }
    state.config = await cfgRes.json();
    state.places = await placesRes.json();
    (state.config.categories || []).forEach((c) => state.catMap.set(c.id, c));

    applyTheme();
    loadState();
    parseCompareHash();
    bindEvents();

    $("loading-state").classList.add("hidden");
    renderCategoryFilter();
    renderDeck();
  } catch (err) {
    console.error(err);
    $("loading-state").classList.add("hidden");
    $("error-state").classList.remove("hidden");
    if (err.message) {
      $("error-message").textContent = `${err.message}. Примітка: браузери блокують локальний fetch() через file:// — запустіть локальний сервер або відкрийте на GitHub Pages.`;
    }
  }
}

init();
