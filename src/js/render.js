import {
  SITE_CONFIG,
  MAIN_DOCK,
  MYTHOLOGY_SUB_DOCK,
  HOME_DATA,
  STORE_DATA,
  MYTHOLOGY_DATA,
  HORROR_CHOOSER_DATA,
  HORROR_2D_DATA,
  HORROR_3D_DATA,
  LEGAL_DATA,
} from '../data/siteData.js';
import {
  iconSvg,
  brandLogoSvg,
  blinkingEyesSvg,
  heroTitleSvg,
  homeHeroArtSvg,
  reelCoverSvg,
  mythologyArtSvg,
  horror2dArtSvg,
  horror3dArtSvg,
  styleIconSvg,
} from '../assets/art.js';

export function renderChrome() {
  const topbar = document.getElementById('topbar');
  topbar.innerHTML = `
    <div class="soc" aria-label="Social media links">
      ${SITE_CONFIG.socials
        .map(
          (s) =>
            `<a class="${s.id === 'youtube' ? 'yt' : s.id === 'instagram' ? 'ig' : 'fb'}" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${iconSvg(s.id, 18)}</a>`
        )
        .join('')}
    </div>
    <a class="brand-link" href="#home" aria-label="${SITE_CONFIG.brandName} Home">
      <span class="brand-logo-wrap">${brandLogoSvg(40)}</span>
      <span class="brand-name-text">${SITE_CONFIG.brandName}</span>
    </a>
    <div class="tools" role="group" aria-label="Page controls">
      <button id="nav-back" type="button" aria-label="Pichhla page">${iconSvg('back', 18)}</button>
      <button id="nav-fwd" type="button" aria-label="Agla page">${iconSvg('forward', 18)}</button>
      <button id="nav-refresh" type="button" aria-label="Page reload karein">${iconSvg('refresh', 18)}</button>
    </div>
  `;

  const maindock = document.getElementById('maindock');
  maindock.innerHTML = `
    <span class="thumb" aria-hidden="true"></span>
    ${MAIN_DOCK.map(
      (item) =>
        `<a href="${item.href}" data-nav="${item.id}" aria-label="${item.label}">${iconSvg(item.icon, 18)}<span>${item.label}</span></a>`
    ).join('')}
  `;

  const subdock = document.getElementById('dock');
  subdock.innerHTML = `
    <span class="thumb" aria-hidden="true"></span>
    ${MYTHOLOGY_SUB_DOCK.map(
      (item) =>
        `<a href="${item.href}" data-sub="${item.id}" aria-label="${item.label}">${iconSvg(item.icon, 16)}<span>${item.label}</span></a>`
    ).join('')}
  `;

  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <div class="wrap">
      ${blinkingEyesSvg()}
      <div class="foot-wordmark">${SITE_CONFIG.brandName}</div>
      <div class="soc" style="justify-content:center; margin: 14px 0;">
        ${SITE_CONFIG.socials
          .map(
            (s) =>
              `<a class="${s.id === 'youtube' ? 'yt' : s.id === 'instagram' ? 'ig' : 'fb'}" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${iconSvg(s.id, 18)}</a>`
          )
          .join('')}
      </div>
      <div class="foot-links">
        <a href="#home">Home</a>
        <a href="#reels">Reels</a>
        <a href="#skills">Store</a>
        <a href="#mythology">Mythology</a>
        <a href="#horror">Horror</a>
        <a href="#brands">Brands</a>
        <a href="#faq">FAQ</a>
      </div>
      <div class="foot-links">
        <a href="#terms">Terms</a>
        <a href="#privacy">Privacy</a>
        <a href="#refund">Refund</a>
        <a href="#copyright">Copyright</a>
      </div>
      <p style="color:var(--dim); font-size:0.86rem; margin: 14px 0 6px;">${SITE_CONFIG.copyright}</p>
      <p style="color:var(--dim); opacity:0.75; font-size:0.78rem; max-width:60ch; margin:0 auto;">${SITE_CONFIG.disclaimer}</p>
    </div>
  `;
}

function renderPosterCard(card) {
  return `
    <a class="poster" href="${card.href}" target="_blank" rel="noopener" aria-label="${card.title} (${card.part}) Instagram par dekhein">
      <div class="im">
        ${reelCoverSvg(card)}
        <span class="part-badge">${card.part}</span>
        <span class="pl" aria-hidden="true">${iconSvg('play', 20)}</span>
      </div>
      <div class="meta">
        <b>${card.title}</b>
        <span>${card.views} views</span>
      </div>
    </a>
  `;
}

export function renderHomeView() {
  const { hero, reelsSection, creatorsTeaser, brandsSection, aboutSection, faq } = HOME_DATA;
  return `
    <section class="hero" id="home-hero">
      <div class="hero-bg">${homeHeroArtSvg()}</div>
      <div class="wrap">
        <div class="hero-tx">
          ${blinkingEyesSvg()}
          <h1>${heroTitleSvg()}</h1>
          <p class="lead">${hero.subtext}</p>
          <div class="btn-row">
            <a class="btn" href="${hero.primaryBtn.href}">
              <span class="ib">${iconSvg('play', 18)}</span>
              <span>${hero.primaryBtn.label}</span>
            </a>
            <a class="btn two" href="${hero.secondaryBtn.href}">
              <span class="ib">${iconSvg('store', 18)}</span>
              <span>${hero.secondaryBtn.label}</span>
            </a>
          </div>
          <div class="hero-stats">
            ${hero.stats
              .map(
                (st) =>
                  `<a class="hero-stat-pill" href="${st.href}"><strong>${st.value}</strong><span>${st.label}</span></a>`
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="reels" data-spy="reels">
      <div class="wrap">
        ${blinkingEyesSvg()}
        <p class="eyebrow">${reelsSection.eyebrow}</p>
        <h2>${reelsSection.title}</h2>
        <p class="lead">${reelsSection.intro}</p>
      </div>
      <div class="carousel" aria-label="Pishachon Ka Gaon reels">
        ${reelsSection.cards.map(renderPosterCard).join('')}
      </div>

      <div class="wrap" style="margin-top:42px;">
        <h3>${reelsSection.mandirShelf.title}</h3>
        <p class="lead">${reelsSection.mandirShelf.subtitle}</p>
      </div>
      <div class="carousel" aria-label="Mandir aur devta reels">
        ${reelsSection.mandirShelf.cards.map(renderPosterCard).join('')}
      </div>

      <div class="wrap" style="margin-top:24px;">
        <div class="btn-row">
          ${reelsSection.profileLinks
            .map(
              (p) =>
                `<a class="btn two" href="${p.href}" target="_blank" rel="noopener"><span class="ib">${iconSvg(p.icon, 18)}</span><span>${p.label}</span></a>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal" id="creators" data-spy="skills">
      <div class="wrap">
        <p class="eyebrow">${creatorsTeaser.eyebrow}</p>
        <h2>${creatorsTeaser.title}</h2>
        <p class="lead">${creatorsTeaser.text}</p>
        <div class="portal-grid">
          ${creatorsTeaser.cards
            .map(
              (c) => `
            <a class="portal" href="${c.href}">
              <div class="disc">
                <span class="halo" aria-hidden="true"></span>
                ${c.theme === 'myth' ? mythologyArtSvg() : horror3dArtSvg()}
              </div>
              <span class="badge-sticker ${c.theme === 'horror' ? 'red' : ''}">${c.badge}</span>
              <h3 class="portal-label">${c.title}</h3>
            </a>
          `
            )
            .join('')}
        </div>
        <div style="margin-top:34px; text-align:center;">
          <a class="btn" href="${creatorsTeaser.btnHref}">
            <span class="ib">${iconSvg('store', 18)}</span>
            <span>${creatorsTeaser.btnLabel}</span>
          </a>
        </div>
      </div>
    </section>

    <section class="amber reveal" id="brands" data-spy="brands">
      <div class="wrap">
        <h2>${brandsSection.title}</h2>
        <div class="ank-grid">
          ${brandsSection.stats
            .map(
              (s) => `
            <div class="ank">
              <b>${s.number}</b>
              <span>${s.caption}</span>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="brand-feats">
          ${brandsSection.features
            .map(
              (f) => `
            <div class="brand-feat-card">
              <h4>${f.title}</h4>
              <p>${f.desc}</p>
            </div>
          `
            )
            .join('')}
        </div>
        <div class="btn-row">
          <a class="btn dark" href="${brandsSection.primaryBtn.href}">
            <span class="ib">${iconSvg('mail', 18)}</span>
            <span>${brandsSection.primaryBtn.label}</span>
          </a>
          <a class="btn two" style="background:rgba(29,18,6,0.16); color:#1d1206; border-color:rgba(29,18,6,0.22);" href="${brandsSection.whatsappHref}" target="_blank" rel="noopener">
            <span class="ib" style="background:#1d1206; color:#ffc61f;">${iconSvg('handshake', 18)}</span>
            <span>WhatsApp par baat karein</span>
          </a>
          <button class="btn two" style="background:rgba(29,18,6,0.16); color:#1d1206; border-color:rgba(29,18,6,0.22);" type="button" data-copy-text="${SITE_CONFIG.email}">
            <span class="ib" style="background:#1d1206; color:#ffc61f;">${iconSvg('copy', 18)}</span>
            <span>Email copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="about">
      <div class="wrap" style="text-align:center; max-width:680px;">
        <div style="margin:0 auto 16px; width:72px;">${brandLogoSvg(72)}</div>
        <h2>${aboutSection.title}</h2>
        <p style="font: 500 1.15rem/1.6 var(--katha); color: var(--malai);">${aboutSection.text}</p>
      </div>
    </section>

    <section class="sec reveal" id="faq">
      <div class="wrap">
        <p class="eyebrow">AKSAR POOCHHE GAYE SAWAAL</p>
        <h2>Sawaal aur jawab</h2>
        <div class="faq">
          ${faq
            .map(
              (item) => `
            <details>
              <summary>${item.q}</summary>
              <div class="ans">${item.a}</div>
            </details>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderSkillsView() {
  return `
    <section class="sec" style="padding-top: calc(var(--head) + 34px);">
      <div class="wrap" style="text-align:center;">
        ${blinkingEyesSvg()}
        <p class="eyebrow">${STORE_DATA.eyebrow}</p>
        <h2>${STORE_DATA.title}</h2>
        <p class="lead" style="margin:0 auto 30px;">${STORE_DATA.subtitle}</p>
      </div>

      <div class="wrap">
        <div class="portal-grid">
          ${STORE_DATA.portals
            .map(
              (p) => `
            <a class="portal" href="${p.href}">
              <div class="disc">
                <span class="halo" aria-hidden="true"></span>
                ${p.theme === 'myth' ? mythologyArtSvg() : horror3dArtSvg()}
              </div>
              <span class="badge-sticker ${p.theme === 'horror' ? 'red' : ''}">${p.badge}</span>
              <h3 class="portal-label">${p.title}</h3>
              <p class="lead" style="margin:0;">${p.desc}</p>
              <span class="btn ${p.theme === 'horror' ? 'red' : ''}">
                <span class="ib">${iconSvg('eye', 18)}</span>
                <span>${p.btnLabel}</span>
              </span>
            </a>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal" id="jald">
      <div class="wrap">
        <p class="eyebrow">AAGAMI SKILLS</p>
        <h2>Jald aa rahe hain</h2>
        <div class="moon-grid">
          ${STORE_DATA.comingSoon
            .map(
              (m) => `
            <button type="button" class="moon" data-soon="${m.id}">
              <div>
                <span class="badge-sticker" style="font-size:0.72rem; margin-bottom:6px;">${m.badge}</span>
                <h3 style="margin:0 0 4px;">${m.title}</h3>
                <p style="margin:0; color:var(--dim); font-size:0.9rem;">${m.desc}</p>
              </div>
              <span class="moon-eye" aria-hidden="true">${iconSvg('eye', 20)}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderMythologyView() {
  const m = MYTHOLOGY_DATA;
  return `
    <section class="hero" id="myth-hero">
      <div class="hero-bg">${mythologyArtSvg()}</div>
      <div class="wrap">
        <div class="hero-tx">
          <span class="badge-sticker">${m.hero.badge}</span>
          <h2>${m.hero.title}</h2>
          <p class="lead">${m.hero.subtitle}</p>
          <div class="btn-row">
            <button type="button" class="btn" data-download="${m.hero.primaryBtn.filename}">
              <span class="ib">${iconSvg('download', 18)}</span>
              <span>${m.hero.primaryBtn.label}</span>
            </button>
            <a class="btn two" href="${m.hero.secondaryBtn.href}">
              <span class="ib">${iconSvg('feather', 18)}</span>
              <span>${m.hero.secondaryBtn.label}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="reel" data-sub-spy="reel">
      <div class="wrap">
        <p class="eyebrow">NAMOONA REELS</p>
        <h2>Dekhiye kaisa lagta hai</h2>
      </div>
      <div class="fan-row">
        ${m.fanReels
          .map(
            (r) => `
          <a class="fan-card" href="${r.href}" target="_blank" rel="noopener" aria-label="${r.title}">
            ${reelCoverSvg(r)}
          </a>
        `
          )
          .join('')}
      </div>
    </section>

    <section class="sec reveal" id="skill" data-sub-spy="skill">
      <div class="wrap">
        <p class="eyebrow">FREE CLAUDE SKILL</p>
        <h2>${m.skillSection.title}</h2>
        <p class="lead">${m.skillSection.subtitle}</p>

        <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap:28px; align-items:center;">
          <div>
            <ul class="checklist">
              ${m.skillSection.checklist.map((item) => `<li>${item}</li>`).join('')}
            </ul>
            <button type="button" class="btn" data-download="${m.hero.primaryBtn.filename}">
              <span class="ib">${iconSvg('download', 18)}</span>
              <span>ZIP Download karein</span>
            </button>
          </div>
          <div style="display:flex; justify-content:center;">
            <div class="sample-916" id="myth-sample">
              <button type="button" class="rok" aria-label="Sample animation rokein ya chalayein">${iconSvg('pause', 18)}</button>
              ${mythologyArtSvg()}
            </div>
          </div>
        </div>

        <div class="steps-3" style="margin-top:32px;">
          ${m.skillSection.steps
            .map(
              (s) => `
            <div class="step-card">
              <div class="num">${s.num}</div>
              <h3>${s.title}</h3>
              <p style="margin:0; color:var(--dim); font-size:0.94rem;">${s.desc}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal" id="script" data-sub-spy="script">
      <div class="wrap">
        <p class="eyebrow">${m.step1.eyebrow}</p>
        <h2>${m.step1.title}</h2>
        <input id="topic" class="field-input" type="text" placeholder="${m.step1.placeholder}" aria-label="Kahani ka topic" />
        <div class="kagaz">
          <pre id="p-script"></pre>
        </div>
        <div class="btn-row" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="p-script">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Script Prompt copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="voice" data-sub-spy="voice">
      <div class="wrap">
        <p class="eyebrow">${m.step2.eyebrow}</p>
        <h2>${m.step2.title}</h2>
        <p class="lead">${m.step2.subtitle}</p>
        <div class="tag-grid">
          ${m.step2.tags
            .map((t) => `<button type="button" class="tag-btn" data-tag="${t}">${t}</button>`)
            .join('')}
        </div>
        <textarea id="labtext" class="field-textarea" aria-label="ElevenLabs voiceover script">${m.step2.defaultText}</textarea>
        <div class="btn-row" style="margin-top:14px;">
          <button type="button" class="btn" data-copy-input="labtext">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Voice Script copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="master">
      <div class="wrap">
        <p class="eyebrow">${m.step3.eyebrow}</p>
        <h2>${m.step3.title}</h2>
        <div style="display:grid; gap:12px;">
          <input id="handle" class="field-input" type="text" placeholder="${m.step3.handlePlaceholder}" aria-label="Aapka social handle" />
          <textarea id="scr" class="field-textarea" placeholder="${m.step3.scriptPlaceholder}" aria-label="Final script"></textarea>
        </div>
        <div class="kagaz">
          <pre id="p-master"></pre>
        </div>
        <div class="btn-row" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="p-master">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Master Prompt copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="styles" data-sub-spy="styles">
      <div class="wrap">
        <p class="eyebrow">12 BHARATIYA ART STYLES</p>
        <h2>Apna style chuniye</h2>
        <div class="styles-grid">
          ${m.artStyles
            .map(
              (st, idx) => `
            <button type="button" class="style-btn" aria-pressed="${idx === 0 ? 'true' : 'false'}">
              ${styleIconSvg(st, idx)}
              <b>${st.name}</b>
              <span>${st.region}</span>
            </button>
          `
            )
            .join('')}
        </div>
        <div class="kagaz">
          <pre id="stp"></pre>
        </div>
        <div class="btn-row" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="stp">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Style Code copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="caption" data-sub-spy="caption">
      <div class="wrap">
        <p class="eyebrow">${m.caption.eyebrow}</p>
        <h2>${m.caption.title}</h2>
        <div class="kagaz">
          <pre id="p-caption">${m.caption.template}</pre>
        </div>
        <div class="btn-row" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="p-caption">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Caption copy karein</span>
          </button>
        </div>

        <div class="moon-grid" style="margin-top:34px;">
          ${m.notes
            .map(
              (n) => `
            <div class="step-card">
              <h3>${n.title}</h3>
              <p style="margin:0; color:var(--dim); font-size:0.94rem;">${n.text}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal" id="zaroori">
      <div class="wrap">
        <p class="eyebrow">MADAD AUR TIPS</p>
        <h2>Zaroori baatein</h2>
        <div class="faq">
          ${m.troubleshooting
            .map(
              (item) => `
            <details>
              <summary>${item.q}</summary>
              <div class="ans">${item.a}</div>
            </details>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderHorrorChooserView() {
  const { left, right } = HORROR_CHOOSER_DATA;
  return `
    <section class="split">
      <a class="split-half" href="${left.href}" style="background: linear-gradient(155deg, #101d47, #070a1a);">
        <div class="split-bg">${horror2dArtSvg()}</div>
        <div class="split-content">
          <span class="badge-sticker">${left.badge}</span>
          <h2 class="split-title">${left.title}</h2>
          <p class="lead">${left.subtitle}</p>
          <span class="btn">
            <span class="ib">${iconSvg('eye', 18)}</span>
            <span>${left.btnLabel}</span>
          </span>
        </div>
      </a>

      <a class="split-half" href="${right.href}" style="background: linear-gradient(155deg, #2d090a, #070a1a);">
        <div class="split-bg">${horror3dArtSvg()}</div>
        <div class="split-content">
          <span class="badge-sticker red">${right.badge}</span>
          <h2 class="split-title">${right.title}</h2>
          <p class="lead">${right.subtitle}</p>
          <span class="btn red">
            <span class="ib">${iconSvg('eye', 18)}</span>
            <span>${right.btnLabel}</span>
          </span>
        </div>
      </a>
    </section>
  `;
}

export function renderHorror2DView() {
  const h = HORROR_2D_DATA;
  return `
    <div class="bats-layer" aria-hidden="true">
      <svg class="bat" style="top:14%; animation-delay:0s;" width="38" height="20" viewBox="0 0 40 20"><path d="M20 12 Q12 2 2 8 Q10 14 14 18 L20 14 L26 18 Q30 14 38 8 Q28 2 20 12 Z" fill="currentColor"/></svg>
      <svg class="bat" style="top:28%; animation-delay:4.5s;" width="28" height="16" viewBox="0 0 40 20"><path d="M20 12 Q12 2 2 8 Q10 14 14 18 L20 14 L26 18 Q30 14 38 8 Q28 2 20 12 Z" fill="currentColor"/></svg>
      <svg class="bat" style="top:46%; animation-delay:8s;" width="32" height="18" viewBox="0 0 40 20"><path d="M20 12 Q12 2 2 8 Q10 14 14 18 L20 14 L26 18 Q30 14 38 8 Q28 2 20 12 Z" fill="currentColor"/></svg>
    </div>

    <section class="sec" style="padding-top: calc(var(--head) + 34px);">
      <div class="wrap" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:34px; align-items:center;">
        <div style="display:flex; justify-content:center;">
          <div class="sample-916" id="d2-sample">
            <button type="button" class="rok" aria-label="Sample animation rokein ya chalayein">${iconSvg('pause', 18)}</button>
            ${horror2dArtSvg()}
          </div>
        </div>
        <div>
          <span class="badge-sticker">${h.hero.badge}</span>
          <h2>${h.hero.title}</h2>
          <p class="lead">${h.hero.subtitle}</p>
          <div class="btn-row">
            <button type="button" class="btn" data-download="${h.hero.primaryBtn.filename}">
              <span class="ib">${iconSvg('download', 18)}</span>
              <span>${h.hero.primaryBtn.label}</span>
            </button>
            <a class="btn two" href="${h.hero.secondaryBtn.href}">
              <span class="ib">${iconSvg('eye', 18)}</span>
              <span>${h.hero.secondaryBtn.label}</span>
            </a>
          </div>
          <p style="color:var(--dim); font-size:0.86rem; margin-top:14px;">${h.hero.sampleCaption}</p>
        </div>
      </div>
    </section>

    <section class="sec reveal">
      <div class="wrap">
        <h2>${h.packContents.title}</h2>
        <ul class="checklist">
          ${h.packContents.items.map((item) => `<li>${item}</li>`).join('')}
        </ul>
      </div>
    </section>

    <section class="sec reveal">
      <div class="wrap">
        <p class="eyebrow">SHURU KAISE KAREIN</p>
        <h2>Teen aasan kadam</h2>
        <div class="steps-3">
          ${h.setupSteps
            .map(
              (s) => `
            <div class="step-card">
              <div class="num">${s.num}</div>
              <h3>${s.title}</h3>
              <p style="margin:0; color:var(--dim); font-size:0.94rem;">${s.desc}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderHorror3DView() {
  const h = HORROR_3D_DATA;
  const defaultPack = h.packs[1];
  return `
    <section class="hero" id="d3-hero">
      <div class="hero-bg">${horror3dArtSvg()}</div>
      <div class="wrap">
        <div class="hero-tx">
          <span class="badge-sticker red">${h.hero.badge}</span>
          <h2>${h.hero.title}</h2>
          <p class="lead">${h.hero.subtitle}</p>
          <div class="btn-row">
            <a class="btn red" href="${h.hero.primaryBtn.href}">
              <span class="ib">${iconSvg('store', 18)}</span>
              <span>${h.hero.primaryBtn.label}</span>
            </a>
            <a class="btn two" href="${h.hero.secondaryBtn.href}">
              <span class="ib">${iconSvg('play', 18)}</span>
              <span>${h.hero.secondaryBtn.label}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="packs">
      <div class="wrap">
        <p class="eyebrow">PACK CHUNIYE</p>
        <h2>Teen packs</h2>
        <div class="packs-row" role="radiogroup" aria-label="3D Horror Packs">
          ${h.packs
            .map(
              (pk, idx) => `
            <button type="button" class="pk" role="radio" aria-checked="${idx === 1 ? 'true' : 'false'}" data-pack-idx="${idx}">
              <span class="claw-slash" aria-hidden="true">
                <svg width="34" height="34" viewBox="0 0 36 36"><path d="M6 8 L28 30 M14 5 L32 23 M4 16 L20 32" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg>
              </span>
              <div>
                <span style="font:700 0.72rem/1 var(--btn); color:var(--dim); text-transform:uppercase;">${pk.tag}</span>
                <h3 style="margin:6px 0 0;">${pk.name}</h3>
              </div>
              <div class="pk-price">${pk.price}</div>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="pack-detail-panel" id="pack-detail">
          <h3 id="pd-title">${defaultPack.name} — ${defaultPack.price}</h3>
          <p id="pd-desc" class="lead" style="margin-bottom:12px;">${defaultPack.desc}</p>
          <ul class="checklist" id="pd-list">
            ${defaultPack.features.map((f) => `<li>${f}</li>`).join('')}
          </ul>
          <button type="button" class="btn red" id="buy-pack-btn">
            <span class="ib">${iconSvg('store', 18)}</span>
            <span id="buy-pack-label">Abhi khareedein (${defaultPack.price})</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="sample-3d">
      <div class="wrap" style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:34px; align-items:center;">
        <div style="display:flex; justify-content:center;">
          <div class="sample-916" id="d3-sample">
            <button type="button" class="rok" aria-label="Sample animation rokein ya chalayein">${iconSvg('pause', 18)}</button>
            ${horror3dArtSvg()}
          </div>
        </div>
        <div>
          <h2>${h.sampleTitle}</h2>
          <p class="lead">${h.sampleSubtitle}</p>
          <div style="display:grid; gap:12px;">
            ${h.timeline
              .map(
                (t) => `
              <div class="step-card">
                <span style="color:var(--sona); font:700 0.82rem/1 var(--btn);">${t.time}</span>
                <h3 style="margin:4px 0;">${t.title}</h3>
                <p style="margin:0; color:var(--dim); font-size:0.92rem;">${t.desc}</p>
              </div>
            `
              )
              .join('')}
          </div>
        </div>
      </div>
    </section>

    <section class="sec reveal">
      <div class="wrap">
        <h2>Kaise use karein</h2>
        <div class="steps-3">
          ${h.howItWorks
            .map(
              (s) => `
            <div class="step-card">
              <div class="num">${s.num}</div>
              <h3>${s.title}</h3>
              <p style="margin:0; color:var(--dim); font-size:0.94rem;">${s.desc}</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal">
      <div class="wrap">
        <h2>Khareedne se pehle</h2>
        <div class="faq">
          ${h.faq
            .map(
              (item) => `
            <details>
              <summary>${item.q}</summary>
              <div class="ans">${item.a}</div>
            </details>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}

export function renderLegalView() {
  return `
    <section class="sec" style="padding-top: calc(var(--head) + 38px);">
      <div class="wrap" style="max-width:780px;">
        <p class="eyebrow">NIYAM AUR POLICY</p>
        <h2>Legal &amp; Policies</h2>
        <div style="display:grid; gap:26px; margin-top:26px;">
          ${LEGAL_DATA.sections
            .map(
              (s) => `
            <article id="${s.id}" class="step-card" style="scroll-margin-top:90px;">
              <h3>${s.title}</h3>
              <p style="color:var(--sona); font-size:0.82rem; margin:0 0 10px;">${s.updated}</p>
              <p style="margin:0; color:var(--dim);">${s.body}</p>
            </article>
          `
            )
            .join('')}
        </div>
      </div>
    </section>
  `;
}
