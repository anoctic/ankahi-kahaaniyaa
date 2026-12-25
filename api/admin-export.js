import { getServiceSupabase, verifyAdmin } from './_supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const supabase = getServiceSupabase();
  const user = await verifyAdmin(req, supabase);
  if (!user) return res.status(401).json({ error: 'Unauthorized' });

  const type = req.query?.type || 'json';

  if (type === 'csv') {
    const { data: orders } = await supabase
      .from('orders')
      .select('order_code,customer_name,customer_whatsapp,customer_email,pack_name,amount,utr,payment_status,delivery_status,download_count,created_at')
      .order('created_at', { ascending: false });

    const headers = [
      'order_code', 'customer_name', 'customer_whatsapp', 'customer_email',
      'pack_name', 'amount', 'utr', 'payment_status', 'delivery_status', 'download_count', 'created_at',
    ];
    const rows = (orders || []).map((o) =>
      headers.map((h) => `"${String(o[h] ?? '').replaceAll('"', '""')}"`).join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="ankahi-orders.csv"');
    return res.status(200).send(csv);
  }

  // Full JSON content backup
  const [settings, sections, reels, store, packs, gen, styles, legal] = await Promise.all([
    supabase.from('site_settings').select('*'),
    supabase.from('site_sections').select('*'),
    supabase.from('reels').select('*'),
    supabase.from('store_items').select('*'),
    supabase.from('packs').select('*'),
    supabase.from('generator_config').select('*'),
    supabase.from('art_styles').select('*'),
    supabase.from('legal_pages').select('*'),
  ]);

  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Content-Disposition', 'attachment; filename="ankahi-content-backup.json"');
  return res.status(200).json({
    exportedAt: new Date().toISOString(),
    site_settings: settings.data,
    site_sections: sections.data,
    reels: reels.data,
    store_items: store.data,
    packs: packs.data,
    generator_config: gen.data,
    art_styles: styles.data,
    legal_pages: legal.data,
  });
}
