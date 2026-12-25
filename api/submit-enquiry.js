import { getServiceSupabase, checkRateLimit } from './_supabase.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!checkRateLimit(req, 10, 60_000)) {
    return res.status(429).json({ error: 'Bahut zyada requests — thoda ruk kar try karein.' });
  }
  try {
    const { name, email, whatsapp, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Naam, email aur message zaroori hain.' });
    }
    const supabase = getServiceSupabase();
    const { error } = await supabase.from('enquiries').insert({
      name: String(name).trim().slice(0, 100),
      email: String(email).trim().slice(0, 120),
      whatsapp: String(whatsapp || '').trim().slice(0, 20),
      message: String(message).trim().slice(0, 1500),
      status: 'new',
    });
    if (error) return res.status(500).json({ error: 'Enquiry save nahi ho paayi.' });
    return res.status(200).json({ ok: true });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
}
