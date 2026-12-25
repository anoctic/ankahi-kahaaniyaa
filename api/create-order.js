import crypto from 'node:crypto';
import QRCode from 'qrcode';
import { getServiceSupabase, checkRateLimit } from './_supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!checkRateLimit(req, 12, 60_000)) {
    return res.status(429).json({ error: 'Bahut zyada requests — 1 minute baad try karein.' });
  }

  try {
    const { packSlug, customerName, customerWhatsapp, customerEmail } = req.body || {};
    const name = String(customerName || '').trim();
    const wa = String(customerWhatsapp || '').replace(/\D/g, '');
    const email = String(customerEmail || '').trim();

    if (name.length < 2 || name.length > 80) {
      return res.status(400).json({ error: 'Sahi naam daalein.' });
    }
    if (wa.length < 10 || wa.length > 15) {
      return res.status(400).json({ error: 'Sahi 10-digit WhatsApp number daalein.' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: 'Sahi email address daalein.' });
    }

    const supabase = getServiceSupabase();

    // Read settings (UPI ID, payee name, payments toggle)
    const { data: settings } = await supabase
      .from('site_settings')
      .select('upi_id, upi_payee_name, payments_enabled, whatsapp_number')
      .eq('id', 1)
      .single();

    if (settings && settings.payments_enabled === false) {
      return res.status(503).json({ error: 'Payments abhi temporary band hain.' });
    }

    // Always read exact price from database — never trust browser price
    const { data: pack, error: packErr } = await supabase
      .from('packs')
      .select('id, slug, name, price, is_free, published')
      .eq('slug', String(packSlug || ''))
      .eq('published', true)
      .single();

    if (packErr || !pack || pack.is_free || pack.price <= 0) {
      return res.status(404).json({ error: 'Selected pack nahi mila.' });
    }

    const orderCode = `AK-${crypto.randomInt(100000, 999999)}`;
    const orderToken = crypto.randomBytes(20).toString('hex');
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();

    const upiId = settings?.upi_id || 'ankahikahaaniyaa@upi';
    const payeeName = settings?.upi_payee_name || 'Ankahi Kahaaniyaa';
    const upiIntent =
      `upi://pay?pa=${encodeURIComponent(upiId)}` +
      `&pn=${encodeURIComponent(payeeName)}` +
      `&am=${encodeURIComponent(String(pack.price))}` +
      `&cu=INR` +
      `&tn=${encodeURIComponent(orderCode)}`;

    const qrDataUrl = await QRCode.toDataURL(upiIntent, {
      width: 320,
      margin: 2,
      color: { dark: '#070a1a', light: '#fff5e3' },
    });

    const { error: insertErr } = await supabase.from('orders').insert({
      order_code: orderCode,
      order_token: orderToken,
      pack_id: pack.id,
      pack_name: pack.name,
      amount: pack.price,
      customer_name: name,
      customer_whatsapp: wa,
      customer_email: email,
      upi_intent: upiIntent,
      payment_status: 'created',
      delivery_status: 'pending',
      expires_at: expiresAt,
    });

    if (insertErr) {
      return res.status(500).json({ error: 'Order create karne mein dikkat aayi.' });
    }

    return res.status(200).json({
      orderCode,
      orderToken,
      packName: pack.name,
      amount: pack.price,
      upiId,
      upiPayeeName: payeeName,
      adminWhatsapp: settings?.whatsapp_number || '919999999999',
      upiIntent,
      qrDataUrl,
      expiresAt,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
