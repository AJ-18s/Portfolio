/* particles.js
   Mouse-connected particle network with spatial hashing (grid) for performance.
   - Auto-inits on element .hero (insert script with defer)
   - Respects prefers-reduced-motion (skips if user prefers reduced motion)
   - DPR-aware canvas sizing, pointer-events:none so hero-content remains interactive
   - Mouse connects to nearby particles (hover lines), particle-to-particle connectors via spatial hashing
   - Reasonable defaults with caps and mobile density reduction
*/

(function () {
  const DEFAULTS = {
    particleDensity: 1.5,       // particles per 10k px area (density)
    minRadius: 0.8,
    maxRadius: 3.25,
    baseSpeed: 1,
    palette: ['#667eea', '#764ba2', '#ffffff', '#a8b2ff'],
    hoverRadius: 140,
    hoverConnectCount: 12,
    maxConnectDistance: 85,
    repelOnHover: true,
    repelStrength: 1200,
    cellSize: 125,
    maxParticles: 300,
    reducedMotionDisable: false, // set true if you want to override prefers-reduced-motion
    frameThrottleMs: 0,         // throttle frames (0 = no throttle)
  };

  if (typeof window === 'undefined') return;

  const mediaReduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (mediaReduce && !DEFAULTS.reducedMotionDisable) {
    // Respect user preference and do nothing
    return;
  }

  const hero = document.querySelector('.hero');
  if (!hero) return;

  // Create canvas and insert behind content
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.pointerEvents = 'none';
  hero.insertBefore(canvas, hero.firstChild);
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // State
  let DPR = Math.max(1, window.devicePixelRatio || 1);
  let width = 0, height = 0, area = 0;
  let particleCount = 0;
  let particles = [];
  let grid = new Map(); // cellKey -> array of particle indices
  let animationId = 0;
  let lastTime = performance.now();
  let running = true;
  let lastFrameAcc = 0;

  const mouse = { x: -9999, y: -9999, inside: false };

  // utils
  function rand(min, max) { return Math.random() * (max - min) + min; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function cellKey(cx, cy) { return (cx << 16) ^ cy; }

  // particle factory
  function createParticle() {
    const r = rand(DEFAULTS.minRadius, DEFAULTS.maxRadius);
    const x = rand(r, Math.max(r, width - r));
    const y = rand(r, Math.max(r, height - r));
    const angle = Math.random() * Math.PI * 2;
    const speed = rand(0.2, 1.0) * DEFAULTS.baseSpeed;
    return {
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r,
      color: DEFAULTS.palette[Math.floor(Math.random() * DEFAULTS.palette.length)],
      alpha: rand(0.45, 0.95)
    };
  }

  // Build/clear grid
  function rebuildGrid() {
    grid = new Map();
    const cs = DEFAULTS.cellSize;
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      const cx = Math.floor(p.x / cs);
      const cy = Math.floor(p.y / cs);
      const k = cellKey(cx, cy);
      const arr = grid.get(k);
      if (arr) arr.push(i); else grid.set(k, [i]);
    }
  }

  // Return indices of particles in neighboring cells within radius
  function nearbyIndices(x, y, radius) {
    const cs = DEFAULTS.cellSize;
    const minCx = Math.floor((x - radius) / cs);
    const maxCx = Math.floor((x + radius) / cs);
    const minCy = Math.floor((y - radius) / cs);
    const maxCy = Math.floor((y + radius) / cs);
    const out = [];
    for (let cx = minCx; cx <= maxCx; cx++) {
      for (let cy = minCy; cy <= maxCy; cy++) {
        const arr = grid.get(cellKey(cx, cy));
        if (!arr) continue;
        for (let idx of arr) out.push(idx);
      }
    }
    return out;
  }

  // Resize & particle count adjust
  function resize() {
    DPR = Math.max(1, window.devicePixelRatio || 1);
    width = Math.max(1, hero.clientWidth);
    height = Math.max(1, hero.clientHeight);
    area = width * height;

    canvas.width = Math.floor(width * DPR);
    canvas.height = Math.floor(height * DPR);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    ctx.clearRect(0, 0, width, height);

    const base = Math.max(6, Math.floor((area / 10000) * DEFAULTS.particleDensity));
    particleCount = Math.min(DEFAULTS.maxParticles, base);
    if (width < 600) particleCount = Math.max(10, Math.floor(particleCount * 0.45));

    if (particles.length > particleCount) {
      particles.length = particleCount;
    } else {
      while (particles.length < particleCount) particles.push(createParticle());
    }

    rebuildGrid();
  }

  // Main loop
  const maxD2 = DEFAULTS.maxConnectDistance * DEFAULTS.maxConnectDistance;
  function loop(now) {
    const dtMs = now - lastTime;
    lastTime = now;

    // optional frame throttling
    if (DEFAULTS.frameThrottleMs > 0) {
      lastFrameAcc += dtMs;
      if (lastFrameAcc < DEFAULTS.frameThrottleMs) {
        animationId = requestAnimationFrame(loop);
        return;
      }
      lastFrameAcc = 0;
    }

    ctx.clearRect(0, 0, width, height);
    const dt = Math.min(60, dtMs) / 16.6667;

    // update
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;

      // cheap wrap/respawn
      if (p.x < -10) p.x = width + 10;
      if (p.x > width + 10) p.x = -10;
      if (p.y < -10) p.y = height + 10;
      if (p.y > height + 10) p.y = -10;

      // hover interaction
      // Draw lines from mouse to nearby particles
      if (mouse.inside) {
        const nearby = nearbyIndices(mouse.x, mouse.y, DEFAULTS.hoverRadius);
        const closest = [];
        for (let i = 0; i < nearby.length; i++) {
          const p = particles[nearby[i]];
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const d2 = dx * dx + dy * dy;
          if (d2 < DEFAULTS.hoverRadius * DEFAULTS.hoverRadius) closest.push({ p, d2 });
        }
        if (closest.length) {
          closest.sort((a, b) => a.d2 - b.d2);
          const n = Math.min(DEFAULTS.hoverConnectCount, closest.length);
          ctx.lineWidth = 1.2;
          for (let i = 0; i < n; i++) {
            const obj = closest[i];
            const t = 1 - Math.sqrt(obj.d2) / DEFAULTS.hoverRadius;
            ctx.beginPath();
            ctx.moveTo(mouse.x, mouse.y);
            ctx.lineTo(obj.p.x, obj.p.y);
            ctx.strokeStyle = "#dbe2ff";
            ctx.globalAlpha = 0.18 * t;
            ctx.stroke();
          }
          ctx.globalAlpha = 1;
        }
      }

      // Particle friction
      // p.vx *= 0.998;
      // p.vy *= 0.998;
    }

    // rebuild grid (fast for moderate particle counts)
    rebuildGrid();

    // draw connectors between nearby particles using grid
    ctx.lineWidth = 0.8;
    for (let i = 0; i < particles.length; i++) {
      const a = particles[i];
      const near = nearbyIndices(a.x, a.y, DEFAULTS.maxConnectDistance);
      for (let j = 0; j < near.length; j++) {
        const idx = near[j];
        if (idx <= i) continue;
        const b = particles[idx];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 <= maxD2) {
          const t = 1 - Math.sqrt(d2) / DEFAULTS.maxConnectDistance;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = '#cfcfff';
          ctx.globalAlpha = 0.06 * t;
          ctx.stroke();
        }
      }
    }
    ctx.globalAlpha = 1;

    // draw mouse connections (connect mouse to nearest N particles)
    if (mouse.inside) {
      const candidateIdxs = nearbyIndices(mouse.x, mouse.y, DEFAULTS.hoverRadius);
      const candidates = [];
      for (let k = 0; k < candidateIdxs.length; k++) {
        const idx = candidateIdxs[k];
        const p = particles[idx];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const d2 = dx * dx + dy * dy;
        if (d2 <= DEFAULTS.hoverRadius * DEFAULTS.hoverRadius) {
          candidates.push({ idx, d2 });
        }
      }
      if (candidates.length > 0) {
        candidates.sort((a, b) => a.d2 - b.d2);
        const n = Math.min(DEFAULTS.hoverConnectCount, candidates.length);
        ctx.lineWidth = 1.2;
        for (let m = 0; m < n; m++) {
          const p = particles[candidates[m].idx];
          const d = Math.sqrt(candidates[m].d2) || 0.001;
          const t = 1 - d / DEFAULTS.hoverRadius;
          ctx.beginPath();
          ctx.moveTo(mouse.x, mouse.y);
          ctx.lineTo(p.x, p.y);
          ctx.strokeStyle = '#dbe2ff';
          ctx.globalAlpha = 0.18 * t;
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
    }

    // draw particles on top
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    animationId = requestAnimationFrame(loop);
  }


  // Mouse handlers
  function onMove(e) {
    const rect = hero.getBoundingClientRect();
    const clientX = e.touches && e.touches[0] ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches && e.touches[0] ? e.touches[0].clientY : e.clientY;
    mouse.x = clientX - rect.left;
    mouse.y = clientY - rect.top;
  }
  function onEnter() { mouse.inside = true; }
  function onLeave() { mouse.inside = false; mouse.x = -9999; mouse.y = -9999; }


  // init
  function init() {
    resize();
    window.addEventListener('resize', resize, { passive: true });

    hero.addEventListener('mousemove', onMove, { passive: true });
    hero.addEventListener('mouseenter', onEnter, { passive: true });
    hero.addEventListener('mouseleave', onLeave, { passive: true });

    hero.addEventListener('touchstart', function (e) { onMove(e); onEnter(); }, { passive: true });
    hero.addEventListener('touchmove', onMove, { passive: true });
    hero.addEventListener('touchend', onLeave, { passive: true });
    hero.addEventListener('touchcancel', onLeave, { passive: true });

    // create initial particle pool
    particles = [];
    for (let i = 0; i < particleCount; i++) particles.push(new (function ParticleCtor() { })()); // placeholder, will be corrected below

    // fill actual initial particles if empty
    if (particles.length === 0) {
      for (let i = 0; i < particleCount; i++) particles.push(createParticle());
    } else {
      // if placeholder entries exist, replace them
      for (let i = 0; i < particles.length; i++) {
        if (!particles[i] || typeof particles[i].x === 'undefined') particles[i] = createParticle();
      }
    }

    lastTime = performance.now();
    animationId = requestAnimationFrame(loop);
  }

  // start immediately (DOM may already be ready); if DOM still loading attach to DOMContentLoaded
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose a basic API to window for debugging / cleanup
  window.__particles = window.__particles || {};
  window.__particles.instance = {
    destroy: function () {
      running = false;
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', resize);
      hero.removeEventListener('mousemove', onMove);
      hero.removeEventListener('mouseenter', onEnter);
      hero.removeEventListener('mouseleave', onLeave);
      hero.removeEventListener('touchstart', onMove);
      hero.removeEventListener('touchmove', onMove);
      hero.removeEventListener('touchend', onLeave);
      hero.removeEventListener('touchcancel', onLeave);
      if (canvas.parentElement === hero) hero.removeChild(canvas);
      window.__particles.instance = null;
    },
    resize: resize
  };

})();
