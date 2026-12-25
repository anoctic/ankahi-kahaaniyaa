import { iconSvg } from '../assets/art.js';
import { showToast } from './router.js';

let timerInterval = null;

function clearTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function initCheckoutModal() {
  window.addEventListener('ak:open-checkout', (e) => {
    const pack = e.detail;
    const dlg = document.getElementById('pay');
    if (!dlg || !pack) return;
    openCustomerStep(dlg, pack);
    dlg.showModal();
  });
}

function openCustomerStep(dlg, pack) {
  clearTimer();
  dlg.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
      <h3 id="pay-title" style="margin:0;">${pack.name} — ${pack.priceText}</h3>
      <button type="button" id="pay-x" aria-label="Band karein" style="background:rgba(255,255,255,0.1); border:0; color:#fff; width:34px; height:34px; border-radius:50%; cursor:pointer;">✕</button>
    </div>
    <p style="color:var(--dim); font-size:0.9rem; margin:0 0 16px;">
      Apni details daalein — agle step mein aapke order ke liye dynamic UPI QR code banega.
    </p>
    <form id="checkout-form" style="display:grid; gap:12px;">
      <input class="field-input" name="name" required placeholder="Aapka poora naam" aria-label="Aapka naam" />
      <input class="field-input" name="whatsapp" required type="tel" placeholder="10-digit WhatsApp number" aria-label="WhatsApp number" />
      <input class="field-input" name="email" required type="email" placeholder="Email address (download link ke liye)" aria-label="Email address" />
      <p id="co-err" style="color:#ff6b6b; font-size:0.86rem; margin:0;" hidden></p>
      <button type="submit" class="btn" id="co-submit" style="width:100%; justify-content:center;">
        <span class="ib">${iconSvg('store', 18)}</span>
        <span>UPI QR Generate karein (${pack.priceText})</span>
      </button>
    </form>
  `;

  dlg.querySelector('#pay-x')?.addEventListener('click', () => dlg.close());

  const form = dlg.querySelector('#checkout-form');
  const errEl = dlg.querySelector('#co-err');
  const submitBtn = dlg.querySelector('#co-submit');

  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    errEl.hidden = true;
    submitBtn.disabled = true;
    submitBtn.querySelector('span:last-child').textContent = 'QR ban raha hai...';

    const fd = new FormData(form);
    try {
      const resp = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          packSlug: pack.slug || '3d-skill',
          customerName: fd.get('name'),
          customerWhatsapp: fd.get('whatsapp'),
          customerEmail: fd.get('email'),
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'Order create nahi ho paaya.');
      openQrStep(dlg, data);
    } catch (err) {
      errEl.textContent = err.message;
      errEl.hidden = false;
      submitBtn.disabled = false;
      submitBtn.querySelector('span:last-child').textContent = `UPI QR Generate karein (${pack.priceText})`;
    }
  });
}

function openQrStep(dlg, order) {
  clearTimer();
  dlg.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
      <h3 id="pay-title" style="margin:0;">Scan &amp; Pay ₹${order.amount}</h3>
      <button type="button" id="pay-x" aria-label="Band karein" style="background:rgba(255,255,255,0.1); border:0; color:#fff; width:34px; height:34px; border-radius:50%; cursor:pointer;">✕</button>
    </div>

    <div style="text-align:center; background:var(--kagaz); color:var(--syahi); border-radius:20px; padding:16px; margin-bottom:14px;">
      <img src="${order.qrDataUrl}" alt="Dynamic UPI QR Code" style="width:210px; height:210px; display:block; margin:0 auto 8px; border-radius:12px;" />
      <div style="font:700 1.25rem/1.1 var(--cover);">Order: ${order.orderCode} • ₹${order.amount}</div>
      <div style="font-size:0.84rem; margin-top:4px; display:flex; justify-content:center; align-items:center; gap:8px;">
        <span>UPI ID: <b>${order.upiId}</b></span>
        <button type="button" id="copy-upi-btn" style="border:0; background:#1d1206; color:var(--sona); border-radius:8px; padding:4px 9px; font-size:0.76rem; cursor:pointer;">Copy</button>
      </div>
      <div id="qr-timer" style="font:700 0.84rem/1 var(--btn); color:#b7241a; margin-top:8px;">Valid for 15:00</div>
    </div>

    <div class="btns" style="margin-bottom:14px; justify-content:center;">
      <a class="btn" href="${order.upiIntent}" style="min-height:48px;">
        <span class="ib">${iconSvg('play', 16)}</span>
        <span>UPI app se pay karein</span>
      </a>
      <button type="button" class="btn two" id="regen-qr-btn" style="min-height:48px;" hidden>
        <span class="ib">${iconSvg('refresh', 16)}</span>
        <span>Naya QR banayein</span>
      </button>
    </div>

    <p style="font-size:0.8rem; color:var(--dim); margin:0 0 12px; line-height:1.45;">
      Kyunki yeh direct UPI payment hai (koi gateway nahi), payment ke baad manual verification mein thoda samay lag sakta hai.
    </p>

    <form id="utr-form" style="display:grid; gap:10px;">
      <input class="field-input" name="utr" required placeholder="12-digit UTR / UPI Reference Number daalein" aria-label="UTR Number" />
      <label style="font-size:0.82rem; color:var(--dim);">
        Payment screenshot (optional, max 4MB):
        <input type="file" name="screenshot" accept="image/png,image/jpeg,image/webp" style="display:block; margin-top:4px; font-size:0.82rem;" />
      </label>
      <p id="utr-err" style="color:#ff6b6b; font-size:0.84rem; margin:0;" hidden></p>
      <button type="submit" class="btn" id="utr-submit" style="width:100%; justify-content:center;">
        <span class="ib">${iconSvg('check', 18)}</span>
        <span>Maine payment kar diya — UTR submit karein</span>
      </button>
    </form>
  `;

  dlg.querySelector('#pay-x')?.addEventListener('click', () => {
    clearTimer();
    dlg.close();
  });

  dlg.querySelector('#copy-upi-btn')?.addEventListener('click', async () => {
    await navigator.clipboard.writeText(order.upiId);
    showToast('UPI ID copy ho gaya!');
  });

  const timerEl = dlg.querySelector('#qr-timer');
  const regenBtn = dlg.querySelector('#regen-qr-btn');
  const expiryMs = new Date(order.expiresAt).getTime();

  function updateTimer() {
    const left = Math.max(0, Math.floor((expiryMs - Date.now()) / 1000));
    const m = String(Math.floor(left / 60)).padStart(2, '0');
    const s = String(left % 60).padStart(2, '0');
    if (timerEl) timerEl.textContent = left > 0 ? `QR valid: ${m}:${s}` : 'QR expire ho gaya hai!';
    if (left <= 0) {
      clearTimer();
      if (regenBtn) regenBtn.hidden = false;
    }
  }
  updateTimer();
  timerInterval = setInterval(updateTimer, 1000);

  regenBtn?.addEventListener('click', async () => {
    regenBtn.disabled = true;
    const resp = await fetch('/api/order-status', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ orderToken: order.orderToken }),
    });
    const fresh = await resp.json();
    if (resp.ok) openQrStep(dlg, { ...order, ...fresh });
  });

  const utrForm = dlg.querySelector('#utr-form');
  const utrErr = dlg.querySelector('#utr-err');
  const utrBtn = dlg.querySelector('#utr-submit');

  utrForm.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    utrErr.hidden = true;
    utrBtn.disabled = true;
    utrBtn.querySelector('span:last-child').textContent = 'Submit ho raha hai...';

    const fd = new FormData(utrForm);
    const file = fd.get('screenshot');
    let screenshotBase64 = '';
    let screenshotMime = '';
    if (file && file.size > 0) {
      screenshotBase64 = await fileToBase64(file);
      screenshotMime = file.type;
    }

    try {
      const resp = await fetch('/api/submit-utr', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          orderToken: order.orderToken,
          utr: fd.get('utr'),
          screenshotBase64,
          screenshotMime,
        }),
      });
      const data = await resp.json();
      if (!resp.ok) throw new Error(data.error || 'UTR submit nahi ho paaya.');
      clearTimer();
      openSubmittedStep(dlg, order);
    } catch (err) {
      utrErr.textContent = err.message;
      utrErr.hidden = false;
      utrBtn.disabled = false;
      utrBtn.querySelector('span:last-child').textContent = 'Maine payment kar diya — UTR submit karein';
    }
  });
}

function openSubmittedStep(dlg, order) {
  const statusUrl = `${location.origin}/#order/${order.orderToken}`;
  const waMsg = encodeURIComponent(
    `Namaste! Maine ${order.packName} (₹${order.amount}) ke liye payment kar diya hai. Order ID: ${order.orderCode}. Please verify kar dein.`
  );
  const waHref = `https://wa.me/${order.adminWhatsapp || '919999999999'}?text=${waMsg}`;

  dlg.innerHTML = `
    <h3 id="pay-title" style="margin-top:0; color:var(--sona);">Payment mil gaya hai, verification chal raha hai!</h3>
    <p style="color:var(--dim); font-size:0.94rem;">
      Order ID: <b style="color:#fff;">${order.orderCode}</b> • Amount: <b style="color:#fff;">₹${order.amount}</b>
    </p>
    <p style="color:var(--dim); font-size:0.86rem;">
      Aap apna order status aur download link is private page par kabhi bhi check kar sakte hain:
    </p>
    <div class="btns" style="margin:14px 0;">
      <a class="btn" href="#order/${order.orderToken}" id="go-order-status">
        <span class="ib">${iconSvg('eye', 18)}</span>
        <span>Order Status dekhein</span>
      </a>
      <a class="btn two" href="${waHref}" target="_blank" rel="noopener">
        <span class="ib">${iconSvg('handshake', 18)}</span>
        <span>WhatsApp par fast approval</span>
      </a>
    </div>
    <p style="font-size:0.78rem; color:var(--dim); word-break:break-all;">Private link: ${statusUrl}</p>
  `;
  dlg.querySelector('#go-order-status')?.addEventListener('click', () => dlg.close());
}

/** Private Order Status View (#order/<token>) */
export async function renderOrderStatusView(token) {
  const main = document.getElementById('main');
  main.innerHTML = `
    <section class="sec" style="padding-top:42px;">
      <div class="wrap" style="max-width:620px;">
        <p class="eyebrow">ORDER STATUS</p>
        <h2>Loading order...</h2>
      </div>
    </section>
  `;

  try {
    const resp = await fetch(`/api/order-status?token=${encodeURIComponent(token)}`);
    const data = await resp.json();
    if (!resp.ok) throw new Error(data.error || 'Order nahi mila.');

    const statusColors = {
      created: 'var(--sona)',
      pending_verification: '#fbbf24',
      paid: '#22c55e',
      rejected: '#ef4444',
      expired: '#94a3b8',
      refunded: '#f97316',
    };

    const statusLabels = {
      created: 'Payment pending hai',
      pending_verification: 'Verification chal raha hai (Manual check)',
      paid: 'Payment Verified! Download taiyaar hai',
      rejected: 'Payment verify nahi ho paaya',
      expired: 'QR expire ho gaya',
      refunded: 'Order refunded — download band hai',
    };

    const waHref = `https://wa.me/${data.adminWhatsapp}?text=${encodeURIComponent(
      `Namaste, mera Order ID ${data.orderCode} (${data.packName}) ke baare mein madad chahiye.`
    )}`;

    main.innerHTML = `
      <section class="sec" style="padding-top:42px;">
        <div class="wrap" style="max-width:620px;">
          <p class="eyebrow">PRIVATE ORDER PAGE</p>
          <h2>${data.orderCode}</h2>
          <div class="step-card">
            <p style="margin:0 0 8px;">Pack: <b>${data.packName}</b> (₹${data.amount})</p>
            <p style="margin:0 0 8px;">UTR: <b>${data.utr || '—'}</b></p>
            <p style="margin:0 0 14px;">Status: <b style="color:${statusColors[data.paymentStatus] || '#fff'};">${statusLabels[data.paymentStatus] || data.paymentStatus}</b></p>
            ${
              data.paymentStatus === 'paid' && data.deliveryStatus !== 'revoked'
                ? `
              <p style="color:var(--dim); font-size:0.86rem;">Downloads used: ${data.downloadCount} / ${data.maxDownloads}</p>
              <button type="button" class="btn" id="unlock-dl-btn">
                <span class="ib">${iconSvg('download', 18)}</span>
                <span>Pack ZIP Download karein</span>
              </button>
            `
                : `
              <div class="btns">
                <button type="button" class="btn two" id="refresh-status-btn">
                  <span class="ib">${iconSvg('refresh', 18)}</span>
                  <span>Status Refresh karein</span>
                </button>
                <a class="btn" href="${waHref}" target="_blank" rel="noopener">
                  <span class="ib">${iconSvg('handshake', 18)}</span>
                  <span>WhatsApp Help</span>
                </a>
              </div>
            `
            }
          </div>
        </div>
      </section>
    `;

    document.getElementById('refresh-status-btn')?.addEventListener('click', () => {
      renderOrderStatusView(token);
    });

    document.getElementById('unlock-dl-btn')?.addEventListener('click', async () => {
      const r = await fetch(`/api/order-status?token=${encodeURIComponent(token)}&download=1`);
      const d = await r.json();
      if (!r.ok) {
        showToast(d.error || 'Download error');
        return;
      }
      if (d.downloadUrl) {
        window.open(d.downloadUrl, '_blank', 'noopener');
        showToast('Download shuru ho gaya!');
        renderOrderStatusView(token);
      } else {
        showToast('Admin ne abhi ZIP upload nahi ki hai.');
      }
    });
  } catch (err) {
    main.innerHTML = `
      <section class="sec" style="padding-top:42px;">
        <div class="wrap" style="max-width:620px;">
          <h2>Order nahi mila</h2>
          <p class="lead">${err.message}</p>
          <a class="btn" href="#home"><span>Home par wapas jaayein</span></a>
        </div>
      </section>
    `;
  }
}
