import { getServiceSupabase, checkRateLimit } from './_supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!checkRateLimit(req, 15, 60_000)) {
    return res.status(429).json({ error: 'Bahut zyada requests — thoda ruk kar try karein.' });
  }

  try {
    const { orderToken, utr, screenshotBase64, screenshotMime } = req.body || {};
    const token = String(orderToken || '').trim();
    const cleanUtr = String(utr || '').trim().toUpperCase();

    if (!token || token.length < 20) {
      return res.status(400).json({ error: 'Invalid order token.' });
    }
    if (!/^[A-Z0-9]{8,24}$/.test(cleanUtr)) {
      return res.status(400).json({ error: 'Sahi UTR / Transaction Reference Number daalein (8–24 letters/numbers).' });
    }

    const supabase = getServiceSupabase();

    const { data: order, error: findErr } = await supabase
      .from('orders')
      .select('id, order_code, payment_status, expires_at')
      .eq('order_token', token)
      .single();

    if (findErr || !order) {
      return res.status(404).json({ error: 'Order nahi mila.' });
    }
    if (order.payment_status === 'paid') {
      return res.status(400).json({ error: 'Yeh order pehle hi verify ho chuka hai.' });
    }
    if (new Date(order.expires_at).getTime() < Date.now() && order.payment_status === 'created') {
      await supabase.from('orders').update({ payment_status: 'expired' }).eq('id', order.id);
      return res.status(400).json({ error: 'QR expire ho gaya hai — naya QR generate karein.' });
    }

    // Duplicate UTR check across other orders
    const { data: dup } = await supabase
      .from('orders')
      .select('id')
      .eq('utr', cleanUtr)
      .neq('id', order.id)
      .maybeSingle();

    if (dup) {
      return res.status(409).json({ error: 'Yeh UTR number pehle hi kisi aur order mein use ho chuka hai.' });
    }

    // Optional payment screenshot upload to private-assets
    let screenshotPath = '';
    if (screenshotBase64 && typeof screenshotBase64 === 'string') {
      const allowed = new Set(['image/png', 'image/jpeg', 'image/webp']);
      const mime = allowed.has(screenshotMime) ? screenshotMime : 'image/jpeg';
      const base64Body = screenshotBase64.replace(/^data:[^;]+;base64,/, '');
      const buf = Buffer.from(base64Body, 'base64');
      if (buf.length > 4 * 1024 * 1024) {
        return res.status(400).json({ error: 'Screenshot 4MB se chhota hona chahiye.' });
      }
      const ext = mime === 'image/png' ? 'png' : mime === 'image/webp' ? 'webp' : 'jpg';
      const path = `screenshots/${order.order_code}-${Date.now()}.${ext}`;
      const { error: upErr } = await supabase.storage
        .from('private-assets')
        .upload(path, buf, { contentType: mime, upsert: true });
      if (!upErr) screenshotPath = path;
    }

    const { error: updErr } = await supabase
      .from('orders')
      .update({
        utr: cleanUtr,
        screenshot_path: screenshotPath,
        payment_status: 'pending_verification',
        updated_at: new Date().toISOString(),
      })
      .eq('id', order.id);

    if (updErr) {
      if (updErr.code === '23505') {
        return res.status(409).json({ error: 'Yeh UTR number pehle hi kisi aur order mein use ho chuka hai.' });
      }
      return res.status(500).json({ error: 'UTR save karne mein dikkat aayi.' });
    }

    return res.status(200).json({
      ok: true,
      orderCode: order.order_code,
      paymentStatus: 'pending_verification',
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Server error' });
  }
}
