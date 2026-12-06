/**
 * ============================================================================
 * VISUAL EFFECTS ENGINE (js/fx.js)
 * ============================================================================
 * Handles ambient drifting petals, scroll progress bar, parallax layers,
 * IntersectionObserver reveals, scroll-drawn timeline line, magnetic hover,
 * tap ripples, curtain reveal, and petal confetti bursts.
 * Strictly respects `prefers-reduced-motion: reduce`.
 */
(function () {
  "use strict";

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

  let prefersReduced = motionQuery.matches;
  let particles = [];
  let confettiParticles = [];
  let rafId = null;
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let revealObserver = null;

  function syncMotionAttribute() {
    prefersReduced = motionQuery.matches;
    document.documentElement.setAttribute("data-motion", prefersReduced ? "reduced" : "full");
    if (prefersReduced) {
      stopAmbientLoop();
      clearCanvas();
      revealAllImmediately();
    } else {
      initPetals();
      startAmbientLoop();
    }
  }

  /* ------------------------------------------------------------------------
   * Ambient Petals & Confetti Canvas
   * ---------------------------------------------------------------------- */
  const PETAL_COLORS = [
    "rgba(231, 202, 126, 0.55)", // Antique gold
    "rgba(217, 107, 39, 0.42)",  // Saffron marigold
    "rgba(251, 246, 236, 0.52)", // Jasmine ivory
    "rgba(182, 72, 92, 0.36)",   // Rose maroon
  ];

  function createPetal(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 40,
      size: 5 + Math.random() * 7,
      vy: 0.35 + Math.random() * 0.55,
      vx: (Math.random() - 0.5) * 0.35,
      swayPhase: Math.random() * Math.PI * 2,
      swaySpeed: 0.01 + Math.random() * 0.015,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
    };
  }

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }

  function initPetals() {
    if (!canvas || prefersReduced) return;
    resizeCanvas();
    const targetCount = width < 640 ? 12 : 24;
    particles = [];
    for (let i = 0; i < targetCount; i++) {
      particles.push(createPetal(true));
    }
  }

  function clearCanvas() {
    if (ctx && canvas) {
      ctx.clearRect(0, 0, width, height);
    }
  }

  function drawPetalShape(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -p.size);
    ctx.bezierCurveTo(p.size * 0.75, -p.size * 0.4, p.size * 0.65, p.size * 0.7, 0, p.size);
    ctx.bezierCurveTo(-p.size * 0.65, p.size * 0.7, -p.size * 0.75, -p.size * 0.4, 0, -p.size);
    ctx.fill();
    ctx.restore();
  }

  function tickCanvas() {
    if (prefersReduced || document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

    // Gentle ambient drifting petals
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.swayPhase += p.swaySpeed;
      p.x += p.vx + Math.sin(p.swayPhase) * 0.35;
      p.y += p.vy;
      p.rot += p.vRot;

      if (p.y > height + 24 || p.x < -30 || p.x > width + 30) {
        particles[i] = createPetal(false);
      }
      drawPetalShape(p);
    }

    // Active confetti bursts (RSVP & Easter egg)
    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const c = confettiParticles[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vy += 0.14; // gravity
      c.vx *= 0.99;
      c.rot += c.vRot;
      c.life -= 1;

      if (c.life <= 0 || c.y > height + 40) {
        confettiParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, c.life / 40));
      drawPetalShape(c);
      ctx.restore();
    }

    rafId = window.requestAnimationFrame(tickCanvas);
  }

  function startAmbientLoop() {
    if (prefersReduced || document.hidden || rafId !== null || !ctx) return;
    rafId = window.requestAnimationFrame(tickCanvas);
  }

  function stopAmbientLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  function spawnBurst(originX, originY, count) {
    if (prefersReduced || !ctx) return;
    const x = originX !== undefined ? originX : width * 0.5;
    const y = originY !== undefined ? originY : height * 0.45;
    const total = Math.min(count || 36, width < 640 ? 28 : 48);

    for (let i = 0; i < total; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.4 + Math.random() * 5.2;
      confettiParticles.push({
        x,
        y,
        size: 6 + Math.random() * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.16,
        color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        life: 90 + Math.random() * 50,
      });
    }
    startAmbientLoop();
  }

  /* ------------------------------------------------------------------------
   * Scroll Storytelling: Progress Bar, Parallax, Timeline Draw & Reveals
   * ---------------------------------------------------------------------- */
  let scrollTicking = false;

  function updateScrollEffects() {
    scrollTicking = false;

    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.max(0, Math.min(1, scrollTop / docHeight)) : 0;

    const bar = document.getElementById("scrollProgressBar");
    if (bar) {
      bar.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }

    if (!prefersReduced) {
      // Subtle parallax layers
      const parallaxNodes = document.querySelectorAll("[data-parallax]");
      for (let i = 0; i < parallaxNodes.length; i++) {
        const el = parallaxNodes[i];
        const factor = parseFloat(el.getAttribute("data-parallax")) || 0.12;
        const rect = el.getBoundingClientRect();
        const offset = (rect.top - window.innerHeight * 0.5) * factor;
        el.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      }
    }

    // Timeline vertical line draw progress
    const track = document.getElementById("timelineTrack");
    const lineFill = document.getElementById("timelineLineFill");
    if (track && lineFill) {
      if (prefersReduced) {
        lineFill.style.transform = "scaleY(1)";
      } else {
        const rect = track.getBoundingClientRect();
        const viewportH = window.innerHeight;
        const raw = (viewportH * 0.72 - rect.top) / Math.max(1, rect.height);
        const clamped = Math.max(0, Math.min(1, raw));
        lineFill.style.transform = "scaleY(" + clamped.toFixed(4) + ")";
      }
    }
  }

  function onScroll() {
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(updateScrollEffects);
    }
  }

  function revealAllImmediately() {
    const nodes = document.querySelectorAll(".reveal, .timeline-item");
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].classList.add("is-visible");
    }
  }

  function initRevealObserver() {
    const targets = document.querySelectorAll(".reveal, .timeline-item");
    if (prefersReduced || !("IntersectionObserver" in window)) {
      revealAllImmediately();
      return;
    }

    if (revealObserver) {
      revealObserver.disconnect();
    }

    revealObserver = new IntersectionObserver(
      function (entries) {
        for (let i = 0; i < entries.length; i++) {
          if (entries[i].isIntersecting) {
            entries[i].target.classList.add("is-visible");
            revealObserver.unobserve(entries[i].target);
          }
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" }
    );

    for (let i = 0; i < targets.length; i++) {
      revealObserver.observe(targets[i]);
    }
  }

  /* ------------------------------------------------------------------------
   * Micro-interactions: Magnetic Hover & Tap Ripple
   * ---------------------------------------------------------------------- */
  function initMicroInteractions() {
    if (!touchQuery.matches && !prefersReduced) {
      const magnetics = document.querySelectorAll(".magnetic");
      for (let i = 0; i < magnetics.length; i++) {
        const btn = magnetics[i];
        if (btn.dataset.magneticBound) continue;
        btn.dataset.magneticBound = "1";

        btn.addEventListener("mousemove", function (e) {
          if (prefersReduced) return;
          const rect = btn.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
          btn.style.transform = "translate3d(" + dx.toFixed(1) + "px, " + dy.toFixed(1) + "px, 0)";
        });

        btn.addEventListener("mouseleave", function () {
          btn.style.transform = "";
        });
      }
    }

    // Tap ripple on buttons
    document.addEventListener("pointerdown", function (e) {
      if (prefersReduced) return;
      const target = e.target.closest(".btn-primary, .btn-secondary, .btn-outline, .rsvp-chip");
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.className = "tap-ripple";
      ripple.style.left = e.clientX - rect.left + "px";
      ripple.style.top = e.clientY - rect.top + "px";
      target.appendChild(ripple);
      window.setTimeout(function () {
        ripple.remove();
      }, 600);
    });
  }

  /* ------------------------------------------------------------------------
   * Curtain Open Reveal
   * ---------------------------------------------------------------------- */
  function openCurtains(callback) {
    const cover = document.getElementById("coverGate");
    if (!cover) {
      if (callback) callback();
      return;
    }

    cover.classList.add("is-opening");
    const delay = prefersReduced ? 120 : 880;
    window.setTimeout(function () {
      cover.classList.add("is-opened");
      if (callback) callback();
      updateScrollEffects();
    }, delay);
  }

  /* ------------------------------------------------------------------------
   * Public API
   * ---------------------------------------------------------------------- */
  function initFX() {
    canvas = document.getElementById("petalCanvas");
    if (canvas) {
      ctx = canvas.getContext("2d");
      resizeCanvas();
    }

    syncMotionAttribute();
    initRevealObserver();
    initMicroInteractions();
    updateScrollEffects();

    window.addEventListener("resize", function () {
      resizeCanvas();
      if (!prefersReduced) {
        initPetals();
      }
      updateScrollEffects();
    });

    window.addEventListener("scroll", onScroll, { passive: true });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAmbientLoop();
      } else if (!prefersReduced) {
        startAmbientLoop();
      }
    });

    if (typeof motionQuery.addEventListener === "function") {
      motionQuery.addEventListener("change", syncMotionAttribute);
    }
  }

  window.InviteFX = {
    init: initFX,
    refreshObservers: initRevealObserver,
    openCurtains: openCurtains,
    burstPetals: spawnBurst,
    isReducedMotion: function () {
      return prefersReduced;
    },
  };
})();
