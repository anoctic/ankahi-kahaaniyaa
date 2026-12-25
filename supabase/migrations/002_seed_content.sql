-- Seed initial content for Ankahi Kahaaniyaa (idempotent)

insert into public.site_settings (
  id, brand_name, brand_first, brand_second, tagline, email, whatsapp_number,
  upi_id, upi_payee_name, payments_enabled, seo_title, seo_description,
  socials_json, copyright, disclaimer
) values (
  1,
  'Ankahi Kahaaniyaa',
  'Ankahi',
  'Kahaaniyaa',
  'Har kahani ke peeche ek kyu',
  'ankahikahaaniyaa@gmail.com',
  '919999999999',
  'ankahikahaaniyaa@upi',
  'Ankahi Kahaaniyaa',
  true,
  'Ankahi Kahaaniyaa — Har kahani ke peeche ek kyu',
  'Mythology aur horror ki animated reels, free Claude skills, 12 art styles aur voiceover prompts.',
  '[
    {"id":"youtube","label":"YouTube par dekhein","href":"https://www.youtube.com/@ankahikahaaniyaa","color":"#ff2b2b"},
    {"id":"instagram","label":"Instagram par follow karein","href":"https://www.instagram.com/ankahi.kahaaniyaa/","color":"#f74c8c"},
    {"id":"facebook","label":"Facebook par juden","href":"https://www.facebook.com/ankahi.kahaaniyaa/","color":"#3b82f6"}
  ]'::jsonb,
  '© 2026 Ankahi Kahaaniyaa. Sabhi adhikar surakshit.',
  'Yahan dikhayi gayi kahaniyan lok-kathaon, dharmik granthon aur kalpanik horror par aadharit hain. Kisi bhi vyakti ya sthan se samanta sirf ittefaq hogi.'
) on conflict (id) do nothing;

insert into public.site_sections (key, data_json) values
  ('home_hero', '{"image":"/media/hero-home.jpg","subtext":"Mythology aur horror ki animated reels, jo pichhle 30 din mein 53 million baar dekhi gayi hain.","primaryLabel":"Reels dekhein","secondaryLabel":"Skill Store"}'::jsonb),
  ('creators_teaser', '{"title":"Ab aap banaiye","text":"Jo system hum apni reels banane ke liye use karte hain — scripts, Claude skills, 12 art styles aur voice tags — woh ab aapke liye khula hai.","btnLabel":"Skill Store kholein"}'::jsonb),
  ('brands_section', '{"title":"Brands ke liye reels","stats":[{"number":"53 million","caption":"views pichhle 30 din mein, Instagram par"},{"number":"100K","caption":"log Instagram par follow karte hain"},{"number":"22.3 million","caption":"views sirf pichhle ek hafte mein"}],"features":[{"title":"Story integration","desc":"Seedha ad nahi — aisi lok-katha ya rahasya jisme aapka product natural lage aur log poori reel dekhein."},{"title":"Alag animated reel","desc":"Pehli 2 second ka hook, 3D/2D stitched-cloth visuals aur Hinglish voiceover jo watch-time badhata hai."},{"title":"Reel aur story","desc":"Instagram Reels, YouTube Shorts aur Facebook par ek saath launch — bina kisi fake boost ke."}]}'::jsonb),
  ('about_section', '{"title":"Ankahi Kahaaniyaa kya hai?","text":"Har purani kahani ke peeche ek \"kyu\" chhupa hota hai. Hum wahi rahasya, lok-kathaayein aur darawne kisse aapke saamne late hain — 1 minute ke cinematic animated format mein."}'::jsonb)
on conflict (key) do nothing;

insert into public.reels (shelf, part_badge, title, views_text, cover_url, link_url, sort_order) values
  ('gaon', 'PART 1', 'Aaine Wali Ladki', '12.4M', '/media/reel-1.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 1),
  ('gaon', 'PART 2', 'Chai Ka Teesra Cup', '9.8M', '/media/reel-2.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 2),
  ('gaon', 'PART 3', 'Teesra Darwaza', '8.1M', '/media/reel-3.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 3),
  ('gaon', 'PART 4', 'Teesra Chaukhat', '7.5M', '/media/reel-4.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 4),
  ('gaon', 'PART 5', 'Raat Ka Chaukidar', '6.2M', '/media/reel-5.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 5),
  ('gaon', 'PART 6', 'Shamshan Ki Aag', '5.4M', '/media/reel-6.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 6),
  ('gaon', 'PART 7', 'Akhiri Sach', '4.9M', '/media/reel-7.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 7),
  ('mandir', 'PART 1', 'Kaal Bhairav', '6.1M', '/media/mandir-1.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 1),
  ('mandir', 'PART 2', 'Chalda Mahasu', '4.4M', '/media/mandir-2.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 2),
  ('mandir', 'PART 3', 'Kalighat Shakti', '5.3M', '/media/mandir-3.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 3),
  ('mandir', 'PART 4', 'Tirupati Balaji', '7.2M', '/media/mandir-4.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 4),
  ('mandir', 'PART 5', 'Banke Bihari', '5.9M', '/media/mandir-5.jpg', 'https://www.instagram.com/ankahi.kahaaniyaa/', 5);

insert into public.store_items (kind, slug, title, badge, description, media_url, video_url, href, icon, sort_order) values
  ('portal', 'mythology', 'Mythology', 'Sab kuch free', 'Prompts, voice tags aur 12 Indian art styles.', '/media/mandir-1.jpg', '/media/loop-sandhya.mp4', '#mythology', 'temple', 1),
  ('portal', 'horror', 'Horror', '2D free, 3D paid', '2D paper-shadow (free) ya 3D stitched-cloth packs.', '/media/art-khopdi.jpg', '', '#horror', 'skull', 2),
  ('coming_soon', 'itihaas', 'Itihaas', 'Jald aa raha hai', 'Bhule hue yuddh aur rajyon ki kahaniyan', '', '', '', 'temple', 1),
  ('coming_soon', 'bachche', 'Bachchon ki kahani', 'Jald aa raha hai', 'Panchatantra aur naitik kathaayein', '', '', '', 'star', 2),
  ('coming_soon', 'thumbnail', 'Thumbnail', 'Jald aa raha hai', 'High-CTR horror aur mythology covers', '', '', '', 'reels', 3),
  ('coming_soon', 'growth', 'Growth formula', 'Jald aa raha hai', '53M views laane wala hook system', '', '', '', 'eye', 4),
  ('coming_soon', 'trial', 'Trial reel system', 'Jald aa raha hai', 'Naye account par pehli 10 reels test', '', '', '', 'play', 5)
on conflict (slug) do nothing;

insert into public.packs (slug, category, name, price, price_text, tag, cover_url, description, features_json, is_free, storage_path, sort_order) values
  ('mythology-free', 'mythology', 'Mythology Reel Skill', 0, 'Free', 'Free', '/media/mandir-1.jpg', 'Ek ZIP file jo Claude ko aapke personal reel director mein badal deti hai.', '["9:16 vertical mobile-first animated scenes","12 authentic Indian folk & temple art styles","Auto Hinglish hook + emotional cliffhanger","Zero external image AI — pure code visuals","Caption + hashtag formula included","100% free — no license key required"]'::jsonb, true, '', 1),
  ('horror-2d-free', 'horror-2d', '2D Horror Skill', 0, 'Free', 'Free', '/media/art-2d.jpg', 'Kaagaz ki parchhaiyon wala horror. Saari tasveerein Claude khud banata hai.', '["Chhoti horror kahani ka format, aur 8 taiyaar kahaniyan","Paper-cutout moonlit silhouette scene generator","Rain, fog, aur flickering lantern CSS/SVG animations","Dark suspense Hinglish voiceover pacing guide","Zero external tools — seedha Claude mein chalta hai"]'::jsonb, true, '', 2),
  ('3d-skill', 'horror-3d', '3D Skill', 499, '₹499', 'Most Popular', '/media/art-khopdi.jpg', '3D horror reel banane ki poori Claude skill + lighting system.', '["Complete 3D stitched-cloth prompt architecture","Camera angle, rim-light aur glowing eyes formulas","7-part viral series cliffhanger blueprint","10 ready-to-animate horror scripts","Lifetime updates included"]'::jsonb, false, 'packs/3d-skill.zip', 1),
  ('voice-character', 'horror-3d', 'Voice aur Character', 299, '₹299', 'Starter', '/media/art-amma.jpg', '5 haunted character prompts + dark narrator voice settings.', '["5 signature 3D stitched-cloth character sheets","ElevenLabs horror narrator & ghost voice presets","Pacing & jump-scare sound timing guide","Dialogue emotion tag cheat-sheet","Instant starter prompt guide"]'::jsonb, false, 'packs/voice-character.zip', 2),
  ('a-to-z-set', 'horror-3d', 'A to Z Set', 999, '₹999', 'Complete Bundle', '/media/art-pujari.jpg', '3D Skill + Voice & Characters + SFX pack + Thumbnail kit.', '["3D Skill + Voice aur Character dono shamil","25 custom horror SFX cues & ambience map","Viral Reel cover & typography kit","Priority WhatsApp support for first 3 reels","Lifetime updates on all future packs"]'::jsonb, false, 'packs/a-to-z-set.zip', 3)
on conflict (slug) do nothing;

insert into public.generator_config (
  id, voice_tags_json, caption_template, notes_json, troubleshooting_json, faq_json, horror_faq_json
) values (
  1,
  '["[excited]","[whispers]","[serious]","[dramatic]","[curious]","[awe]","[sad]","[intense]","[pause]","[slowly]","[gasps]","[reverent]"]'::jsonb,
  E'Kya aap yeh sach jaante the? 👇\n\n[1 line ka sabse bada suspense sawaal]\n\nPoori kahani dekhne ke liye end tak rukein aur comment mein "HAR HAR MAHADEV" ya apni raay zaroor likhein.\n\nSave karein taaki yeh gyan kho na jaaye! 🔖\n\n#ankahikahaaniyaa #indianmythology #hindumythology #sanatandharma #hindireels #mysteryreels',
  '[{"title":"Hook 2 second ka rakhein","text":"Pehli line mein hi \"kyun\" ya \"kaise\" wala sawaal poochhein."},{"title":"Captions bade rakhein","text":"Screen ke beech-neeche bold Hindi/Hinglish captions viewer ko rokte hain."},{"title":"Mandir audio halka rakhein","text":"Background shankh/ghanti ki awaaz voiceover se -18dB neeche rakhein."},{"title":"Roz 1 reel, 21 din","text":"Algorithm ko style samajhne ke liye kam se kam 21 reels lagatar daalein."}]'::jsonb,
  '[{"q":"Free awaaz ki seema (ElevenLabs limit)","a":"ElevenLabs free plan mein har mahine 10,000 characters milte hain — jo aaram se 12–15 reels ke liye kaafi hai."},{"q":"Claude awaaz nahi sunta","a":"Claude sirf script aur visual code banata hai. Audio MP3 aapko ElevenLabs se download karke sync karna hoga."},{"q":"Sudhaar saaf shabdon mein maangein","a":"Agar koi scene pasand na aaye toh Claude ko seedha bolein: \"Scene 3 ka background aur dark karo\"."},{"q":"Post se pehle fact-check zaroor karein","a":"Post karne se pehle 30 second Google par tathya zaroor verify karein."}]'::jsonb,
  '[{"q":"Kya Mythology aur 2D Horror skills sach mein free hain?","a":"Haan, 100% free. Aap seedha ZIP file download kar sakte hain, prompts copy kar sakte hain aur bina kisi subscription ke apni reels bana sakte hain."},{"q":"In skills ko chalane ke liye kya chahiye?","a":"Sirf Claude (free ya Pro), ElevenLabs ka free account voiceover ke liye, aur koi bhi basic video editor jaise CapCut ya VN."},{"q":"Kya bina image ya video AI ke reels ban sakti hain?","a":"Bilkul! 2D Horror aur Mythology skills mein Claude khud SVG aur HTML/Canvas visuals generate karta hai."},{"q":"3D Horror packs mein kya alag milta hai?","a":"3D Horror packs mein hamara stitched-cloth 3D character system, lighting setup, camera movement prompts aur dark horror voice presets shamil hain."},{"q":"Kya main in reels ko YouTube aur Instagram par monetize kar sakta hoon?","a":"Haan, aapki banayi gayi script, awaaz aur video aapki apni hoti hai."},{"q":"Brand collaboration ke liye kaise contact karein?","a":"Brands section mein \"Brand brief bhejein\" par tap karein ya ankahikahaaniyaa@gmail.com par email bhejein."}]'::jsonb,
  '[{"q":"Payment aur verification kaise kaam karta hai?","a":"Order create karne par dynamic UPI QR code banta hai. Payment ke baad UTR submit karein — verification ke baad download unlock ho jaata hai."},{"q":"Kya ₹499 ke baad koi monthly fee hai?","a":"Nahi, yeh ek-baar ka payment hai."},{"q":"Refund policy kya hai?","a":"Digital files download hone ke baad refund nahi hota. Poori jaankari #refund par dekhein."}]'::jsonb
) on conflict (id) do nothing;

insert into public.art_styles (name, region, code, colors_json, sort_order) values
  ('Pattachitra', 'Odisha', 'pattachitra-scroll-gold', '["#8b1e1e","#f59e0b","#fef3c7"]', 1),
  ('Kathputli', 'Rajasthan', 'kathputli-puppet-stage', '["#9a3412","#facc15","#fed7aa"]', 2),
  ('Kahani kitaab', 'Classic', 'storybook-ink-wash', '["#1e293b","#fbbf24","#f8fafc"]', 3),
  ('Watercolor', 'Bengal', 'bengal-watercolor-soft', '["#0f766e","#fcd34d","#ecfeff"]', 4),
  ('Madhubani', 'Bihar', 'madhubani-line-motif', '["#b91c1c","#eab308","#fef08a"]', 5),
  ('Warli', 'Maharashtra', 'warli-chalk-earth', '["#78350f","#fde68a","#fffbeb"]', 6),
  ('Kalighat', 'Kolkata', 'kalighat-bold-brush', '["#7f1d1d","#fb923c","#fef2f2"]', 7),
  ('Gond', 'MP', 'gond-dot-tribal', '["#065f46","#f59e0b","#d1fae5"]', 8),
  ('Pahari', 'Himachal', 'pahari-miniature-mist', '["#1e3a8a","#fbbf24","#dbeafe"]', 9),
  ('Tanjore', 'Tamil Nadu', 'tanjore-gold-foil', '["#451a03","#facc15","#fef08a"]', 10),
  ('Chhaya kathputli', 'Andhra', 'tholu-bommalata-shadow', '["#31102f","#fb7185","#fde047"]', 11),
  ('Andheri roshni', 'Cinematic', 'chiaroscuro-diya-glow', '["#090d1f","#ff5722","#ffc61f"]', 12);

insert into public.legal_pages (slug, title, body, sort_order) values
  ('terms', 'Terms of use', 'Ankahi Kahaaniyaa ke free skills aur prompts sirf creative aur educational upyog ke liye hain. Aap inse banayi gayi apni original reels ko kisi bhi social platform par post aur monetize kar sakte hain, lekin hamari original ZIP files ko bina permission ke dobara bechna mana hai.', 1),
  ('privacy', 'Privacy policy', 'Prompt generator mein aapke dwara type kiye gaye topic, handle aur script sirf aapke apne browser ke localStorage mein save hote hain. Paid orders ke liye diya gaya naam, WhatsApp aur email sirf order delivery aur support ke liye upyog hota hai.', 2),
  ('refund', 'Refund policy', 'Kyunki 3D Horror packs digital downloadable products hain, ek baar access milne ke baad refund sambhav nahi hai. Kisi bhi technical dikkat ke liye ankahikahaaniyaa@gmail.com par sampark karein.', 3),
  ('copyright', 'Copyright', 'Ankahi Kahaaniyaa naam, logo, aur original horror series ke characters par Ankahi Kahaaniyaa ka copyright hai. Free skills se banayi gayi aapki apni kahaniyon par aapka poora haq hoga.', 4)
on conflict (slug) do nothing;
