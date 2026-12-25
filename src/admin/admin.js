import './admin.css';
import { supabase } from '../lib/supabaseClient.js';
import { showToast } from '../js/router.js';

let activeTab = 'dashboard';
let adminSession = null;

async function apiFetch(path, options = {}) {
  const token = adminSession?.access_token || '';
  const resp = await fetch(path, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
      ...(options.headers || {}),
    },
  });
  return resp;
}

export async function renderAdminApp() {
  // Hide public chrome on /admin
  document.getElementById('topbar')?.setAttribute('hidden', '');
  document.getElementById('footer')?.setAttribute('hidden', '');
  document.getElementById('maindock')?.setAttribute('hidden', '');
  document.getElementById('dock')?.setAttribute('hidden', '');
  document.title = 'Admin Panel — Ankahi Kahaaniyaa';

  const main = document.getElementById('main');
  if (!supabase) {
    main.innerHTML = `
      <div class="adm-shell">
        <div class="adm-card" style="max-width:460px; margin:60px auto;">
          <h2>Supabase Not Configured</h2>
          <p style="color:var(--dim);">VITE_SUPABASE_URL aur VITE_SUPABASE_ANON_KEY set karne ke baad admin login chalega.</p>
          <a href="/#home" class="adm-btn">Website par jaayein</a>
        </div>
      </div>
    `;
    return;
  }

  const { data } = await supabase.auth.getSession();
  adminSession = data?.session || null;

  if (!adminSession) {
    renderLogin(main);
  } else {
    renderDashboardShell(main);
  }
}

function renderLogin(root) {
  root.innerHTML = `
    <div class="adm-shell">
      <div class="adm-card" style="max-width:420px; margin:60px auto;">
        <p class="eyebrow">ANKAHI KAHAANIYAA</p>
        <h2 style="margin-bottom:8px;">Admin Login</h2>
        <p style="color:var(--dim); font-size:0.9rem; margin-bottom:18px;">Sirf admin account se login karein.</p>
        <form id="adm-login-form" style="display:grid; gap:12px;">
          <input class="field-input" type="email" name="email" required placeholder="Admin Email" />
          <input class="field-input" type="password" name="password" required placeholder="Password" />
          <p id="adm-login-err" style="color:#ff6b6b; font-size:0.86rem; margin:0;" hidden></p>
          <button type="submit" class="adm-btn" style="padding:13px;">Login karein</button>
        </form>
      </div>
    </div>
  `;

  root.querySelector('#adm-login-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const errEl = root.querySelector('#adm-login-err');
    errEl.hidden = true;
    const { data, error } = await supabase.auth.signInWithPassword({
      email: String(fd.get('email')),
      password: String(fd.get('password')),
    });
    if (error || !data?.session) {
      errEl.textContent = error?.message || 'Galat email ya password.';
      errEl.hidden = false;
      return;
    }
    adminSession = data.session;
    renderDashboardShell(root);
  });
}

async function renderDashboardShell(root) {
  const tabs = [
    ['dashboard', 'Dashboard'],
    ['verify', 'Verify Queue'],
    ['orders', 'Orders'],
    ['reels', 'Reels'],
    ['packs', 'Skills & Packs'],
    ['content', 'Content & FAQ'],
    ['enquiries', 'Enquiries'],
    ['media', 'Media'],
    ['settings', 'Settings & UPI'],
  ];

  root.innerHTML = `
    <div class="adm-shell">
      <div class="adm-top">
        <div>
          <strong style="font:700 1.3rem/1 var(--cover); color:var(--sona);">Ankahi Admin</strong>
          <span style="font-size:0.8rem; color:var(--dim); margin-left:8px;">${adminSession.user.email}</span>
        </div>
        <div class="adm-row">
          <a class="adm-btn sec" href="/#home" target="_blank">Live Site</a>
          <button type="button" class="adm-btn red" id="adm-logout">Logout</button>
        </div>
      </div>

      <div class="adm-tabs">
        ${tabs
          .map(
            ([id, label]) =>
              `<button type="button" class="adm-tab ${activeTab === id ? 'active' : ''}" data-tab="${id}">${label}</button>`
          )
          .join('')}
      </div>

      <div id="adm-body">Loading...</div>
    </div>
  `;

  root.querySelector('#adm-logout')?.addEventListener('click', async () => {
    await supabase.auth.signOut();
    adminSession = null;
    renderLogin(root);
  });

  root.querySelectorAll('.adm-tab').forEach((btn) => {
    btn.addEventListener('click', () => {
      activeTab = btn.dataset.tab;
      renderDashboardShell(root);
    });
  });

  const body = root.querySelector('#adm-body');
  if (activeTab === 'dashboard') await loadDashboard(body);
  else if (activeTab === 'verify') await loadVerifyQueue(body);
  else if (activeTab === 'orders') await loadOrdersTab(body);
  else if (activeTab === 'reels') await loadReelsTab(body);
  else if (activeTab === 'packs') await loadPacksTab(body);
  else if (activeTab === 'content') await loadContentTab(body);
  else if (activeTab === 'enquiries') await loadEnquiriesTab(body);
  else if (activeTab === 'media') await loadMediaTab(body);
  else if (activeTab === 'settings') await loadSettingsTab(body);
}

async function loadDashboard(body) {
  const [ordRes, packRes, enqRes] = await Promise.all([
    apiFetch('/api/admin-orders'),
    supabase.from('packs').select('download_count'),
    supabase.from('enquiries').select('id, status'),
  ]);
  const { orders = [] } = await ordRes.json();
  const paidRevenue = orders.filter((o) => o.payment_status === 'paid').reduce((s, o) => s + (o.amount || 0), 0);
  const pendingCount = orders.filter((o) => o.payment_status === 'pending_verification').length;
  const totalDownloads = (packRes.data || []).reduce((s, p) => s + (p.download_count || 0), 0) +
    orders.reduce((s, o) => s + (o.download_count || 0), 0);
  const newEnq = (enqRes.data || []).filter((e) => e.status === 'new').length;

  body.innerHTML = `
    <div class="adm-grid">
      <div class="adm-stat ${pendingCount ? 'warn' : ''}"><b>${pendingCount}</b><span>Pending Verification</span></div>
      <div class="adm-stat"><b>₹${paidRevenue}</b><span>Total Revenue</span></div>
      <div class="adm-stat"><b>${orders.length}</b><span>Total Orders</span></div>
      <div class="adm-stat"><b>${totalDownloads}</b><span>Total Downloads</span></div>
      <div class="adm-stat"><b>${newEnq}</b><span>New Enquiries</span></div>
    </div>
    <h3>Recent Orders</h3>
    ${orders.slice(0, 6).map((o) => `
      <div class="adm-card">
        <div class="adm-row" style="justify-content:space-between;">
          <div><b>${o.order_code}</b> — ${o.pack_name} (₹${o.amount})<br/><small style="color:var(--dim);">${o.customer_name} • ${o.customer_whatsapp} • UTR: ${o.utr || '—'}</small></div>
          <span class="badge-sticker" style="margin:0;">${o.payment_status}</span>
        </div>
      </div>
    `).join('') || '<p style="color:var(--dim);">Abhi koi order nahi hai.</p>'}
  `;
}

async function loadVerifyQueue(body) {
  const resp = await apiFetch('/api/admin-orders');
  const { orders = [] } = await resp.json();
  const pending = orders.filter((o) => o.payment_status === 'pending_verification');

  if (!pending.length) {
    body.innerHTML = `<div class="adm-card"><p style="margin:0; color:var(--dim);">Koi pending verification payment nahi hai.</p></div>`;
    return;
  }

  body.innerHTML = pending.map((o) => `
    <div class="adm-card">
      <div class="adm-row" style="justify-content:space-between; margin-bottom:10px;">
        <div>
          <b style="color:var(--sona); font-size:1.1rem;">${o.order_code} • ₹${o.amount}</b>
          <div style="font-size:0.88rem;">${o.pack_name} — ${o.customer_name} (${o.customer_whatsapp})</div>
          <div style="font-size:0.86rem; color:#fde047;">UTR: <b>${o.utr}</b></div>
        </div>
        <div class="adm-row">
          <button type="button" class="adm-btn green" data-act="approve" data-id="${o.id}">Approve</button>
          <button type="button" class="adm-btn red" data-act="reject" data-id="${o.id}">Reject</button>
        </div>
      </div>
      ${o.screenshotUrl ? `<a href="${o.screenshotUrl}" target="_blank" rel="noopener"><img src="${o.screenshotUrl}" alt="Payment screenshot" style="max-width:220px; border-radius:12px; border:1px solid rgba(255,255,255,0.2);" /></a>` : ''}
    </div>
  `).join('');

  body.querySelectorAll('[data-act]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      await apiFetch('/api/admin-orders', {
        method: 'POST',
        body: JSON.stringify({ orderId: btn.dataset.id, action: btn.dataset.act }),
      });
      showToast(`Order ${btn.dataset.act} ho gaya!`);
      loadVerifyQueue(body);
    });
  });
}

async function loadOrdersTab(body) {
  const resp = await apiFetch('/api/admin-orders');
  const { orders = [] } = await resp.json();

  body.innerHTML = `
    <div class="adm-row" style="justify-content:space-between; margin-bottom:14px;">
      <input id="ord-search" class="field-input" style="max-width:280px;" placeholder="Order / UTR / Name search..." />
      <button type="button" class="adm-btn sec" id="export-csv-btn">Export CSV</button>
    </div>
    <div id="ord-list"></div>
  `;

  const renderList = (q = '') => {
    const filtered = orders.filter((o) =>
      `${o.order_code} ${o.customer_name} ${o.utr || ''} ${o.payment_status}`.toLowerCase().includes(q.toLowerCase())
    );
    body.querySelector('#ord-list').innerHTML = filtered.map((o) => `
      <div class="adm-card">
        <div class="adm-row" style="justify-content:space-between;">
          <div>
            <b>${o.order_code}</b> • ${o.pack_name} (₹${o.amount})<br/>
            <small style="color:var(--dim);">${o.customer_name} | ${o.customer_whatsapp} | UTR: ${o.utr || '—'} | Downloads: ${o.download_count}/${o.max_downloads}</small>
          </div>
          <div class="adm-row">
            <span class="badge-sticker" style="margin:0;">${o.payment_status}</span>
            ${o.payment_status === 'paid' ? `<button type="button" class="adm-btn sec" data-oact="reset_downloads" data-id="${o.id}">Reset Link</button>` : ''}
            ${o.payment_status === 'paid' ? `<button type="button" class="adm-btn red" data-oact="refund" data-id="${o.id}">Refund</button>` : ''}
          </div>
        </div>
      </div>
    `).join('');

    body.querySelectorAll('[data-oact]').forEach((b) => {
      b.addEventListener('click', async () => {
        await apiFetch('/api/admin-orders', {
          method: 'POST',
          body: JSON.stringify({ orderId: b.dataset.id, action: b.dataset.oact }),
        });
        showToast('Order updated!');
        loadOrdersTab(body);
      });
    });
  };

  renderList();
  body.querySelector('#ord-search')?.addEventListener('input', (e) => renderList(e.target.value));
  body.querySelector('#export-csv-btn')?.addEventListener('click', async () => {
    const r = await apiFetch('/api/admin-export?type=csv');
    const blob = await r.blob();
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = 'ankahi-orders.csv';
    a.click();
    URL.revokeObjectURL(u);
  });
}

async function loadReelsTab(body) {
  const { data: reels = [] } = await supabase.from('reels').select('*').order('sort_order');
  body.innerHTML = `
    <form id="add-reel-form" class="adm-card">
      <h3 style="margin-top:0;">Nayi Reel jodein</h3>
      <div class="adm-grid">
        <input class="field-input" name="title" required placeholder="Reel Title" />
        <input class="field-input" name="part_badge" required placeholder="PART 1" value="PART 1" />
        <input class="field-input" name="views_text" required placeholder="1.2M" value="1.2M" />
        <select class="field-input" name="shelf"><option value="gaon">Pishachon Ka Gaon</option><option value="mandir">Mandir aur Devta</option></select>
      </div>
      <div class="adm-row" style="margin-top:10px;">
        <input class="field-input" name="cover_url" required placeholder="Cover URL (/media/reel-1.jpg)" value="/media/reel-1.jpg" style="flex:1;" />
        <input class="field-input" name="link_url" required placeholder="Instagram/YT Reel URL" value="https://www.instagram.com/ankahi.kahaaniyaa/" style="flex:1;" />
        <button type="submit" class="adm-btn">Add Reel</button>
      </div>
    </form>
    ${reels.map((r) => `
      <div class="adm-card">
        <div class="adm-row" style="justify-content:space-between;">
          <div><b>${r.part_badge} — ${r.title}</b> (${r.views_text}) <small style="color:var(--dim);">[${r.shelf}]</small></div>
          <div class="adm-row">
            <button type="button" class="adm-btn sec" data-rtog="${r.id}" data-pub="${r.published}">${r.published ? 'Unpublish' : 'Publish'}</button>
            <button type="button" class="adm-btn red" data-rdel="${r.id}">Delete</button>
          </div>
        </div>
      </div>
    `).join('')}
  `;

  body.querySelector('#add-reel-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await supabase.from('reels').insert({
      title: fd.get('title'),
      part_badge: fd.get('part_badge'),
      views_text: fd.get('views_text'),
      shelf: fd.get('shelf'),
      cover_url: fd.get('cover_url'),
      link_url: fd.get('link_url'),
      sort_order: reels.length + 1,
      published: true,
    });
    showToast('Reel add ho gayi!');
    loadReelsTab(body);
  });

  body.querySelectorAll('[data-rtog]').forEach((b) => {
    b.addEventListener('click', async () => {
      await supabase.from('reels').update({ published: b.dataset.pub !== 'true' }).eq('id', b.dataset.rtog);
      showToast('Reel status updated!');
      loadReelsTab(body);
    });
  });

  body.querySelectorAll('[data-rdel]').forEach((b) => {
    b.addEventListener('click', async () => {
      await supabase.from('reels').delete().eq('id', b.dataset.rdel);
      showToast('Reel deleted!');
      loadReelsTab(body);
    });
  });
}

async function loadPacksTab(body) {
  const { data: packs = [] } = await supabase.from('packs').select('*').order('sort_order');
  body.innerHTML = packs.map((p) => `
    <form class="adm-card pack-edit-form" data-pid="${p.id}">
      <div class="adm-row" style="justify-content:space-between; margin-bottom:10px;">
        <b>${p.name} (${p.slug})</b>
        <span style="color:var(--dim); font-size:0.82rem;">Downloads: ${p.download_count}</span>
      </div>
      <div class="adm-grid">
        <label class="adm-label">Name<input class="field-input" name="name" value="${p.name}" /></label>
        <label class="adm-label">Price (₹)<input class="field-input" type="number" name="price" value="${p.price}" /></label>
        <label class="adm-label">Private ZIP Path<input class="field-input" name="storage_path" value="${p.storage_path || ''}" /></label>
      </div>
      <label class="adm-label">Description<input class="field-input" name="description" value="${p.description || ''}" /></label>
      <div class="adm-row">
        <label style="font-size:0.82rem; color:var(--dim);">
          Upload ZIP: <input type="file" class="pack-zip-up" data-slug="${p.slug}" accept=".zip" />
        </label>
        <button type="submit" class="adm-btn">Save Pack</button>
      </div>
    </form>
  `).join('');

  body.querySelectorAll('.pack-edit-form').forEach((f) => {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const fd = new FormData(f);
      const price = Number(fd.get('price') || 0);
      await supabase.from('packs').update({
        name: fd.get('name'),
        price,
        price_text: price > 0 ? `₹${price}` : 'Free',
        storage_path: fd.get('storage_path'),
        description: fd.get('description'),
      }).eq('id', f.dataset.pid);
      showToast('Pack saved!');
    });
  });

  body.querySelectorAll('.pack-zip-up').forEach((inp) => {
    inp.addEventListener('change', async () => {
      const file = inp.files?.[0];
      if (!file) return;
      const path = `packs/${inp.dataset.slug}-${Date.now()}.zip`;
      const { error } = await supabase.storage.from('private-assets').upload(path, file, { upsert: true });
      if (error) return showToast(error.message);
      const form = inp.closest('form');
      form.querySelector('[name="storage_path"]').value = path;
      await supabase.from('packs').update({ storage_path: path }).eq('id', form.dataset.pid);
      showToast('ZIP private storage mein upload ho gaya!');
    });
  });
}

async function loadContentTab(body) {
  const [{ data: sections = [] }, { data: gen }, { data: legal = [] }] = await Promise.all([
    supabase.from('site_sections').select('*'),
    supabase.from('generator_config').select('*').eq('id', 1).maybeSingle(),
    supabase.from('legal_pages').select('*').order('sort_order'),
  ]);

  const secMap = Object.fromEntries(sections.map((s) => [s.key, s.data_json]));
  const hero = secMap.home_hero || {};
  const brands = secMap.brands_section || {};
  const about = secMap.about_section || {};

  body.innerHTML = `
    <form id="hero-edit-form" class="adm-card">
      <h3 style="margin-top:0;">Home Hero (Main Photo &amp; Text)</h3>
      <label class="adm-label">Subtext<textarea class="field-textarea" name="subtext">${hero.subtext || ''}</textarea></label>
      <div class="adm-grid">
        <label class="adm-label">Primary Button<input class="field-input" name="primaryLabel" value="${hero.primaryLabel || 'Reels dekhein'}" /></label>
        <label class="adm-label">Secondary Button<input class="field-input" name="secondaryLabel" value="${hero.secondaryLabel || 'Skill Store'}" /></label>
      </div>
      <label class="adm-label">Hero Image URL<input class="field-input" name="image" id="hero-img-inp" value="${hero.image || '/media/hero-home.jpg'}" /></label>
      <div class="adm-row">
        <label style="font-size:0.82rem; color:var(--dim);">Upload New Hero Photo: <input type="file" id="hero-img-up" accept="image/*" /></label>
        <button type="submit" class="adm-btn">Save Hero</button>
      </div>
    </form>

    <form id="brands-edit-form" class="adm-card">
      <h3 style="margin-top:0;">Brands Section &amp; About</h3>
      <label class="adm-label">Brands Heading<input class="field-input" name="b_title" value="${brands.title || 'Brands ke liye reels'}" /></label>
      <label class="adm-label">Stats (JSON)<textarea class="field-textarea" name="b_stats" style="min-height:110px;">${JSON.stringify(brands.stats || [], null, 2)}</textarea></label>
      <label class="adm-label">About Title<input class="field-input" name="a_title" value="${about.title || ''}" /></label>
      <label class="adm-label">About Text<textarea class="field-textarea" name="a_text">${about.text || ''}</textarea></label>
      <button type="submit" class="adm-btn">Save Brands &amp; About</button>
    </form>

    <form id="faq-edit-form" class="adm-card">
      <h3 style="margin-top:0;">Home FAQs (JSON)</h3>
      <textarea class="field-textarea" name="faq_json" style="min-height:180px;">${JSON.stringify(gen?.faq_json || [], null, 2)}</textarea>
      <button type="submit" class="adm-btn" style="margin-top:10px;">Save FAQs</button>
    </form>

    ${legal.map((l) => `
      <form class="adm-card legal-edit-form" data-lid="${l.id}">
        <h3 style="margin-top:0;">${l.title}</h3>
        <textarea class="field-textarea" name="body">${l.body}</textarea>
        <button type="submit" class="adm-btn" style="margin-top:10px;">Save ${l.title}</button>
      </form>
    `).join('')}
  `;

  body.querySelector('#hero-img-up')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `uploads/hero-${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from('site-media').upload(path, file, { upsert: true });
    if (error) return showToast(error.message);
    const { data: pub } = supabase.storage.from('site-media').getPublicUrl(path);
    body.querySelector('#hero-img-inp').value = pub.publicUrl;
    showToast('Hero photo uploaded — ab Save Hero dabaa dein!');
  });

  body.querySelector('#hero-edit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    await supabase.from('site_sections').upsert({
      key: 'home_hero',
      data_json: {
        ...hero,
        subtext: fd.get('subtext'),
        image: fd.get('image'),
        primaryLabel: fd.get('primaryLabel'),
        secondaryLabel: fd.get('secondaryLabel'),
      },
      updated_at: new Date().toISOString(),
    });
    showToast('Hero updated!');
  });

  body.querySelector('#brands-edit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    try {
      const parsedStats = JSON.parse(fd.get('b_stats'));
      await Promise.all([
        supabase.from('site_sections').upsert({
          key: 'brands_section',
          data_json: { ...brands, title: fd.get('b_title'), stats: parsedStats },
          updated_at: new Date().toISOString(),
        }),
        supabase.from('site_sections').upsert({
          key: 'about_section',
          data_json: { title: fd.get('a_title'), text: fd.get('a_text') },
          updated_at: new Date().toISOString(),
        }),
      ]);
      showToast('Brands & About updated!');
    } catch {
      showToast('Invalid JSON in Stats!');
    }
  });

  body.querySelector('#faq-edit-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      const parsed = JSON.parse(new FormData(e.target).get('faq_json'));
      await supabase.from('generator_config').update({ faq_json: parsed }).eq('id', 1);
      showToast('FAQs saved!');
    } catch {
      showToast('Invalid JSON format!');
    }
  });

  body.querySelectorAll('.legal-edit-form').forEach((f) => {
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      await supabase.from('legal_pages').update({ body: new FormData(f).get('body') }).eq('id', f.dataset.lid);
      showToast('Legal page updated!');
    });
  });
}

async function loadEnquiriesTab(body) {
  const { data: list = [] } = await supabase.from('enquiries').select('*').order('created_at', { ascending: false });
  body.innerHTML = list.map((e) => `
    <div class="adm-card">
      <div class="adm-row" style="justify-content:space-between;">
        <div><b>${e.name}</b> (${e.email} • ${e.whatsapp || '—'})<p style="margin:6px 0 0; color:var(--dim);">${e.message}</p></div>
        <select class="field-input enq-status" data-eid="${e.id}" style="width:auto;">
          <option value="new" ${e.status === 'new' ? 'selected' : ''}>New</option>
          <option value="contacted" ${e.status === 'contacted' ? 'selected' : ''}>Contacted</option>
          <option value="done" ${e.status === 'done' ? 'selected' : ''}>Done</option>
        </select>
      </div>
    </div>
  `).join('') || '<div class="adm-card">Abhi koi enquiry nahi hai.</div>';

  body.querySelectorAll('.enq-status').forEach((sel) => {
    sel.addEventListener('change', async () => {
      await supabase.from('enquiries').update({ status: sel.value }).eq('id', sel.dataset.eid);
      showToast('Enquiry status updated!');
    });
  });
}

async function loadMediaTab(body) {
  const { data: files = [] } = await supabase.from('media').select('*').order('created_at', { ascending: false });
  body.innerHTML = `
    <div class="adm-card">
      <h3 style="margin-top:0;">Upload Media (Image / Video)</h3>
      <input type="file" id="media-upload-inp" accept="image/*,video/*" />
    </div>
    ${files.map((m) => `
      <div class="adm-card">
        <div class="adm-row" style="justify-content:space-between;">
          <div><b>${m.filename}</b><br/><small style="color:var(--dim);">${m.public_url}</small></div>
          <div class="adm-row">
            <button type="button" class="adm-btn sec" data-copy-url="${m.public_url}">Copy URL</button>
            <button type="button" class="adm-btn red" data-mdel="${m.id}" data-mpath="${m.path}">Delete</button>
          </div>
        </div>
      </div>
    `).join('')}
  `;

  body.querySelector('#media-upload-inp')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `uploads/${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from('site-media').upload(path, file, { upsert: true });
    if (error) return showToast(error.message);
    const { data: pub } = supabase.storage.from('site-media').getPublicUrl(path);
    await supabase.from('media').insert({
      filename: file.name,
      bucket: 'site-media',
      path,
      public_url: pub.publicUrl,
      mime_type: file.type,
      size_bytes: file.size,
    });
    showToast('Media uploaded!');
    loadMediaTab(body);
  });

  body.querySelectorAll('[data-copy-url]').forEach((b) => {
    b.addEventListener('click', async () => {
      await navigator.clipboard.writeText(b.dataset.copyUrl);
      showToast('URL copied!');
    });
  });

  body.querySelectorAll('[data-mdel]').forEach((b) => {
    b.addEventListener('click', async () => {
      await supabase.storage.from('site-media').remove([b.dataset.mpath]);
      await supabase.from('media').delete().eq('id', b.dataset.mdel);
      showToast('Media deleted!');
      loadMediaTab(body);
    });
  });
}

async function loadSettingsTab(body) {
  const { data: s } = await supabase.from('site_settings').select('*').eq('id', 1).maybeSingle();
  const cfg = s || {};
  const socials = Array.isArray(cfg.socials_json) ? cfg.socials_json : [];
  const getSoc = (id) => socials.find((x) => x.id === id)?.href || '';

  body.innerHTML = `
    <form id="settings-form" class="adm-card">
      <h3 style="margin-top:0;">Brand, Logo/Photo, Header/Footer &amp; UPI Settings</h3>
      <div class="adm-grid">
        <label class="adm-label">Header Brand Name<input class="field-input" name="brand_name" value="${cfg.brand_name || 'Ankahi Kahaaniyaa'}" /></label>
        <label class="adm-label">Footer Word 1 (Amber)<input class="field-input" name="brand_first" value="${cfg.brand_first || 'Ankahi'}" /></label>
        <label class="adm-label">Footer Word 2 (Cream)<input class="field-input" name="brand_second" value="${cfg.brand_second || 'Kahaaniyaa'}" /></label>
        <label class="adm-label">Email<input class="field-input" name="email" value="${cfg.email || ''}" /></label>
        <label class="adm-label">WhatsApp Number<input class="field-input" name="whatsapp_number" value="${cfg.whatsapp_number || ''}" /></label>
        <label class="adm-label">UPI ID (Dynamic QR)<input class="field-input" name="upi_id" value="${cfg.upi_id || ''}" placeholder="yourname@upi" /></label>
        <label class="adm-label">UPI Payee Name<input class="field-input" name="upi_payee_name" value="${cfg.upi_payee_name || ''}" /></label>
        <label class="adm-label">Payments Enabled
          <select class="field-input" name="payments_enabled">
            <option value="true" ${cfg.payments_enabled !== false ? 'selected' : ''}>ON</option>
            <option value="false" ${cfg.payments_enabled === false ? 'selected' : ''}>OFF</option>
          </select>
        </label>
      </div>
      <label class="adm-label">Profile Photo / Logo URL<input class="field-input" name="logo_url" id="logo-url-inp" value="${cfg.logo_url || ''}" placeholder="Leave blank for default circular emblem" /></label>
      <div class="adm-row" style="margin-bottom:12px;">
        <label style="font-size:0.82rem; color:var(--dim);">Upload Profile Photo / Logo: <input type="file" id="logo-up-inp" accept="image/*" /></label>
      </div>
      <div class="adm-grid">
        <label class="adm-label">YouTube URL<input class="field-input" name="yt_url" value="${getSoc('youtube')}" /></label>
        <label class="adm-label">Instagram URL<input class="field-input" name="ig_url" value="${getSoc('instagram')}" /></label>
        <label class="adm-label">Facebook URL<input class="field-input" name="fb_url" value="${getSoc('facebook')}" /></label>
      </div>
      <label class="adm-label">SEO Page Title<input class="field-input" name="seo_title" value="${cfg.seo_title || ''}" /></label>
      <label class="adm-label">Footer Copyright<input class="field-input" name="copyright" value="${cfg.copyright || ''}" /></label>
      <label class="adm-label">Footer Disclaimer<textarea class="field-textarea" name="disclaimer">${cfg.disclaimer || ''}</textarea></label>
      <div class="adm-row" style="margin-top:14px;">
        <button type="submit" class="adm-btn">Save All Settings</button>
        <button type="button" class="adm-btn sec" id="json-backup-btn">Export JSON Backup</button>
      </div>
    </form>
  `;

  body.querySelector('#logo-up-inp')?.addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const path = `uploads/logo-${Date.now()}-${file.name}`;
    const { error } = await supabase.storage.from('site-media').upload(path, file, { upsert: true });
    if (error) return showToast(error.message);
    const { data: pub } = supabase.storage.from('site-media').getPublicUrl(path);
    body.querySelector('#logo-url-inp').value = pub.publicUrl;
    showToast('Logo uploaded — ab Save All Settings dabaa dein!');
  });

  body.querySelector('#settings-form')?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const socials_json = [
      { id: 'youtube', label: 'YouTube par dekhein', href: fd.get('yt_url'), color: '#ff2b2b' },
      { id: 'instagram', label: 'Instagram par follow karein', href: fd.get('ig_url'), color: '#f74c8c' },
      { id: 'facebook', label: 'Facebook par juden', href: fd.get('fb_url'), color: '#3b82f6' },
    ];
    const { error } = await supabase.from('site_settings').update({
      brand_name: fd.get('brand_name'),
      brand_first: fd.get('brand_first'),
      brand_second: fd.get('brand_second'),
      logo_url: fd.get('logo_url'),
      email: fd.get('email'),
      whatsapp_number: fd.get('whatsapp_number'),
      upi_id: fd.get('upi_id'),
      upi_payee_name: fd.get('upi_payee_name'),
      payments_enabled: fd.get('payments_enabled') === 'true',
      socials_json,
      seo_title: fd.get('seo_title'),
      copyright: fd.get('copyright'),
      disclaimer: fd.get('disclaimer'),
      updated_at: new Date().toISOString(),
    }).eq('id', 1);
    if (error) return showToast(error.message);
    showToast('Settings saved! Live site par update ho gaya.');
  });

  body.querySelector('#json-backup-btn')?.addEventListener('click', async () => {
    const r = await apiFetch('/api/admin-export?type=json');
    const blob = await r.blob();
    const u = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = u;
    a.download = 'ankahi-content-backup.json';
    a.click();
    URL.revokeObjectURL(u);
  });
}
