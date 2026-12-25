/**
 * Centralized site configuration and content data for Ankahi Kahaaniyaa.
 * All public copy, media paths, prices, prompts, and links live here
 * (and are overridden by live Supabase data when connected).
 */

export const SITE_CONFIG = {
  brandName: 'Ankahi Kahaaniyaa',
  brandFirst: 'Ankahi',
  brandSecond: 'Kahaaniyaa',
  logoUrl: '',
  tagline: 'Har kahani ke peeche ek kyu',
  email: 'ankahikahaaniyaa@gmail.com',
  whatsappNumber: '919999999999',
  upiId: 'ankahikahaaniyaa@upi',
  upiPayeeName: 'Ankahi Kahaaniyaa',
  paymentsEnabled: true,
  announcement: '',
  copyright: '© 2026 Ankahi Kahaaniyaa. Sabhi adhikar surakshit.',
  disclaimer:
    'Yahan dikhayi gayi kahaniyan lok-kathaon, dharmik granthon aur kalpanik horror par aadharit hain. Kisi bhi vyakti ya sthan se samanta sirf ittefaq hogi.',
  socials: [
    {
      id: 'youtube',
      label: 'YouTube par dekhein',
      href: 'https://www.youtube.com/@ankahikahaaniyaa',
      color: '#ff2b2b',
    },
    {
      id: 'instagram',
      label: 'Instagram par follow karein',
      href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      color: '#f74c8c',
    },
    {
      id: 'facebook',
      label: 'Facebook par juden',
      href: 'https://www.facebook.com/ankahi.kahaaniyaa/',
      color: '#3b82f6',
    },
  ],
  pageTitles: {
    home: 'Ankahi Kahaaniyaa — Har kahani ke peeche ek kyu',
    skills: 'Skill Store — Ankahi Kahaaniyaa',
    mythology: 'Mythology Reel Skill (Free) — Ankahi Kahaaniyaa',
    horror: 'Horror Reels: 2D ya 3D? — Ankahi Kahaaniyaa',
    'horror-2d': '2D Horror Skill (Free) — Ankahi Kahaaniyaa',
    'horror-3d': '3D Horror Packs — Ankahi Kahaaniyaa',
    legal: 'Niyam aur Policy — Ankahi Kahaaniyaa',
  },
};

export const MAIN_DOCK = [
  { id: 'home', label: 'Home', href: '#home', icon: 'home' },
  { id: 'reels', label: 'Reels', href: '#reels', icon: 'reels' },
  { id: 'skills', label: 'Store', href: '#skills', icon: 'store' },
  { id: 'mythology', label: 'Mythology', href: '#mythology', icon: 'temple' },
  { id: 'horror', label: 'Horror', href: '#horror', icon: 'skull' },
  { id: 'brands', label: 'Brands', href: '#brands', icon: 'handshake' },
];

export const MYTHOLOGY_SUB_DOCK = [
  { id: 'mskill', label: 'Skill', href: '#mskill', icon: 'star' },
  { id: 'script', label: 'Script', href: '#script', icon: 'feather' },
  { id: 'awaaz', label: 'Awaaz', href: '#awaaz', icon: 'mic' },
  { id: 'reel', label: 'Reel', href: '#reel', icon: 'reels' },
  { id: 'styles', label: 'Styles', href: '#styles', icon: 'brush' },
  { id: 'caption', label: 'Caption', href: '#caption', icon: 'caption' },
];

export const HOME_DATA = {
  hero: {
    image: '/media/hero-home.jpg',
    subtext:
      'Mythology aur horror ki animated reels, jo pichhle 30 din mein 53 million baar dekhi gayi hain.',
    primaryBtn: { label: 'Reels dekhein', href: '#reels' },
    secondaryBtn: { label: 'Skill Store', href: '#skills' },
  },
  reelsSection: {
    eyebrow: 'VIRAL HORROR SERIES',
    title: 'Pishachon Ka Gaon',
    intro: 'Saat part, ek gaon, aur ek sach jo koi nahi batata.',
    cards: [
      {
        part: 'PART 1',
        title: 'Aaine Wali Ladki',
        views: '12.4M',
        cover: '/media/reel-1.jpg',
        href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      },
      {
        part: 'PART 2',
        title: 'Chai Ka Teesra Cup',
        views: '9.8M',
        cover: '/media/reel-2.jpg',
        href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      },
      {
        part: 'PART 3',
        title: 'Teesra Darwaza',
        views: '8.1M',
        cover: '/media/reel-3.jpg',
        href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      },
      {
        part: 'PART 4',
        title: 'Teesra Chaukhat',
        views: '7.5M',
        cover: '/media/reel-4.jpg',
        href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      },
      {
        part: 'PART 5',
        title: 'Raat Ka Chaukidar',
        views: '6.2M',
        cover: '/media/reel-5.jpg',
        href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      },
      {
        part: 'PART 6',
        title: 'Shamshan Ki Aag',
        views: '5.4M',
        cover: '/media/reel-6.jpg',
        href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      },
      {
        part: 'PART 7',
        title: 'Akhiri Sach',
        views: '4.9M',
        cover: '/media/reel-7.jpg',
        href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
      },
    ],
    mandirShelf: {
      title: 'Mandir aur devta',
      subtitle: 'Bharat ke prasiddh mandiron ke rahasya, jinhe sun kar rongte khade ho jaayein.',
      cards: [
        {
          part: 'PART 1',
          title: 'Kaal Bhairav',
          views: '6.1M',
          cover: '/media/mandir-1.jpg',
          href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
        },
        {
          part: 'PART 2',
          title: 'Chalda Mahasu',
          views: '4.4M',
          cover: '/media/mandir-2.jpg',
          href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
        },
        {
          part: 'PART 3',
          title: 'Kalighat Shakti',
          views: '5.3M',
          cover: '/media/mandir-3.jpg',
          href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
        },
        {
          part: 'PART 4',
          title: 'Tirupati Balaji',
          views: '7.2M',
          cover: '/media/mandir-4.jpg',
          href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
        },
        {
          part: 'PART 5',
          title: 'Banke Bihari',
          views: '5.9M',
          cover: '/media/mandir-5.jpg',
          href: 'https://www.instagram.com/ankahi.kahaaniyaa/',
        },
      ],
    },
    profileLinks: [
      { label: 'Instagram par sabhi reels', href: 'https://www.instagram.com/ankahi.kahaaniyaa/', icon: 'instagram' },
      { label: 'YouTube Shorts dekhein', href: 'https://www.youtube.com/@ankahikahaaniyaa', icon: 'youtube' },
    ],
  },
  creatorsTeaser: {
    title: 'Ab aap banaiye',
    text: 'Jo system hum apni reels banane ke liye use karte hain — scripts, Claude skills, 12 art styles aur voice tags — woh ab aapke liye khula hai.',
    btnLabel: 'Skill Store kholein',
    btnHref: '#skills',
  },
  brandsSection: {
    title: 'Brands ke liye reels',
    stats: [
      { number: '53 million', caption: 'views pichhle 30 din mein, Instagram par' },
      { number: '100K', caption: 'log Instagram par follow karte hain' },
      { number: '22.3 million', caption: 'views sirf pichhle ek hafte mein' },
    ],
    features: [
      {
        title: 'Story integration',
        desc: 'Seedha ad nahi — aisi lok-katha ya rahasya jisme aapka product natural lage aur log poori reel dekhein.',
      },
      {
        title: 'Alag animated reel',
        desc: 'Pehli 2 second ka hook, 3D/2D stitched-cloth visuals aur Hinglish voiceover jo watch-time badhata hai.',
      },
      {
        title: 'Reel aur story',
        desc: 'Instagram Reels, YouTube Shorts aur Facebook par ek saath launch — bina kisi fake boost ke.',
      },
    ],
    primaryBtn: { label: 'Brand brief bhejein', href: 'mailto:ankahikahaaniyaa@gmail.com?subject=Brand%20Collaboration%20-%20Ankahi%20Kahaaniyaa' },
    secondaryBtn: { label: 'Email copy karein' },
    note: 'ankahikahaaniyaa@gmail.com — 24 ghante mein jawab',
  },
  aboutSection: {
    title: 'Ankahi Kahaaniyaa kya hai?',
    text: 'Har purani kahani ke peeche ek "kyu" chhupa hota hai. Hum wahi rahasya, lok-kathaayein aur darawne kisse aapke saamne late hain — 1 minute ke cinematic animated format mein.',
  },
  faq: [
    {
      q: 'Kya Mythology aur 2D Horror skills sach mein free hain?',
      a: 'Haan, 100% free. Aap seedha ZIP file download kar sakte hain, prompts copy kar sakte hain aur bina kisi subscription ke apni reels bana sakte hain.',
    },
    {
      q: 'In skills ko chalane ke liye kya chahiye?',
      a: 'Sirf Claude (free ya Pro), ElevenLabs ka free account voiceover ke liye, aur koi bhi basic video editor jaise CapCut ya VN.',
    },
    {
      q: 'Kya bina image ya video AI ke reels ban sakti hain?',
      a: 'Bilkul! 2D Horror aur Mythology skills mein Claude khud SVG aur HTML/Canvas visuals generate karta hai — aapko Midjourney ya Runway ki zaroorat nahi.',
    },
    {
      q: '3D Horror packs mein kya alag milta hai?',
      a: '3D Horror packs mein hamara stitched-cloth 3D character system, lighting setup, camera movement prompts aur dark horror voice presets shamil hain.',
    },
    {
      q: 'Kya main in reels ko YouTube aur Instagram par monetize kar sakta hoon?',
      a: 'Haan, aapki banayi gayi script, awaaz aur video aapki apni hoti hai. Bas post karne se pehle dharmik ya historical facts ek baar zaroor check kar lein.',
    },
    {
      q: 'Brand collaboration ke liye kaise contact karein?',
      a: 'Upar yellow Brands section mein "Brand brief bhejein" par tap karein ya ankahikahaaniyaa@gmail.com par email bhejein. 24 ghante mein jawab milta hai.',
    },
  ],
};

export const STORE_DATA = {
  title: 'Skill Store',
  subtitle: 'Kahan jaana hai? Ek darwaaza chuniye.',
  portals: [
    {
      id: 'mythology',
      title: 'Mythology',
      badge: 'Sab kuch free',
      href: '#mythology',
      video: '/media/loop-sandhya.mp4',
      cover: '/media/mandir-1.jpg',
      theme: 'myth',
    },
    {
      id: 'horror',
      title: 'Horror',
      badge: '2D free, 3D paid',
      href: '#horror',
      cover: '/media/art-khopdi.jpg',
      theme: 'horror',
    },
  ],
  comingSoonTitle: 'Jald aa raha hai',
  comingSoon: [
    { id: 'itihaas', title: 'Itihaas', desc: 'Bhule hue yuddh aur rajyon ki kahaniyan', icon: 'temple' },
    { id: 'bachche', title: 'Bachchon ki kahani', desc: 'Panchatantra aur naitik kathaayein', icon: 'star' },
    { id: 'thumbnail', title: 'Thumbnail', desc: 'High-CTR horror aur mythology covers', icon: 'reels' },
    { id: 'growth', title: 'Growth formula', desc: '53M views laane wala hook system', icon: 'eye' },
    { id: 'trial', title: 'Trial reel system', desc: 'Naye account par pehli 10 reels test', icon: 'play' },
  ],
  requestTitle: 'Kuch aur chahiye?',
  requestText: 'Agar koi naya skill ya art style chahiye toh Instagram par DM karein.',
  requestBtn: 'Instagram par likhein',
  requestHref: 'https://www.instagram.com/ankahi.kahaaniyaa/',
  toastMessage: 'Yeh darwaaza abhi ban raha hai — jald khulega!',
};

export const MYTHOLOGY_DATA = {
  hero: {
    title: 'Mythology',
    badge: 'Yahan sab kuch free hai',
    subtitle: 'Skill, prompts, awaaz ke tags aur 12 art styles. Lijiye aur apni reel banaiye.',
    video: '/media/loop-sandhya.mp4',
    poster: '/media/mandir-1.jpg',
    primaryBtn: { label: 'Free skill lein', filename: 'ankahi-kahaaniyaa-mythology.zip' },
    secondaryBtn: { label: 'Prompts', href: '#script' },
  },
  fanReels: [
    { title: 'Kaal Bhairav', cover: '/media/mandir-1.jpg', href: 'https://www.instagram.com/ankahi.kahaaniyaa/' },
    { title: 'Chalda Mahasu', cover: '/media/mandir-2.jpg', href: 'https://www.instagram.com/ankahi.kahaaniyaa/' },
    { title: 'Kalighat Shakti', cover: '/media/mandir-3.jpg', href: 'https://www.instagram.com/ankahi.kahaaniyaa/' },
    { title: 'Tirupati Balaji', cover: '/media/mandir-4.jpg', href: 'https://www.instagram.com/ankahi.kahaaniyaa/' },
    { title: 'Banke Bihari', cover: '/media/mandir-5.jpg', href: 'https://www.instagram.com/ankahi.kahaaniyaa/' },
  ],
  skillSection: {
    title: 'Mythology Reel Skill',
    subtitle: 'Ek ZIP file jo Claude ko aapke personal reel director mein badal deti hai.',
    video: '/media/loop-sandhya.mp4',
    poster: '/media/mandir-1.jpg',
    checklist: [
      '9:16 vertical mobile-first animated scenes',
      '12 authentic Indian folk & temple art styles',
      'Auto Hinglish hook + emotional cliffhanger',
      'Zero external image AI — pure code visuals',
      'Caption + hashtag formula included',
      '100% free — no license key required',
    ],
    steps: [
      { num: '1', title: 'ZIP download karein', desc: 'Upar diye button se ankahi-kahaaniyaa-mythology.zip save karein.' },
      { num: '2', title: 'Claude mein upload karein', desc: 'Claude Project ya Chat mein is ZIP ko attach karein.' },
      { num: '3', title: 'Apna topic dein', desc: 'Neeche Step 1–3 ke prompts copy karke paste karein.' },
    ],
  },
  step1: {
    eyebrow: 'STEP 1 — KAHANI LIKHWAYEIN',
    title: 'Topic daalein, script paayein',
    placeholder: 'Jaise: Kedarnath mandir 400 saal barf mein kyun daba raha?',
    defaultTopic: 'Kedarnath mandir 400 saal barf mein kyun daba raha?',
  },
  step2: {
    eyebrow: 'STEP 2 — AWAAZ MEIN JAAN DAALEIN',
    title: 'Emotion tags lagayein',
    subtitle: 'ElevenLabs mein dramatic delivery ke liye kisi bhi tag par tap karein — cursor par insert ho jaayega.',
    defaultText:
      '[serious] Kya aapne kabhi socha hai... [whispers] 400 saal tak barf ke neeche dabne ke baad bhi Kedarnath mandir ko ek kharoch tak kyun nahi aayi?',
    tags: [
      '[excited]', '[whispers]', '[serious]', '[dramatic]',
      '[curious]', '[awe]', '[sad]', '[intense]',
      '[pause]', '[slowly]', '[gasps]', '[reverent]',
    ],
  },
  step3: {
    eyebrow: 'STEP 3 — MASTER PROMPT',
    title: 'Apna handle aur script daalein',
    handlePlaceholder: '@aapka_handle',
    defaultHandle: '@ankahi.kahaaniyaa',
    scriptPlaceholder: 'Yahan apni final script paste karein...',
    defaultScript:
      'Kedarnath mandir 400 saal barf mein daba raha, par jab barf pighli toh andar ka shivling bilkul surakshit tha.',
  },
  artStyles: [
    { name: 'Pattachitra', region: 'Odisha', code: 'pattachitra-scroll-gold', colors: ['#8b1e1e', '#f59e0b', '#fef3c7'] },
    { name: 'Kathputli', region: 'Rajasthan', code: 'kathputli-puppet-stage', colors: ['#9a3412', '#facc15', '#fed7aa'] },
    { name: 'Kahani kitaab', region: 'Classic', code: 'storybook-ink-wash', colors: ['#1e293b', '#fbbf24', '#f8fafc'] },
    { name: 'Watercolor', region: 'Bengal', code: 'bengal-watercolor-soft', colors: ['#0f766e', '#fcd34d', '#ecfeff'] },
    { name: 'Madhubani', region: 'Bihar', code: 'madhubani-line-motif', colors: ['#b91c1c', '#eab308', '#fef08a'] },
    { name: 'Warli', region: 'Maharashtra', code: 'warli-chalk-earth', colors: ['#78350f', '#fde68a', '#fffbeb'] },
    { name: 'Kalighat', region: 'Kolkata', code: 'kalighat-bold-brush', colors: ['#7f1d1d', '#fb923c', '#fef2f2'] },
    { name: 'Gond', region: 'MP', code: 'gond-dot-tribal', colors: ['#065f46', '#f59e0b', '#d1fae5'] },
    { name: 'Pahari', region: 'Himachal', code: 'pahari-miniature-mist', colors: ['#1e3a8a', '#fbbf24', '#dbeafe'] },
    { name: 'Tanjore', region: 'Tamil Nadu', code: 'tanjore-gold-foil', colors: ['#451a03', '#facc15', '#fef08a'] },
    { name: 'Chhaya kathputli', region: 'Andhra', code: 'tholu-bommalata-shadow', colors: ['#31102f', '#fb7185', '#fde047'] },
    { name: 'Andheri roshni', region: 'Cinematic', code: 'chiaroscuro-diya-glow', colors: ['#090d1f', '#ff5722', '#ffc61f'] },
  ],
  caption: {
    eyebrow: 'VIRAL CAPTION FORMULA',
    title: 'Post karne se pehle yeh copy karein',
    template: `Kya aap yeh sach jaante the? 👇\n\n[1 line ka sabse bada suspense sawaal]\n\nPoori kahani dekhne ke liye end tak rukein aur comment mein "HAR HAR MAHADEV" ya apni raay zaroor likhein.\n\nSave karein taaki yeh gyan kho na jaaye! 🔖\n\n#ankahikahaaniyaa #indianmythology #hindumythology #sanatandharma #hindireels #mysteryreels`,
  },
  notes: [
    { title: 'Hook 2 second ka rakhein', text: 'Pehli line mein hi "kyun" ya "kaise" wala sawaal poochhein.' },
    { title: 'Captions bade rakhein', text: 'Screen ke beech-neeche bold Hindi/Hinglish captions viewer ko rokte hain.' },
    { title: 'Mandir audio halka rakhein', text: 'Background shankh/ghanti ki awaaz voiceover se -18dB neeche rakhein.' },
    { title: 'Roz 1 reel, 21 din', text: 'Algorithm ko style samajhne ke liye kam se kam 21 reels lagatar daalein.' },
  ],
  troubleshooting: [
    {
      q: 'Free awaaz ki seema (ElevenLabs limit)',
      a: 'ElevenLabs free plan mein har mahine 10,000 characters milte hain — jo aaram se 12–15 reels ke liye kaafi hai. Extra reels ke liye naya script chhota rakhein.',
    },
    {
      q: 'Claude awaaz nahi sunta',
      a: 'Claude sirf script aur visual code banata hai. Audio MP3 aapko ElevenLabs se download karke apne video editor mein sync karna hoga.',
    },
    {
      q: 'Sudhaar saaf shabdon mein maangein',
      a: 'Agar koi scene pasand na aaye toh Claude ko seedha bolein: "Scene 3 ka background aur dark karo aur text bada karo" — woh turant update kar dega.',
    },
    {
      q: 'Post se pehle fact-check zaroor karein',
      a: 'AI kabhi-kabhi dates ya granthon ke naam mila deta hai. Post karne se pehle 30 second Google par tathya zaroor verify karein.',
    },
  ],
};

export const HORROR_CHOOSER_DATA = {
  left: {
    badge: 'Free',
    title: '2D',
    subtitle: 'Paper-cutout shadow horror',
    btnLabel: '2D horror mein jaayein',
    href: '#horror-2d',
    video: '/media/loop-dakiya.mp4',
    poster: '/media/art-2d.jpg',
  },
  right: {
    badge: 'Paid, ₹299 se',
    title: '3D',
    subtitle: 'Stitched-cloth cinematic horror',
    btnLabel: '3D horror mein jaayein',
    href: '#horror-3d',
    cover: '/media/art-khopdi.jpg',
  },
};

export const HORROR_2D_DATA = {
  hero: {
    title: '2D Horror',
    badge: 'Free',
    subtitle: 'Kaagaz ki parchhaiyon wala horror. Saari tasveerein Claude khud banata hai, kisi image AI ke bina.',
    video: '/media/loop-2d.mp4',
    poster: '/media/art-2d.jpg',
    primaryBtn: { label: 'Skill download karein', filename: 'ankahi-kahaaniyaa-2d-horror.zip' },
    secondaryBtn: { label: '3D dekhein', href: '#horror-3d' },
    sampleCaption: 'Left side ka namoona isi skill se bana hai.',
  },
  packContents: {
    title: 'Is free pack mein',
    items: [
      'Chhoti horror kahani ka format, aur 8 taiyaar kahaniyan',
      'Paper-cutout moonlit silhouette scene generator',
      'Rain, fog, aur flickering lantern CSS/SVG animations',
      'Dark suspense Hinglish voiceover pacing guide',
      'Zero external tools — seedha Claude mein chalta hai',
    ],
  },
  setupSteps: [
    { num: '1', title: '2D Skill ZIP download karein', desc: 'Button dabate hi ankahi-kahaaniyaa-2d-horror.zip save ho jaayegi.' },
    { num: '2', title: 'Claude ko file dein', desc: 'Nayi chat kholkar ZIP upload karein aur likhein: "Mujhe 45 second ki horror reel chahiye".' },
    { num: '3', title: 'Voiceover jodein aur post karein', desc: 'ElevenLabs se deep narrator awaaz nikaalein aur export karein.' },
  ],
};

export const HORROR_3D_DATA = {
  hero: {
    title: '3D Horror',
    badge: 'Paid packs',
    subtitle: 'Pishachon Ka Gaon ke kahani format, look aur awaazon par bane packs. Apna pack chuniye.',
    cover: '/media/art-khopdi.jpg',
  },
  // Exact reference pack order: ₹499 preselected first, ₹299 second, ₹999 third
  packs: [
    {
      id: 'pack-skill',
      slug: '3d-skill',
      name: '3D Skill',
      price: 499,
      priceText: '₹499',
      tag: 'Most Popular',
      cover: '/media/art-khopdi.jpg',
      desc: '3D horror reel banane ki poori Claude skill + lighting system.',
      features: [
        'Complete 3D stitched-cloth prompt architecture',
        'Camera angle, rim-light aur glowing eyes formulas',
        '7-part viral series cliffhanger blueprint',
        '10 ready-to-animate horror scripts',
        'Lifetime updates included',
      ],
    },
    {
      id: 'pack-voice',
      slug: 'voice-character',
      name: 'Voice aur Character',
      price: 299,
      priceText: '₹299',
      tag: 'Starter',
      cover: '/media/art-amma.jpg',
      desc: '5 haunted character prompts + dark narrator voice settings.',
      features: [
        '5 signature 3D stitched-cloth character sheets',
        'ElevenLabs horror narrator & ghost voice presets',
        'Pacing & jump-scare sound timing guide',
        'Dialogue emotion tag cheat-sheet',
        'Instant starter prompt guide',
      ],
    },
    {
      id: 'pack-atoz',
      slug: 'a-to-z-set',
      name: 'A to Z Set',
      price: 999,
      priceText: '₹999',
      tag: 'Complete Bundle',
      cover: '/media/art-pujari.jpg',
      desc: '3D Skill + Voice & Characters + SFX pack + Thumbnail kit.',
      features: [
        '3D Skill + Voice aur Character dono shamil',
        '25 custom horror SFX cues & ambience map',
        'Viral Reel cover & typography kit',
        'Priority WhatsApp support for first 3 reels',
        'Lifetime updates on all future packs',
      ],
    },
  ],
  sampleTitle: 'Is skill ka animation',
  sampleSubtitle: 'Dekhiye 3D stitched-cloth look aur glowing eyes kaise kaam karti hain.',
  sampleVideo: '/media/loop-3d.mp4',
  samplePoster: '/media/art-khopdi.jpg',
  timelineTitle: 'Andar ka ek namoona',
  timeline: [
    { time: '0 second', title: 'Shock Hook', desc: 'Red glowing eyes + ek sentence jo dimaag hila de.' },
    { time: '4 second', title: 'Gaon Ka Rahasya', desc: 'Close-up character expressions aur slow camera push.' },
    { time: '10 second', title: 'Cliffhanger Cut', desc: 'Achanak andhera + "Part 2 kal raat 9 baje".' },
  ],
  howItWorks: [
    { num: '1', title: 'Apna pack chuniye', desc: '₹499, ₹299 ya ₹999 mein se jo aapke kaam ka ho select karein.' },
    { num: '2', title: 'UPI QR se pay karein', desc: 'Dynamic UPI QR scan karein aur UTR submit karein.' },
    { num: '3', title: 'Download unlock paayein', desc: 'Admin verification ke turant baad ZIP download khul jaayega.' },
  ],
  faq: [
    {
      q: 'Payment aur verification kaise kaam karta hai?',
      a: 'Order create karne par aapke liye ek dynamic UPI QR code banta hai. Payment ke baad apna UTR number submit karein — manual verification ke baad download turant unlock ho jaata hai.',
    },
    {
      q: 'Kya ₹499 ke baad koi monthly fee hai?',
      a: 'Nahi, yeh ek-baar ka payment hai. Skill aur prompts hamesha ke liye aapke paas rehte hain.',
    },
    {
      q: 'Refund policy kya hai?',
      a: 'Digital files download hone ke baad refund nahi hota, lekin agar file open na ho toh hum poori madad karte hain. Poori jaankari #refund par dekhein.',
    },
  ],
};

export const LEGAL_DATA = {
  title: 'Legal & Policies',
  sections: [
    {
      id: 'terms',
      title: 'Terms of use',
      body: 'Ankahi Kahaaniyaa ke free skills aur prompts sirf creative aur educational upyog ke liye hain. Aap inse banayi gayi apni original reels ko kisi bhi social platform par post aur monetize kar sakte hain, lekin hamari original ZIP files ko bina permission ke dobara bechna mana hai.',
    },
    {
      id: 'privacy',
      title: 'Privacy policy',
      body: 'Prompt generator mein aapke dwara type kiye gaye topic, handle aur script sirf aapke apne browser ke localStorage mein save hote hain. Paid orders ke liye diya gaya naam, WhatsApp aur email sirf order delivery aur support ke liye upyog hota hai.',
    },
    {
      id: 'refund',
      title: 'Refund policy',
      body: 'Kyunki 3D Horror packs digital downloadable products hain, ek baar access milne ke baad refund sambhav nahi hai. Kisi bhi technical dikkat ke liye ankahikahaaniyaa@gmail.com par sampark karein.',
    },
    {
      id: 'copyright',
      title: 'Copyright',
      body: 'Ankahi Kahaaniyaa naam, logo, aur original horror series ke characters par Ankahi Kahaaniyaa ka copyright hai. Free skills se banayi gayi aapki apni kahaniyon par aapka poora haq hoga.',
    },
  ],
};
