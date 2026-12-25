/**
 * Ambient Starfield, Floating Embers & Background Blinking Eyes (#bg2)
 * Adapts palette per active view and respects prefers-reduced-motion.
 */

const PALETTES = {
  home: { ember: 'rgba(255, 168, 48, 0.78)', eye: '#ffe14a', eyes: true },
  skills: { ember: 'rgba(255, 198, 31, 0.82)', eye: '#ffe14a', eyes: true },
  mythology: { ember: 'rgba(255, 145, 36, 0.84)', eye: '#ffd447', eyes: true },
  horror: { ember: 'rgba(255, 58, 28, 0.78)', eye: '#ff3a22', eyes: true },
  'horror-2d': { ember: 'rgba(253, 224, 71, 0.65)', eye: '#ffe14a', eyes: true },
  'horror-3d': { ember: 'rgba(255, 58, 28, 0.85)', eye: '#ff3a22', eyes: true },
  legal: { ember: 'rgba(179, 187, 220, 0.4)', eye: '#ffe14a', eyes: false },
};

let currentView = 'home';

export function setBgMood(view) {
  currentView = PALETTES[view] ? view : 'home';
}

export function initBackground() {
  const c2 = document.getElementById('bg2');
  if (!c2) return;
  const ctx = c2.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let w = 0;
  let h = 0;

  const stars = Array.from({ length: 70 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 0.6 + Math.random() * 1.4,
    phase: Math.random() * Math.PI * 2,
  }));

  const embers = Array.from({ length: 32 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.3 + Math.random() * 2.5,
    vy: 0.00035 + Math.random() * 0.00055,
    vx: (Math.random() - 0.5) * 0.00025,
    alpha: 0.28 + Math.random() * 0.65,
  }));

  // Max 3 pairs of blinking background eyes
  const bgEyes = Array.from({ length: 3 }, (_, i) => ({
    x: 0.12 + Math.random() * 0.76,
    y: 0.15 + Math.random() * 0.72,
    t: i * 1.8,
  }));

  function resize() {
    w = c2.width = window.innerWidth;
    h = c2.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  let frameCount = 0;
  function tick() {
    frameCount += 0.02;
    ctx.clearRect(0, 0, w, h);
    const pal = PALETTES[currentView] || PALETTES.home;

    // Stars
    for (const s of stars) {
      const tw = 0.25 + 0.45 * (0.5 + 0.5 * Math.sin(frameCount + s.phase));
      ctx.beginPath();
      ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(237, 240, 252, ${tw})`;
      ctx.fill();
    }

    // Floating embers
    for (const p of embers) {
      if (!reduced) {
        p.y -= p.vy;
        p.x += p.vx;
        if (p.y < -0.02) {
          p.y = 1.02;
          p.x = Math.random();
        }
        if (p.x < 0) p.x = 1;
        if (p.x > 1) p.x = 0;
      }

      ctx.beginPath();
      ctx.arc(p.x * w, p.y * h, p.r, 0, Math.PI * 2);
      ctx.fillStyle = pal.ember;
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur = 12;
      ctx.shadowColor = pal.ember;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    // Random blinking background eyes in empty space
    if (pal.eyes && !reduced) {
      for (const e of bgEyes) {
        e.t += 0.012;
        if (e.t > 7) {
          e.t = 0;
          e.x = 0.08 + Math.random() * 0.84;
          e.y = 0.14 + Math.random() * 0.72;
        }
        const vis = e.t < 3.2 ? Math.sin((e.t / 3.2) * Math.PI) : 0;
        if (vis > 0.05) {
          const ex = e.x * w;
          const ey = e.y * h;
          ctx.save();
          ctx.globalAlpha = vis * 0.55;
          ctx.fillStyle = pal.eye;
          ctx.shadowBlur = 10;
          ctx.shadowColor = pal.eye;
          ctx.beginPath();
          ctx.ellipse(ex - 11, ey, 4.5, 2.5, 0, 0, Math.PI * 2);
          ctx.ellipse(ex + 11, ey, 4.5, 2.5, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    if (!reduced) requestAnimationFrame(tick);
  }

  tick();
}
