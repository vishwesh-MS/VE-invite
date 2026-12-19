/**
 * ============================================================================
 * VISUAL EFFECTS ENGINE (js/fx.js)
 * ============================================================================
 * Handles ambient drifting petals, desktop pointer flow aura, scroll progress
 * bar, parallax layers, IntersectionObserver staggered slide reveals,
 * scroll-drawn timeline line, magnetic hover, tap ripples, curtain reveal,
 * and petal confetti bursts.
 * Strictly respects `prefers-reduced-motion: reduce`.
 */
(function () {
  "use strict";

  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const touchQuery = window.matchMedia("(hover: none), (pointer: coarse)");

  let prefersReduced = motionQuery.matches;
  let particles = [];
  let confettiParticles = [];
  let pointerParticles = [];
  let rafId = null;
  let pointerRafId = null;
  let canvas = null;
  let ctx = null;
  let width = 0;
  let height = 0;
  let revealObserver = null;
  let lastTrailTime = 0;
  let lastTrailX = -999;
  let lastTrailY = -999;

  const pointerState = {
    active: false,
    targetX: 0,
    targetY: 0,
    currX: 0,
    currY: 0,
  };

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
    "rgba(231, 202, 126, 0.55)",
    "rgba(217, 107, 39, 0.42)",
    "rgba(251, 246, 236, 0.52)",
    "rgba(182, 72, 92, 0.36)",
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

  const SPARKLE_COLORS = [
    "rgba(231, 202, 126, 0.92)",
    "rgba(255, 247, 223, 0.9)",
    "rgba(243, 154, 74, 0.86)",
  ];

  const HEART_COLORS = [
    "rgba(217, 107, 39, 0.78)",
    "rgba(182, 56, 82, 0.78)",
    "rgba(231, 202, 126, 0.84)",
  ];

  const FLOWER_COLORS = [
    "rgba(251, 246, 236, 0.88)",
    "rgba(231, 202, 126, 0.85)",
    "rgba(243, 154, 74, 0.82)",
  ];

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

  function drawHeartShape(p) {
    const s = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, s * 0.35);
    ctx.bezierCurveTo(s * 0.55, -s * 0.35, s * 1.1, s * 0.25, 0, s);
    ctx.bezierCurveTo(-s * 1.1, s * 0.25, -s * 0.55, -s * 0.35, 0, s * 0.35);
    ctx.fill();
    ctx.restore();
  }

  function drawFlowerShape(p) {
    const r = p.size;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    for (let k = 0; k < 5; k++) {
      ctx.rotate((Math.PI * 2) / 5);
      ctx.beginPath();
      ctx.ellipse(0, -r * 0.55, r * 0.34, r * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = "rgba(217, 107, 39, 0.9)";
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.24, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawSparkleShape(p) {
    const r = p.size * (0.7 + 0.3 * Math.sin(p.twinkle));
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * 0.16, -r * 0.16, r, 0);
    ctx.quadraticCurveTo(r * 0.16, r * 0.16, 0, r);
    ctx.quadraticCurveTo(-r * 0.16, r * 0.16, -r, 0);
    ctx.quadraticCurveTo(-r * 0.16, -r * 0.16, 0, -r);
    ctx.fill();
    ctx.restore();
  }

  const BURST_HEART_COLORS = [
    "rgba(222, 64, 96, 0.92)",
    "rgba(244, 134, 158, 0.92)",
    "rgba(231, 202, 126, 0.94)",
    "rgba(217, 107, 39, 0.88)",
  ];

  const BURST_FLOWER_COLORS = [
    "rgba(251, 246, 236, 0.95)",
    "rgba(231, 202, 126, 0.94)",
    "rgba(246, 184, 198, 0.94)",
    "rgba(243, 154, 74, 0.90)",
  ];

  function drawTrailParticle(p) {
    if (p.kind === "heart") drawHeartShape(p);
    else if (p.kind === "flower") drawFlowerShape(p);
    else if (p.kind === "petal") drawPetalShape(p);
    else drawSparkleShape(p);
  }

  function spawnPointerParticle(x, y, boost) {
    if (prefersReduced || !ctx) return;
    if (pointerParticles.length > 95) {
      pointerParticles.splice(0, pointerParticles.length - 95);
    }
    const roll = Math.random();
    const kind = roll < 0.34 ? "flower" : roll < 0.64 ? "heart" : "glitter";
    const colorPool =
      kind === "flower" ? FLOWER_COLORS : kind === "heart" ? HEART_COLORS : SPARKLE_COLORS;

    pointerParticles.push({
      kind: kind,
      x: x + (Math.random() - 0.5) * (boost ? 22 : 10),
      y: y + (Math.random() - 0.5) * (boost ? 14 : 8),
      size: kind === "glitter" ? 3.5 + Math.random() * 4.5 : 4.5 + Math.random() * 4.2,
      vx: (Math.random() - 0.5) * (boost ? 1.8 : 0.9),
      vy: 0.75 + Math.random() * (boost ? 1.6 : 1.1),
      sway: Math.random() * Math.PI * 2,
      swaySpeed: 0.05 + Math.random() * 0.05,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.07,
      twinkle: Math.random() * Math.PI * 2,
      color: colorPool[Math.floor(Math.random() * colorPool.length)],
      life: 54 + Math.random() * 34,
      maxLife: 88,
    });
    startAmbientLoop();
  }

  function tickCanvas() {
    if (prefersReduced || document.hidden) {
      rafId = null;
      return;
    }

    ctx.clearRect(0, 0, width, height);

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

    for (let i = confettiParticles.length - 1; i >= 0; i--) {
      const c = confettiParticles[i];
      c.sway += c.swaySpeed;
      c.twinkle += 0.24;
      c.x += c.vx + Math.sin(c.sway) * 0.42;
      c.y += c.vy;
      c.vy += 0.11;
      c.vx *= 0.985;
      c.rot += c.vRot;
      c.life -= 1;

      if (c.life <= 0 || c.y > height + 48) {
        confettiParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, c.life / 36));
      drawTrailParticle(c);
      ctx.restore();
    }

    for (let i = pointerParticles.length - 1; i >= 0; i--) {
      const tp = pointerParticles[i];
      tp.sway += tp.swaySpeed;
      tp.twinkle += 0.22;
      tp.x += tp.vx + Math.sin(tp.sway) * 0.35;
      tp.y += tp.vy;
      tp.vy += 0.024;
      tp.rot += tp.vRot;
      tp.life -= 1;

      if (tp.life <= 0 || tp.y > height + 24) {
        pointerParticles.splice(i, 1);
        continue;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, tp.life / 28));
      drawTrailParticle(tp);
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

  function spawnBurst(originX, originY, count, isWave) {
    if (prefersReduced || !ctx) return;
    const isMobile = width < 640;
    const maxActive = isMobile ? 220 : 340;
    if (confettiParticles.length > maxActive) {
      confettiParticles.splice(0, confettiParticles.length - maxActive);
    }

    const x = originX !== undefined ? originX : width * 0.5;
    const y = originY !== undefined ? originY : height * 0.45;
    const total = Math.min(count || 90, isMobile ? 95 : 135);

    for (let i = 0; i < total; i++) {
      const roll = Math.random();
      const kind =
        roll < 0.44 ? "flower" : roll < 0.84 ? "heart" : roll < 0.94 ? "glitter" : "petal";
      const colorPool =
        kind === "flower"
          ? BURST_FLOWER_COLORS
          : kind === "heart"
            ? BURST_HEART_COLORS
            : kind === "glitter"
              ? SPARKLE_COLORS
              : PETAL_COLORS;

      const upwardFan = Math.random() < 0.72;
      const angle = upwardFan
        ? -Math.PI * 0.95 + Math.random() * Math.PI * 0.9
        : Math.random() * Math.PI * 2;
      const speed = (isMobile ? 2.5 : 3.0) + Math.random() * (isMobile ? 5.6 : 7.0);
      const size =
        kind === "flower"
          ? 7.0 + Math.random() * 5.8
          : kind === "heart"
            ? 6.5 + Math.random() * 5.6
            : kind === "glitter"
              ? 4.4 + Math.random() * 4.2
              : 6.0 + Math.random() * 4.8;

      confettiParticles.push({
        kind: kind,
        x: x + (Math.random() - 0.5) * 28,
        y: y + (Math.random() - 0.5) * 18,
        size: size,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - (isMobile ? 2.8 : 3.4),
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.04 + Math.random() * 0.05,
        rot: kind === "heart" ? (Math.random() - 0.5) * 0.65 : Math.random() * Math.PI * 2,
        vRot: kind === "heart" ? (Math.random() - 0.5) * 0.04 : (Math.random() - 0.5) * 0.12,
        twinkle: Math.random() * Math.PI * 2,
        color: colorPool[Math.floor(Math.random() * colorPool.length)],
        life: 105 + Math.random() * 65,
      });
    }
    startAmbientLoop();

    if (!isWave && total >= 60) {
      window.setTimeout(function () {
        if (!prefersReduced && !document.hidden) {
          spawnBurst(x, y, Math.round(total * 0.55), true);
        }
      }, 125);
    }
  }

  /* ------------------------------------------------------------------------
   * Desktop Pointer Aura + Mobile Touch & Pointer Particle Trails
   * ---------------------------------------------------------------------- */
  function initPointerEffects() {
    const aura = document.getElementById("pointerAura");
    const allowAura = Boolean(aura && !touchQuery.matches && !prefersReduced);

    function tickAura() {
      if (!allowAura || prefersReduced || document.hidden || !pointerState.active) {
        pointerRafId = null;
        return;
      }
      pointerState.currX += (pointerState.targetX - pointerState.currX) * 0.16;
      pointerState.currY += (pointerState.targetY - pointerState.currY) * 0.16;
      aura.style.transform =
        "translate3d(" + pointerState.currX.toFixed(1) + "px, " + pointerState.currY.toFixed(1) + "px, 0)";
      pointerRafId = window.requestAnimationFrame(tickAura);
    }

    function emitTrail(x, y, targetEl) {
      if (prefersReduced) return;
      const now = performance.now();
      const dist = Math.hypot(x - lastTrailX, y - lastTrailY);
      if (now - lastTrailTime > 28 && dist > 8) {
        lastTrailTime = now;
        lastTrailX = x;
        lastTrailY = y;
        const onInteractive = Boolean(
          targetEl &&
            targetEl.closest &&
            targetEl.closest(".btn-primary, .btn-secondary, .btn-outline, .detail-card, .timeline-card, .footer-monogram, .pill-control")
        );
        spawnPointerParticle(x, y, onInteractive);
        if (onInteractive && Math.random() < 0.65) {
          spawnPointerParticle(x, y, true);
        }
      }
    }

    document.addEventListener(
      "pointermove",
      function (e) {
        if (prefersReduced) return;
        if (allowAura && e.pointerType !== "touch") {
          pointerState.targetX = e.clientX;
          pointerState.targetY = e.clientY;
          if (!pointerState.active) {
            pointerState.active = true;
            pointerState.currX = e.clientX;
            pointerState.currY = e.clientY;
            aura.classList.add("is-visible");
          }
          if (pointerRafId === null) {
            pointerRafId = window.requestAnimationFrame(tickAura);
          }
        }
        emitTrail(e.clientX, e.clientY, e.target);
      },
      { passive: true }
    );

    // Ensure touch scrolling & swipes on mobile browsers also emit falling flowers/hearts/glitter
    document.addEventListener(
      "touchmove",
      function (e) {
        if (prefersReduced || !e.touches || !e.touches.length) return;
        const t = e.touches[0];
        emitTrail(t.clientX, t.clientY, e.target);
      },
      { passive: true }
    );

    // Touch tap burst anywhere on mobile (and subtle click sparkle on desktop)
    document.addEventListener(
      "pointerdown",
      function (e) {
        if (prefersReduced) return;
        const burstCount = e.pointerType === "touch" ? 9 : 5;
        for (let i = 0; i < burstCount; i++) {
          spawnPointerParticle(e.clientX, e.clientY, true);
        }
      },
      { passive: true }
    );

    document.addEventListener(
      "pointerover",
      function (e) {
        if (prefersReduced || e.pointerType === "touch") return;
        const target =
          e.target &&
          e.target.closest &&
          e.target.closest(".btn-primary, .btn-secondary, .btn-outline, .detail-card, .timeline-card, .footer-monogram");
        if (!target || (e.relatedTarget && target.contains(e.relatedTarget))) return;
        const rect = target.getBoundingClientRect();
        const cx = e.clientX || rect.left + rect.width * 0.5;
        const cy = e.clientY || rect.top + rect.height * 0.5;
        for (let i = 0; i < 6; i++) {
          spawnPointerParticle(cx, cy, true);
        }
      },
      { passive: true }
    );

    if (allowAura) {
      document.addEventListener("pointerleave", function () {
        pointerState.active = false;
        aura.classList.remove("is-visible");
      });
    }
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
      const parallaxNodes = document.querySelectorAll("[data-parallax]");
      for (let i = 0; i < parallaxNodes.length; i++) {
        const el = parallaxNodes[i];
        const factor = parseFloat(el.getAttribute("data-parallax")) || 0.12;
        const rect = el.getBoundingClientRect();
        const offset = (rect.top - window.innerHeight * 0.5) * factor;
        el.style.transform = "translate3d(0, " + offset.toFixed(1) + "px, 0)";
      }
    }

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
    const nodes = document.querySelectorAll(".reveal, .reveal-child, .reveal-stagger, .timeline-item");
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].classList.add("is-visible");
    }
  }

  function applyStaggerDelays() {
    const groups = document.querySelectorAll(".countdown-grid, .details-grid");
    for (let g = 0; g < groups.length; g++) {
      const items = groups[g].querySelectorAll(".reveal-stagger");
      for (let i = 0; i < items.length; i++) {
        items[i].style.transitionDelay = Math.min(i * 90, 360) + "ms";
      }
    }
  }

  function initRevealObserver() {
    applyStaggerDelays();
    const targets = document.querySelectorAll(".reveal, .reveal-child, .reveal-stagger, .timeline-item");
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
      { threshold: 0.12, rootMargin: "0px 0px -4% 0px" }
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

    if (!touchQuery.matches && !prefersReduced) {
      initCardInteractions();
    }

    document.addEventListener("pointerdown", function (e) {
      if (prefersReduced) return;
      const target = e.target.closest(".btn-primary, .btn-secondary, .btn-outline, .footer-monogram");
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

  function initCardInteractions() {
    const cards = document.querySelectorAll(".detail-card, .timeline-card, .countdown-cell, .blessing-card");
    for (let i = 0; i < cards.length; i++) {
      const card = cards[i];
      if (card.dataset.cardInteractiveBound) continue;
      card.dataset.cardInteractiveBound = "1";

      card.addEventListener("pointermove", function (e) {
        if (prefersReduced || e.pointerType === "touch") return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const relX = (e.clientX - rect.left) / rect.width;
        const relY = (e.clientY - rect.top) / rect.height;
        const clampedX = Math.max(0, Math.min(1, relX));
        const clampedY = Math.max(0, Math.min(1, relY));

        // Gentle, non-heavy 3D tilt (max ±3.2 deg) + subtle lift
        const rotY = (clampedX - 0.5) * 6.4;
        const rotX = (0.5 - clampedY) * 5.6;

        card.style.setProperty("--mx", (clampedX * 100).toFixed(1) + "%");
        card.style.setProperty("--my", (clampedY * 100).toFixed(1) + "%");
        card.style.setProperty("--ix", ((clampedX - 0.5) * 5).toFixed(2) + "px");
        card.style.setProperty("--iy", ((clampedY - 0.5) * 5).toFixed(2) + "px");
        card.style.transform =
          "perspective(900px) translate3d(0, -3px, 0) rotateX(" +
          rotX.toFixed(2) +
          "deg) rotateY(" +
          rotY.toFixed(2) +
          "deg)";
        card.classList.add("is-card-hovered");
      });

      card.addEventListener("pointerleave", function () {
        card.style.transform = "";
        card.style.setProperty("--ix", "0px");
        card.style.setProperty("--iy", "0px");
        card.classList.remove("is-card-hovered");
      });
    }
  }

  /* ------------------------------------------------------------------------
   * Curtain Open Reveal (Before Navigating to invitation.html)
   * ---------------------------------------------------------------------- */
  function openCurtains(callback) {
    const cover = document.getElementById("coverGate");
    if (!cover) {
      if (callback) callback();
      return;
    }

    cover.classList.add("is-opening");
    const delay = prefersReduced ? 120 : 680;
    window.setTimeout(function () {
      if (callback) callback();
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
    initPointerEffects();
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
    refreshObservers: function () {
      initRevealObserver();
      if (!touchQuery.matches && !prefersReduced) {
        initCardInteractions();
      }
    },
    openCurtains: openCurtains,
    burstPetals: spawnBurst,
    isReducedMotion: function () {
      return prefersReduced;
    },
  };
})();
