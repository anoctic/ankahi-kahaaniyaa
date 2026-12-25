import './styles/site.css';
import { renderChrome } from './js/render.js';
import { initBackground } from './js/bg.js';
import { initTouchFx } from './js/touch.js';
import { initRouter } from './js/router.js';
import { initCheckoutModal } from './js/checkout.js';
import { loadLiveSiteData } from './lib/supabaseClient.js';

async function boot() {
  if (location.pathname.startsWith('/admin')) {
    const { renderAdminApp } = await import('./admin/admin.js');
    await renderAdminApp();
    return;
  }

  renderChrome();
  initBackground();
  initTouchFx();
  initCheckoutModal();
  initRouter();

  // Hydrate live content from Supabase and re-render if updated
  const updated = await loadLiveSiteData();
  if (updated) {
    renderChrome();
    window.dispatchEvent(new HashChangeEvent('hashchange'));
  }
}

boot();
