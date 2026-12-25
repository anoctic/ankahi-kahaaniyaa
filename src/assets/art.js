/**
 * Procedural SVG Artwork & Icon Library
 * Keeps all visuals 100% self-contained and offline-ready while matching
 * the exact aspect ratios, silhouettes, and color mood of the reference site.
 */

export function iconSvg(name, size = 20) {
  const s = `width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
  switch (name) {
    case 'home':
      return `<svg ${s}><path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></svg>`;
    case 'reels':
      return `<svg ${s}><rect x="3" y="4" width="18" height="16" rx="3"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/></svg>`;
    case 'store':
      return `<svg ${s}><path d="M4 9h16l-1.2 11H5.2z"/><path d="M8 9V6a4 4 0 0 1 8 0v3"/></svg>`;
    case 'temple':
      return `<svg ${s}><path d="M12 2v3M9 6h6l2 5H7zM6 11h12v10H6zM10 21v-5a2 2 0 0 1 4 0v5"/></svg>`;
    case 'skull':
      return `<svg ${s}><circle cx="12" cy="11" r="7"/><circle cx="9.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="14.5" cy="10.5" r="1.2" fill="currentColor"/><path d="M9 17v3h6v-3"/></svg>`;
    case 'handshake':
      return `<svg ${s}><path d="m11 17 2 2a1.4 1.4 0 0 0 2-2l-3-3"/><path d="m4 11 4-4 4 2 4-2 4 4-4 5-4-1-4 1z"/></svg>`;
    case 'play':
      return `<svg ${s}><polygon points="7,5 19,12 7,19" fill="currentColor" stroke="none"/></svg>`;
    case 'pause':
      return `<svg ${s}><rect x="6" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="5" width="4" height="14" rx="1" fill="currentColor" stroke="none"/></svg>`;
    case 'download':
      return `<svg ${s}><path d="M12 3v12m0 0-4-4m4 4 4-4"/><path d="M4 17v3h16v-3"/></svg>`;
    case 'copy':
      return `<svg ${s}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`;
    case 'check':
      return `<svg ${s}><path d="M5 13l4 4L19 7"/></svg>`;
    case 'eye':
      return `<svg ${s}><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6z"/><circle cx="12" cy="12" r="2.5" fill="currentColor"/></svg>`;
    case 'star':
      return `<svg ${s}><polygon points="12 2 15 9 22 9.5 16.5 14 18.2 21 12 17.3 5.8 21 7.5 14 2 9.5 9 9"/></svg>`;
    case 'feather':
      return `<svg ${s}><path d="M20 4c-5 0-9 3-11 8l-4 8 8-4c5-2 8-6 7-12z"/><path d="M9 15 4 20"/></svg>`;
    case 'mic':
      return `<svg ${s}><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>`;
    case 'brush':
      return `<svg ${s}><path d="m18 4 2 2-9 9-2-2z"/><path d="M9 15c-2 0-3 1.5-3 3 0 1-1 2-2 2 2 1 5 0 6-2z"/></svg>`;
    case 'caption':
      return `<svg ${s}><path d="M4 7h16M4 12h12M4 17h8"/></svg>`;
    case 'back':
      return `<svg ${s}><path d="M15 18l-6-6 6-6"/></svg>`;
    case 'forward':
      return `<svg ${s}><path d="M9 18l6-6-6-6"/></svg>`;
    case 'refresh':
      return `<svg ${s}><path d="M21 12a9 9 0 1 1-2.6-6.4"/><path d="M21 3v6h-6"/></svg>`;
    case 'mail':
      return `<svg ${s}><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>`;
    case 'youtube':
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.5 7.1a2.9 2.9 0 0 0-2-2C18.7 4.6 12 4.6 12 4.6s-6.7 0-8.5.5a2.9 2.9 0 0 0-2 2A30 30 0 0 0 1 12a30 30 0 0 0 .5 4.9 2.9 2.9 0 0 0 2 2c1.8.5 8.5.5 8.5.5s6.7 0 8.5-.5a2.9 2.9 0 0 0 2-2A30 30 0 0 0 23 12a30 30 0 0 0-.5-4.9zM9.8 15.2V8.8L15.5 12z"/></svg>`;
    case 'instagram':
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>`;
    case 'facebook':
      return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M14 13.5h2.5l1-4H14v-2c0-1 .4-2 2-2h1.5V2.1C17.2 2 16 2 14.8 2 12 2 10 3.7 10 6.9v2.6H7v4h3V22h4z"/></svg>`;
    default:
      return `<svg ${s}><circle cx="12" cy="12" r="8"/></svg>`;
  }
}

/** Circular glowing brand logo */
export function brandLogoSvg(size = 42) {
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id="lg-glow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#ffd95a"/>
        <stop offset="65%" stop-color="#e07a18"/>
        <stop offset="100%" stop-color="#140c24"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="47" fill="url(#lg-glow)" stroke="#ffc61f" stroke-width="3"/>
    <circle cx="50" cy="46" r="24" fill="#fff5e3" opacity="0.92"/>
    <path d="M40 78c2-16 8-26 15-28 5-1 10 5 11 28z" fill="#18356b"/>
    <circle cx="51" cy="42" r="9" fill="#1d2f5d"/>
    <path d="M32 45l36-9" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M48 31c4-5 10-4 12 0" stroke="#10b981" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/** Blinking eyes motif above hero headings */
export function blinkingEyesSvg() {
  return `
  <svg class="blinking-eyes" viewBox="0 0 120 42" width="108" height="38" aria-hidden="true">
    <g class="eye-pair">
      <path d="M8 21 Q28 4 48 21 Q28 38 8 21 Z" fill="#18080a" stroke="#ff3a1c" stroke-width="2"/>
      <circle cx="28" cy="21" r="6.5" fill="#ff3a1c"/>
      <circle cx="28" cy="21" r="2.6" fill="#fff5e3"/>
      <path d="M72 21 Q92 4 112 21 Q92 38 72 21 Z" fill="#18080a" stroke="#ff3a1c" stroke-width="2"/>
      <circle cx="92" cy="21" r="6.5" fill="#ff3a1c"/>
      <circle cx="92" cy="21" r="2.6" fill="#fff5e3"/>
    </g>
  </svg>`;
}

/** Hero display SVG heading ("Har kahani ke peeche ek kyu") */
export function heroTitleSvg() {
  return `
  <svg class="hero-svg-title" viewBox="0 0 920 335" role="img" aria-label="Har kahani ke peeche ek kyu">
    <defs>
      <linearGradient id="ht-cream" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff8eb"/>
        <stop offset="100%" stop-color="#f3dbb3"/>
      </linearGradient>
      <linearGradient id="ht-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe159"/>
        <stop offset="100%" stop-color="#ff9900"/>
      </linearGradient>
    </defs>
    <g font-family="'Khand', Impact, sans-serif" font-weight="700" text-anchor="start" stroke="#0a0302" stroke-width="18" paint-order="stroke fill" stroke-linejoin="round">
      <text x="16" y="140" font-size="138" fill="url(#ht-cream)">Har kahani ke</text>
      <text x="16" y="295" font-size="138" fill="url(#ht-cream)">peeche ek </text>
      <text x="530" y="302" font-size="182" fill="url(#ht-gold)">kyu</text>
    </g>
  </svg>`;
}

/** Full-bleed atmospheric horror/mythology hero illustration */
export function homeHeroArtSvg() {
  return `
  <svg class="hero-art-svg" viewBox="0 0 1200 760" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <defs>
      <radialGradient id="h-bg" cx="68%" cy="42%" r="60%">
        <stop offset="0%" stop-color="#3b2620"/>
        <stop offset="55%" stop-color="#141838"/>
        <stop offset="100%" stop-color="#070a1a"/>
      </radialGradient>
      <radialGradient id="h-red-eye" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#fff5e3"/>
        <stop offset="35%" stop-color="#ff3a1c"/>
        <stop offset="100%" stop-color="#5a0808" stop-opacity="0"/>
      </radialGradient>
      <radialGradient id="h-warm-face" cx="45%" cy="40%" r="60%">
        <stop offset="0%" stop-color="#f2b880"/>
        <stop offset="65%" stop-color="#7c4b32"/>
        <stop offset="100%" stop-color="#1a1220"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="760" fill="url(#h-bg)"/>
    <!-- Cobweb lines -->
    <g stroke="#ffffff" stroke-opacity="0.07" stroke-width="1.5" fill="none">
      <path d="M900 0 L1200 220 M1020 0 L1200 110 M780 0 L1200 380"/>
      <path d="M840 40 Q980 120 1160 70 M880 110 Q1020 180 1190 150"/>
    </g>
    <!-- Giant eerie elder figure on right -->
    <g transform="translate(650, 40)">
      <ellipse cx="320" cy="300" rx="220" ry="265" fill="#2c2428"/>
      <path d="M120 260 C120 80 520 80 520 260 C530 430 460 540 320 560 C180 540 110 430 120 260 Z" fill="#463a3e"/>
      <path d="M170 210 C220 150 420 150 470 210" stroke="#1d1417" stroke-width="6" fill="none" opacity="0.5"/>
      <!-- Glowing red eyes -->
      <ellipse cx="235" cy="295" rx="52" ry="38" fill="#180506"/>
      <ellipse cx="405" cy="295" rx="52" ry="38" fill="#180506"/>
      <circle cx="235" cy="295" r="46" fill="url(#h-red-eye)"/>
      <circle cx="405" cy="295" r="46" fill="url(#h-red-eye)"/>
      <circle cx="235" cy="295" r="8" fill="#fff"/>
      <circle cx="405" cy="295" r="8" fill="#fff"/>
      <!-- Nose & mouth shadow -->
      <path d="M320 315 L302 415 L338 415 Z" fill="#24191c" opacity="0.8"/>
      <path d="M250 475 Q320 460 390 475" stroke="#1a1013" stroke-width="8" fill="none" stroke-linecap="round"/>
    </g>
    <!-- Scared boy in center-right -->
    <g transform="translate(390, 210)">
      <ellipse cx="210" cy="250" rx="145" ry="185" fill="url(#h-warm-face)"/>
      <path d="M85 180 C95 75 325 75 335 180 C300 125 120 125 85 180 Z" fill="#1c1518"/>
      <!-- Wide scared eyes -->
      <ellipse cx="155" cy="245" rx="34" ry="38" fill="#fdf1dc"/>
      <ellipse cx="265" cy="245" rx="34" ry="38" fill="#fdf1dc"/>
      <circle cx="164" cy="245" r="14" fill="#4b2c1a"/>
      <circle cx="256" cy="245" r="14" fill="#4b2c1a"/>
      <circle cx="167" cy="242" r="5" fill="#fff"/>
      <circle cx="259" cy="242" r="5" fill="#fff"/>
      <!-- Eyebrows -->
      <path d="M120 198 Q155 182 185 204" stroke="#24130a" stroke-width="7" fill="none" stroke-linecap="round"/>
      <path d="M235 204 Q265 182 300 198" stroke="#24130a" stroke-width="7" fill="none" stroke-linecap="round"/>
    </g>
  </svg>`;
}

/** 9:16 Reel cover SVG */
export function reelCoverSvg(card) {
  const [c1, c2, c3] = card.palette || ['#121836', '#ff3a1c', '#ffc61f'];
  let motifSvg = '';
  switch (card.motif) {
    case 'lantern':
      motifSvg = `<rect x="115" y="170" width="70" height="105" rx="14" fill="#1a0d08" stroke="${c3}" stroke-width="5"/><circle cx="150" cy="222" r="24" fill="${c3}" opacity="0.9"/><path d="M150 130v40" stroke="${c3}" stroke-width="4"/>`;
      break;
    case 'well':
      motifSvg = `<ellipse cx="150" cy="310" rx="90" ry="28" fill="#060914" stroke="${c2}" stroke-width="5"/><path d="M60 310v90h180v-90" fill="#141d35"/><circle cx="150" cy="180" r="45" fill="${c3}" opacity="0.25"/>`;
      break;
    case 'tree':
      motifSvg = `<path d="M150 420 L150 220 M150 280 L95 210 M150 255 L210 195" stroke="#09070d" stroke-width="18" stroke-linecap="round"/><circle cx="150" cy="175" r="85" fill="${c2}" opacity="0.3"/>`;
      break;
    case 'door':
      motifSvg = `<rect x="85" y="140" width="130" height="240" rx="8" fill="#120506" stroke="${c2}" stroke-width="6"/><path d="M195 145 L145 165 L145 375 L195 380 Z" fill="${c2}" opacity="0.35"/>`;
      break;
    case 'temple':
      motifSvg = `<circle cx="150" cy="210" r="78" fill="${c3}" opacity="0.85"/><path d="M150 95 L185 260 L115 260 Z" fill="#1b0a18"/><path d="M90 260 L210 260 L225 340 L75 340 Z" fill="#120610"/>`;
      break;
    default:
      motifSvg = `<circle cx="150" cy="200" r="68" fill="${c3}" opacity="0.8"/><path d="M95 210 Q150 155 205 210 Q150 265 95 210 Z" fill="#090a14"/><circle cx="150" cy="210" r="20" fill="${c2}"/>`;
  }

  return `
  <svg viewBox="0 0 300 533" class="poster-art" aria-hidden="true">
    <defs>
      <linearGradient id="rc-${card.part.replace(/\s+/g, '')}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="${c1}"/>
        <stop offset="55%" stop-color="#0d1128"/>
        <stop offset="100%" stop-color="#050712"/>
      </linearGradient>
    </defs>
    <rect width="300" height="533" fill="url(#rc-${card.part.replace(/\s+/g, '')})"/>
    <circle cx="150" cy="200" r="130" fill="${c2}" opacity="0.18"/>
    ${motifSvg}
    <rect x="0" y="340" width="300" height="193" fill="url(#rc-${card.part.replace(/\s+/g, '')})" opacity="0.7"/>
  </svg>`;
}

/** Mythology temple sunset artwork */
export function mythologyArtSvg() {
  return `
  <svg viewBox="0 0 600 600" class="art-svg" aria-hidden="true">
    <defs>
      <linearGradient id="myth-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3a1635"/>
        <stop offset="55%" stop-color="#7c2d23"/>
        <stop offset="100%" stop-color="#19091e"/>
      </linearGradient>
      <radialGradient id="myth-sun" cx="50%" cy="48%" r="42%">
        <stop offset="0%" stop-color="#fff7d6"/>
        <stop offset="55%" stop-color="#fbbf24"/>
        <stop offset="100%" stop-color="#ea580c" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="600" height="600" fill="url(#myth-sky)"/>
    <circle cx="300" cy="290" r="190" fill="url(#myth-sun)"/>
    <circle cx="300" cy="290" r="110" fill="#fef3c7" opacity="0.92"/>
    <!-- Central Shikhara temple silhouette -->
    <path d="M245 410 C252 250 280 175 300 130 C320 175 348 250 355 410 Z" fill="#230e24"/>
    <path d="M165 410 C172 325 190 280 205 255 C220 280 238 325 245 410 Z" fill="#2e132f"/>
    <path d="M355 410 C362 325 380 280 395 255 C410 280 428 325 435 410 Z" fill="#2e132f"/>
    <rect x="115" y="408" width="370" height="30" rx="4" fill="#180819"/>
    <!-- Glowing temple arch -->
    <path d="M282 408 L282 355 Q300 328 318 355 L318 408 Z" fill="#fde68a"/>
    <!-- Flag -->
    <path d="M300 130 L300 95 L335 106 L300 116" fill="#ff7a18"/>
    <!-- Floating diyas -->
    <ellipse cx="195" cy="495" rx="18" ry="6" fill="#f59e0b"/>
    <circle cx="195" cy="487" r="5" fill="#fef08a"/>
    <ellipse cx="390" cy="520" rx="18" ry="6" fill="#f59e0b"/>
    <circle cx="390" cy="512" r="5" fill="#fef08a"/>
  </svg>`;
}

/** 2D Horror Moonlit Postman ("Murdon Ka Dakiya") artwork */
export function horror2dArtSvg() {
  return `
  <svg viewBox="0 0 400 711" class="art-svg" aria-hidden="true">
    <defs>
      <linearGradient id="h2d-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0f1d45"/>
        <stop offset="65%" stop-color="#1e2d5a"/>
        <stop offset="100%" stop-color="#070a1a"/>
      </linearGradient>
    </defs>
    <rect width="400" height="711" fill="url(#h2d-bg)"/>
    <circle cx="205" cy="245" r="128" fill="#fef3c7" opacity="0.16"/>
    <circle cx="205" cy="245" r="98" fill="#f4e6be"/>
    <circle cx="170" cy="215" r="14" fill="#d9cba0"/>
    <circle cx="242" cy="268" r="18" fill="#d9cba0"/>
    <!-- Clouds -->
    <rect x="215" y="185" width="120" height="14" rx="7" fill="#0d1736"/>
    <rect x="240" y="203" width="90" height="11" rx="5" fill="#0d1736"/>
    <!-- Bare haunted branches -->
    <path d="M55 490 L95 360 M95 400 L145 340 M335 490 L295 365" stroke="#090c1a" stroke-width="5" stroke-linecap="round"/>
    <!-- Postman silhouette -->
    <g fill="#080b16">
      <circle cx="182" cy="345" r="16"/>
      <path d="M164 334 L204 334 L196 322 L170 322 Z"/>
      <path d="M168 362 L198 362 L205 445 L162 445 Z"/>
      <path d="M172 445 L155 510 M194 445 L210 510" stroke="#080b16" stroke-width="11" stroke-linecap="round"/>
      <!-- Lantern -->
      <path d="M202 385 L228 402" stroke="#080b16" stroke-width="7" stroke-linecap="round"/>
      <rect x="220" y="404" width="18" height="26" rx="4" fill="#ffc61f"/>
    </g>
    <!-- Ground -->
    <path d="M0 510 Q200 485 400 510 L400 711 L0 711 Z" fill="#070a18"/>
  </svg>`;
}

/** 3D Horror glowing-eyes skull artwork */
export function horror3dArtSvg() {
  return `
  <svg viewBox="0 0 600 600" class="art-svg" aria-hidden="true">
    <defs>
      <radialGradient id="h3d-bg" cx="55%" cy="45%" r="60%">
        <stop offset="0%" stop-color="#45150e"/>
        <stop offset="65%" stop-color="#19080c"/>
        <stop offset="100%" stop-color="#070a1a"/>
      </radialGradient>
      <radialGradient id="h3d-skull" cx="42%" cy="35%" r="60%">
        <stop offset="0%" stop-color="#f5d08a"/>
        <stop offset="55%" stop-color="#9e632b"/>
        <stop offset="100%" stop-color="#2c130b"/>
      </radialGradient>
      <radialGradient id="h3d-eye" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="35%" stop-color="#ffd000"/>
        <stop offset="100%" stop-color="#ff3a1c" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="600" height="600" fill="url(#h3d-bg)"/>
    <path d="M165 250 C165 110 435 110 435 250 C435 340 390 385 375 435 L365 495 L235 495 L225 435 C210 385 165 340 165 250 Z" fill="url(#h3d-skull)"/>
    <!-- Cracks -->
    <path d="M295 140 L310 190 L285 225 M380 185 L350 220" stroke="#240e07" stroke-width="4" fill="none"/>
    <!-- Eye sockets -->
    <ellipse cx="242" cy="290" rx="46" ry="42" fill="#180806"/>
    <ellipse cx="358" cy="290" rx="46" ry="42" fill="#180806"/>
    <circle cx="242" cy="290" r="34" fill="url(#h3d-eye)"/>
    <circle cx="358" cy="290" r="34" fill="url(#h3d-eye)"/>
    <!-- Nose & teeth -->
    <path d="M300 325 L284 375 L316 375 Z" fill="#1a0906"/>
    <path d="M240 435 L360 435" stroke="#1a0906" stroke-width="10"/>
    <path d="M260 420 L260 455 M285 420 L285 455 M315 420 L315 455 M340 420 L340 455" stroke="#1a0906" stroke-width="5"/>
  </svg>`;
}

/** 12 Circular Art Style Illustrations */
export function styleIconSvg(style, index) {
  const [c1, c2, c3] = style.colors;
  return `
  <svg viewBox="0 0 100 100" class="style-circle-svg" aria-hidden="true">
    <circle cx="50" cy="50" r="48" fill="${c1}" stroke="${c2}" stroke-width="3"/>
    <circle cx="50" cy="50" r="36" fill="none" stroke="${c3}" stroke-width="1.5" stroke-dasharray="${index % 2 === 0 ? '4 3' : '8 2'}" opacity="0.65"/>
    <circle cx="50" cy="42" r="14" fill="${c2}" opacity="0.9"/>
    <path d="M24 72 Q50 52 76 72" stroke="${c3}" stroke-width="5" fill="none" stroke-linecap="round"/>
    <circle cx="50" cy="42" r="5" fill="${c3}"/>
  </svg>`;
}
