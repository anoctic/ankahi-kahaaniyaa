/**
 * Interactive Tap/Click Canvas FX (#fx)
 * Spawns subtle glowing eyes, petals, or claw sparks on pointer tap.
 */

let fxView = 'home';

export function setTouchMood(view) {
  fxView = view;
}

export function initTouchFx() {
  const canvas = document.getElementById('fx');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) return;

  let w = 0;
  let h = 0;
  const bursts = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  window.addEventListener('pointerdown', (e) => {
    bursts.push({
      x: e.clientX,
      y: e.clientY,
      t: 0,
      mood: fxView,
    });
  });

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.t += 0.035;
      if (b.t >= 1) {
        bursts.splice(i, 1);
        continue;
      }
      const alpha = 1 - b.t;
      const r = 10 + b.t * 34;

      ctx.save();
      ctx.globalAlpha = alpha * 0.75;
      ctx.strokeStyle = b.mood.includes('horror') ? '#ff3a1c' : '#ffc61f';
      ctx.lineWidth = 2;

      if (b.mood === 'horror-3d' || b.mood === 'horror') {
        // Claw slash lines
        ctx.beginPath();
        ctx.moveTo(b.x - r * 0.5, b.y - r * 0.5);
        ctx.lineTo(b.x + r * 0.5, b.y + r * 0.5);
        ctx.moveTo(b.x - r * 0.3, b.y - r * 0.6);
        ctx.lineTo(b.x + r * 0.7, b.y + r * 0.4);
        ctx.stroke();
      } else {
        // Mystic ripple ring
        ctx.beginPath();
        ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  frame();
}
