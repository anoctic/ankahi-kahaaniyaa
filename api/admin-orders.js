import { getServiceSupabase, verifyAdmin } from './_supabase.js';

export default async function handler(req, res) {
  const supabase = getServiceSupabase();
  const user = await verifyAdmin(req, supabase);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });

  if (req.method === 'GET') {
    const { data: orders, error } = await supabase
      .from('orders')
      .select('*')
      .order('created_at', { ascending: false });
    if (error) return res.status(500).json({ error: error.message });

    // Generate temporary signed URLs for payment screenshots
    const enriched = await Promise.all(
      (orders || []).map(async (o) => {
        let screenshotUrl = '';
        if (o.screenshot_path) {
          const { data: s } = await supabase.storage
            .from('private-assets')
            .createSignedUrl(o.screenshot_path, 300);
          screenshotUrl = s?.signedUrl || '';
        }
        return { ...o, screenshotUrl };
      })
    );
    return res.status(200).json({ orders: enriched });
  }

  if (req.method === 'POST') {
    const { orderId, action } = req.body || {};
    if (!orderId || !action) return res.status(400).json({ error: 'orderId and action required' });

    const updates = { updated_at: new Date().toISOString() };
    if (action === 'approve') {
      updates.payment_status = 'paid';
      updates.delivery_status = 'pending';
    } else if (action === 'reject') {
      updates.payment_status = 'rejected';
      updates.delivery_status = 'revoked';
    } else if (action === 'refund') {
      updates.payment_status = 'refunded';
      updates.delivery_status = 'revoked';
    } else if (action === 'deliver') {
      updates.delivery_status = 'delivered';
    } else if (action === 'reset_downloads') {
      updates.download_count = 0;
      updates.delivery_status = 'pending';
    } else {
      return res.status(400).json({ error: 'Unknown action' });
    }

    const { error } = await supabase.from('orders').update(updates).eq('id', orderId);
    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
