import { SITE_CONFIG, HORROR_3D_DATA } from '../data/siteData.js';
import { iconSvg } from '../assets/art.js';
import {
  renderHomeView,
  renderSkillsView,
  renderMythologyView,
  renderHorrorChooserView,
  renderHorror2DView,
  renderHorror3DView,
  renderLegalView,
} from './render.js';
import { initMythologyTools } from './prompts.js';
import { setBgMood } from './bg.js';
import { setTouchMood } from './touch.js';

const HOME_ANCHORS = new Set(['home', 'reels', 'brands', 'faq', 'creators', 'about', 'sawaal']);
const MYTH_ANCHORS = new Set(['mythology', 'skill', 'script', 'voice', 'reel', 'styles', 'caption', 'zaroori', 'master', 'mskill']);
const LEGAL_ANCHORS = new Set(['terms', 'privacy', 'refund', 'copyright']);
const HORROR3D_ANCHORS = new Set(['horror-3d', 'packs', 'sample-3d']);

let currentRenderedView = null;
let toastTimer = null;

// History depth tracking for back/forward disabled states
let histPos = Number(sessionStorage.getItem('kg_pos') || '0');
let histMax = Number(sessionStorage.getItem('kg_max') || '0');

function syncHistoryButtons() {
  const backBtn = document.getElementById('nav-back');
  const fwdBtn = document.getElementById('nav-fwd');
  if (backBtn) backBtn.disabled = histPos <= 0;
  if (fwdBtn) fwdBtn.disabled = histPos >= histMax;
}

export function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => {
      toast.hidden = true;
    }, 260);
  }, 2400);
}

function positionDockThumb(dockEl, activeLink) {
  if (!dockEl || !activeLink) return;
  const thumb = dockEl.querySelector('.thumb');
  if (!thumb) return;
  thumb.style.width = `${activeLink.offsetWidth}px`;
  thumb.style.transform = `translateX(${activeLink.offsetLeft}px)`;
}

function setActiveDock(navId) {
  const dock = document.getElementById('maindock');
  if (!dock) return;
  let activeLink = null;
  dock.querySelectorAll('a').forEach((a) => {
    const isMatch = a.dataset.nav === navId;
    a.classList.toggle('active', isMatch);
    if (isMatch) activeLink = a;
  });
  if (activeLink) positionDockThumb(dock, activeLink);
}

function setActiveSubDock(subId) {
  const dock = document.getElementById('dock');
  if (!dock || dock.hidden) return;
  let activeLink = null;
  dock.querySelectorAll('a').forEach((a) => {
    const isMatch = a.dataset.sub === subId;
    a.classList.toggle('active', isMatch);
    if (isMatch) activeLink = a;
  });
  if (activeLink) positionDockThumb(dock, activeLink);
}

function bindCopyButtons() {
  document.querySelectorAll('[data-copy-target], [data-copy-input], [data-copy-text]').forEach((btn) => {
    if (btn.dataset.copyBound) return;
    btn.dataset.copyBound = '1';
    const originalHtml = btn.innerHTML;

    btn.addEventListener('click', async () => {
      let text = '';
      if (btn.dataset.copyTarget) {
        const el = document.getElementById(btn.dataset.copyTarget);
        text = el ? el.dataset.raw || el.textContent : '';
      } else if (btn.dataset.copyInput) {
        const el = document.getElementById(btn.dataset.copyInput);
        text = el ? el.value : '';
      } else if (btn.dataset.copyText) {
        text = btn.dataset.copyText;
      }

      try {
        await navigator.clipboard.writeText(text);
      } catch {
        // Fallback for non-HTTPS contexts
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        ta.remove();
      }

      btn.classList.add('copied');
      btn.innerHTML = `<span class="ib">${iconSvg('check', 18)}</span><span>Copy ho gaya!</span>`;
      showToast('Clipboard par copy ho gaya!');
      setTimeout(() => {
        btn.classList.remove('copied');
        btn.innerHTML = originalHtml;
      }, 1800);
    });
  });
}

function bindViewInteractions(viewName) {
  // Scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.1 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Pause/play toggles on 9:16 sample cards
  document.querySelectorAll('.sample-916 .rok').forEach((btn) => {
    btn.addEventListener('click', () => {
      const card = btn.closest('.sample-916');
      const paused = card.classList.toggle('paused');
      btn.innerHTML = iconSvg(paused ? 'play' : 'pause', 18);
      showToast(paused ? 'Preview roka gaya' : 'Preview chal raha hai');
    });
  });

  // Download ZIP buttons (client-side starter pack download)
  document.querySelectorAll('[data-download]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const fname = btn.dataset.download || 'kyu-gatha-skill.zip';
      const blob = new Blob(
        [`Kyu Gatha Skill Starter (${fname})\nUse this with Claude to generate 9:16 animated reels.`],
        { type: 'application/zip' }
      );
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fname;
      a.click();
      URL.revokeObjectURL(url);
      showToast(`${fname} download shuru ho gaya!`);
    });
  });

  // Store coming-soon moons
  document.querySelectorAll('.moon[data-soon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('peeking');
      showToast('Yeh darwaaza abhi ban raha hai — jald khulega!');
    });
  });

  // 3D Horror pack selector + placeholder checkout modal
  if (viewName === 'horror-3d') {
    const packBtns = document.querySelectorAll('.pk[data-pack-idx]');
    const pdTitle = document.getElementById('pd-title');
    const pdDesc = document.getElementById('pd-desc');
    const pdList = document.getElementById('pd-list');
    const buyBtn = document.getElementById('buy-pack-btn');
    const buyLabel = document.getElementById('buy-pack-label');
    let selectedPack = HORROR_3D_DATA.packs[1];

    packBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.packIdx);
        selectedPack = HORROR_3D_DATA.packs[idx];
        packBtns.forEach((b, i) => b.setAttribute('aria-checked', i === idx ? 'true' : 'false'));
        if (pdTitle) pdTitle.textContent = `${selectedPack.name} — ${selectedPack.price}`;
        if (pdDesc) pdDesc.textContent = selectedPack.desc;
        if (pdList) pdList.innerHTML = selectedPack.features.map((f) => `<li>${f}</li>`).join('');
        if (buyLabel) buyLabel.textContent = `Abhi khareedein (${selectedPack.price})`;
      });
    });

    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        const dlg = document.getElementById('pay');
        if (!dlg) return;
        dlg.innerHTML = `
          <h3 id="pay-title" style="margin-top:0;">${selectedPack.name} (${selectedPack.price})</h3>
          <p style="color:var(--dim); margin-bottom:18px;">
            Checkout integration baad mein connect kiya jaayega. Yeh ek local preview placeholder hai — koi real payment ya external redirect active nahi hai.
          </p>
          <div class="btn-row">
            <button type="button" class="btn" id="pay-close">
              <span class="ib">${iconSvg('check', 18)}</span>
              <span>Theek hai</span>
            </button>
          </div>
        `;
        dlg.showModal();
        document.getElementById('pay-close')?.addEventListener('click', () => dlg.close());
      });
    }
  }

  if (viewName === 'mythology') {
    initMythologyTools(showToast, bindCopyButtons);
  } else {
    bindCopyButtons();
  }
}

function resolveRoute(rawHash) {
  const hash = (rawHash || '#home').replace(/^#/, '').toLowerCase() || 'home';
  if (HOME_ANCHORS.has(hash)) {
    return { view: 'home', anchor: hash === 'home' ? null : hash, dock: hash === 'reels' ? 'reels' : hash === 'brands' ? 'brands' : 'home' };
  }
  if (hash === 'skills' || hash === 'store') {
    return { view: 'skills', anchor: null, dock: 'skills' };
  }
  if (MYTH_ANCHORS.has(hash)) {
    return { view: 'mythology', anchor: hash === 'mythology' ? null : hash, dock: 'mythology' };
  }
  if (hash === 'horror') {
    return { view: 'horror', anchor: null, dock: 'horror' };
  }
  if (hash === 'horror-2d') {
    return { view: 'horror-2d', anchor: null, dock: 'horror' };
  }
  if (HORROR3D_ANCHORS.has(hash)) {
    return { view: 'horror-3d', anchor: hash === 'horror-3d' ? null : hash, dock: 'horror' };
  }
  if (LEGAL_ANCHORS.has(hash)) {
    return { view: 'legal', anchor: hash, dock: 'home' };
  }
  return { view: 'home', anchor: null, dock: 'home' };
}

function renderRoute(forceReload = false) {
  const { view, anchor, dock } = resolveRoute(location.hash);
  const main = document.getElementById('main');
  const subdock = document.getElementById('dock');

  document.title = SITE_CONFIG.pageTitles[view] || SITE_CONFIG.pageTitles.home;
  setBgMood(view);
  setTouchMood(view);

  const renderViewHtml = () => {
    if (view === 'home') return renderHomeView();
    if (view === 'skills') return renderSkillsView();
    if (view === 'mythology') return renderMythologyView();
    if (view === 'horror') return renderHorrorChooserView();
    if (view === 'horror-2d') return renderHorror2DView();
    if (view === 'horror-3d') return renderHorror3DView();
    return renderLegalView();
  };

  if (forceReload || currentRenderedView !== view) {
    const updateDom = () => {
      main.innerHTML = renderViewHtml();
      currentRenderedView = view;
      bindViewInteractions(view);
    };

    if (document.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(updateDom);
    } else {
      updateDom();
    }
  }

  subdock.hidden = view !== 'mythology';
  setActiveDock(dock);
  if (view === 'mythology') {
    setActiveSubDock(anchor || 'skill');
  }

  // Scroll to target anchor or top
  requestAnimationFrame(() => {
    if (anchor) {
      const target = document.getElementById(anchor);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    if (forceReload || !anchor) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  });
}

function initScrollSpy() {
  window.addEventListener(
    'scroll',
    () => {
      if (currentRenderedView === 'home') {
        const sections = [
          { id: 'brands', nav: 'brands' },
          { id: 'creators', nav: 'skills' },
          { id: 'reels', nav: 'reels' },
          { id: 'home-hero', nav: 'home' },
        ];
        const y = window.scrollY + window.innerHeight * 0.35;
        for (const s of sections) {
          const el = document.getElementById(s.id);
          if (el && el.offsetTop <= y) {
            setActiveDock(s.nav);
            break;
          }
        }
      } else if (currentRenderedView === 'mythology') {
        const subs = ['caption', 'styles', 'voice', 'script', 'skill', 'reel'];
        const y = window.scrollY + window.innerHeight * 0.35;
        for (const id of subs) {
          const el = document.getElementById(id);
          if (el && el.offsetTop <= y) {
            setActiveSubDock(id);
            break;
          }
        }
      }
    },
    { passive: true }
  );
}

export function initRouter() {
  if (!location.hash) {
    history.replaceState({ pos: 0 }, '', '#home');
  } else {
    history.replaceState({ pos: histPos }, '', location.hash);
  }
  syncHistoryButtons();

  window.addEventListener('hashchange', () => {
    if (!history.state || typeof history.state.pos !== 'number') {
      histPos += 1;
      histMax = histPos;
      history.replaceState({ pos: histPos }, '', location.hash);
    } else {
      histPos = history.state.pos;
    }
    sessionStorage.setItem('kg_pos', String(histPos));
    sessionStorage.setItem('kg_max', String(histMax));
    syncHistoryButtons();
    renderRoute(false);
  });

  window.addEventListener('popstate', (e) => {
    if (e.state && typeof e.state.pos === 'number') {
      histPos = e.state.pos;
      sessionStorage.setItem('kg_pos', String(histPos));
      syncHistoryButtons();
    }
  });

  document.getElementById('nav-back')?.addEventListener('click', () => {
    if (histPos > 0) history.back();
  });
  document.getElementById('nav-fwd')?.addEventListener('click', () => {
    if (histPos < histMax) history.forward();
  });
  document.getElementById('nav-refresh')?.addEventListener('click', () => {
    renderRoute(true);
    showToast('Page reload ho gaya');
  });

  window.addEventListener('resize', () => {
    const activeMain = document.querySelector('#maindock a.active');
    if (activeMain) positionDockThumb(document.getElementById('maindock'), activeMain);
    const activeSub = document.querySelector('#dock a.active');
    if (activeSub) positionDockThumb(document.getElementById('dock'), activeSub);
  });

  initScrollSpy();
  renderRoute(true);
}
