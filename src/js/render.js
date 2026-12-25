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
  heroTitleSvg,
  displayTitleSvg,
  footerWordmarkSvg,
  styleIconSvg,
} from '../assets/art.js';

export function renderChrome(cfg = SITE_CONFIG) {
  const topbar = document.getElementById('topbar');
  topbar.innerHTML = `
    <div class="soc" aria-label="Social media links">
      ${cfg.socials
        .map(
          (s) =>
            `<a class="${s.id === 'youtube' ? 'yt' : s.id === 'instagram' ? 'ig' : 'fb'}" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${iconSvg(s.id, 20)}</a>`
        )
        .join('')}
    </div>
    <a class="brand-link" href="#home" aria-label="${cfg.brandName} Home">
      <span class="brand-logo-wrap">${cfg.logoUrl ? `<img src="${cfg.logoUrl}" alt="${cfg.brandName}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />` : brandLogoSvg(40)}</span>
      <span class="brand-name-text">${cfg.brandName}</span>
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
      ${footerWordmarkSvg(cfg.brandFirst, cfg.brandSecond)}
      <div class="soc" style="justify-content:center; margin: 14px 0;">
        ${cfg.socials
          .map(
            (s) =>
              `<a class="${s.id === 'youtube' ? 'yt' : s.id === 'instagram' ? 'ig' : 'fb'}" href="${s.href}" target="_blank" rel="noopener" aria-label="${s.label}">${iconSvg(s.id, 22)}</a>`
          )
          .join('')}
      </div>
      <div class="fl">
        <a href="#reels">Reels</a>
        <a href="#skills">Skill Store</a>
        <a href="#mythology">Mythology</a>
        <a href="#horror-2d">2D horror</a>
        <a href="#horror-3d">3D horror</a>
        <a href="#brands">Brands</a>
        <a href="#sawaal">Sawaal</a>
      </div>
      <div class="fl" style="font-size:0.84rem; margin-top:8px;">
        <a href="#terms">Terms</a>
        <a href="#privacy">Privacy</a>
        <a href="#refund">Refund</a>
        <a href="#copyright">Copyright</a>
      </div>
      <p style="color:var(--dim); font-size:0.85rem; margin: 14px 0 6px;">${cfg.copyright}</p>
      <p style="color:var(--dim); opacity:0.75; font-size:0.78rem; max-width:60ch; margin:0 auto;">${cfg.disclaimer}</p>
    </div>
  `;
}

function renderPosterCard(card) {
  return `
    <a class="poster" href="${card.href}" target="_blank" rel="noopener" aria-label="${card.title} (${card.part}) Instagram par dekhein">
      <div class="im">
        <img src="${card.cover}" alt="${card.title}" loading="lazy" />
        <span class="part-badge">${card.part}</span>
        <div class="card-overlay">
          <b>${card.title}</b>
          <span>${card.views} views</span>
        </div>
        <span class="pl" aria-hidden="true">${iconSvg('play', 18)}</span>
      </div>
    </a>
  `;
}

export function renderHomeView(data = HOME_DATA) {
  const { hero, reelsSection, creatorsTeaser, brandsSection, aboutSection, faq } = data;
  return `
    <section class="hero" id="home-hero">
      <div class="hero-art">
        <img src="${hero.image}" alt="Ankahi Kahaaniyaa horror aur mythology reels" />
      </div>
      <div class="wrap">
        <div class="hero-tx">
          <h1>${heroTitleSvg()}</h1>
          <p class="lead">${hero.subtext}</p>
          <div class="btns">
            <a class="btn" href="${hero.primaryBtn.href}">
              <span class="ib">${iconSvg('play', 18)}</span>
              <span>${hero.primaryBtn.label}</span>
            </a>
            <a class="btn two" href="${hero.secondaryBtn.href}">
              <span class="ib">${iconSvg('store', 18)}</span>
              <span>${hero.secondaryBtn.label}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="reels">
      <div class="wrap">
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

      <div class="wrap" style="margin-top:20px;">
        <div class="btns">
          ${reelsSection.profileLinks
            .map(
              (p) =>
                `<a class="btn two" href="${p.href}" target="_blank" rel="noopener"><span class="ib">${iconSvg(p.icon, 18)}</span><span>${p.label}</span></a>`
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal" id="creators">
      <div class="wrap">
        <div class="sh">
          <div>
            <h2>${creatorsTeaser.title}</h2>
          </div>
          <div>
            <p class="lead" style="margin-bottom:18px;">${creatorsTeaser.text}</p>
            <a class="btn" href="${creatorsTeaser.btnHref}">
              <span class="ib">${iconSvg('store', 18)}</span>
              <span>${creatorsTeaser.btnLabel}</span>
            </a>
          </div>
        </div>
      </div>
    </section>

    <section class="amber reveal" id="brands">
      <div class="wrap">
        <div class="br">
          <div>
            <h2>${brandsSection.title}</h2>
            <div class="ank-stack">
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
          </div>
          <div>
            <div class="kaam">
              ${brandsSection.features
                .map(
                  (f) => `
                <div class="kaam-item">
                  <h4>${f.title}</h4>
                  <p>${f.desc}</p>
                </div>
              `
                )
                .join('')}
            </div>
            <div class="btns">
              <a class="btn dark" href="${brandsSection.primaryBtn.href}">
                <span class="ib">${iconSvg('mail', 18)}</span>
                <span>${brandsSection.primaryBtn.label}</span>
              </a>
              <button class="btn two" style="background:rgba(29,18,6,0.16); color:#1d1206; border-color:rgba(29,18,6,0.22);" type="button" data-copy-text="${SITE_CONFIG.email}">
                <span class="ib" style="background:#1d1206; color:#ffc61f;">${iconSvg('copy', 18)}</span>
                <span>${brandsSection.secondaryBtn.label}</span>
              </button>
            </div>
            <p style="margin:14px 0 0; font-size:0.86rem; color:rgba(29,18,6,0.78);">${brandsSection.note}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="about">
      <div class="wrap" style="text-align:center; max-width:680px;">
        <div style="margin:0 auto 14px; width:68px; height:68px;">${SITE_CONFIG.logoUrl ? `<img src="${SITE_CONFIG.logoUrl}" alt="${SITE_CONFIG.brandName}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" />` : brandLogoSvg(68)}</div>
        <h2>${aboutSection.title}</h2>
        <p style="font: 500 1.15rem/1.6 var(--katha); color: var(--malai);">${aboutSection.text}</p>
      </div>
    </section>

    <section class="sec reveal" id="sawaal">
      <div class="wrap">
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

export function renderSkillsView(data = STORE_DATA) {
  return `
    <section class="sec" style="padding-top: 28px;">
      <div class="wrap" style="text-align:center;">
        <div style="max-width:460px; margin:0 auto;">
          <h1>${displayTitleSvg('Skill', 'Store', 'cream-gold', '0 0 680 170')}</h1>
        </div>
        <p class="lead" style="margin:0 auto 24px;">${data.subtitle}</p>
      </div>

      <div class="wrap">
        <div class="portals">
          ${data.portals
            .map(
              (p) => `
            <a class="portal ${p.theme === 'myth' ? 'myth-portal' : 'horror-portal'}" href="${p.href}">
              <span class="halo" aria-hidden="true"></span>
              <div class="disc">
                ${
                  p.video
                    ? `<video autoplay loop muted playsinline poster="${p.cover}"><source src="${p.video}" type="video/mp4" /></video>`
                    : `<img src="${p.cover}" alt="${p.title}" />`
                }
              </div>
              <div class="cap">
                ${displayTitleSvg(p.title, '', 'cream-gold', '0 0 580 165')}
                <span class="patti ${p.theme === 'horror' ? 'laal' : ''}">${p.badge}</span>
              </div>
            </a>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal" id="jald">
      <div class="wrap">
        <h2>${data.comingSoonTitle}</h2>
        <div class="moons">
          ${data.comingSoon
            .map(
              (m) => `
            <button type="button" class="moon" data-soon="${m.id}">
              <span class="moon-disc" aria-hidden="true">${iconSvg(m.icon, 34)}</span>
              <b>${m.title}</b>
              <span>${m.desc}</span>
            </button>
          `
            )
            .join('')}
        </div>
      </div>
    </section>

    <section class="sec reveal" id="request">
      <div class="wrap" style="text-align:center; max-width:620px;">
        <h3>${data.requestTitle}</h3>
        <p class="lead" style="margin:0 auto 18px;">${data.requestText}</p>
        <a class="btn two" href="${data.requestHref}" target="_blank" rel="noopener">
          <span class="ib">${iconSvg('instagram', 18)}</span>
          <span>${data.requestBtn}</span>
        </a>
      </div>
    </section>
  `;
}

export function renderMythologyView(data = MYTHOLOGY_DATA) {
  const m = data;
  return `
    <section class="mh" id="myth-hero">
      <div class="hero-art">
        <video autoplay loop muted playsinline poster="${m.hero.poster}">
          <source src="${m.hero.video}" type="video/mp4" />
        </video>
        <button type="button" class="rok" aria-label="Hero video rokein ya chalayein">${iconSvg('pause', 18)}</button>
      </div>
      <div class="wrap">
        <div class="tx-b">
          <h1>${displayTitleSvg('Mythology', '', 'cream-gold', '0 0 680 170')}</h1>
          <span class="patti">${m.hero.badge}</span>
          <p class="lead">${m.hero.subtitle}</p>
          <div class="btns">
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

    <div id="subdock-slot"></div>

    <div class="fan" id="reel">
      ${m.fanReels
        .map(
          (r, i) => `
        <a href="${r.href}" target="_blank" rel="noopener" style="--k:${i - 2};" aria-label="${r.title}">
          <img src="${r.cover}" alt="${r.title}" loading="lazy" />
        </a>
      `
        )
        .join('')}
    </div>

    <section class="sec reveal" id="mskill">
      <div class="wrap">
        <div class="two-c">
          <div class="reel">
            <video autoplay loop muted playsinline poster="${m.skillSection.poster}">
              <source src="${m.skillSection.video}" type="video/mp4" />
            </video>
            <button type="button" class="rok" aria-label="Sample video rokein ya chalayein">${iconSvg('pause', 18)}</button>
          </div>
          <div>
            <p class="eyebrow">FREE CLAUDE SKILL</p>
            <h2>${m.skillSection.title}</h2>
            <p class="lead">${m.skillSection.subtitle}</p>
            <ul class="checklist">
              ${m.skillSection.checklist.map((item) => `<li>${item}</li>`).join('')}
            </ul>
            <button type="button" class="btn" data-download="${m.hero.primaryBtn.filename}">
              <span class="ib">${iconSvg('download', 18)}</span>
              <span>ZIP Download karein</span>
            </button>
          </div>
        </div>

        <div class="steps-3" style="margin-top:34px;">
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

    <section class="sec reveal" id="script">
      <div class="wrap">
        <p class="eyebrow">${m.step1.eyebrow}</p>
        <h2>${m.step1.title}</h2>
        <input id="topic" class="field-input" type="text" placeholder="${m.step1.placeholder}" aria-label="Kahani ka topic" />
        <div class="kagaz">
          <pre id="p-script"></pre>
        </div>
        <div class="btns" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="p-script">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Script Prompt copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="awaaz">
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
        <div class="btns" style="margin-top:14px;">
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
        <div class="btns" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="p-master">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Master Prompt copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="styles">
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
        <div class="btns" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="stp">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Style Code copy karein</span>
          </button>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="caption">
      <div class="wrap">
        <p class="eyebrow">${m.caption.eyebrow}</p>
        <h2>${m.caption.title}</h2>
        <div class="kagaz">
          <pre id="p-caption">${m.caption.template}</pre>
        </div>
        <div class="btns" style="margin-top:16px;">
          <button type="button" class="btn" data-copy-target="p-caption">
            <span class="ib">${iconSvg('copy', 18)}</span>
            <span>Caption copy karein</span>
          </button>
        </div>

        <div class="steps-3" style="margin-top:34px; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));">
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

export function renderHorrorChooserView(data = HORROR_CHOOSER_DATA) {
  const { left, right } = data;
  return `
    <section class="split">
      <a class="half d2" href="${left.href}">
        <video autoplay loop muted playsinline poster="${left.poster}">
          <source src="${left.video}" type="video/mp4" />
        </video>
        <div class="cap">
          <span class="patti">${left.badge}</span>
          <div style="max-width:260px;">${displayTitleSvg('2D', '', 'gold-cream', '0 0 320 165')}</div>
          <p class="lead">${left.subtitle}</p>
          <span class="btn">
            <span class="ib">${iconSvg('eye', 18)}</span>
            <span>${left.btnLabel}</span>
          </span>
        </div>
      </a>

      <a class="half d3" href="${right.href}">
        <img src="${right.cover}" alt="3D Horror" />
        <div class="cap">
          <span class="patti laal">${right.badge}</span>
          <div style="max-width:260px;">${displayTitleSvg('3D', '', '3d-red', '0 0 320 165')}</div>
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

export function renderHorror2DView(data = HORROR_2D_DATA) {
  const h = data;
  return `
    <section class="sec" style="padding-top: 28px;">
      <div class="wrap">
        <div class="two-c">
          <div class="reel">
            <video autoplay loop muted playsinline poster="${h.hero.poster}">
              <source src="${h.hero.video}" type="video/mp4" />
            </video>
            <button type="button" class="rok" aria-label="Sample video rokein ya chalayein">${iconSvg('pause', 18)}</button>
          </div>
          <div>
            <h1>${displayTitleSvg('2D', 'Horror', 'gold-cream', '0 0 680 170')}</h1>
            <span class="patti">${h.hero.badge}</span>
            <p class="lead">${h.hero.subtitle}</p>
            <div class="btns">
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
        <h2>Claude mein kaise jodein</h2>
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

export function renderHorror3DView(data = HORROR_3D_DATA) {
  const h = data;
  const defaultPack = h.packs[0]; // ₹499 preselected first
  return `
    <section class="ph" id="d3-hero">
      <div class="hero-art">
        <img src="${h.hero.cover}" alt="3D Horror" />
      </div>
      <div class="wrap">
        <div class="tx-b">
          <h1>${displayTitleSvg('3D', 'Horror', '3d-red', '0 0 680 170')}</h1>
          <span class="patti laal">${h.hero.badge}</span>
          <p class="lead">${h.hero.subtitle}</p>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="packs">
      <div class="wrap">
        <h2>Teen packs</h2>
        <div class="packgrid">
          <div class="packs" role="radiogroup" aria-label="3D Horror Packs">
            ${h.packs
              .map(
                (pk, idx) => `
              <button type="button" class="pk" role="radio" aria-checked="${idx === 0 ? 'true' : 'false'}" data-pack-idx="${idx}">
                <img src="${pk.cover}" alt="${pk.name}" />
                <div>
                  <span style="font:700 0.72rem/1 var(--btn); color:var(--dim); text-transform:uppercase;">${pk.tag}</span>
                  <h3 style="margin:4px 0 0;">${pk.name}</h3>
                </div>
                <div class="pk-price">${pk.priceText}</div>
              </button>
            `
              )
              .join('')}
          </div>

          <div class="pd" id="pack-detail">
            <h3 id="pd-title">${defaultPack.name} — ${defaultPack.priceText}</h3>
            <p id="pd-desc" class="lead" style="margin-bottom:12px;">${defaultPack.desc}</p>
            <ul class="checklist" id="pd-list">
              ${defaultPack.features.map((f) => `<li>${f}</li>`).join('')}
            </ul>
            <button type="button" class="btn" id="buy-pack-btn">
              <span class="ib">${iconSvg('store', 18)}</span>
              <span id="buy-pack-label">Abhi khareedein, ${defaultPack.priceText}</span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="sec reveal" id="sample-3d">
      <div class="wrap">
        <div class="two-c">
          <div class="reel chau">
            <video autoplay loop muted playsinline poster="${h.samplePoster}">
              <source src="${h.sampleVideo}" type="video/mp4" />
            </video>
            <button type="button" class="rok" aria-label="Sample video rokein ya chalayein">${iconSvg('pause', 18)}</button>
          </div>
          <div>
            <h2>${h.sampleTitle}</h2>
            <p class="lead">${h.sampleSubtitle}</p>
            <h3 style="margin-top:24px;">${h.timelineTitle}</h3>
            <ol class="samay">
              ${h.timeline
                .map(
                  (t) => `
                <li>
                  <b>${t.time} — ${t.title}</b>
                  <span style="color:var(--dim); font-size:0.92rem;">${t.desc}</span>
                </li>
              `
                )
                .join('')}
            </ol>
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

export function renderLegalView(data = LEGAL_DATA) {
  return `
    <section class="sec">
      <div class="legal-plain">
        <h1>${displayTitleSvg('Legal &', 'Policies', 'cream-gold', '0 0 680 170')}</h1>
        ${data.sections
          .map(
            (s) => `
          <article id="${s.id}">
            <h2>${s.title}</h2>
            <p>${s.body}</p>
          </article>
        `
          )
          .join('')}
      </div>
    </section>
  `;
}
