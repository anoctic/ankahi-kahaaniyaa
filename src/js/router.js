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
import { renderOrderStatusView } from './checkout.js';

const HOME_ANCHORS = new Set(['home', 'reels', 'brands', 'faq', 'creators', 'about', 'sawaal']);
const MYTH_ANCHORS = new Set(['mythology', 'mskill', 'skill', 'script', 'awaaz', 'voice', 'reel', 'styles', 'caption', 'zaroori', 'master']);
const LEGAL_ANCHORS = new Set(['terms', 'privacy', 'refund', 'copyright']);
const HORROR3D_ANCHORS = new Set(['horror-3d', 'packs', 'sample-3d']);

let currentRenderedView = null;
let toastTimer = null;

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
  if (!navId) {
    dock.classList.add('no-active');
    dock.querySelectorAll('a').forEach((a) => a.classList.remove('active'));
    return;
  }
  dock.classList.remove('no-active');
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
      { threshold: 0.08 }
    );
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  // Real <video> pause/play toggles (.rok)
  document.querySelectorAll('.rok').forEach((btn) => {
    btn.addEventListener('click', () => {
      const container = btn.closest('.hero-art, .reel');
      const vid = container ? container.querySelector('video') : null;
      if (!vid) return;
      if (vid.paused) {
        vid.play();
        btn.innerHTML = iconSvg('pause', 18);
        showToast('Video chal raha hai');
      } else {
        vid.pause();
        btn.innerHTML = iconSvg('play', 18);
        showToast('Video roka gaya');
      }
    });
  });

  // Download ZIP buttons
  document.querySelectorAll('[data-download]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const fname = btn.dataset.download || 'ankahi-kahaaniyaa-skill.zip';
      const slug = fname.includes('2d') ? 'horror-2d-free' : 'mythology-free';
      try {
        const r = await fetch('/api/track-free-download', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug }),
        });
        const d = await r.json();
        if (r.ok && d.downloadUrl) {
          window.open(d.downloadUrl, '_blank', 'noopener');
          showToast(`${fname} download shuru ho gaya!`);
          return;
        }
      } catch {
        // Fallback to client-side starter download if offline
      }
      const blob = new Blob(
        [`Ankahi Kahaaniyaa Skill Starter (${fname})\nUse this with Claude to generate 9:16 animated reels.`],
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

  // Store coming-soon crescent moons
  document.querySelectorAll('.moon[data-soon]').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('peeking');
      showToast('Yeh darwaaza abhi ban raha hai — jald khulega!');
    });
  });

  // 3D Horror pack selector (₹499 preselected first, ₹299 second, ₹999 third)
  if (viewName === 'horror-3d') {
    const packBtns = document.querySelectorAll('.pk[data-pack-idx]');
    const pdTitle = document.getElementById('pd-title');
    const pdDesc = document.getElementById('pd-desc');
    const pdList = document.getElementById('pd-list');
    const buyBtn = document.getElementById('buy-pack-btn');
    const buyLabel = document.getElementById('buy-pack-label');
    let selectedPack = HORROR_3D_DATA.packs[0];

    packBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.packIdx);
        selectedPack = HORROR_3D_DATA.packs[idx];
        packBtns.forEach((b, i) => b.setAttribute('aria-checked', i === idx ? 'true' : 'false'));
        if (pdTitle) pdTitle.textContent = `${selectedPack.name} — ${selectedPack.priceText}`;
        if (pdDesc) pdDesc.textContent = selectedPack.desc;
        if (pdList) pdList.innerHTML = selectedPack.features.map((f) => `<li>${f}</li>`).join('');
        if (buyLabel) buyLabel.textContent = `Abhi khareedein, ${selectedPack.priceText}`;
      });
    });

    if (buyBtn) {
      buyBtn.addEventListener('click', () => {
        window.dispatchEvent(new CustomEvent('ak:open-checkout', { detail: selectedPack }));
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
    const dock = hash === 'reels' ? 'reels' : hash === 'brands' ? 'brands' : 'home';
    return { view: 'home', anchor: hash === 'home' ? null : hash === 'faq' ? 'sawaal' : hash, dock };
  }
  if (hash === 'skills' || hash === 'store') {
    return { view: 'skills', anchor: null, dock: 'skills' };
  }
  if (MYTH_ANCHORS.has(hash)) {
    const mappedAnchor = hash === 'skill' ? 'mskill' : hash === 'voice' ? 'awaaz' : hash === 'mythology' ? null : hash;
    return { view: 'mythology', anchor: mappedAnchor, dock: 'mythology' };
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
    return { view: 'legal', anchor: hash, dock: null };
  }
  return { view: 'home', anchor: null, dock: 'home' };
}

function renderRoute(forceReload = false) {
  if (location.hash.startsWith('#order/')) {
    const token = location.hash.slice('#order/'.length).trim();
    document.getElementById('dock').hidden = true;
    setActiveDock(null);
    currentRenderedView = 'order';
    renderOrderStatusView(token);
    return;
  }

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
    main.innerHTML = renderViewHtml();
    currentRenderedView = view;

    // Move sticky #dock right below Mythology hero so it doesn't overlap content
    if (view === 'mythology') {
      const slot = document.getElementById('subdock-slot');
      if (slot) slot.replaceWith(subdock);
      subdock.hidden = false;
    } else {
      subdock.hidden = true;
      document.body.appendChild(subdock);
    }

    bindViewInteractions(view);
  } else {
    subdock.hidden = view !== 'mythology';
  }

  setActiveDock(dock);
  if (view === 'mythology') {
    setActiveSubDock(anchor || 'mskill');
  }

  requestAnimationFrame(() => {
    if (anchor) {
      const target = document.getElementById(anchor);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
}

function initScrollSpy() {
  window.addEventListener(
    'scroll',
    () => {
      if (currentRenderedView === 'home') {
        const y = window.scrollY + window.innerHeight * 0.35;
        const sawaal = document.getElementById('sawaal');
        const about = document.getElementById('about');
        const brands = document.getElementById('brands');
        const creators = document.getElementById('creators');
        const reels = document.getElementById('reels');

        if ((sawaal && sawaal.offsetTop <= y) || (about && about.offsetTop <= y)) {
          setActiveDock('home');
        } else if (brands && brands.offsetTop <= y) {
          setActiveDock('brands');
        } else if (creators && creators.offsetTop <= y) {
          setActiveDock('skills');
        } else if (reels && reels.offsetTop <= y) {
          setActiveDock('reels');
        } else {
          setActiveDock('home');
        }
      } else if (currentRenderedView === 'mythology') {
        const subs = ['caption', 'styles', 'reel', 'awaaz', 'script', 'mskill'];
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
