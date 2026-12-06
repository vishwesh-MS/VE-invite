/**
 * ============================================================================
 * INVITATION APPLICATION CONTROLLER (js/app.js)
 * ============================================================================
 * Renders the entire invitation from `window.INVITE`, manages personalization,
 * EN/TA language switching, live IST countdown, optional Muhurtham block,
 * Google Maps integration, gallery carousel & accessible lightbox, WhatsApp
 * RSVP + thank-you popup, client-side .ics generator, Web Share, audio toggle,
 * and 5-tap monogram Easter egg.
 */
(function () {
  "use strict";

  const CFG = window.INVITE;
  if (!CFG) return;

  const STORAGE_LANG_KEY = "ve_invite_lang";
  const STORAGE_MUTE_KEY = "ve_invite_muted";

  const state = {
    lang: "en",
    guestName: "",
    isOpened: false,
    activeSlide: 0,
    lightboxIndex: 0,
    lastFocused: null,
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
  function safeStorageGet(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function safeStorageSet(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (_) {
      // Ignore storage failures in private browsing
    }
  }

  function sanitizeGuestName(raw) {
    if (!raw) return "";
    // Remove control chars & angle brackets, collapse whitespace, cap at 40 chars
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

    state.guestName = sanitizeGuestName(toParam);

    if (langParam === "en" || langParam === "ta") {
      state.lang = langParam;
      safeStorageSet(STORAGE_LANG_KEY, langParam);
    } else {
      const saved = safeStorageGet(STORAGE_LANG_KEY);
      if (saved === "en" || saved === "ta") {
        state.lang = saved;
      }
    }

    state.audioMuted = safeStorageGet(STORAGE_MUTE_KEY) === "true";
  }

  function pick(obj, fallback) {
    if (obj && typeof obj === "object" && (obj.en !== undefined || obj.ta !== undefined)) {
      return obj[state.lang] !== undefined ? obj[state.lang] : obj.en;
    }
    return obj !== undefined ? obj : fallback;
  }

  function formatTemplate(str, vars) {
    return String(str || "").replace(/\{(\w+)\}/g, function (_, key) {
      return vars[key] !== undefined ? vars[key] : "";
    });
  }

  function buildDirectionsUrl() {
    const lat = Number(CFG.venue.lat);
    const lng = Number(CFG.venue.lng);
    return "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(lat + "," + lng);
  }

  function buildMapEmbedUrl() {
    const lat = Number(CFG.venue.lat);
    const lng = Number(CFG.venue.lng);
    const zoom = Number(CFG.venue.mapZoom) || 15;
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

  /* ------------------------------------------------------------------------
   * Theme Tokens -> CSS Custom Properties & Meta Tags
   * ---------------------------------------------------------------------- */
  function applyThemeTokens() {
    const root = document.documentElement;
    const t = CFG.theme || {};
    const c = t.colors || {};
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
    if (m.themeColor) {
      const tc = document.querySelector('meta[name="theme-color"]');
      if (tc) tc.setAttribute("content", m.themeColor);
    }
  }

  function logDummyChecklist() {
    if (Array.isArray(CFG.dummyFields) && CFG.dummyFields.length > 0) {
      const rows = CFG.dummyFields.map(function (path, idx) {
        return { item: idx + 1, configPath: path, status: "Stand-in (replace before publishing)" };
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

    // Language toggle button
    setText("langToggleLabel", copy.langLabel);
    const langBtn = document.getElementById("langToggle");
    if (langBtn) langBtn.setAttribute("aria-label", copy.langAria);

    // Loader
    setText("loaderMonogram", CFG.couple.monogram);
    setText("loaderText", copy.loaderText);
    setText("skipLoaderBtn", copy.skipLoader);

    // Cover
    setText("coverEyebrow", copy.coverEyebrow);
    const greetingText = state.guestName
      ? formatTemplate(copy.coverGreetingNamed, { guest: state.guestName })
      : copy.coverGreetingGeneric;
    setText("coverGreeting", greetingText);
    setText("coverInviteLine", copy.coverInviteLine + " " + pick(CFG.event.name));
    setText("coverGroom", CFG.couple.groomFirst);
    setText("coverWeds", copy.wedsWord);
    setText("coverBride", CFG.couple.brideFirst);
    setText("coverMeta", pick(CFG.event.dateDisplay) + "  •  " + pick(CFG.venue.cityShort));
    setText("openInviteLabel", copy.openInviteBtn);
    setText("openInviteSub", copy.openInviteSub);

    // Blessing & Parents
    setText("blessingQuote", copy.blessingQuote);
    setText("blessingPrefix", copy.blessingPrefix);
    setText("groomParents", pick(CFG.parents.groom));
    setText("groomParentsRole", copy.parentsGroomRole + " " + CFG.couple.groomFirst);
    setText("parentsAnd", copy.andConnector);
    setText("brideParents", pick(CFG.parents.bride));
    setText("brideParentsRole", copy.parentsBrideRole + " " + CFG.couple.brideFirst);
    setText("inviteSentence", copy.inviteSentence);
    setText("groomFull", CFG.couple.groomFull);
    setText("coupleMark", CFG.couple.monogramMark || "&");
    setText("brideFull", CFG.couple.brideFull);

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
    setText("storyMonogram", CFG.couple.monogram);
    setText("storyEyebrow", copy.storyEyebrow);
    setText("storyTitle", copy.storyTitle);
    const storyParasEl = document.getElementById("storyParagraphs");
    if (storyParasEl) {
      storyParasEl.innerHTML = "";
      (copy.storyParagraphs || []).forEach(function (para) {
        const p = document.createElement("p");
        p.textContent = para;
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
    setText("detailDressLabel", copy.detailsDressLabel);
    setText("detailDressValue", pick(CFG.event.dressCode));

    const directionsUrl = buildDirectionsUrl();
    const detailsDirBtn = document.getElementById("detailsDirectionsBtn");
    if (detailsDirBtn) detailsDirBtn.href = directionsUrl;
    setText("detailsDirectionsLabel", copy.directionsBtn);

    // Timeline
    setText("timelineEyebrow", copy.timelineEyebrow);
    setText("timelineTitle", copy.timelineTitle);
    setText("timelineQuote", copy.timelineQuote);
    renderTimeline();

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

    // Gallery
    setText("galleryEyebrow", copy.galleryEyebrow);
    setText("galleryTitle", copy.galleryTitle);
    setText("galleryQuote", copy.galleryQuote);
    const prevBtn = document.getElementById("galleryPrevBtn");
    const nextBtn = document.getElementById("galleryNextBtn");
    const lbPrevBtn = document.getElementById("lightboxPrevBtn");
    const lbNextBtn = document.getElementById("lightboxNextBtn");
    const lbCloseBtn = document.getElementById("lightboxCloseBtn");
    if (prevBtn) prevBtn.setAttribute("aria-label", copy.galleryPrev);
    if (nextBtn) nextBtn.setAttribute("aria-label", copy.galleryNext);
    if (lbPrevBtn) lbPrevBtn.setAttribute("aria-label", copy.galleryPrev);
    if (lbNextBtn) lbNextBtn.setAttribute("aria-label", copy.galleryNext);
    if (lbCloseBtn) lbCloseBtn.setAttribute("aria-label", copy.galleryClose);
    renderGallery();

    // Pull quote
    setText("pullQuoteText", copy.pullQuote);
    setText("pullQuoteAttr", "— " + copy.pullQuoteAttribution);

    // RSVP
    setText("rsvpEyebrow", copy.rsvpEyebrow);
    setText("rsvpTitle", copy.rsvpTitle);
    setText("rsvpDeadline", copy.rsvpDeadlinePrefix + " " + pick(CFG.rsvp.deadlineDisplay));
    setText("rsvpPrompt", copy.rsvpPrompt);
    setText("rsvpYesLabel", copy.rsvpChips.yes);
    setText("rsvpMaybeLabel", copy.rsvpChips.maybe);
    setText("rsvpNoLabel", copy.rsvpChips.no);
    setText("saveDateLabel", copy.saveDateBtn);
    setText("shareLabel", copy.shareBtn);
    setText("rsvpDirectionsLabel", copy.directionsBtn);
    const rsvpDirBtn = document.getElementById("rsvpDirectionsBtn");
    if (rsvpDirBtn) rsvpDirBtn.href = directionsUrl;

    // Footer
    setText("footerMonogramText", CFG.couple.monogram);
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
    setText("thankYouDoneBtn", copy.modalClose);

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

  function renderTimeline() {
    const list = document.getElementById("timelineList");
    if (!list) return;
    list.innerHTML = "";

    (CFG.timeline || []).forEach(function (item, idx) {
      const li = document.createElement("li");
      li.className = "timeline-item";
      li.style.transitionDelay = Math.min(idx * 70, 350) + "ms";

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
      detail.textContent = pick(item.detail);

      content.appendChild(time);
      content.appendChild(title);
      content.appendChild(detail);

      li.appendChild(dot);
      li.appendChild(content);
      list.appendChild(li);
    });
  }

  function renderGallery() {
    const track = document.getElementById("galleryTrack");
    const dots = document.getElementById("galleryDots");
    if (!track || !dots) return;

    track.innerHTML = "";
    dots.innerHTML = "";

    (CFG.gallery || []).forEach(function (item, idx) {
      const slide = document.createElement("figure");
      slide.className = "carousel__slide";

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-card";
      btn.setAttribute("aria-label", pick(item.title));
      btn.addEventListener("click", function () {
        openLightbox(idx, btn);
      });

      const img = document.createElement("img");
      img.src = item.src;
      img.alt = pick(item.alt);
      img.loading = "lazy";
      img.width = 640;
      img.height = 480;

      const cap = document.createElement("figcaption");
      cap.className = "gallery-card__caption";

      const h3 = document.createElement("h3");
      h3.textContent = pick(item.title);
      const p = document.createElement("p");
      p.textContent = pick(item.caption);

      cap.appendChild(h3);
      cap.appendChild(p);
      btn.appendChild(img);
      btn.appendChild(cap);
      slide.appendChild(btn);
      track.appendChild(slide);

      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "carousel__dot" + (idx === state.activeSlide ? " is-active" : "");
      dot.setAttribute("role", "tab");
      dot.setAttribute("aria-selected", idx === state.activeSlide ? "true" : "false");
      dot.setAttribute("aria-label", pick(item.title));
      dot.addEventListener("click", function () {
        scrollToSlide(idx);
      });
      dots.appendChild(dot);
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
    const startMs = Date.parse(CFG.event.startIso);
    const endMs = Date.parse(CFG.event.endIso);

    if (Number.isNaN(startMs)) return;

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

    if (navigator.onLine === false) {
      iframe.hidden = true;
      fallback.hidden = false;
      return;
    }

    iframe.src = buildMapEmbedUrl();
    iframe.addEventListener("error", function () {
      iframe.hidden = true;
      fallback.hidden = false;
    });
  }

  /* ------------------------------------------------------------------------
   * Carousel & Lightbox
   * ---------------------------------------------------------------------- */
  function scrollToSlide(index) {
    const track = document.getElementById("galleryTrack");
    if (!track) return;
    const slides = track.querySelectorAll(".carousel__slide");
    if (!slides.length) return;
    const clamped = (index + slides.length) % slides.length;
    state.activeSlide = clamped;
    const target = slides[clamped];
    track.scrollTo({
      left: target.offsetLeft - track.offsetLeft,
      behavior: window.InviteFX && window.InviteFX.isReducedMotion() ? "auto" : "smooth",
    });
    updateCarouselDots();
  }

  function updateCarouselDots() {
    const dots = document.querySelectorAll("#galleryDots .carousel__dot");
    for (let i = 0; i < dots.length; i++) {
      const active = i === state.activeSlide;
      dots[i].classList.toggle("is-active", active);
      dots[i].setAttribute("aria-selected", active ? "true" : "false");
    }
  }

  function initCarouselEvents() {
    const track = document.getElementById("galleryTrack");
    const prevBtn = document.getElementById("galleryPrevBtn");
    const nextBtn = document.getElementById("galleryNextBtn");

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        scrollToSlide(state.activeSlide - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        scrollToSlide(state.activeSlide + 1);
      });
    }
    if (track) {
      let scrollDebounce = null;
      track.addEventListener(
        "scroll",
        function () {
          window.clearTimeout(scrollDebounce);
          scrollDebounce = window.setTimeout(function () {
            const slides = track.querySelectorAll(".carousel__slide");
            let bestIdx = 0;
            let bestDist = Infinity;
            for (let i = 0; i < slides.length; i++) {
              const dist = Math.abs(slides[i].offsetLeft - track.scrollLeft - track.offsetLeft);
              if (dist < bestDist) {
                bestDist = dist;
                bestIdx = i;
              }
            }
            state.activeSlide = bestIdx;
            updateCarouselDots();
          }, 90);
        },
        { passive: true }
      );

      track.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight") {
          e.preventDefault();
          scrollToSlide(state.activeSlide + 1);
        } else if (e.key === "ArrowLeft") {
          e.preventDefault();
          scrollToSlide(state.activeSlide - 1);
        }
      });
    }
  }

  function updateLightboxContent() {
    const items = CFG.gallery || [];
    const item = items[state.lightboxIndex];
    if (!item) return;

    const img = document.getElementById("lightboxImg");
    if (img) {
      img.src = item.src;
      img.alt = pick(item.alt);
    }
    setText("lightboxTitle", pick(item.title));
    setText("lightboxCaption", pick(item.caption));
  }

  function openLightbox(index, triggerEl) {
    const modal = document.getElementById("lightboxModal");
    if (!modal) return;
    state.lastFocused = triggerEl || document.activeElement;
    state.lightboxIndex = index;
    updateLightboxContent();
    modal.hidden = false;
    document.body.classList.add("modal-open");
    const closeBtn = document.getElementById("lightboxCloseBtn");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function stepLightbox(delta) {
    const len = (CFG.gallery || []).length;
    if (!len) return;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxContent();
  }

  /* ------------------------------------------------------------------------
   * RSVP, Thank-You Modal, ICS & Share
   * ---------------------------------------------------------------------- */
  function handleRsvp(choice, buttonEl) {
    const copy = CFG.copy[state.lang] || CFG.copy.en;
    const guest = state.guestName || copy.rsvpDefaultGuest;

    const message = formatTemplate(copy.rsvpMessages[choice], {
      guest: guest,
      groom: CFG.couple.groomFirst,
      bride: CFG.couple.brideFirst,
      event: pick(CFG.event.name),
      date: pick(CFG.event.dateDisplay),
      venue: pick(CFG.venue.name),
    });

    const number = String(CFG.rsvp.whatsappNumber || "").replace(/\D/g, "");
    const waUrl = "https://wa.me/" + number + "?text=" + encodeURIComponent(message);

    vibrateSoft(16);
    window.open(waUrl, "_blank", "noopener,noreferrer");

    openThankYouModal(choice, buttonEl);
  }

  function openThankYouModal(choice, triggerEl) {
    const modal = document.getElementById("thankYouModal");
    if (!modal) return;
    const copy = CFG.copy[state.lang] || CFG.copy.en;
    const guest = state.guestName || copy.rsvpDefaultGuest;

    const titleMap = {
      yes: copy.modalTitleYes,
      maybe: copy.modalTitleMaybe,
      no: copy.modalTitleNo,
    };
    const bodyMap = {
      yes: copy.modalBodyYes,
      maybe: copy.modalBodyMaybe,
      no: copy.modalBodyNo,
    };

    setText("thankYouTitle", titleMap[choice] || copy.modalTitleYes);
    setText("thankYouBody", formatTemplate(bodyMap[choice] || copy.modalBodyYes, { guest: guest }));

    state.lastFocused = triggerEl || document.activeElement;
    modal.hidden = false;
    document.body.classList.add("modal-open");

    if (window.InviteFX) {
      window.InviteFX.burstPetals(window.innerWidth * 0.5, window.innerHeight * 0.42, 40);
    }

    const doneBtn = document.getElementById("thankYouDoneBtn");
    if (doneBtn) doneBtn.focus();
  }

  function closeThankYouModal() {
    const modal = document.getElementById("thankYouModal");
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (state.lastFocused && typeof state.lastFocused.focus === "function") {
      state.lastFocused.focus();
    }
  }

  function toIcsLocalTimestamp(isoString) {
    // Extract local date-time from ISO string like 2027-03-14T18:30:00+05:30 -> 20270314T183000
    const match = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})/.exec(isoString || "");
    if (match) {
      return match[1] + match[2] + match[3] + "T" + match[4] + match[5] + match[6];
    }
    const d = new Date(isoString);
    const yyyy = d.getFullYear();
    const mm = pad2(d.getMonth() + 1);
    const dd = pad2(d.getDate());
    const hh = pad2(d.getHours());
    const mi = pad2(d.getMinutes());
    const ss = pad2(d.getSeconds());
    return "" + yyyy + mm + dd + "T" + hh + mi + ss;
  }

  function toIcsUtcStamp(date) {
    return (
      date.getUTCFullYear() +
      pad2(date.getUTCMonth() + 1) +
      pad2(date.getUTCDate()) +
      "T" +
      pad2(date.getUTCHours()) +
      pad2(date.getUTCMinutes()) +
      pad2(date.getUTCSeconds()) +
      "Z"
    );
  }

  function escapeIcsText(str) {
    return String(str || "")
      .replace(/\\/g, "\\\\")
      .replace(/;/g, "\\;")
      .replace(/,/g, "\\,")
      .replace(/\r?\n/g, "\\n");
  }

  function downloadIcs() {
    vibrateSoft(12);
    const tzid = CFG.event.timezone || "Asia/Kolkata";
    const dtStart = toIcsLocalTimestamp(CFG.event.startIso);
    const dtEnd = toIcsLocalTimestamp(CFG.event.endIso);
    const dtStamp = toIcsUtcStamp(new Date());
    const reminderHours = Number(CFG.rsvp.icsReminderHoursBefore) || 24;

    const summary = escapeIcsText(
      CFG.couple.groomFirst + " & " + CFG.couple.brideFirst + " — " + CFG.event.name.en
    );
    const location = escapeIcsText(
      CFG.venue.name.en + ", " + CFG.venue.addressLine1.en + ", " + CFG.venue.cityLine.en
    );
    const description = escapeIcsText(
      "Celebrating the " +
        CFG.event.name.en +
        " of " +
        CFG.couple.groomFull +
        " & " +
        CFG.couple.brideFull +
        ". Directions: " +
        buildDirectionsUrl()
    );

    const lines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Digital Wedding Invitation//EN",
      "CALSCALE:GREGORIAN",
      "METHOD:PUBLISH",
      "BEGIN:VTIMEZONE",
      "TZID:" + tzid,
      "BEGIN:STANDARD",
      "DTSTART:19700101T000000",
      "TZOFFSETFROM:+0530",
      "TZOFFSETTO:+0530",
      "TZNAME:IST",
      "END:STANDARD",
      "END:VTIMEZONE",
      "BEGIN:VEVENT",
      "UID:wedding-reception-" + dtStart + "@invite.local",
      "DTSTAMP:" + dtStamp,
      "DTSTART;TZID=" + tzid + ":" + dtStart,
      "DTEND;TZID=" + tzid + ":" + dtEnd,
      "SUMMARY:" + summary,
      "LOCATION:" + location,
      "DESCRIPTION:" + description,
      "GEO:" + CFG.venue.lat + ";" + CFG.venue.lng,
      "STATUS:CONFIRMED",
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      "DESCRIPTION:" + summary,
      "TRIGGER:-PT" + reminderHours + "H",
      "END:VALARM",
      "END:VEVENT",
      "END:VCALENDAR",
    ];

    const blob = new Blob([lines.join("\r\n") + "\r\n"], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "wedding-reception.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    window.setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1500);
  }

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
      groom: CFG.couple.groomFirst,
      bride: CFG.couple.brideFirst,
      event: pick(CFG.event.name),
      date: pick(CFG.event.dateDisplay),
      city: pick(CFG.venue.cityShort),
    };

    const shareData = {
      title: formatTemplate(copy.shareTitle, vars),
      text: formatTemplate(copy.shareText, vars),
      url: window.location.href,
    };

    if (navigator.share) {
      navigator.share(shareData).catch(function () {
        // User cancelled share sheet
      });
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(window.location.href)
        .then(function () {
          showToast(copy.shareCopied);
        })
        .catch(function () {
          fallbackCopy(window.location.href, copy.shareCopied);
        });
    } else {
      fallbackCopy(window.location.href, copy.shareCopied);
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

    // Probe file presence silently where possible; toggle remains hidden until loaded.
    const audio = new Audio();
    audio.loop = true;
    audio.preload = "metadata";

    audio.addEventListener("canplaythrough", function () {
      state.audio = audio;
      state.audioAvailable = true;
      btn.hidden = false;
      updateMusicAriaLabel();
    });

    audio.addEventListener("error", function () {
      state.audioAvailable = false;
      btn.hidden = true;
    });

    // Only attempt to load if running over http/https or file
    audio.src = CFG.music.src;
  }

  function tryStartMusic() {
    if (!state.audioAvailable || !state.audio || state.audioMuted) return;
    state.audio
      .play()
      .then(updateMusicAriaLabel)
      .catch(function () {
        // Autoplay blocked or unavailable
      });
  }

  function toggleMusic() {
    if (!state.audioAvailable || !state.audio) return;
    vibrateSoft(10);
    if (state.audio.paused) {
      state.audioMuted = false;
      safeStorageSet(STORAGE_MUTE_KEY, "false");
      state.audio
        .play()
        .then(updateMusicAriaLabel)
        .catch(function () {});
    } else {
      state.audio.pause();
      state.audioMuted = true;
      safeStorageSet(STORAGE_MUTE_KEY, "true");
      updateMusicAriaLabel();
    }
  }

  /* ------------------------------------------------------------------------
   * Loader & Cover Gate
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
    const skipBtn = document.getElementById("skipLoaderBtn");
    if (skipBtn) {
      skipBtn.addEventListener("click", hideLoader);
    }
    const reduced = window.InviteFX && window.InviteFX.isReducedMotion();
    window.setTimeout(hideLoader, reduced ? 280 : 1200);
  }

  function openInvitation() {
    if (state.isOpened) return;
    state.isOpened = true;
    vibrateSoft(14);

    const main = document.getElementById("invitationMain");
    const footer = document.getElementById("footer");
    if (main) main.classList.add("is-unlocked");
    if (footer) footer.classList.add("is-unlocked");

    tryStartMusic();

    if (window.InviteFX) {
      window.InviteFX.openCurtains(function () {
        document.body.classList.add("is-invitation-open");
        const blessing = document.getElementById("blessing");
        if (blessing) {
          blessing.scrollIntoView({
            behavior: window.InviteFX.isReducedMotion() ? "auto" : "smooth",
            block: "start",
          });
        }
        window.InviteFX.refreshObservers();
      });
    } else {
      document.body.classList.add("is-invitation-open");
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
        safeStorageSet(STORAGE_LANG_KEY, state.lang);
        renderCopyAndContent();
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

    // RSVP Chips
    const rsvpChips = document.querySelectorAll("[data-rsvp]");
    for (let i = 0; i < rsvpChips.length; i++) {
      rsvpChips[i].addEventListener("click", function (e) {
        const choice = e.currentTarget.getAttribute("data-rsvp");
        handleRsvp(choice, e.currentTarget);
      });
    }

    const saveDateBtn = document.getElementById("saveDateBtn");
    if (saveDateBtn) saveDateBtn.addEventListener("click", downloadIcs);

    const shareBtn = document.getElementById("shareBtn");
    if (shareBtn) shareBtn.addEventListener("click", shareInvitation);

    // Lightbox controls
    const lbClose = document.getElementById("lightboxCloseBtn");
    const lbPrev = document.getElementById("lightboxPrevBtn");
    const lbNext = document.getElementById("lightboxNextBtn");
    const lbBackdrop = document.querySelector("[data-close-lightbox]");
    if (lbClose) lbClose.addEventListener("click", closeLightbox);
    if (lbPrev) lbPrev.addEventListener("click", function () { stepLightbox(-1); });
    if (lbNext) lbNext.addEventListener("click", function () { stepLightbox(1); });
    if (lbBackdrop) lbBackdrop.addEventListener("click", closeLightbox);

    // Thank-You Modal controls
    const tyClose = document.getElementById("thankYouCloseBtn");
    const tyDone = document.getElementById("thankYouDoneBtn");
    const tyBackdrop = document.querySelector("[data-close-thankyou]");
    if (tyClose) tyClose.addEventListener("click", closeThankYouModal);
    if (tyDone) tyDone.addEventListener("click", closeThankYouModal);
    if (tyBackdrop) tyBackdrop.addEventListener("click", closeThankYouModal);

    // Global keyboard navigation for modals
    document.addEventListener("keydown", function (e) {
      const lb = document.getElementById("lightboxModal");
      const ty = document.getElementById("thankYouModal");

      if (lb && !lb.hidden) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft") stepLightbox(-1);
        else if (e.key === "ArrowRight") stepLightbox(1);
      } else if (ty && !ty.hidden) {
        if (e.key === "Escape") closeThankYouModal();
      }
    });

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

    initCarouselEvents();
  }

  function boot() {
    applyThemeTokens();
    applyMeta();
    parseParams();
    logDummyChecklist();

    if (window.InviteFX) {
      window.InviteFX.init();
    }

    renderCopyAndContent();
    initMap();
    initAudio();
    bindEvents();
    initLoader();

    state.countdownTimer = window.setInterval(updateCountdown, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
