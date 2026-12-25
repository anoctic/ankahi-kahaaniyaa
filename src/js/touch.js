/**
 * Interactive Tap/Click Canvas FX (#fx)
 * - home / skills / legal: opening eye (aankh)
 * - mythology: floral mandala + marigold petals (phool)
 * - horror-2d: 5 flying bats (chamgaadad)
 * - horror / horror-3d: 4-claw red slash (panja)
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
    const mood = fxView;
    if (mood === 'horror-2d') {
      // Spawn 5 flying bats
      const bats = Array.from({ length: 5 }, (_, i) => ({
        dx: (Math.random() - 0.5) * 3.5,
        dy: -1.5 - Math.random() * 2.5,
        size: 10 + i * 2,
      }));
      bursts.push({ x: e.clientX, y: e.clientY, t: 0, type: 'chamgaadad', bats });
    } else if (mood === 'horror' || mood === 'horror-3d') {
      bursts.push({ x: e.clientX, y: e.clientY, t: 0, type: 'panja' });
    } else if (mood === 'mythology') {
      bursts.push({ x: e.clientX, y: e.clientY, t: 0, type: 'phool' });
    } else {
      bursts.push({ x: e.clientX, y: e.clientY, t: 0, type: 'aankh' });
    }
  });

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.t += 0.028;
      if (b.t >= 1) {
        bursts.splice(i, 1);
        continue;
      }
      const alpha = 1 - b.t;
      ctx.save();
      ctx.globalAlpha = alpha * 0.88;

      if (b.type === 'panja') {
        // 4-claw red slash
        ctx.strokeStyle = '#ff3a1c';
        ctx.lineWidth = 3.2;
        ctx.lineCap = 'round';
        ctx.shadowBlur = 14;
        ctx.shadowColor = '#ff3a1c';
        const len = 36 * Math.min(1, b.t * 2.4);
        for (let k = -1.5; k <= 1.5; k++) {
          ctx.beginPath();
          ctx.moveTo(b.x - len + k * 9, b.y - len + k * 3);
          ctx.lineTo(b.x + len + k * 9, b.y + len + k * 3);
          ctx.stroke();
        }
      } else if (b.type === 'chamgaadad') {
        // 5 flying bats
        ctx.fillStyle = '#fde047';
        for (const bat of b.bats) {
          const bx = b.x + bat.dx * b.t * 70;
          const by = b.y + bat.dy * b.t * 70;
          const flap = Math.sin(b.t * 28) * 5;
          ctx.beginPath();
          ctx.moveTo(bx, by);
          ctx.quadraticCurveTo(bx - bat.size, by - flap - 6, bx - bat.size * 1.4, by + 2);
          ctx.quadraticCurveTo(bx - bat.size * 0.5, by + 4, bx, by + 3);
          ctx.quadraticCurveTo(bx + bat.size * 0.5, by + 4, bx + bat.size * 1.4, by + 2);
          ctx.quadraticCurveTo(bx + bat.size, by - flap - 6, bx, by);
          ctx.fill();
        }
      } else if (b.type === 'phool') {
        // Marigold petals mandala
        ctx.fillStyle = '#ffc61f';
        const r = 8 + b.t * 28;
        for (let p = 0; p < 8; p++) {
          const ang = (p / 8) * Math.PI * 2 + b.t * 1.2;
          ctx.beginPath();
          ctx.arc(b.x + Math.cos(ang) * r, b.y + Math.sin(ang) * r, 3.5, 0, Math.PI * 2);
          ctx.fill();
        }
      } else {
        // Opening eye (aankh)
        const r = 18 + b.t * 14;
        ctx.strokeStyle = '#ffc61f';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(b.x - r, b.y);
        ctx.quadraticCurveTo(b.x, b.y - r * 0.65, b.x + r, b.y);
        ctx.quadraticCurveTo(b.x, b.y + r * 0.65, b.x - r, b.y);
        ctx.stroke();
        ctx.fillStyle = '#ff3a1c';
        ctx.beginPath();
        ctx.arc(b.x, b.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  frame();
}
