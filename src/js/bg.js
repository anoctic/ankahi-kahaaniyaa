/**
 * Ambient Shader Sky (#bg) + Floating Ember Particles (#bg2)
 * Adapts color mood per active view while respecting prefers-reduced-motion.
 */

const PALETTES = {
  home: { bg: '#070a1a', ember: 'rgba(255, 165, 48, 0.72)' },
  skills: { bg: '#09091e', ember: 'rgba(255, 198, 31, 0.75)' },
  mythology: { bg: '#16091e', ember: 'rgba(255, 145, 36, 0.8)' },
  horror: { bg: '#0d0612', ember: 'rgba(255, 58, 28, 0.75)' },
  'horror-2d': { bg: '#0b132b', ember: 'rgba(253, 224, 71, 0.65)' },
  'horror-3d': { bg: '#180609', ember: 'rgba(255, 58, 28, 0.82)' },
  legal: { bg: '#070a1a', ember: 'rgba(179, 187, 220, 0.45)' },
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
  const particles = Array.from({ length: 34 }, () => ({
    x: Math.random(),
    y: Math.random(),
    r: 1.2 + Math.random() * 2.4,
    vy: 0.00035 + Math.random() * 0.0006,
    vx: (Math.random() - 0.5) * 0.00025,
    alpha: 0.25 + Math.random() * 0.65,
  }));

  function resize() {
    w = c2.width = window.innerWidth;
    h = c2.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  function tick() {
    ctx.clearRect(0, 0, w, h);
    const pal = PALETTES[currentView] || PALETTES.home;

    for (const p of particles) {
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

      const px = p.x * w;
      const py = p.y * h;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = pal.ember;
      ctx.globalAlpha = p.alpha;
      ctx.shadowBlur = 10;
      ctx.shadowColor = pal.ember;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;
    if (!reduced) requestAnimationFrame(tick);
  }

  tick();
}
