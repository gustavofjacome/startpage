(() => {
  const CONFIG = window.STARTPAGE_CONFIG;
  if (!CONFIG) return;

  // ===========================================================================
  // State & LocalStorage Preferences
  // ===========================================================================
  const STORAGE_KEY = "startpage_prefs_v2";
  const defaultPrefs = {
    accent: "blue",
    particles: !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    openInNewTab: false,
    userName: CONFIG.userName || "Gustavo",
    engineId: CONFIG.searchEngines[0].id,
    activeTabId: CONFIG.tabs[0].id
  };

  function loadPrefs() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return { ...defaultPrefs, ...saved };
    } catch {
      return { ...defaultPrefs };
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      // ignore storage quota / privacy mode errors
    }
  }

  let prefs = loadPrefs();

  // ===========================================================================
  // DOM Elements
  // ===========================================================================
  const elGreetingText = document.getElementById("greeting-text");
  const elFlair = document.getElementById("flair");
  const elClockDate = document.getElementById("clock-date");
  const elClockTime = document.getElementById("clock-time");

  const elSearchForm = document.getElementById("search-form");
  const elSearchInput = document.getElementById("search-input");
  const elEngineBar = document.getElementById("engine-bar");

  const elCategoryTabs = document.getElementById("category-tabs");
  const elBookmarkFilter = document.getElementById("bookmark-filter");
  const elBookmarksGrid = document.getElementById("bookmarks-grid");

  const elSlideshow = document.getElementById("slideshow");
  const elSlideA = document.getElementById("slide-img-a");
  const elSlideB = document.getElementById("slide-img-b");
  const elSlideCounter = document.getElementById("slide-counter");
  const btnSlidePrev = document.getElementById("slide-prev");
  const btnSlideNext = document.getElementById("slide-next");
  const btnSlideRand = document.getElementById("slide-rand");

  const modalSettings = document.getElementById("modal-settings");
  const modalShortcuts = document.getElementById("modal-shortcuts");
  const btnSettings = document.getElementById("btn-settings");
  const btnShortcuts = document.getElementById("btn-shortcuts");
  const elAccentPicker = document.getElementById("accent-picker");
  const toggleParticles = document.getElementById("toggle-particles");
  const toggleNewTab = document.getElementById("toggle-newtab");
  const inputUsername = document.getElementById("input-username");
  const btnResetSettings = document.getElementById("btn-reset-settings");

  // ===========================================================================
  // Theme & Appearance
  // ===========================================================================
  function applyAppearance() {
    const accent = CONFIG.accents.find((a) => a.id === prefs.accent) || CONFIG.accents[0];
    document.documentElement.style.setProperty("--accent", accent.hex);
    document.documentElement.style.setProperty("--accent-glow", accent.glow);
    elFlair.textContent = prefs.userName || CONFIG.userName;

    const canvas = document.getElementById("canvas");
    canvas.classList.toggle("is-hidden", !prefs.particles);

    if (elAccentPicker) {
      elAccentPicker.querySelectorAll(".accent-swatch").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.accent === accent.id);
      });
    }
  }

  // ===========================================================================
  // Clock & Time-aware Greeting (PT-BR)
  // ===========================================================================
  function updateClock() {
    const now = new Date();
    const hour = now.getHours();

    let greeting = "Boa noite";
    if (hour >= 5 && hour < 12) greeting = "Bom dia";
    else if (hour >= 12 && hour < 18) greeting = "Boa tarde";
    elGreetingText.textContent = greeting;

    const dateFmt = now.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric"
    });
    elClockDate.textContent = dateFmt.charAt(0).toUpperCase() + dateFmt.slice(1);

    elClockTime.textContent = now.toLocaleTimeString("pt-BR", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit"
    });
  }

  updateClock();
  setInterval(updateClock, 1000);

  // ===========================================================================
  // Omni-Search & Engines
  // ===========================================================================
  function getEngineById(id) {
    return CONFIG.searchEngines.find((e) => e.id === id) || CONFIG.searchEngines[0];
  }

  function renderEngines() {
    elEngineBar.innerHTML = "";
    CONFIG.searchEngines.forEach((engine) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "engine-pill" + (engine.id === prefs.engineId ? " is-active" : "");
      btn.dataset.engineId = engine.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(engine.id === prefs.engineId));
      btn.innerHTML = `<span>${engine.name}</span><span class="bang">${engine.bang}</span>`;
      btn.addEventListener("click", () => {
        setActiveEngine(engine.id);
        elSearchInput.focus();
      });
      elEngineBar.appendChild(btn);
    });
    updateSearchPlaceholder();
  }

  function setActiveEngine(id) {
    prefs.engineId = id;
    savePrefs();
    elEngineBar.querySelectorAll(".engine-pill").forEach((btn) => {
      const active = btn.dataset.engineId === id;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    updateSearchPlaceholder();
  }

  function updateSearchPlaceholder() {
    const engine = getEngineById(prefs.engineId);
    elSearchInput.placeholder = `${engine.placeholder} (ou use !yt, !gh, !aur)`;
  }

  function parseBang(raw) {
    const trimmed = raw.trim();
    const match = trimmed.match(/^(![a-z]+)\s+(.*)$/i);
    if (!match) return null;
    const bang = match[1].toLowerCase();
    const engine = CONFIG.searchEngines.find((e) => e.bang === bang);
    if (!engine) return null;
    return { engine, query: match[2].trim() };
  }

  function looksLikeUrl(text) {
    if (/^https?:\/\//i.test(text)) return text;
    if (/^localhost(:\d+)?(\/.*)?$/i.test(text)) return `http://${text}`;
    if (/^[\w-]+(\.[\w-]+)+(\/.*)?$/i.test(text) && !text.includes(" ")) {
      return `https://${text}`;
    }
    return null;
  }

  elSearchInput.addEventListener("input", () => {
    const parsed = parseBang(elSearchInput.value + " ");
    if (parsed && parsed.engine.id !== prefs.engineId) {
      elEngineBar.querySelectorAll(".engine-pill").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.engineId === parsed.engine.id);
      });
    } else if (!elSearchInput.value.startsWith("!")) {
      elEngineBar.querySelectorAll(".engine-pill").forEach((btn) => {
        btn.classList.toggle("is-active", btn.dataset.engineId === prefs.engineId);
      });
    }
  });

  elSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = elSearchInput.value.trim();
    if (!raw) return;

    const directUrl = looksLikeUrl(raw);
    let targetUrl;

    if (directUrl) {
      targetUrl = directUrl;
    } else {
      const parsed = parseBang(raw);
      if (parsed) {
        targetUrl = parsed.engine.url + encodeURIComponent(parsed.query);
      } else {
        const engine = getEngineById(prefs.engineId);
        targetUrl = engine.url + encodeURIComponent(raw);
      }
    }

    if (prefs.openInNewTab) {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      elSearchInput.value = "";
    } else {
      window.location.href = targetUrl;
    }
  });

  // ===========================================================================
  // Bookmarks Tabs & Live Filter
  // ===========================================================================
  function renderCategoryTabs() {
    elCategoryTabs.innerHTML = "";
    CONFIG.tabs.forEach((tab, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tab-btn" + (tab.id === prefs.activeTabId ? " is-active" : "");
      btn.dataset.tabId = tab.id;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(tab.id === prefs.activeTabId));
      btn.textContent = `${index + 1}. ${tab.label}`;
      btn.addEventListener("click", () => {
        prefs.activeTabId = tab.id;
        savePrefs();
        elBookmarkFilter.value = "";
        renderCategoryTabs();
        renderBookmarks();
      });
      elCategoryTabs.appendChild(btn);
    });
  }

  function renderBookmarks() {
    const query = elBookmarkFilter.value.trim().toLowerCase();
    let groupsToShow = [];

    if (query) {
      // Busca em todas as abas simultaneamente
      CONFIG.tabs.forEach((tab) => {
        tab.groups.forEach((group) => {
          const matchedLinks = group.links.filter(
            (link) =>
              link.name.toLowerCase().includes(query) ||
              link.url.toLowerCase().includes(query) ||
              group.title.toLowerCase().includes(query)
          );
          if (matchedLinks.length > 0) {
            groupsToShow.push({ ...group, links: matchedLinks });
          }
        });
      });
    } else {
      const currentTab = CONFIG.tabs.find((t) => t.id === prefs.activeTabId) || CONFIG.tabs[0];
      groupsToShow = currentTab.groups;
    }

    elBookmarksGrid.classList.toggle("grid-2", groupsToShow.length > 0 && groupsToShow.length <= 4);
    elBookmarksGrid.innerHTML = "";

    if (groupsToShow.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      empty.textContent = `Nenhum favorito encontrado para "${elBookmarkFilter.value.trim()}".`;
      elBookmarksGrid.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    groupsToShow.forEach((group) => {
      const card = document.createElement("section");
      card.className = "group-card";
      card.dataset.color = group.color || "blue";

      const header = document.createElement("div");
      header.className = "group-header";
      header.innerHTML = `<span class="group-dot" aria-hidden="true"></span><h2 class="group-title"></h2>`;
      header.querySelector(".group-title").textContent = group.title;

      const ul = document.createElement("ul");
      ul.className = "group-list";

      group.links.forEach((link) => {
        const li = document.createElement("li");
        const a = document.createElement("a");
        a.className = "group-link";
        a.href = link.url;
        a.textContent = link.name;
        if (prefs.openInNewTab) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        li.appendChild(a);
        ul.appendChild(li);
      });

      card.appendChild(header);
      card.appendChild(ul);
      fragment.appendChild(card);
    });

    elBookmarksGrid.appendChild(fragment);
  }

  elBookmarkFilter.addEventListener("input", renderBookmarks);

  // ===========================================================================
  // Lazy-Loaded Waneella GIF Slideshow (carrega apenas 1 GIF por vez!)
  // ===========================================================================
  const totalSlides = CONFIG.totalSlides || 33;
  let activeImgSlot = "a";
  let slideIndex = 1;

  function getDailyDefaultSlide() {
    const now = new Date();
    const seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    const x = Math.sin(seed) * 10000;
    const rand = x - Math.floor(x);
    return Math.floor(rand * totalSlides) + 1;
  }

  function initSlideIndex() {
    const today = new Date().toDateString();
    const lastDate = localStorage.getItem("slideLastDate");
    const saved = parseInt(localStorage.getItem("slideIndex") || "", 10);

    if (lastDate === today && saved >= 1 && saved <= totalSlides) {
      slideIndex = saved;
    } else {
      slideIndex = getDailyDefaultSlide();
      localStorage.setItem("slideLastDate", today);
      localStorage.setItem("slideIndex", String(slideIndex));
    }
  }

  function showSlide(n, immediate = false) {
    slideIndex = ((n - 1 + totalSlides) % totalSlides) + 1;
    localStorage.setItem("slideIndex", String(slideIndex));
    localStorage.setItem("slideLastDate", new Date().toDateString());

    const src = `assets/side${slideIndex}.gif`;
    elSlideCounter.textContent = `${String(slideIndex).padStart(2, "0")} / ${String(totalSlides).padStart(2, "0")}`;

    if (immediate) {
      elSlideA.src = src;
      elSlideA.classList.add("is-active");
      elSlideB.classList.remove("is-active");
      activeImgSlot = "a";
      return;
    }

    const incoming = activeImgSlot === "a" ? elSlideB : elSlideA;
    const outgoing = activeImgSlot === "a" ? elSlideA : elSlideB;

    const onReady = () => {
      incoming.classList.add("is-active");
      outgoing.classList.remove("is-active");
      activeImgSlot = activeImgSlot === "a" ? "b" : "a";
    };

    incoming.onload = onReady;
    incoming.src = src;
    if (incoming.complete) onReady();
  }

  function randomSlide() {
    let next = slideIndex;
    while (next === slideIndex && totalSlides > 1) {
      next = Math.floor(Math.random() * totalSlides) + 1;
    }
    showSlide(next);
  }

  initSlideIndex();
  showSlide(slideIndex, true);

  elSlideshow.addEventListener("click", (e) => {
    if (e.target.closest(".slide-overlay")) return;
    showSlide(slideIndex + 1);
  });

  btnSlidePrev.addEventListener("click", (e) => {
    e.stopPropagation();
    showSlide(slideIndex - 1);
  });

  btnSlideNext.addEventListener("click", (e) => {
    e.stopPropagation();
    showSlide(slideIndex + 1);
  });

  btnSlideRand.addEventListener("click", (e) => {
    e.stopPropagation();
    randomSlide();
  });

  let wheelCooldown = 0;
  elSlideshow.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      const now = Date.now();
      if (now - wheelCooldown < 260) return;
      wheelCooldown = now;
      showSlide(slideIndex + (e.deltaY > 0 ? 1 : -1));
    },
    { passive: false }
  );

  // ===========================================================================
  // Modals & Settings Controls
  // ===========================================================================
  function openModal(modal) {
    modal.hidden = false;
  }

  function closeModals() {
    modalSettings.hidden = true;
    modalShortcuts.hidden = true;
  }

  btnSettings.addEventListener("click", () => openModal(modalSettings));
  btnShortcuts.addEventListener("click", () => openModal(modalShortcuts));

  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeModals);
  });

  [modalSettings, modalShortcuts].forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeModals();
    });
  });

  function initSettingsUI() {
    elAccentPicker.innerHTML = "";
    CONFIG.accents.forEach((accent) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "accent-swatch" + (accent.id === prefs.accent ? " is-active" : "");
      btn.dataset.accent = accent.id;
      btn.title = accent.name;
      btn.setAttribute("aria-label", `Cor ${accent.name}`);
      btn.style.backgroundColor = accent.hex;
      btn.addEventListener("click", () => {
        prefs.accent = accent.id;
        savePrefs();
        applyAppearance();
      });
      elAccentPicker.appendChild(btn);
    });

    toggleParticles.checked = prefs.particles;
    toggleNewTab.checked = prefs.openInNewTab;
    inputUsername.value = prefs.userName;
  }

  toggleParticles.addEventListener("change", () => {
    prefs.particles = toggleParticles.checked;
    savePrefs();
    applyAppearance();
    if (prefs.particles) startParticles();
    else stopParticles();
  });

  toggleNewTab.addEventListener("change", () => {
    prefs.openInNewTab = toggleNewTab.checked;
    savePrefs();
    renderBookmarks();
  });

  inputUsername.addEventListener("input", () => {
    prefs.userName = inputUsername.value.trim() || CONFIG.userName;
    savePrefs();
    applyAppearance();
  });

  btnResetSettings.addEventListener("click", () => {
    prefs = { ...defaultPrefs };
    savePrefs();
    initSettingsUI();
    applyAppearance();
    renderEngines();
    renderCategoryTabs();
    renderBookmarks();
    if (prefs.particles) startParticles();
    else stopParticles();
  });

  // ===========================================================================
  // Global Keyboard Shortcuts
  // ===========================================================================
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA";

    if (e.key === "Escape") {
      if (!modalSettings.hidden || !modalShortcuts.hidden) {
        closeModals();
        return;
      }
      if (document.activeElement === elSearchInput && elSearchInput.value) {
        elSearchInput.value = "";
        return;
      }
      if (document.activeElement === elBookmarkFilter && elBookmarkFilter.value) {
        elBookmarkFilter.value = "";
        renderBookmarks();
        return;
      }
      document.activeElement?.blur();
      return;
    }

    if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key === "/") {
      e.preventDefault();
      elSearchInput.focus();
      elSearchInput.select();
    } else if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      elBookmarkFilter.focus();
    } else if (e.key === "[") {
      showSlide(slideIndex - 1);
    } else if (e.key === "]") {
      showSlide(slideIndex + 1);
    } else if (e.key === "r" || e.key === "R") {
      randomSlide();
    } else if (e.key === "?") {
      openModal(modalShortcuts);
    } else if (/^[1-9]$/.test(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      if (CONFIG.tabs[idx]) {
        prefs.activeTabId = CONFIG.tabs[idx].id;
        savePrefs();
        elBookmarkFilter.value = "";
        renderCategoryTabs();
        renderBookmarks();
      }
    }
  });

  // ===========================================================================
  // Optimized Particle Constellation Background
  // ===========================================================================
  const canvas = document.getElementById("canvas");
  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let particles = [];
  let rafId = null;

  const opts = {
    count: 48,
    baseSpeed: 0.32,
    varSpeed: 0.35,
    baseRadius: 1.4,
    varRadius: 1.4,
    linkRadius: 190
  };

  function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  class Particle {
    constructor() {
      this.x = Math.random() * w;
      this.y = Math.random() * h;
      const speed = opts.baseSpeed + Math.random() * opts.varSpeed;
      const angle = Math.random() * Math.PI * 2;
      this.vx = Math.cos(angle) * speed;
      this.vy = Math.sin(angle) * speed;
      this.r = opts.baseRadius + Math.random() * opts.varRadius;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x <= 0 || this.x >= w) {
        this.vx *= -1;
        this.x = Math.max(0, Math.min(w, this.x));
      }
      if (this.y <= 0 || this.y >= h) {
        this.vy *= -1;
        this.y = Math.max(0, Math.min(h, this.y));
      }
    }
  }

  function initParticles() {
    resizeCanvas();
    particles = Array.from({ length: opts.count }, () => new Particle());
  }

  function drawFrame() {
    if (!prefs.particles || document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.update();
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(154, 163, 178, 0.55)";
      ctx.fill();

      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const dist = Math.hypot(dx, dy);
        if (dist < opts.linkRadius) {
          const alpha = (1 - dist / opts.linkRadius) * 0.28;
          ctx.strokeStyle = `rgba(154, 163, 178, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(drawFrame);
  }

  function startParticles() {
    if (rafId !== null || !prefs.particles) return;
    if (particles.length === 0) initParticles();
    rafId = requestAnimationFrame(drawFrame);
  }

  function stopParticles() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, w, h);
  }

  let resizeTimer = null;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(resizeCanvas, 180);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    } else if (prefs.particles) {
      startParticles();
    }
  });

  // ===========================================================================
  // Init
  // ===========================================================================
  initSettingsUI();
  applyAppearance();
  renderEngines();
  renderCategoryTabs();
  renderBookmarks();
  if (prefs.particles) startParticles();
})();
