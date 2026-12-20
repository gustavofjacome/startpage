(() => {
  const CONFIG = window.STARTPAGE_CONFIG;
  if (!CONFIG) return;

  // ===========================================================================
  // Storage Keys & State
  // ===========================================================================
  const PREFS_KEY = "startpage_prefs_v4";
  const FOLDERS_KEY = "startpage_folders_v5";
  const PINNED_KEY = "startpage_pinned_v4";
  const TASKS_KEY = "startpage_tasks_v3";

  const defaultPrefs = {
    themeId: CONFIG.themes[0].id,
    openInNewTab: true,
    userName: CONFIG.userName || "Gustavo",
    engineId: CONFIG.searchEngines[0].id,
    activeFolderId: CONFIG.folders[0].id,
    slideIntervalMs: CONFIG.slideIntervalMs || 45000
  };

  function safeRead(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // ignore storage errors
    }
  }

  function cloneDefaultFolders() {
    return CONFIG.folders.map((f) => ({
      ...f,
      links: f.links.map((l) => ({ ...l }))
    }));
  }

  function cloneDefaultPinned() {
    return CONFIG.pinned.map((p) => ({ ...p }));
  }

  let prefs = { ...defaultPrefs, ...safeRead(PREFS_KEY, {}) };
  let folders = safeRead(FOLDERS_KEY, null) || cloneDefaultFolders();
  let pinned = safeRead(PINNED_KEY, null) || cloneDefaultPinned();
  let tasks = safeRead(TASKS_KEY, []);

  // ===========================================================================
  // DOM References
  // ===========================================================================
  const elGreeting = document.getElementById("greeting-text");
  const elUserName = document.getElementById("user-name");
  const elSearchForm = document.getElementById("search-form");
  const elSearchInput = document.getElementById("search-input");
  const elEngineBadge = document.getElementById("engine-badge");

  const elPomoToggle = document.getElementById("pomo-toggle");
  const elPomoTime = document.getElementById("pomo-time");
  const elPomoReset = document.getElementById("pomo-reset");
  const btnTheme = document.getElementById("btn-theme");
  const btnShortcuts = document.getElementById("btn-shortcuts");
  const btnSettings = document.getElementById("btn-settings");

  const elPinnedGrid = document.getElementById("pinned-grid");
  const elPinnedEditHint = document.getElementById("pinned-edit-hint");
  const btnAddPinned = document.getElementById("btn-add-pinned");
  const btnEditPinned = document.getElementById("btn-edit-pinned");
  const elPinnedForm = document.getElementById("pinned-form");
  const elPinnedNameInput = document.getElementById("pinned-name-input");
  const elPinnedUrlInput = document.getElementById("pinned-url-input");
  const btnCancelPinned = document.getElementById("btn-cancel-pinned");
  const elActiveFolderPath = document.getElementById("active-folder-path");
  const elBookmarkFilter = document.getElementById("bookmark-filter");
  const btnAddLink = document.getElementById("btn-add-link");
  const elAddLinkForm = document.getElementById("add-link-form");
  const elNewLinkName = document.getElementById("new-link-name");
  const elNewLinkUrl = document.getElementById("new-link-url");
  const btnCancelLink = document.getElementById("btn-cancel-link");
  const elFolderRail = document.getElementById("folder-rail");
  const elFolderContent = document.getElementById("folder-content");

  const elClockHm = document.getElementById("clock-hm");
  const elClockS = document.getElementById("clock-s");
  const elClockDate = document.getElementById("clock-date");

  const btnCalPrev = document.getElementById("cal-prev");
  const btnCalNext = document.getElementById("cal-next");
  const btnCalTitle = document.getElementById("cal-title");
  const elCalDays = document.getElementById("cal-days");

  const elTaskDateChip = document.getElementById("task-date-chip");
  const elTaskDateLabel = document.getElementById("task-date-label");
  const btnTaskDateClear = document.getElementById("task-date-clear");
  const elTasksCount = document.getElementById("tasks-count");
  const elTaskForm = document.getElementById("task-form");
  const elTaskInput = document.getElementById("task-input");
  const elTaskDateInput = document.getElementById("task-date-input");
  const elTaskList = document.getElementById("task-list");
  const btnClearDone = document.getElementById("btn-clear-done");

  const elSlideA = document.getElementById("slide-img-a");
  const elSlideB = document.getElementById("slide-img-b");

  const modalSettings = document.getElementById("modal-settings");
  const modalShortcuts = document.getElementById("modal-shortcuts");
  const elThemePicker = document.getElementById("theme-picker");
  const toggleNewTab = document.getElementById("toggle-newtab");
  const inputUsername = document.getElementById("input-username");
  const selectInterval = document.getElementById("select-interval");
  const btnResetLinks = document.getElementById("btn-reset-links");
  const btnResetSettings = document.getElementById("btn-reset-settings");

  // ===========================================================================
  // Helpers
  // ===========================================================================
  function toDateKey(date) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  function formatShortDate(dateKey) {
    if (!dateKey) return "";
    const [, m, d] = dateKey.split("-");
    return `${d}/${m}`;
  }

  function extractDomain(url) {
    try {
      return new URL(url).hostname.replace(/^www\./, "");
    } catch {
      return url;
    }
  }

  function normalizeUrl(raw) {
    const s = raw.trim();
    if (/^https?:\/\//i.test(s)) return s;
    return `https://${s}`;
  }

  function savePrefs() {
    safeWrite(PREFS_KEY, prefs);
  }

  function saveFolders() {
    safeWrite(FOLDERS_KEY, folders);
  }

  function savePinned() {
    safeWrite(PINNED_KEY, pinned);
  }

  function saveTasks() {
    safeWrite(TASKS_KEY, tasks);
  }

  // ===========================================================================
  // Themes
  // ===========================================================================
  function applyTheme() {
    const theme = CONFIG.themes.find((t) => t.id === prefs.themeId) || CONFIG.themes[0];
    Object.entries(theme.vars).forEach(([k, v]) => {
      document.documentElement.style.setProperty(k, v);
    });
    btnTheme.textContent = theme.name;
    elUserName.textContent = prefs.userName || CONFIG.userName;

    elThemePicker.querySelectorAll(".theme-chip").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.themeId === theme.id);
    });
  }

  btnTheme.addEventListener("click", () => {
    const idx = CONFIG.themes.findIndex((t) => t.id === prefs.themeId);
    const next = CONFIG.themes[(idx + 1) % CONFIG.themes.length];
    prefs.themeId = next.id;
    savePrefs();
    applyTheme();
  });

  // ===========================================================================
  // Clock & Greeting
  // ===========================================================================
  function updateClock() {
    const now = new Date();
    const h = now.getHours();
    let greeting = "Boa noite";
    if (h >= 5 && h < 12) greeting = "Bom dia";
    else if (h >= 12 && h < 18) greeting = "Boa tarde";
    elGreeting.textContent = greeting;

    elClockHm.textContent =
      String(now.getHours()).padStart(2, "0") + ":" + String(now.getMinutes()).padStart(2, "0");
    elClockS.textContent = String(now.getSeconds()).padStart(2, "0");

    const dateStr = now.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "2-digit",
      month: "long"
    });
    elClockDate.textContent = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);
  }

  updateClock();
  setInterval(updateClock, 1000);

  // ===========================================================================
  // Omni-Search
  // ===========================================================================
  function getEngineById(id) {
    return CONFIG.searchEngines.find((e) => e.id === id) || CONFIG.searchEngines[0];
  }

  function updateEngineBadge(engine) {
    elEngineBadge.textContent = engine.name.toLowerCase();
  }

  function parseBang(raw) {
    const match = raw.trim().match(/^(![a-z]+)\s+(.*)$/i);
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

  elEngineBadge.addEventListener("click", () => {
    const idx = CONFIG.searchEngines.findIndex((e) => e.id === prefs.engineId);
    const next = CONFIG.searchEngines[(idx + 1) % CONFIG.searchEngines.length];
    prefs.engineId = next.id;
    savePrefs();
    updateEngineBadge(next);
    elSearchInput.focus();
  });

  elSearchInput.addEventListener("input", () => {
    const parsed = parseBang(elSearchInput.value + " ");
    if (parsed) updateEngineBadge(parsed.engine);
    else updateEngineBadge(getEngineById(prefs.engineId));
  });

  elSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = elSearchInput.value.trim();
    if (!raw) return;

    let targetUrl;
    const direct = looksLikeUrl(raw);
    if (direct) {
      targetUrl = direct;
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
  // Pinned Quick-Access (Editável e Reordenável)
  // ===========================================================================
  let isEditingPinned = false;
  let editingPinnedIndex = null;
  let draggedPinnedIndex = null;

  function isUrlPinned(url) {
    const clean = url.replace(/\/+$/, "").toLowerCase();
    return pinned.some((p) => p.url.replace(/\/+$/, "").toLowerCase() === clean);
  }

  function movePinnedItem(fromIdx, toIdx) {
    if (
      fromIdx === toIdx ||
      fromIdx < 0 ||
      toIdx < 0 ||
      fromIdx >= pinned.length ||
      toIdx >= pinned.length
    ) {
      return;
    }
    const [moved] = pinned.splice(fromIdx, 1);
    pinned.splice(toIdx, 0, moved);
    if (editingPinnedIndex === fromIdx) editingPinnedIndex = toIdx;
    savePinned();
    renderPinned();
  }

  function openPinnedForm(index = null) {
    editingPinnedIndex = index;
    elPinnedForm.hidden = false;
    if (index !== null && pinned[index]) {
      elPinnedNameInput.value = pinned[index].name;
      elPinnedUrlInput.value = pinned[index].url;
    } else {
      elPinnedForm.reset();
    }
    renderPinned();
    elPinnedNameInput.focus();
    elPinnedNameInput.select();
  }

  function closePinnedForm() {
    editingPinnedIndex = null;
    elPinnedForm.hidden = true;
    elPinnedForm.reset();
    renderPinned();
  }

  function renderPinned() {
    elPinnedGrid.innerHTML = "";
    elPinnedGrid.classList.toggle("is-editing", isEditingPinned);
    elPinnedEditHint.hidden = !isEditingPinned;
    btnAddPinned.hidden = !isEditingPinned;
    btnEditPinned.textContent = isEditingPinned ? "concluir" : "editar";
    btnEditPinned.classList.toggle("is-primary", isEditingPinned);

    if (pinned.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-msg";
      empty.style.gridColumn = "1 / -1";
      empty.style.padding = "14px";
      empty.textContent = "Sem itens fixados. Clique em editar → + novo ou use ☆ em uma pasta.";
      elPinnedGrid.appendChild(empty);
      return;
    }

    pinned.forEach((item, idx) => {
      if (!isEditingPinned) {
        const a = document.createElement("a");
        a.className = "pinned-item";
        a.href = item.url;
        if (prefs.openInNewTab) {
          a.target = "_blank";
          a.rel = "noopener noreferrer";
        }
        const span = document.createElement("span");
        span.textContent = item.name;
        const arrow = document.createElement("span");
        arrow.className = "pinned-arrow";
        arrow.textContent = "↗";
        arrow.setAttribute("aria-hidden", "true");
        a.append(span, arrow);
        elPinnedGrid.appendChild(a);
        return;
      }

      // Modo edição / reordenação
      const card = document.createElement("div");
      card.className = "pinned-item pinned-card-edit";
      if (editingPinnedIndex === idx) card.classList.add("is-being-edited");
      card.draggable = true;
      card.dataset.index = String(idx);

      card.addEventListener("dragstart", (e) => {
        draggedPinnedIndex = idx;
        card.classList.add("is-dragging");
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", String(idx));
      });

      card.addEventListener("dragover", (e) => {
        e.preventDefault();
        if (draggedPinnedIndex !== null && draggedPinnedIndex !== idx) {
          card.classList.add("is-drag-over");
        }
      });

      card.addEventListener("dragleave", () => {
        card.classList.remove("is-drag-over");
      });

      card.addEventListener("drop", (e) => {
        e.preventDefault();
        card.classList.remove("is-drag-over");
        if (draggedPinnedIndex !== null && draggedPinnedIndex !== idx) {
          movePinnedItem(draggedPinnedIndex, idx);
        }
        draggedPinnedIndex = null;
      });

      card.addEventListener("dragend", () => {
        draggedPinnedIndex = null;
        card.classList.remove("is-dragging");
        elPinnedGrid.querySelectorAll(".is-drag-over").forEach((el) => {
          el.classList.remove("is-drag-over");
        });
      });

      const left = document.createElement("div");
      left.className = "pinned-edit-left";
      left.innerHTML = `<span class="drag-grip" aria-hidden="true">⋮⋮</span><span class="pinned-edit-name"></span>`;
      left.querySelector(".pinned-edit-name").textContent = item.name;

      const actions = document.createElement("div");
      actions.className = "pinned-edit-actions";

      const btnLeft = document.createElement("button");
      btnLeft.type = "button";
      btnLeft.className = "pin-act-btn";
      btnLeft.title = "Mover para trás";
      btnLeft.setAttribute("aria-label", `Mover ${item.name} para trás`);
      btnLeft.textContent = "‹";
      btnLeft.disabled = idx === 0;
      btnLeft.addEventListener("click", () => movePinnedItem(idx, idx - 1));

      const btnRight = document.createElement("button");
      btnRight.type = "button";
      btnRight.className = "pin-act-btn";
      btnRight.title = "Mover para frente";
      btnRight.setAttribute("aria-label", `Mover ${item.name} para frente`);
      btnRight.textContent = "›";
      btnRight.disabled = idx === pinned.length - 1;
      btnRight.addEventListener("click", () => movePinnedItem(idx, idx + 1));

      const btnEdit = document.createElement("button");
      btnEdit.type = "button";
      btnEdit.className = "pin-act-btn";
      btnEdit.title = "Editar nome e URL";
      btnEdit.setAttribute("aria-label", `Editar ${item.name}`);
      btnEdit.textContent = "✎";
      btnEdit.addEventListener("click", () => openPinnedForm(idx));

      const btnDel = document.createElement("button");
      btnDel.type = "button";
      btnDel.className = "pin-act-btn is-del";
      btnDel.title = "Remover do acesso rápido";
      btnDel.setAttribute("aria-label", `Remover ${item.name}`);
      btnDel.textContent = "×";
      btnDel.addEventListener("click", () => {
        pinned.splice(idx, 1);
        if (editingPinnedIndex === idx) closePinnedForm();
        else if (editingPinnedIndex !== null && editingPinnedIndex > idx) editingPinnedIndex -= 1;
        savePinned();
        renderPinned();
        renderFolderContent();
      });

      actions.append(btnLeft, btnRight, btnEdit, btnDel);
      card.append(left, actions);
      elPinnedGrid.appendChild(card);
    });
  }

  btnEditPinned.addEventListener("click", () => {
    isEditingPinned = !isEditingPinned;
    if (!isEditingPinned) {
      editingPinnedIndex = null;
      elPinnedForm.hidden = true;
      elPinnedForm.reset();
    }
    renderPinned();
  });

  btnAddPinned.addEventListener("click", () => {
    if (!elPinnedForm.hidden && editingPinnedIndex === null) {
      closePinnedForm();
    } else {
      openPinnedForm(null);
    }
  });

  btnCancelPinned.addEventListener("click", closePinnedForm);

  elPinnedForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = elPinnedNameInput.value.trim();
    const url = elPinnedUrlInput.value.trim();
    if (!name || !url) return;

    const entry = { name, url: normalizeUrl(url) };
    if (editingPinnedIndex !== null && pinned[editingPinnedIndex]) {
      pinned[editingPinnedIndex] = entry;
    } else {
      pinned.push(entry);
    }

    savePinned();
    closePinnedForm();
    renderFolderContent();
  });

  // ===========================================================================
  // Interactive Folder Explorer
  // ===========================================================================
  function getActiveFolder() {
    return folders.find((f) => f.id === prefs.activeFolderId) || folders[0];
  }

  function renderFolderRail() {
    elFolderRail.innerHTML = "";
    const active = getActiveFolder();

    folders.forEach((folder, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "folder-item" + (folder.id === active.id ? " is-active" : "");
      btn.title = `${folder.label} (atalho ${idx + 1})`;

      const left = document.createElement("span");
      left.className = "folder-item-left";
      left.innerHTML = `<span class="folder-icon">${folder.id === active.id ? "▾" : "▸"}</span><span class="folder-name"></span>`;
      left.querySelector(".folder-name").textContent = folder.label;

      const count = document.createElement("span");
      count.className = "folder-count";
      count.textContent = String(folder.links.length).padStart(2, "0");

      btn.append(left, count);
      btn.addEventListener("click", () => {
        prefs.activeFolderId = folder.id;
        savePrefs();
        elBookmarkFilter.value = "";
        elAddLinkForm.hidden = true;
        renderFolderRail();
        renderFolderContent();
      });

      elFolderRail.appendChild(btn);
    });
  }

  let currentFilteredFirstUrl = null;

  function renderFolderContent() {
    const query = elBookmarkFilter.value.trim().toLowerCase();
    const active = getActiveFolder();
    elFolderContent.innerHTML = "";
    currentFilteredFirstUrl = null;

    let rows = [];
    if (query) {
      elActiveFolderPath.textContent = `busca: "${query}"`;
      folders.forEach((folder) => {
        folder.links.forEach((link, linkIdx) => {
          if (
            link.name.toLowerCase().includes(query) ||
            link.url.toLowerCase().includes(query) ||
            folder.label.toLowerCase().includes(query)
          ) {
            rows.push({ folder, link, linkIdx, showFolderTag: true });
          }
        });
      });
    } else {
      elActiveFolderPath.textContent = `~/${active.name}`;
      rows = active.links.map((link, linkIdx) => ({
        folder: active,
        link,
        linkIdx,
        showFolderTag: false
      }));
    }

    if (rows.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-msg";
      empty.textContent = query
        ? `Nenhum link encontrado para "${elBookmarkFilter.value.trim()}".`
        : "Pasta vazia. Clique em + link para adicionar.";
      elFolderContent.appendChild(empty);
      return;
    }

    currentFilteredFirstUrl = rows[0].link.url;
    const frag = document.createDocumentFragment();

    rows.forEach(({ folder, link, linkIdx, showFolderTag }) => {
      const row = document.createElement("div");
      row.className = "link-row";

      const a = document.createElement("a");
      a.className = "link-anchor";
      a.href = link.url;
      if (prefs.openInNewTab) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
      }

      const titleWrap = document.createElement("span");
      titleWrap.className = "link-title-wrap";
      titleWrap.innerHTML = `<span class="link-bullet">·</span><span class="link-title"></span>`;
      titleWrap.querySelector(".link-title").textContent = link.name;

      if (showFolderTag) {
        const tag = document.createElement("span");
        tag.className = "link-folder-tag";
        tag.textContent = folder.name;
        titleWrap.appendChild(tag);
      }

      const domain = document.createElement("span");
      domain.className = "link-domain";
      domain.textContent = extractDomain(link.url);

      a.append(titleWrap, domain);

      const actionsWrap = document.createElement("div");
      actionsWrap.className = "link-actions";

      const alreadyPinned = isUrlPinned(link.url);
      const pinBtn = document.createElement("button");
      pinBtn.type = "button";
      pinBtn.className = "link-pin" + (alreadyPinned ? " is-pinned" : "");
      pinBtn.title = alreadyPinned ? "Remover do acesso rápido" : "Fixar no acesso rápido";
      pinBtn.setAttribute("aria-label", pinBtn.title);
      pinBtn.textContent = alreadyPinned ? "★" : "☆";
      pinBtn.addEventListener("click", () => {
        const clean = link.url.replace(/\/+$/, "").toLowerCase();
        const existingIdx = pinned.findIndex(
          (p) => p.url.replace(/\/+$/, "").toLowerCase() === clean
        );
        if (existingIdx >= 0) {
          pinned.splice(existingIdx, 1);
        } else {
          pinned.push({ name: link.name, url: link.url });
        }
        savePinned();
        renderPinned();
        renderFolderContent();
      });

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "link-del";
      delBtn.title = "Remover link";
      delBtn.setAttribute("aria-label", `Remover ${link.name}`);
      delBtn.textContent = "×";
      delBtn.addEventListener("click", () => {
        folder.links.splice(linkIdx, 1);
        saveFolders();
        renderFolderRail();
        renderFolderContent();
      });

      actionsWrap.append(pinBtn, delBtn);
      row.append(a, actionsWrap);
      frag.appendChild(row);
    });

    elFolderContent.appendChild(frag);
  }

  elBookmarkFilter.addEventListener("input", renderFolderContent);
  elBookmarkFilter.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && currentFilteredFirstUrl) {
      e.preventDefault();
      if (prefs.openInNewTab) {
        window.open(currentFilteredFirstUrl, "_blank", "noopener,noreferrer");
      } else {
        window.location.href = currentFilteredFirstUrl;
      }
    }
  });

  btnAddLink.addEventListener("click", () => {
    elAddLinkForm.hidden = !elAddLinkForm.hidden;
    if (!elAddLinkForm.hidden) {
      elNewLinkName.focus();
    }
  });

  btnCancelLink.addEventListener("click", () => {
    elAddLinkForm.hidden = true;
    elAddLinkForm.reset();
  });

  elAddLinkForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = elNewLinkName.value.trim();
    const url = elNewLinkUrl.value.trim();
    if (!name || !url) return;

    const active = getActiveFolder();
    active.links.unshift({ name, url: normalizeUrl(url) });
    saveFolders();
    elAddLinkForm.reset();
    elAddLinkForm.hidden = true;
    elBookmarkFilter.value = "";
    renderFolderRail();
    renderFolderContent();
  });

  // ===========================================================================
  // Interactive Monthly Calendar + Integrated Tasks
  // ===========================================================================
  let calViewDate = new Date();
  calViewDate.setDate(1);
  let selectedDateKey = null; // null = todas as datas
  let taskFilterMode = "pending"; // "pending" | "all"

  function getPendingTaskDatesSet() {
    const set = new Set();
    tasks.forEach((t) => {
      if (!t.done && t.date) set.add(t.date);
    });
    return set;
  }

  function renderCalendar() {
    const year = calViewDate.getFullYear();
    const month = calViewDate.getMonth();
    const todayKey = toDateKey(new Date());
    const datesWithTasks = getPendingTaskDatesSet();

    const monthName = calViewDate.toLocaleDateString("pt-BR", {
      month: "long",
      year: "numeric"
    });
    btnCalTitle.textContent = monthName.charAt(0).toUpperCase() + monthName.slice(1);

    const firstDayWeekday = new Date(year, month, 1).getDay(); // 0 = Dom
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const daysInPrevMonth = new Date(year, month, 0).getDate();

    elCalDays.innerHTML = "";
    const frag = document.createDocumentFragment();

    // Dias do mês anterior para preencher o início da semana
    for (let i = firstDayWeekday - 1; i >= 0; i--) {
      const dayNum = daysInPrevMonth - i;
      const d = new Date(year, month - 1, dayNum);
      frag.appendChild(createDayCell(d, true, todayKey, datesWithTasks));
    }

    // Dias do mês atual
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(year, month, day);
      frag.appendChild(createDayCell(d, false, todayKey, datesWithTasks));
    }

    // Completar grade de 35 ou 42 células
    const totalRendered = firstDayWeekday + daysInMonth;
    const targetCells = totalRendered <= 35 ? 35 : 42;
    for (let day = 1; day <= targetCells - totalRendered; day++) {
      const d = new Date(year, month + 1, day);
      frag.appendChild(createDayCell(d, true, todayKey, datesWithTasks));
    }

    elCalDays.appendChild(frag);
  }

  function getOffsetDateKey(daysOffset) {
    const d = new Date();
    d.setDate(d.getDate() + daysOffset);
    return toDateKey(d);
  }

  function syncDatePresetUI() {
    const val = elTaskDateInput.value;
    const todayKey = getOffsetDateKey(0);
    const tomorrowKey = getOffsetDateKey(1);

    elTaskDateInput.classList.toggle("has-value", Boolean(val));
    document.querySelectorAll("[data-date-preset]").forEach((btn) => {
      const preset = btn.dataset.datePreset;
      const active =
        (preset === "today" && val === todayKey) ||
        (preset === "tomorrow" && val === tomorrowKey);
      btn.classList.toggle("is-active", active);
    });
  }

  function setTaskInputDate(dateKey) {
    elTaskDateInput.value = dateKey || "";
    syncDatePresetUI();
  }

  elTaskDateInput.addEventListener("change", () => {
    syncDatePresetUI();
    if (elTaskDateInput.value) {
      const [y, m] = elTaskDateInput.value.split("-").map(Number);
      calViewDate = new Date(y, m - 1, 1);
      renderCalendar();
    }
  });

  document.querySelectorAll("[data-date-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const preset = btn.dataset.datePreset;
      if (preset === "today") {
        setTaskInputDate(getOffsetDateKey(0));
      } else if (preset === "tomorrow") {
        setTaskInputDate(getOffsetDateKey(1));
      } else {
        setTaskInputDate("");
        if (selectedDateKey) {
          selectedDateKey = null;
          renderCalendar();
          renderTasks();
        }
      }
      elTaskInput.focus();
    });
  });

  function createDayCell(dateObj, isOutside, todayKey, datesWithTasks) {
    const key = toDateKey(dateObj);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "cal-day";
    btn.textContent = String(dateObj.getDate());
    btn.title = `Ver ou agendar tarefas em ${formatShortDate(key)}`;

    if (isOutside) btn.classList.add("is-outside");
    if (key === todayKey) btn.classList.add("is-today");
    if (key === selectedDateKey) btn.classList.add("is-selected");
    if (datesWithTasks.has(key)) btn.classList.add("has-tasks");

    btn.addEventListener("click", () => {
      if (selectedDateKey === key) {
        selectedDateKey = null;
        setTaskInputDate("");
      } else {
        selectedDateKey = key;
        setTaskInputDate(key);
        if (isOutside) {
          calViewDate = new Date(dateObj.getFullYear(), dateObj.getMonth(), 1);
        }
      }
      renderCalendar();
      renderTasks();
    });

    return btn;
  }

  btnCalPrev.addEventListener("click", () => {
    calViewDate = new Date(calViewDate.getFullYear(), calViewDate.getMonth() - 1, 1);
    renderCalendar();
  });

  btnCalNext.addEventListener("click", () => {
    calViewDate = new Date(calViewDate.getFullYear(), calViewDate.getMonth() + 1, 1);
    renderCalendar();
  });

  btnCalTitle.addEventListener("click", () => {
    const now = new Date();
    calViewDate = new Date(now.getFullYear(), now.getMonth(), 1);
    selectedDateKey = null;
    setTaskInputDate("");
    renderCalendar();
    renderTasks();
  });

  btnTaskDateClear.addEventListener("click", () => {
    selectedDateKey = null;
    setTaskInputDate("");
    renderCalendar();
    renderTasks();
  });

  function renderTasks() {
    const todayKey = toDateKey(new Date());
    const pendingTotal = tasks.filter((t) => !t.done).length;
    elTasksCount.textContent = `${pendingTotal} ${pendingTotal === 1 ? "pendente" : "pendentes"}`;

    if (selectedDateKey) {
      elTaskDateChip.hidden = false;
      elTaskDateLabel.textContent = formatShortDate(selectedDateKey);
      elTaskInput.placeholder = `+ tarefa para ${formatShortDate(selectedDateKey)}...`;
    } else {
      elTaskDateChip.hidden = true;
      elTaskInput.placeholder = "+ nova tarefa (t)...";
    }

    let visible = tasks.filter((t) => {
      if (selectedDateKey && t.date !== selectedDateKey) return false;
      if (taskFilterMode === "pending" && t.done) return false;
      return true;
    });

    // Ordena: pendentes primeiro, depois por data mais próxima
    visible.sort((a, b) => {
      if (a.done !== b.done) return a.done ? 1 : -1;
      if (a.date && b.date && a.date !== b.date) return a.date.localeCompare(b.date);
      if (a.date && !b.date) return -1;
      if (!a.date && b.date) return 1;
      return b.createdAt - a.createdAt;
    });

    elTaskList.innerHTML = "";

    if (visible.length === 0) {
      const empty = document.createElement("li");
      empty.className = "empty-msg";
      empty.textContent = selectedDateKey
        ? `Sem tarefas para ${formatShortDate(selectedDateKey)}.`
        : taskFilterMode === "pending"
        ? "Tudo em dia por aqui."
        : "Nenhuma tarefa cadastrada.";
      elTaskList.appendChild(empty);
      return;
    }

    const frag = document.createDocumentFragment();
    visible.forEach((task) => {
      const li = document.createElement("li");
      li.className = "task-item" + (task.done ? " is-done" : "");

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-check";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", `Marcar "${task.text}"`);

      const toggleTask = () => {
        task.done = !task.done;
        saveTasks();
        renderCalendar();
        renderTasks();
      };

      checkbox.addEventListener("change", toggleTask);

      const body = document.createElement("div");
      body.className = "task-body";

      const textSpan = document.createElement("span");
      textSpan.className = "task-text";
      textSpan.textContent = task.text;
      textSpan.addEventListener("click", toggleTask);
      body.appendChild(textSpan);

      if (task.date && !selectedDateKey) {
        const tomorrowKey = getOffsetDateKey(1);
        const due = document.createElement("span");
        due.className = "task-due";
        if (!task.done && task.date < todayKey) due.classList.add("is-overdue");
        if (task.date === todayKey) due.textContent = "hoje";
        else if (task.date === tomorrowKey) due.textContent = "amanhã";
        else due.textContent = formatShortDate(task.date);
        body.appendChild(due);
      }

      const del = document.createElement("button");
      del.type = "button";
      del.className = "task-del";
      del.title = "Excluir tarefa";
      del.setAttribute("aria-label", `Excluir "${task.text}"`);
      del.textContent = "×";
      del.addEventListener("click", () => {
        tasks = tasks.filter((t) => t.id !== task.id);
        saveTasks();
        renderCalendar();
        renderTasks();
      });

      li.append(checkbox, body, del);
      frag.appendChild(li);
    });

    elTaskList.appendChild(frag);
  }

  elTaskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = elTaskInput.value.trim();
    if (!text) return;

    const chosenDate = elTaskDateInput.value || selectedDateKey || null;

    // Se o usuário escolheu outra data no seletor enquanto estava filtrando um dia diferente,
    // ajusta o filtro para que a nova tarefa apareça imediatamente
    if (selectedDateKey && chosenDate && chosenDate !== selectedDateKey) {
      selectedDateKey = chosenDate;
    }

    tasks.unshift({
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      text,
      date: chosenDate,
      done: false,
      createdAt: Date.now()
    });

    saveTasks();
    elTaskInput.value = "";
    if (!selectedDateKey) setTaskInputDate("");
    renderCalendar();
    renderTasks();
  });

  document.querySelectorAll("[data-task-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      taskFilterMode = btn.dataset.taskFilter;
      document.querySelectorAll("[data-task-filter]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
      renderTasks();
    });
  });

  btnClearDone.addEventListener("click", () => {
    const before = tasks.length;
    tasks = tasks.filter((t) => !t.done);
    if (tasks.length !== before) {
      saveTasks();
      renderCalendar();
      renderTasks();
    }
  });

  // ===========================================================================
  // Pomodoro Timer (Statusbar)
  // ===========================================================================
  const FOCUS_SECONDS = 25 * 60;
  const BREAK_SECONDS = 5 * 60;
  let pomoSeconds = FOCUS_SECONDS;
  let pomoRunning = false;
  let pomoMode = "focus"; // "focus" | "break"
  let pomoTimerId = null;

  function playChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      [523.25, 659.25].forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.08, ctx.currentTime + i * 0.16);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.16 + 0.35);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + i * 0.16);
        osc.stop(ctx.currentTime + i * 0.16 + 0.36);
      });
    } catch {
      // ignore audio restrictions
    }
  }

  function renderPomo() {
    const mm = String(Math.floor(pomoSeconds / 60)).padStart(2, "0");
    const ss = String(pomoSeconds % 60).padStart(2, "0");
    const formatted = `${mm}:${ss}`;
    elPomoTime.textContent = formatted;
    elPomoToggle.classList.toggle("is-running", pomoRunning);
    elPomoToggle.classList.toggle("is-break", pomoMode === "break");
    elPomoReset.hidden = !pomoRunning && pomoSeconds === FOCUS_SECONDS && pomoMode === "focus";
    document.title = pomoRunning ? `${formatted} • ~` : "~";
  }

  function togglePomo() {
    if (pomoRunning) {
      clearInterval(pomoTimerId);
      pomoTimerId = null;
      pomoRunning = false;
    } else {
      pomoRunning = true;
      pomoTimerId = setInterval(() => {
        pomoSeconds -= 1;
        if (pomoSeconds <= 0) {
          playChime();
          if (pomoMode === "focus") {
            pomoMode = "break";
            pomoSeconds = BREAK_SECONDS;
          } else {
            pomoMode = "focus";
            pomoSeconds = FOCUS_SECONDS;
          }
        }
        renderPomo();
      }, 1000);
    }
    renderPomo();
  }

  function resetPomo() {
    clearInterval(pomoTimerId);
    pomoTimerId = null;
    pomoRunning = false;
    pomoMode = "focus";
    pomoSeconds = FOCUS_SECONDS;
    renderPomo();
  }

  elPomoToggle.addEventListener("click", togglePomo);
  elPomoReset.addEventListener("click", resetPomo);

  // ===========================================================================
  // Pure Auto-Rotating Waneella Artwork (Zero controls, lazy-loaded)
  // ===========================================================================
  const totalSlides = CONFIG.totalSlides || 33;
  let activeSlot = "a";
  let currentSlide = Math.floor(Math.random() * totalSlides) + 1;
  let slideTimerId = null;

  function loadSlide(n, immediate = false) {
    currentSlide = n;
    const src = `assets/side${currentSlide}.gif`;

    if (immediate) {
      elSlideA.src = src;
      elSlideA.classList.add("is-active");
      elSlideB.classList.remove("is-active");
      activeSlot = "a";
      return;
    }

    const incoming = activeSlot === "a" ? elSlideB : elSlideA;
    const outgoing = activeSlot === "a" ? elSlideA : elSlideB;

    const finishSwap = () => {
      incoming.classList.add("is-active");
      outgoing.classList.remove("is-active");
      activeSlot = activeSlot === "a" ? "b" : "a";
    };

    incoming.onload = finishSwap;
    incoming.src = src;
    if (incoming.complete) finishSwap();
  }

  function nextRandomSlide() {
    if (document.hidden || totalSlides <= 1) return;
    let next = currentSlide;
    while (next === currentSlide) {
      next = Math.floor(Math.random() * totalSlides) + 1;
    }
    loadSlide(next);
  }

  function restartSlideRotation() {
    clearInterval(slideTimerId);
    const interval = Number(prefs.slideIntervalMs) || 45000;
    slideTimerId = setInterval(nextRandomSlide, interval);
  }

  loadSlide(currentSlide, true);
  restartSlideRotation();

  // ===========================================================================
  // Modals & Settings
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
    elThemePicker.innerHTML = "";
    CONFIG.themes.forEach((theme) => {
      const chip = document.createElement("button");
      chip.type = "button";
      chip.className = "theme-chip" + (theme.id === prefs.themeId ? " is-active" : "");
      chip.dataset.themeId = theme.id;
      chip.innerHTML = `<span class="theme-swatch" style="background:${theme.vars["--accent"]}"></span><span>${theme.name}</span>`;
      chip.addEventListener("click", () => {
        prefs.themeId = theme.id;
        savePrefs();
        applyTheme();
      });
      elThemePicker.appendChild(chip);
    });

    toggleNewTab.checked = prefs.openInNewTab;
    inputUsername.value = prefs.userName;
    selectInterval.value = String(prefs.slideIntervalMs || 45000);
  }

  toggleNewTab.addEventListener("change", () => {
    prefs.openInNewTab = toggleNewTab.checked;
    savePrefs();
    renderPinned();
    renderFolderContent();
  });

  inputUsername.addEventListener("input", () => {
    prefs.userName = inputUsername.value.trim() || CONFIG.userName;
    savePrefs();
    applyTheme();
  });

  selectInterval.addEventListener("change", () => {
    prefs.slideIntervalMs = Number(selectInterval.value);
    savePrefs();
    restartSlideRotation();
  });

  btnResetLinks.addEventListener("click", () => {
    folders = cloneDefaultFolders();
    pinned = cloneDefaultPinned();
    saveFolders();
    savePinned();
    prefs.activeFolderId = folders[0].id;
    savePrefs();
    renderPinned();
    renderFolderRail();
    renderFolderContent();
  });

  btnResetSettings.addEventListener("click", () => {
    prefs = { ...defaultPrefs };
    folders = cloneDefaultFolders();
    pinned = cloneDefaultPinned();
    savePrefs();
    saveFolders();
    savePinned();
    initSettingsUI();
    applyTheme();
    updateEngineBadge(getEngineById(prefs.engineId));
    renderPinned();
    renderFolderRail();
    renderFolderContent();
    restartSlideRotation();
  });

  // ===========================================================================
  // Global Keyboard Shortcuts
  // ===========================================================================
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const isTyping = tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT";

    if (e.key === "Escape") {
      if (!modalSettings.hidden || !modalShortcuts.hidden) {
        closeModals();
        return;
      }
      if (!elPinnedForm.hidden) {
        closePinnedForm();
        return;
      }
      if (!elAddLinkForm.hidden) {
        elAddLinkForm.hidden = true;
        return;
      }
      if (document.activeElement === elSearchInput && elSearchInput.value) {
        elSearchInput.value = "";
        updateEngineBadge(getEngineById(prefs.engineId));
        return;
      }
      if (document.activeElement === elBookmarkFilter && elBookmarkFilter.value) {
        elBookmarkFilter.value = "";
        renderFolderContent();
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
    } else if (e.key === "t" || e.key === "T") {
      e.preventDefault();
      elTaskInput.focus();
    } else if (e.key === "p" || e.key === "P") {
      e.preventDefault();
      togglePomo();
    } else if (e.key === "?") {
      openModal(modalShortcuts);
    } else if (/^[1-9]$/.test(e.key)) {
      const idx = parseInt(e.key, 10) - 1;
      if (folders[idx]) {
        prefs.activeFolderId = folders[idx].id;
        savePrefs();
        elBookmarkFilter.value = "";
        renderFolderRail();
        renderFolderContent();
      }
    }
  });

  // ===========================================================================
  // Init
  // ===========================================================================
  initSettingsUI();
  applyTheme();
  updateEngineBadge(getEngineById(prefs.engineId));
  renderPinned();
  renderFolderRail();
  renderFolderContent();
  renderCalendar();
  renderTasks();
  renderPomo();
})();
