import crypto from 'node:crypto';
import QRCode from 'qrcode';
import { getServiceSupabase } from './_supabase.js';

export default async function handler(req, res) {
  const supabase = getServiceSupabase();

  if (req.method === 'GET') {
    const token = String(req.query?.token || '').trim();
    const download = req.query?.download === '1';
    if (!token || token.length < 20) {
      return res.status(400).json({ error: 'Invalid order token.' });
    }

    const { data: order, error } = await supabase
      .from('orders')
      .select('id, order_code, pack_id, pack_name, amount, utr, payment_status, delivery_status, download_count, max_downloads, expires_at, created_at')
      .eq('order_token', token)
      .single();

    if (error || !order) {
      return res.status(404).json({ error: 'Order nahi mila.' });
    }

    // Auto-expire if created & past expires_at
    if (order.payment_status === 'created' && new Date(order.expires_at).getTime() < Date.now()) {
      await supabase.from('orders').update({ payment_status: 'expired' }).eq('id', order.id);
      order.payment_status = 'expired';
    }

    const { data: settings } = await supabase
      .from('site_settings')
      .select('whatsapp_number')
      .eq('id', 1)
      .single();

    let downloadUrl = null;
    if (download && order.payment_status === 'paid' && order.delivery_status !== 'revoked') {
      if (order.download_count >= order.max_downloads) {
        return res.status(403).json({ error: `Download limit (${order.max_downloads}) poori ho chuki hai. Admin se contact karein.` });
      }
      const { data: pack } = await supabase
        .from('packs')
        .select('storage_path, slug')
        .eq('id', order.pack_id)
        .single();

      if (pack?.storage_path) {
        const { data: signed } = await supabase.storage
          .from('private-assets')
          .createSignedUrl(pack.storage_path, 600);
        if (signed?.signedUrl) {
          downloadUrl = signed.signedUrl;
          await supabase
            .from('orders')
            .update({
              download_count: order.download_count + 1,
              delivery_status: 'delivered',
              updated_at: new Date().toISOString(),
            })
            .eq('id', order.id);
          order.download_count += 1;
          order.delivery_status = 'delivered';
        }
      }
    }

    return res.status(200).json({
      orderCode: order.order_code,
      packName: order.pack_name,
      amount: order.amount,
      utr: order.utr,
      paymentStatus: order.payment_status,
      deliveryStatus: order.delivery_status,
      downloadCount: order.download_count,
      maxDownloads: order.max_downloads,
      expiresAt: order.expires_at,
      adminWhatsapp: settings?.whatsapp_number || '919999999999',
      downloadUrl,
    });
  }

  // Regenerate fresh QR for an expired/created order
  if (req.method === 'POST') {
    const { orderToken } = req.body || {};
    const token = String(orderToken || '').trim();
    if (!token) return res.status(400).json({ error: 'Token required.' });

    const { data: order } = await supabase
      .from('orders')
      .select('id, order_code, pack_name, amount, payment_status')
      .eq('order_token', token)
      .single();

    if (!order) return res.status(404).json({ error: 'Order nahi mila.' });
    if (!['created', 'expired'].includes(order.payment_status)) {
      return res.status(400).json({ error: 'Is order ka naya QR nahi ban sakta.' });
    }

    const { data: settings } = await supabase
      .from('site_settings')
      .select('upi_id, upi_payee_name')
      .eq('id', 1)
      .single();

    const newCode = `AK-${crypto.randomInt(100000, 999999)}`;
    const expiresAt = new Date(Date.now() + 15 * 60 * 1000).toISOString();
    const upiId = settings?.upi_id || 'ankahikahaaniyaa@upi';
    const payeeName = settings?.upi_payee_name || 'Ankahi Kahaaniyaa';
    const upiIntent =
      `upi://pay?pa=${encodeURIComponent(upiId)}` +
      `&pn=${encodeURIComponent(payeeName)}` +
      `&am=${encodeURIComponent(String(order.amount))}` +
      `&cu=INR` +
      `&tn=${encodeURIComponent(newCode)}`;

    const qrDataUrl = await QRCode.toDataURL(upiIntent, {
      width: 320,
      margin: 2,
      color: { dark: '#070a1a', light: '#fff5e3' },
    });

    await supabase
      .from('orders')
      .update({
        order_code: newCode,
        upi_intent: upiIntent,
        payment_status: 'created',
        expires_at: expiresAt,
        updated_at: new Date().toISOString(),
      })
      .eq('id', order.id);

    return res.status(200).json({
      orderCode: newCode,
      upiIntent,
      qrDataUrl,
      expiresAt,
      upiId,
      upiPayeeName: payeeName,
      amount: order.amount,
    });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
