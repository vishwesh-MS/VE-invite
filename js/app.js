/**
 * ============================================================================
 * INVITATION APPLICATION CONTROLLER (js/app.js)
 * ============================================================================
 * Supports both pages:
 *   - index.html (data-page="cover"): loader, personalization, theme switcher,
 *     curtain transition to invitation.html
 *   - invitation.html (data-page="invitation"): blessing, verse, story, live
 *     countdown, details, timeline, venue & map, pull quote, directions & share,
 *     and footer Easter egg.
 */
(function () {
  "use strict";

  const CFG = window.INVITE;
  if (!CFG) return;

  const STORAGE_LANG_KEY = "ve_invite_lang";
  const STORAGE_THEME_KEY = "ve_invite_theme";
  const STORAGE_MUTE_KEY = "ve_invite_muted";
  const SESSION_AUTOPLAY_KEY = "ve_invite_autoplay";

  const state = {
    page: document.body ? document.body.getAttribute("data-page") || "cover" : "cover",
    lang: "en",
    themeId: CFG.defaultTheme || "emerald-card",
    guestName: "",
    isNavigating: false,
    audio: null,
    audioAvailable: false,
    audioMuted: false,
    countdownTimer: null,
    easterTaps: 0,
    easterTimer: null,
  };

  /* ------------------------------------------------------------------------
   * Helpers
   * ---------------------------------------------------------------------- */
  function safeStorageGet(store, key) {
    try {
      return store.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(store, key, value) {
    try {
      store.setItem(key, value);
    } catch (_) {
      // Ignore storage failures in private browsing
    }
  }

  function sanitizeGuestName(raw) {
    if (!raw) return "";
    return raw
      .replace(/[\u0000-\u001F\u007F<>]/g, "")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 40);
  }

  function parseParams() {
    const params = new URLSearchParams(window.location.search);
    const toParam = params.get("to");
    const langParam = params.get("lang");
    const themeParam = params.get("theme");

    state.guestName = sanitizeGuestName(toParam);

    if (langParam === "en" || langParam === "ta") {
      state.lang = langParam;
      safeStorageSet(window.localStorage, STORAGE_LANG_KEY, langParam);
    } else {
      const saved = safeStorageGet(window.localStorage, STORAGE_LANG_KEY);
      if (saved === "en" || saved === "ta") {
        state.lang = saved;
      }
    }

    const themes = CFG.themes || {};
    if (themeParam && themes[themeParam]) {
      state.themeId = themeParam;
      safeStorageSet(window.localStorage, STORAGE_THEME_KEY, themeParam);
    } else {
      const savedTheme = safeStorageGet(window.localStorage, STORAGE_THEME_KEY);
      if (savedTheme && themes[savedTheme]) {
        state.themeId = savedTheme;
      }
    }

    state.audioMuted = safeStorageGet(window.localStorage, STORAGE_MUTE_KEY) === "true";
  }

  function buildPageUrl(targetFile) {
    const params = new URLSearchParams();
    if (state.guestName) params.set("to", state.guestName);
    params.set("lang", state.lang);
    if (state.themeId) params.set("theme", state.themeId);
    const qs = params.toString();
    return qs ? targetFile + "?" + qs : targetFile;
  }

  function syncNavLinks() {
    const openBtn = document.getElementById("openInviteBtn");
    if (openBtn) {
      openBtn.setAttribute("href", buildPageUrl("invitation.html"));
    }
    const backLink = document.getElementById("backToCoverLink");
    if (backLink) {
      backLink.setAttribute("href", buildPageUrl("index.html"));
    }
  }

  function pick(obj, fallback) {
    if (obj && typeof obj === "object" && (obj.en !== undefined || obj.ta !== undefined)) {
      return obj[state.lang] !== undefined ? obj[state.lang] : obj.en;
    }
    return obj !== undefined ? obj : fallback;
  }

  function pickCouple(key) {
    if (state.lang === "ta" && CFG.couple[key + "Ta"]) {
      return CFG.couple[key + "Ta"];
    }
    return CFG.couple[key];
  }

  function formatTemplate(str, vars) {
    return String(str || "").replace(/\{(\w+)\}/g, function (_, key) {
      return vars[key] !== undefined ? vars[key] : "";
    });
  }

  function hasCoordinates() {
    return (
      CFG.venue.lat !== null &&
      CFG.venue.lat !== "" &&
      CFG.venue.lng !== null &&
      CFG.venue.lng !== "" &&
      Number.isFinite(Number(CFG.venue.lat)) &&
      Number.isFinite(Number(CFG.venue.lng))
    );
  }

  function buildDirectionsUrl() {
    if (CFG.venue.mapsUrl) {
      return CFG.venue.mapsUrl;
    }
    if (CFG.venue.mapsQuery) {
      return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(CFG.venue.mapsQuery);
    }
    if (hasCoordinates()) {
      const lat = Number(CFG.venue.lat);
      const lng = Number(CFG.venue.lng);
      return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lat + "," + lng);
    }
    return "#venue";
  }

  function buildMapEmbedUrl() {
    const zoom = Number(CFG.venue.mapZoom) || 15;
    if (CFG.venue.mapsQuery) {
      return "https://maps.google.com/maps?q=" + encodeURIComponent(CFG.venue.mapsQuery) + "&z=" + zoom + "&output=embed";
    }
    if (!hasCoordinates()) return "";
    const lat = Number(CFG.venue.lat);
    const lng = Number(CFG.venue.lng);
    return "https://maps.google.com/maps?q=" + encodeURIComponent(lat + "," + lng) + "&z=" + zoom + "&output=embed";
  }

  function vibrateSoft(ms) {
    if (window.InviteFX && window.InviteFX.isReducedMotion()) return;
    if (navigator && typeof navigator.vibrate === "function") {
      try {
        navigator.vibrate(ms || 12);
      } catch (_) {
        // Ignore on unsupported contexts
      }
    }
  }

  function setText(id, value) {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function createBondSvg(extraClass) {
    const svgNS = "http://www.w3.org/2000/svg";
    const svg = document.createElementNS(svgNS, "svg");
    svg.setAttribute("viewBox", "0 0 38 20");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "bond-mark" + (extraClass ? " " + extraClass : ""));

    const loop = document.createElementNS(svgNS, "path");
    loop.setAttribute(
      "d",
      "M19 10.5 C15 4, 4.5 4, 4.5 10.5 C4.5 17, 15 17, 19 10.5 C23 4, 33.5 4, 33.5 10.5 C33.5 17, 23 17, 19 10.5 Z"
    );
    loop.setAttribute("fill", "none");
    loop.setAttribute("stroke", "currentColor");
    loop.setAttribute("stroke-width", "1.65");
    loop.setAttribute("stroke-linecap", "round");
    loop.setAttribute("stroke-linejoin", "round");

    const heart = document.createElementNS(svgNS, "path");
    heart.setAttribute(
      "d",
      "M19 7.8 C19.9 6.3, 22.1 6.6, 22.1 8.3 C22.1 9.8, 19 11.7, 19 11.7 C19 11.7, 15.9 9.8, 15.9 8.3 C15.9 6.6, 18.1 6.3, 19 7.8 Z"
    );
    heart.setAttribute("fill", "var(--color-saffron)");

    svg.appendChild(loop);
    svg.appendChild(heart);
    return svg;
  }

  function renderMonogram(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.innerHTML = "";
    const left = document.createElement("span");
    left.textContent = CFG.couple.monogramLeft || "";
    const right = document.createElement("span");
    right.textContent = CFG.couple.monogramRight || "";
    el.classList.add("monogram-inline");
    el.appendChild(left);
    el.appendChild(createBondSvg("bond-mark--monogram"));
    el.appendChild(right);
  }

  /* ------------------------------------------------------------------------
   * Theme Packages -> CSS Custom Properties & Theme Switcher
   * ---------------------------------------------------------------------- */
  function applyThemeTokens(themeId) {
    const root = document.documentElement;
    const t = CFG.theme || {};
    const pkg = (CFG.themes && CFG.themes[themeId]) || null;
    const c = (pkg && pkg.colors) || t.colors || {};
    const f = t.fonts || {};
    const r = t.radius || {};
    const s = t.shadow || {};

    const map = {
      "--color-maroon": c.maroon,
      "--color-maroon-deep": c.maroonDeep,
      "--color-maroon-rich": c.maroonRich,
      "--color-gold": c.gold,
      "--color-gold-bright": c.goldBright,
      "--color-gold-muted": c.goldMuted,
      "--color-ivory": c.ivory,
      "--color-ivory-soft": c.ivorySoft,
      "--color-saffron": c.saffron,
      "--color-saffron-glow": c.saffronGlow,
      "--color-ink": c.ink,
      "--color-ink-muted": c.inkMuted,
      "--font-display": f.display,
      "--font-script": f.script,
      "--font-body": f.body,
      "--font-tamil-display": f.tamilDisplay,
      "--font-tamil-body": f.tamilBody,
      "--radius-sm": r.sm,
      "--radius-md": r.md,
      "--radius-lg": r.lg,
      "--radius-pill": r.pill,
      "--shadow-card": s.card,
      "--shadow-soft": s.soft,
      "--shadow-glow": s.glow,
    };

    Object.keys(map).forEach(function (prop) {
      if (map[prop]) {
        root.style.setProperty(prop, map[prop]);
      }
    });

    if (c.maroon) {
      const tc = document.querySelector('meta[name="theme-color"]');
      if (tc) tc.setAttribute("content", c.maroon);
    }

    const activeDot = document.getElementById("activeThemeDot");
    if (activeDot && (pkg && pkg.swatch || c.maroon)) {
      activeDot.style.backgroundColor = (pkg && pkg.swatch) || c.maroon;
    }
  }

  function renderThemeMenu() {
    const menu = document.getElementById("themeMenu");
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (!menu || !toggleBtn || !CFG.themes) return;

    const copy = CFG.copy[state.lang] || CFG.copy.en;
    setText("themeToggleLabel", copy.themeLabel || "Theme");
    toggleBtn.setAttribute("aria-label", copy.themeAria || "Choose color theme");

    menu.innerHTML = "";
    Object.keys(CFG.themes).forEach(function (id) {
      const item = CFG.themes[id];
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "theme-option" + (id === state.themeId ? " is-active" : "");
      btn.setAttribute("role", "menuitemradio");
      btn.setAttribute("aria-checked", id === state.themeId ? "true" : "false");

      const sw = document.createElement("span");
      sw.className = "theme-option__swatch";
      sw.style.backgroundColor = item.swatch || (item.colors && item.colors.maroon) || "#4A0E1C";

      const label = document.createElement("span");
      label.textContent = pick(item.label, id);

      btn.appendChild(sw);
      btn.appendChild(label);
      btn.addEventListener("click", function () {
        vibrateSoft(10);
        state.themeId = id;
        safeStorageSet(window.localStorage, STORAGE_THEME_KEY, id);
        applyThemeTokens(id);
        renderThemeMenu();
        syncNavLinks();
        closeThemeMenu();
      });
      menu.appendChild(btn);
    });
  }

  function closeThemeMenu() {
    const menu = document.getElementById("themeMenu");
    const btn = document.getElementById("themeToggleBtn");
    if (menu) menu.hidden = true;
    if (btn) btn.setAttribute("aria-expanded", "false");
  }

  function applyMeta() {
    const m = CFG.meta || {};
    if (m.title) {
      document.title = m.title;
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const twTitle = document.querySelector('meta[name="twitter:title"]');
      if (ogTitle) ogTitle.setAttribute("content", m.title);
      if (twTitle) twTitle.setAttribute("content", m.title);
    }
    if (m.description) {
      const desc = document.querySelector('meta[name="description"]');
      const ogDesc = document.querySelector('meta[property="og:description"]');
      const twDesc = document.querySelector('meta[name="twitter:description"]');
      if (desc) desc.setAttribute("content", m.description);
      if (ogDesc) ogDesc.setAttribute("content", m.description);
      if (twDesc) twDesc.setAttribute("content", m.description);
    }
    if (m.canonicalUrl) {
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.setAttribute("href", m.canonicalUrl);
    }
  }

  function logDummyChecklist() {
    if (Array.isArray(CFG.dummyFields) && CFG.dummyFields.length > 0) {
      const rows = CFG.dummyFields.map(function (path, idx) {
        return { item: idx + 1, configPath: path, status: "Optional" };
      });
      console.table(rows);
    }
  }

  /* ------------------------------------------------------------------------
   * Dynamic Section Rendering
   * ---------------------------------------------------------------------- */
  function renderCopyAndContent() {
    const copy = CFG.copy[state.lang] || CFG.copy.en;
    document.documentElement.lang = state.lang;

    const coupleVars = {
      groom: pickCouple("groomFirst"),
      bride: pickCouple("brideFirst"),
      event: pick(CFG.event.name),
      venue: pick(CFG.venue.name),
      date: pick(CFG.event.dateDisplay),
      city: pick(CFG.venue.cityShort),
    };

    // Language & theme controls
    setText("langToggleLabel", copy.langLabel);
    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.setAttribute("aria-label", copy.langAria);
    renderThemeMenu();

    // Back-to-cover link (on invitation.html)
    setText("backToCoverLabel", copy.backToCover);
    const backLink = document.getElementById("backToCoverLink");
    if (backLink) backLink.setAttribute("aria-label", copy.backToCoverAria);
    syncNavLinks();

    if (state.page === "cover") {
      // Loader
      renderMonogram("loaderMonogram");
      setText("loaderText", copy.loaderText);
      setText("skipLoaderBtn", copy.skipLoader);

      // Cover
      setText("coverEyebrow", copy.coverEyebrow);
      const greetingText = state.guestName
        ? formatTemplate(copy.coverGreetingNamed, { guest: state.guestName })
        : copy.coverGreetingGeneric;
      setText("coverGreeting", greetingText);
      setText("coverInviteLine", formatTemplate(copy.coverInviteLine, coupleVars));
      setText("coverGroom", pickCouple("groomFirst"));
      const wedsEl = document.getElementById("coverWeds");
      if (wedsEl) {
        if (state.lang === "ta") {
          wedsEl.innerHTML = "";
          wedsEl.appendChild(createBondSvg("bond-mark--couple"));
        } else {
          wedsEl.textContent = copy.wedsWord;
        }
      }
      setText("coverBride", pickCouple("brideFirst"));
      setText("coverMeta", pick(CFG.event.dateDisplay) + "  •  " + pick(CFG.venue.cityShort));
      setText("openInviteLabel", copy.openInviteBtn);
      setText("openInviteSub", copy.openInviteSub);
    } else {
      // Blessing & Parents
      setText("blessingQuote", copy.blessingQuote);
      setText("blessingPrefix", copy.blessingPrefix);
      setText("groomParents", pick(CFG.parents.groom));
      setText("groomParentsRole", copy.groomParentsRole);
      setText("inviteSentence", formatTemplate(copy.inviteSentence, coupleVars));
      setText("groomFull", pickCouple("groomFull"));
      setText("groomQual", CFG.couple.groomQual ? ", " + CFG.couple.groomQual : "");
      const markEl = document.getElementById("coupleMark");
      if (markEl) {
        markEl.innerHTML = "";
        markEl.appendChild(createBondSvg("bond-mark--couple"));
      }
      setText("brideFull", pickCouple("brideFull"));
      setText("brideQual", CFG.couple.brideQual ? ", " + CFG.couple.brideQual : "");
      setText("brideParentsLine", copy.brideParentsPrefix + " " + pick(CFG.parents.bride));

      // Verse block
      setText("verseTitle", copy.verseTitle);
      const verseEl = document.getElementById("verseLines");
      if (verseEl) {
        verseEl.innerHTML = "";
        (copy.verseLines || []).forEach(function (line) {
          const p = document.createElement("p");
          p.textContent = line;
          verseEl.appendChild(p);
        });
      }
      setText("verseQuote", copy.verseQuote);

      // Story section
      renderMonogram("storyMonogram");
      setText("storyEyebrow", copy.storyEyebrow);
      setText("storyTitle", copy.storyTitle);
      const storyParasEl = document.getElementById("storyParagraphs");
      if (storyParasEl) {
        storyParasEl.innerHTML = "";
        (copy.storyParagraphs || []).forEach(function (para) {
          const p = document.createElement("p");
          p.textContent = formatTemplate(para, coupleVars);
          storyParasEl.appendChild(p);
        });
      }
      setText("storyQuote", copy.storyQuote);

      // Countdown labels
      setText("countdownEyebrow", copy.countdownEyebrow);
      setText("countdownTitle", copy.countdownTitle);
      setText("cdDaysLabel", copy.countdownLabels.days);
      setText("cdHoursLabel", copy.countdownLabels.hours);
      setText("cdMinutesLabel", copy.countdownLabels.minutes);
      setText("cdSecondsLabel", copy.countdownLabels.seconds);
      setText("countdownQuote", copy.countdownQuote);
      updateCountdown();

      // Details & Optional Ceremony block
      setText("detailsEyebrow", copy.detailsEyebrow);
      setText("detailsTitle", copy.detailsTitle);
      renderCeremony();
      setText("detailDateLabel", copy.detailsDateLabel);
      setText("detailDateValue", pick(CFG.event.dateDisplay));
      setText("detailTimeLabel", copy.detailsTimeLabel);
      setText("detailTimeValue", pick(CFG.event.timeDisplay));
      setText("detailVenueLabel", copy.detailsVenueLabel);
      setText("detailVenueValue", pick(CFG.venue.name) + ", " + pick(CFG.venue.cityShort));

      const directionsUrl = buildDirectionsUrl();
      const detailsDirBtn = document.getElementById("detailsDirectionsBtn");
      if (detailsDirBtn) detailsDirBtn.href = directionsUrl;
      setText("detailsDirectionsLabel", copy.directionsBtn);

      // Timeline
      setText("timelineEyebrow", copy.timelineEyebrow);
      setText("timelineTitle", copy.timelineTitle);
      setText("timelineQuote", copy.timelineQuote);
      renderTimeline(coupleVars);

      // Venue & Map
      setText("venueEyebrow", copy.venueEyebrow);
      setText("venueTitle", copy.venueTitle);
      setText("venueName", pick(CFG.venue.name));
      const addrEl = document.getElementById("venueAddress");
      if (addrEl) {
        addrEl.innerHTML = "";
        const l1 = document.createElement("span");
        l1.textContent = pick(CFG.venue.addressLine1);
        const l2 = document.createElement("span");
        l2.textContent = pick(CFG.venue.cityLine);
        addrEl.appendChild(l1);
        addrEl.appendChild(document.createElement("br"));
        addrEl.appendChild(l2);
      }
      setText("venueNote", copy.venueNote);
      setText("openInMapsLabel", copy.openInMapsBtn);
      const venueMapsBtn = document.getElementById("venueMapsBtn");
      if (venueMapsBtn) venueMapsBtn.href = directionsUrl;

      setText("mapFallbackText", copy.mapFallbackText);
      const fbBtn = document.getElementById("venueMapFallbackBtn");
      if (fbBtn) {
        fbBtn.href = directionsUrl;
        fbBtn.textContent = copy.openInMapsBtn;
      }

      // Pull quote
      setText("pullQuoteText", copy.pullQuote);
      setText("pullQuoteAttr", "— " + copy.pullQuoteAttribution);

      // Actions (Get Directions & Share)
      setText("actionsEyebrow", copy.actionsEyebrow);
      setText("actionsTitle", copy.actionsTitle);
      setText("actionsDirectionsLabel", copy.directionsBtn);
      setText("shareLabel", copy.shareBtn);
      const actionsDirBtn = document.getElementById("actionsDirectionsBtn");
      if (actionsDirBtn) actionsDirBtn.href = directionsUrl;

      // Footer
      renderMonogram("footerMonogramText");
      setText("footerEasterHint", copy.footerEasterHint);
      setText("footerHashtag", CFG.couple.hashtag);
      setText("complimentsHeading", copy.complimentsHeading);
      const compList = document.getElementById("complimentsList");
      if (compList) {
        compList.innerHTML = "";
        (CFG.compliments || []).forEach(function (line) {
          const li = document.createElement("li");
          li.textContent = pick(line);
          compList.appendChild(li);
        });
      }
      setText("footerClosing", copy.footerClosing);
    }

    updateMusicAriaLabel();

    if (window.InviteFX) {
      window.InviteFX.refreshObservers();
    }
  }

  function renderCeremony() {
    const wrap = document.getElementById("ceremonyContainer");
    if (!wrap) return;
    if (!CFG.ceremony || !CFG.ceremony.enabled) {
      wrap.hidden = true;
      wrap.innerHTML = "";
      return;
    }

    wrap.hidden = false;
    wrap.innerHTML = "";

    const card = document.createElement("article");
    card.className = "ceremony-card";

    const title = document.createElement("h3");
    title.className = "ceremony-card__title";
    title.textContent = pick(CFG.ceremony.title);

    const meta = document.createElement("p");
    meta.className = "ceremony-card__meta";
    meta.textContent =
      pick(CFG.ceremony.dateDisplay) +
      "  •  " +
      pick(CFG.ceremony.timeDisplay) +
      "  •  " +
      pick(CFG.ceremony.venueName);

    const note = document.createElement("p");
    note.className = "ceremony-card__note";
    note.textContent = pick(CFG.ceremony.note);

    card.appendChild(title);
    card.appendChild(meta);
    card.appendChild(note);
    wrap.appendChild(card);
  }

  function renderTimeline(coupleVars) {
    const list = document.getElementById("timelineList");
    if (!list) return;
    list.innerHTML = "";

    (CFG.timeline || []).forEach(function (item, idx) {
      const li = document.createElement("li");
      li.className = "timeline-item";
      li.style.transitionDelay = Math.min(idx * 85, 360) + "ms";

      const dot = document.createElement("span");
      dot.className = "timeline-dot";
      dot.setAttribute("aria-hidden", "true");

      const content = document.createElement("div");
      content.className = "timeline-card";

      const time = document.createElement("p");
      time.className = "timeline-time";
      time.textContent = pick(item.time);

      const title = document.createElement("h3");
      title.className = "timeline-title";
      title.textContent = pick(item.title);

      const detail = document.createElement("p");
      detail.className = "timeline-detail";
      detail.textContent = formatTemplate(pick(item.detail), coupleVars || {});

      content.appendChild(time);
      content.appendChild(title);
      content.appendChild(detail);

      li.appendChild(dot);
      li.appendChild(content);
      list.appendChild(li);
    });
  }

  /* ------------------------------------------------------------------------
   * Countdown
   * ---------------------------------------------------------------------- */
  function pad2(n) {
    return String(Math.max(0, n)).padStart(2, "0");
  }

  function updateCountdown() {
    const copy = CFG.copy[state.lang] || CFG.copy.en;
    const grid = document.getElementById("countdownGrid");
    const statusEl = document.getElementById("countdownStatus");
    if (!grid || !statusEl) return;

    const now = Date.now();
    const rawStart = (CFG.event.startIso || "").trim();
    const isDateOnly = /^\d{4}-\d{2}-\d{2}$/.test(rawStart);
    const startMs = rawStart
      ? Date.parse(isDateOnly ? rawStart + "T00:00:00+05:30" : rawStart)
      : NaN;
    const endMs = CFG.event.endIso ? Date.parse(CFG.event.endIso) : NaN;

    if (Number.isNaN(startMs)) {
      grid.hidden = false;
      statusEl.hidden = true;
      setText("cdDays", "$DD");
      setText("cdHours", "$HH");
      setText("cdMinutes", "$MM");
      setText("cdSeconds", "$SS");
      return;
    }

    if (isDateOnly) {
      grid.hidden = false;
      statusEl.hidden = true;
      const diffDays = Math.max(0, Math.ceil((startMs - now) / 86400000));
      setText("cdDays", pad2(diffDays));
      setText("cdHours", "$HH");
      setText("cdMinutes", "$MM");
      setText("cdSeconds", "$SS");
      return;
    }

    if (now < startMs) {
      grid.hidden = false;
      statusEl.hidden = true;
      const diff = Math.max(0, startMs - now);
      const totalSec = Math.floor(diff / 1000);
      const days = Math.floor(totalSec / 86400);
      const hours = Math.floor((totalSec % 86400) / 3600);
      const minutes = Math.floor((totalSec % 3600) / 60);
      const seconds = totalSec % 60;

      setText("cdDays", pad2(days));
      setText("cdHours", pad2(hours));
      setText("cdMinutes", pad2(minutes));
      setText("cdSeconds", pad2(seconds));
    } else if (!Number.isNaN(endMs) && now <= endMs) {
      grid.hidden = true;
      statusEl.hidden = false;
      setText("countdownStatusTitle", copy.countdownLiveTitle);
      setText("countdownStatusSubtitle", copy.countdownLiveSubtitle);
    } else {
      grid.hidden = true;
      statusEl.hidden = false;
      setText("countdownStatusTitle", copy.countdownPastTitle);
      setText("countdownStatusSubtitle", copy.countdownPastSubtitle);
    }
  }

  /* ------------------------------------------------------------------------
   * Venue Map Initialization
   * ---------------------------------------------------------------------- */
  function initMap() {
    const iframe = document.getElementById("venueMapIframe");
    const fallback = document.getElementById("venueMapFallback");
    if (!iframe || !fallback) return;

    const embedUrl = buildMapEmbedUrl();
    if (!embedUrl || navigator.onLine === false) {
      iframe.hidden = true;
      fallback.hidden = false;
      return;
    }

    iframe.src = embedUrl;
    iframe.addEventListener("error", function () {
      iframe.hidden = true;
      fallback.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
   * Share Invitation
   * ---------------------------------------------------------------------- */
  function showToast(msg) {
    const el = document.getElementById("shareToast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.setTimeout(function () {
      el.classList.remove("is-visible");
    }, 2800);
  }

  function shareInvitation() {
    vibrateSoft(12);
    const copy = CFG.copy[state.lang] || CFG.copy.en;
    const vars = {
      groom: pickCouple("groomFirst"),
      bride: pickCouple("brideFirst"),
      event: pick(CFG.event.name),
      date: pick(CFG.event.dateDisplay),
      venue: pick(CFG.venue.name),
      city: pick(CFG.venue.cityShort),
    };

    const shareUrl = new URL(buildPageUrl("index.html"), window.location.href).href;
    const shareData = {
      title: formatTemplate(copy.shareTitle, vars),
      text: formatTemplate(copy.shareText, vars),
      url: shareUrl,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(function () {
        // User cancelled share sheet
      });
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(function () {
          showToast(copy.shareCopied);
        })
        .catch(function () {
          fallbackCopy(shareUrl, copy.shareCopied);
        });
    } else {
      fallbackCopy(shareUrl, copy.shareCopied);
    }
  }

  function fallbackCopy(text, toastMsg) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      showToast(toastMsg);
    } catch (_) {
      // Ignore copy failure
    }
    input.remove();
  }

  /* ------------------------------------------------------------------------
   * Optional Background Music (Auto-hides if file is absent)
   * ---------------------------------------------------------------------- */
  function updateMusicAriaLabel() {
    const btn = document.getElementById("musicToggle");
    if (!btn) return;
    const copy = CFG.copy[state.lang] || CFG.copy.en;
    const isPlaying = state.audio && !state.audio.paused && !state.audioMuted;
    btn.setAttribute("aria-pressed", isPlaying ? "true" : "false");
    btn.setAttribute("aria-label", isPlaying ? copy.musicMuteLabel : copy.musicPlayLabel);
    btn.classList.toggle("is-playing", Boolean(isPlaying));
  }

  function initAudio() {
    const btn = document.getElementById("musicToggle");
    if (!btn || !CFG.music || !CFG.music.src) return;

    const audio = new Audio();
    audio.loop = true;
    audio.preload = "metadata";

    audio.addEventListener("canplaythrough", function () {
      state.audio = audio;
      state.audioAvailable = true;
      btn.hidden = false;
      updateMusicAriaLabel();

      if (state.page === "invitation" && safeStorageGet(window.sessionStorage, SESSION_AUTOPLAY_KEY) === "1") {
        safeStorageSet(window.sessionStorage, SESSION_AUTOPLAY_KEY, "0");
        tryStartMusic();
      }
    });

    audio.addEventListener("error", function () {
      state.audioAvailable = false;
      btn.hidden = true;
    });

    audio.src = CFG.music.src;
  }

  function tryStartMusic() {
    if (!state.audioAvailable || !state.audio || state.audioMuted) return;
    state.audio
      .play()
      .then(updateMusicAriaLabel)
      .catch(function () {});
  }

  function toggleMusic() {
    if (!state.audioAvailable || !state.audio) return;
    vibrateSoft(10);
    if (state.audio.paused) {
      state.audioMuted = false;
      safeStorageSet(window.localStorage, STORAGE_MUTE_KEY, "false");
      state.audio
        .play()
        .then(updateMusicAriaLabel)
        .catch(function () {});
    } else {
      state.audio.pause();
      state.audioMuted = true;
      safeStorageSet(window.localStorage, STORAGE_MUTE_KEY, "true");
      updateMusicAriaLabel();
    }
  }

  /* ------------------------------------------------------------------------
   * Loader & Cover -> New Webpage Navigation
   * ---------------------------------------------------------------------- */
  function hideLoader() {
    const loader = document.getElementById("loader");
    if (!loader || loader.classList.contains("is-hidden")) return;
    loader.classList.add("is-hidden");
    loader.setAttribute("aria-hidden", "true");
    window.setTimeout(function () {
      loader.style.display = "none";
    }, 520);
  }

  function initLoader() {
    const loader = document.getElementById("loader");
    if (!loader) return;
    const skipBtn = document.getElementById("skipLoaderBtn");
    if (skipBtn) {
      skipBtn.addEventListener("click", hideLoader);
    }
    const reduced = window.InviteFX && window.InviteFX.isReducedMotion();
    window.setTimeout(hideLoader, reduced ? 260 : 1150);
  }

  function openInvitation(e) {
    if (e && (e.ctrlKey || e.metaKey || e.shiftKey || e.button === 1)) {
      return;
    }
    if (e) e.preventDefault();
    if (state.isNavigating) return;
    state.isNavigating = true;

    vibrateSoft(14);
    if (!state.audioMuted) {
      safeStorageSet(window.sessionStorage, SESSION_AUTOPLAY_KEY, "1");
    }

    const targetUrl = buildPageUrl("invitation.html");
    if (window.InviteFX) {
      window.InviteFX.openCurtains(function () {
        window.location.href = targetUrl;
      });
    } else {
      window.location.href = targetUrl;
    }
  }

  /* ------------------------------------------------------------------------
   * Event Listeners & Boot
   * ---------------------------------------------------------------------- */
  function bindEvents() {
    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        vibrateSoft(10);
        state.lang = state.lang === "en" ? "ta" : "en";
        safeStorageSet(window.localStorage, STORAGE_LANG_KEY, state.lang);
        renderCopyAndContent();
      });
    }

    const themeBtn = document.getElementById("themeToggleBtn");
    const themeMenu = document.getElementById("themeMenu");
    if (themeBtn && themeMenu) {
      themeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        const willOpen = themeMenu.hidden;
        themeMenu.hidden = !willOpen;
        themeBtn.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!themeMenu.hidden && !e.target.closest("#themePicker")) {
          closeThemeMenu();
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && !themeMenu.hidden) {
          closeThemeMenu();
          themeBtn.focus();
        }
      });
    }

    const openBtn = document.getElementById("openInviteBtn");
    if (openBtn) {
      openBtn.addEventListener("click", openInvitation);
    }

    const musicBtn = document.getElementById("musicToggle");
    if (musicBtn) {
      musicBtn.addEventListener("click", toggleMusic);
    }

    const shareBtn = document.getElementById("shareBtn");
    if (shareBtn) shareBtn.addEventListener("click", shareInvitation);

    // 5-Tap Monogram Easter Egg
    const easterBtn = document.getElementById("easterMonogramBtn");
    if (easterBtn) {
      easterBtn.addEventListener("click", function () {
        state.easterTaps += 1;
        window.clearTimeout(state.easterTimer);
        state.easterTimer = window.setTimeout(function () {
          state.easterTaps = 0;
        }, 2400);

        if (state.easterTaps >= 5) {
          state.easterTaps = 0;
          vibrateSoft(25);
          const rect = easterBtn.getBoundingClientRect();
          if (window.InviteFX) {
            window.InviteFX.burstPetals(rect.left + rect.width / 2, rect.top + rect.height / 2, 46);
          }
        }
      });
    }
  }

  function boot() {
    parseParams();
    applyThemeTokens(state.themeId);
    applyMeta();
    logDummyChecklist();

    if (window.InviteFX) {
      window.InviteFX.init();
    }

    renderCopyAndContent();

    if (state.page === "cover") {
      initLoader();
    } else {
      initMap();
      state.countdownTimer = window.setInterval(updateCountdown, 1000);
    }

    initAudio();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
