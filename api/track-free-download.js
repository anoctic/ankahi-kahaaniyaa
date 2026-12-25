import { getServiceSupabase } from './_supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  try {
    const { slug } = req.body || {};
    const supabase = getServiceSupabase();
    const { data: pack } = await supabase
      .from('packs')
      .select('id, download_count, storage_path, is_free')
      .eq('slug', String(slug || ''))
      .eq('is_free', true)
      .single();

    if (!pack) return res.status(404).json({ error: 'Free skill not found' });

    await supabase
      .from('packs')
      .update({ download_count: (pack.download_count || 0) + 1 })
      .eq('id', pack.id);

    let signedUrl = null;
    if (pack.storage_path) {
      const { data: signed } = await supabase.storage
        .from('site-media')
        .getPublicUrl(pack.storage_path);
      signedUrl = signed?.publicUrl || null;
    }

    return res.status(200).json({ ok: true, downloadUrl: signedUrl });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
