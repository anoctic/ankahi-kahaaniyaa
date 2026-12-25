import { createClient } from '@supabase/supabase-js';
import {
  SITE_CONFIG,
  HOME_DATA,
  STORE_DATA,
  MYTHOLOGY_DATA,
  HORROR_3D_DATA,
  LEGAL_DATA,
} from '../data/siteData.js';

const url = import.meta.env.VITE_SUPABASE_URL || '';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const supabase = url && anonKey ? createClient(url, anonKey) : null;

/**
 * Fetches live published content from Supabase and merges it into the in-memory
 * siteData structures. Falls back cleanly to static siteData.js if offline.
 */
export async function loadLiveSiteData() {
  if (!supabase) return false;
  try {
    const [settingsRes, sectionsRes, reelsRes, storeRes, packsRes, genRes, stylesRes, legalRes] =
      await Promise.all([
        supabase.from('site_settings').select('*').eq('id', 1).maybeSingle(),
        supabase.from('site_sections').select('*'),
        supabase.from('reels').select('*').eq('published', true).order('sort_order'),
        supabase.from('store_items').select('*').eq('published', true).order('sort_order'),
        supabase.from('packs').select('id,slug,category,name,price,price_text,tag,cover_url,description,features_json,is_free,sort_order').eq('published', true).order('sort_order'),
        supabase.from('generator_config').select('*').eq('id', 1).maybeSingle(),
        supabase.from('art_styles').select('*').eq('published', true).order('sort_order'),
        supabase.from('legal_pages').select('*').order('sort_order'),
      ]);

    if (settingsRes.data) {
      const s = settingsRes.data;
      SITE_CONFIG.brandName = s.brand_name || SITE_CONFIG.brandName;
      SITE_CONFIG.brandFirst = s.brand_first || SITE_CONFIG.brandFirst;
      SITE_CONFIG.brandSecond = s.brand_second || SITE_CONFIG.brandSecond;
      SITE_CONFIG.logoUrl = s.logo_url || '';
      SITE_CONFIG.tagline = s.tagline || SITE_CONFIG.tagline;
      SITE_CONFIG.email = s.email || SITE_CONFIG.email;
      SITE_CONFIG.whatsappNumber = s.whatsapp_number || SITE_CONFIG.whatsappNumber;
      SITE_CONFIG.announcement = s.announcement || '';
      SITE_CONFIG.copyright = s.copyright || SITE_CONFIG.copyright;
      SITE_CONFIG.disclaimer = s.disclaimer || SITE_CONFIG.disclaimer;
      if (Array.isArray(s.socials_json) && s.socials_json.length) {
        SITE_CONFIG.socials = s.socials_json;
      }
      if (s.seo_title) SITE_CONFIG.pageTitles.home = s.seo_title;
    }

    if (Array.isArray(sectionsRes.data)) {
      const map = Object.fromEntries(sectionsRes.data.map((r) => [r.key, r.data_json]));
      if (map.home_hero) {
        HOME_DATA.hero.image = map.home_hero.image || HOME_DATA.hero.image;
        HOME_DATA.hero.subtext = map.home_hero.subtext || HOME_DATA.hero.subtext;
        HOME_DATA.hero.primaryBtn.label = map.home_hero.primaryLabel || HOME_DATA.hero.primaryBtn.label;
        HOME_DATA.hero.secondaryBtn.label = map.home_hero.secondaryLabel || HOME_DATA.hero.secondaryBtn.label;
      }
      if (map.creators_teaser) {
        HOME_DATA.creatorsTeaser.title = map.creators_teaser.title || HOME_DATA.creatorsTeaser.title;
        HOME_DATA.creatorsTeaser.text = map.creators_teaser.text || HOME_DATA.creatorsTeaser.text;
        HOME_DATA.creatorsTeaser.btnLabel = map.creators_teaser.btnLabel || HOME_DATA.creatorsTeaser.btnLabel;
      }
      if (map.brands_section) {
        HOME_DATA.brandsSection.title = map.brands_section.title || HOME_DATA.brandsSection.title;
        if (Array.isArray(map.brands_section.stats)) HOME_DATA.brandsSection.stats = map.brands_section.stats;
        if (Array.isArray(map.brands_section.features)) HOME_DATA.brandsSection.features = map.brands_section.features;
      }
      if (map.about_section) {
        HOME_DATA.aboutSection.title = map.about_section.title || HOME_DATA.aboutSection.title;
        HOME_DATA.aboutSection.text = map.about_section.text || HOME_DATA.aboutSection.text;
      }
    }

    if (Array.isArray(reelsRes.data) && reelsRes.data.length) {
      const gaon = reelsRes.data.filter((r) => r.shelf === 'gaon').map((r) => ({
        part: r.part_badge,
        title: r.title,
        views: r.views_text,
        cover: r.cover_url,
        href: r.link_url,
      }));
      const mandir = reelsRes.data.filter((r) => r.shelf === 'mandir').map((r) => ({
        part: r.part_badge,
        title: r.title,
        views: r.views_text,
        cover: r.cover_url,
        href: r.link_url,
      }));
      if (gaon.length) HOME_DATA.reelsSection.cards = gaon;
      if (mandir.length) {
        HOME_DATA.reelsSection.mandirShelf.cards = mandir;
        MYTHOLOGY_DATA.fanReels = mandir.map((c) => ({ title: c.title, cover: c.cover, href: c.href }));
      }
    }

    if (Array.isArray(storeRes.data) && storeRes.data.length) {
      const portals = storeRes.data.filter((s) => s.kind === 'portal').map((s) => ({
        id: s.slug,
        title: s.title,
        badge: s.badge,
        href: s.href || `#${s.slug}`,
        video: s.video_url || '',
        cover: s.media_url || '/media/art-khopdi.jpg',
        theme: s.slug === 'mythology' ? 'myth' : 'horror',
      }));
      const soon = storeRes.data.filter((s) => s.kind === 'coming_soon').map((s) => ({
        id: s.slug,
        title: s.title,
        desc: s.description,
        icon: s.icon || 'star',
      }));
      if (portals.length) STORE_DATA.portals = portals;
      if (soon.length) STORE_DATA.comingSoon = soon;
    }

    if (Array.isArray(packsRes.data) && packsRes.data.length) {
      const paid3d = packsRes.data.filter((p) => p.category === 'horror-3d' && !p.is_free).map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        price: p.price,
        priceText: p.price_text || `₹${p.price}`,
        tag: p.tag,
        cover: p.cover_url || '/media/art-khopdi.jpg',
        desc: p.description,
        features: Array.isArray(p.features_json) ? p.features_json : [],
      }));
      if (paid3d.length) HORROR_3D_DATA.packs = paid3d;
    }

    if (genRes.data) {
      const g = genRes.data;
      if (Array.isArray(g.voice_tags_json) && g.voice_tags_json.length) MYTHOLOGY_DATA.step2.tags = g.voice_tags_json;
      if (g.caption_template) MYTHOLOGY_DATA.caption.template = g.caption_template;
      if (Array.isArray(g.notes_json) && g.notes_json.length) MYTHOLOGY_DATA.notes = g.notes_json;
      if (Array.isArray(g.troubleshooting_json) && g.troubleshooting_json.length) MYTHOLOGY_DATA.troubleshooting = g.troubleshooting_json;
      if (Array.isArray(g.faq_json) && g.faq_json.length) HOME_DATA.faq = g.faq_json;
      if (Array.isArray(g.horror_faq_json) && g.horror_faq_json.length) HORROR_3D_DATA.faq = g.horror_faq_json;
    }

    if (Array.isArray(stylesRes.data) && stylesRes.data.length) {
      MYTHOLOGY_DATA.artStyles = stylesRes.data.map((st) => ({
        name: st.name,
        region: st.region,
        code: st.code,
        colors: Array.isArray(st.colors_json) ? st.colors_json : ['#8b1e1e', '#f59e0b', '#fef3c7'],
      }));
    }

    if (Array.isArray(legalRes.data) && legalRes.data.length) {
      LEGAL_DATA.sections = legalRes.data.map((l) => ({
        id: l.slug,
        title: l.title,
        body: l.body,
      }));
    }

    return true;
  } catch {
    return false;
  }
}
