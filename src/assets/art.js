/**
 * Icons, Giant SVG Display Headings, Brand Emblem, and Traditional Art Style Tiles.
 * Real photographic/video media lives in /media/*.jpg and /media/*.mp4.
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

export function brandLogoSvg(size = 42) {
  return `
  <svg width="${size}" height="${size}" viewBox="0 0 100 100" aria-hidden="true">
    <defs>
      <radialGradient id="ak-lg-glow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="#ffd95a"/>
        <stop offset="65%" stop-color="#e07a18"/>
        <stop offset="100%" stop-color="#140c24"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="47" fill="url(#ak-lg-glow)" stroke="#ffc61f" stroke-width="3"/>
    <circle cx="50" cy="46" r="24" fill="#fff5e3" opacity="0.94"/>
    <path d="M36 78c3-16 9-26 16-28 6-1 11 6 12 28z" fill="#18356b"/>
    <circle cx="51" cy="42" r="9" fill="#1d2f5d"/>
    <path d="M31 46l38-9" stroke="#d97706" stroke-width="3.5" stroke-linecap="round"/>
    <path d="M47 31c4-5 10-4 12 0" stroke="#10b981" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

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
    <g font-family="'Khand', Impact, sans-serif" font-weight="700" text-anchor="start" stroke="#0a0302" stroke-width="20" paint-order="stroke fill" stroke-linejoin="round">
      <text x="14" y="138" font-size="136" fill="url(#ht-cream)">Har kahani ke</text>
      <text x="14" y="294" font-size="136" fill="url(#ht-cream)">peeche ek </text>
      <text x="530" y="302" font-size="184" fill="url(#ht-gold)">kyu</text>
    </g>
  </svg>`;
}

export function displayTitleSvg(word1, word2 = '', mode = 'cream-gold', viewBox = '0 0 800 180') {
  const g1 = mode === 'gold-cream' ? 'url(#dt-gold)' : mode === '3d-red' ? 'url(#dt-gold)' : 'url(#dt-cream)';
  const g2 = mode === 'gold-cream' ? 'url(#dt-cream)' : 'url(#dt-gold)';
  return `
  <svg class="display-svg-title" viewBox="${viewBox}" role="img" aria-label="${word1} ${word2}">
    <defs>
      <linearGradient id="dt-cream" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff8eb"/>
        <stop offset="100%" stop-color="#f3dbb3"/>
      </linearGradient>
      <linearGradient id="dt-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe159"/>
        <stop offset="100%" stop-color="#ff9900"/>
      </linearGradient>
    </defs>
    ${
      mode === '3d-red'
        ? `<g font-family="'Khand', Impact, sans-serif" font-weight="700" stroke="#450a0a" stroke-width="18" paint-order="stroke fill" stroke-linejoin="round" transform="translate(8,10)"><text x="10" y="142" font-size="148" fill="#7f1d1d">${word1}${word2 ? ' ' + word2 : ''}</text></g>`
        : ''
    }
    <g font-family="'Khand', Impact, sans-serif" font-weight="700" stroke="#0a0302" stroke-width="18" paint-order="stroke fill" stroke-linejoin="round">
      <text x="10" y="142" font-size="148" fill="${g1}">${word1}${word2 ? `<tspan fill="${g2}"> ${word2}</tspan>` : ''}</text>
    </g>
  </svg>`;
}

export function footerWordmarkSvg(first = 'Ankahi', second = 'Kahaaniyaa') {
  return `
  <svg class="foot-svg-wordmark" viewBox="0 0 880 155" role="img" aria-label="${first} ${second}">
    <defs>
      <linearGradient id="fw-gold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#ffe159"/>
        <stop offset="100%" stop-color="#ff9900"/>
      </linearGradient>
      <linearGradient id="fw-cream" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#fff8eb"/>
        <stop offset="100%" stop-color="#f3dbb3"/>
      </linearGradient>
    </defs>
    <g font-family="'Khand', Impact, sans-serif" font-weight="700" text-anchor="middle" stroke="#0a0302" stroke-width="14" paint-order="stroke fill" stroke-linejoin="round">
      <text x="440" y="118" font-size="112">
        <tspan fill="url(#fw-gold)">${first} </tspan>
        <tspan fill="url(#fw-cream)">${second}</tspan>
      </text>
    </g>
  </svg>`;
}

export function styleIconSvg(style, index) {
  const [c1, c2, c3] = style.colors;
  const motif = index % 4;
  let inner = '';
  if (motif === 0) {
    // Temple arch & mandala
    inner = `
      <circle cx="50" cy="50" r="40" fill="none" stroke="${c3}" stroke-width="1.5" stroke-dasharray="3 3"/>
      <path d="M32 76 V48 Q50 20 68 48 V76 Z" fill="${c2}" opacity="0.9"/>
      <path d="M40 76 V54 Q50 38 60 54 V76 Z" fill="${c1}"/>
      <circle cx="50" cy="30" r="5" fill="${c3}"/>
    `;
  } else if (motif === 1) {
    // Lotus & sun rays
    inner = `
      <circle cx="50" cy="46" r="22" fill="${c2}" opacity="0.85"/>
      <path d="M50 26 Q62 46 50 66 Q38 46 50 26 Z" fill="${c3}"/>
      <path d="M26 54 Q46 50 50 68 Q34 68 26 54 Z" fill="${c3}" opacity="0.85"/>
      <path d="M74 54 Q54 50 50 68 Q66 68 74 54 Z" fill="${c3}" opacity="0.85"/>
    `;
  } else if (motif === 2) {
    // Folk geometric border & crescent
    inner = `
      <polygon points="50,14 82,50 50,86 18,50" fill="none" stroke="${c2}" stroke-width="3"/>
      <circle cx="50" cy="50" r="18" fill="${c2}"/>
      <circle cx="56" cy="46" r="14" fill="${c1}"/>
      <circle cx="42" cy="44" r="4" fill="${c3}"/>
    `;
  } else {
    // Diya flame & concentric aura
    inner = `
      <circle cx="50" cy="48" r="28" fill="${c2}" opacity="0.25"/>
      <path d="M50 22 Q64 42 50 58 Q36 42 50 22 Z" fill="${c3}"/>
      <path d="M28 62 Q50 76 72 62 Z" fill="${c2}"/>
    `;
  }

  return `
  <svg viewBox="0 0 100 100" class="style-circle-svg" aria-hidden="true">
    <defs>
      <radialGradient id="st-bg-${index}" cx="50%" cy="40%" r="60%">
        <stop offset="0%" stop-color="${c2}" stop-opacity="0.35"/>
        <stop offset="100%" stop-color="${c1}"/>
      </radialGradient>
    </defs>
    <circle cx="50" cy="50" r="48" fill="url(#st-bg-${index})" stroke="${c2}" stroke-width="3"/>
    ${inner}
  </svg>`;
}
