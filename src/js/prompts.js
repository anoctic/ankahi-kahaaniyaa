import { MYTHOLOGY_DATA } from '../data/siteData.js';

const STORAGE_KEYS = {
  topic: 'kg_topic',
  handle: 'kg_handle',
  scr: 'kg_scr',
  style: 'kg_style',
};

export function escapeHtml(str) {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

export function buildScriptPrompt(topic) {
  const clean = (topic || MYTHOLOGY_DATA.step1.defaultTopic).trim();
  return `Mujhe "${clean}" par 45-55 second ki Hinglish Mythology Reel script likh kar do.\n\nRules:\n1. Pehli 2 second mein ek shocking "Kyu" hook ho.\n2. Har line chhoti aur bolne mein natural ho.\n3. End mein ek thought-provoking sawal chhodo.\n4. Saath mein 5 visual scene cues bhi do.`;
}

export function buildMasterPrompt(handle, script, styleIndex) {
  const h = (handle || MYTHOLOGY_DATA.step3.defaultHandle).trim();
  const s = (script || MYTHOLOGY_DATA.step3.defaultScript).trim();
  const st =
    styleIndex >= 0 && MYTHOLOGY_DATA.artStyles[styleIndex]
      ? MYTHOLOGY_DATA.artStyles[styleIndex]
      : MYTHOLOGY_DATA.artStyles[0];

  return `MYTHOLOGY REEL MASTER PROMPT\nArt Style: ${st.name} (${st.region}) [${st.code}]\nWatermark Handle: ${h}\nAspect Ratio: 9:16 (1080x1920)\n\nScript:\n"${s}"\n\nInstructions:\n- Har scene ko ${st.name} style mein rich layered SVG/HTML animation ke saath banao.\n- Neeche watermark "${h}" subtle rakho.\n- Bold Hinglish captions center-bottom mein sync karo.`;
}

export function initMythologyTools(showToast, bindCopyButtons) {
  const topicInput = document.getElementById('topic');
  const scriptPreview = document.getElementById('p-script');
  const labText = document.getElementById('labtext');
  const handleInput = document.getElementById('handle');
  const scrInput = document.getElementById('scr');
  const masterPreview = document.getElementById('p-master');
  const stpPreview = document.getElementById('stp');
  const styleButtons = document.querySelectorAll('.style-btn');

  if (!topicInput) return;

  // Restore persisted values from localStorage
  const savedTopic = localStorage.getItem(STORAGE_KEYS.topic);
  const savedHandle = localStorage.getItem(STORAGE_KEYS.handle);
  const savedScr = localStorage.getItem(STORAGE_KEYS.scr);
  const savedStyleRaw = localStorage.getItem(STORAGE_KEYS.style);
  let selectedStyle = savedStyleRaw !== null ? Number(savedStyleRaw) : 0;
  if (Number.isNaN(selectedStyle) || selectedStyle < 0 || selectedStyle >= MYTHOLOGY_DATA.artStyles.length) {
    selectedStyle = 0;
  }

  topicInput.value = savedTopic !== null ? savedTopic : MYTHOLOGY_DATA.step1.defaultTopic;
  handleInput.value = savedHandle !== null ? savedHandle : MYTHOLOGY_DATA.step3.defaultHandle;
  scrInput.value = savedScr !== null ? savedScr : MYTHOLOGY_DATA.step3.defaultScript;

  function refreshScriptPreview() {
    const promptText = buildScriptPrompt(topicInput.value);
    const topicClean = escapeHtml((topicInput.value || MYTHOLOGY_DATA.step1.defaultTopic).trim());
    scriptPreview.innerHTML = escapeHtml(promptText).replace(
      topicClean,
      `<mark>${topicClean}</mark>`
    );
    scriptPreview.dataset.raw = promptText;
  }

  function refreshMasterAndStyle() {
    const st = MYTHOLOGY_DATA.artStyles[selectedStyle];
    const masterText = buildMasterPrompt(handleInput.value, scrInput.value, selectedStyle);
    const hClean = escapeHtml((handleInput.value || MYTHOLOGY_DATA.step3.defaultHandle).trim());
    masterPreview.innerHTML = escapeHtml(masterText)
      .replaceAll(hClean, `<mark>${hClean}</mark>`)
      .replace(escapeHtml(st.name), `<mark>${escapeHtml(st.name)}</mark>`);
    masterPreview.dataset.raw = masterText;

    if (stpPreview) {
      stpPreview.textContent = `Style: ${st.name} (${st.region})\nCode: ${st.code}\nMood: Rich traditional ${st.name} textures, dramatic diya-glow rim lighting, 9:16 vertical composition.`;
    }

    styleButtons.forEach((btn, idx) => {
      btn.setAttribute('aria-pressed', idx === selectedStyle ? 'true' : 'false');
    });
  }

  topicInput.addEventListener('input', () => {
    localStorage.setItem(STORAGE_KEYS.topic, topicInput.value);
    refreshScriptPreview();
  });

  handleInput.addEventListener('input', () => {
    localStorage.setItem(STORAGE_KEYS.handle, handleInput.value);
    refreshMasterAndStyle();
  });

  scrInput.addEventListener('input', () => {
    localStorage.setItem(STORAGE_KEYS.scr, scrInput.value);
    refreshMasterAndStyle();
  });

  // Step 2: Voice/emotion tag insertion at cursor position
  document.querySelectorAll('.tag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tag = btn.dataset.tag || btn.textContent.trim();
      const start = labText.selectionStart ?? labText.value.length;
      const end = labText.selectionEnd ?? labText.value.length;
      const before = labText.value.slice(0, start);
      const after = labText.value.slice(end);
      const insert = `${before.endsWith(' ') || before.length === 0 ? '' : ' '}${tag} `;
      labText.value = before + insert + after;
      const nextPos = start + insert.length;
      labText.focus();
      labText.setSelectionRange(nextPos, nextPos);
      showToast(`${tag} cursor par add ho gaya!`);
    });
  });

  // Art styles selector
  styleButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      selectedStyle = idx;
      localStorage.setItem(STORAGE_KEYS.style, String(idx));
      refreshMasterAndStyle();
      showToast(`${MYTHOLOGY_DATA.artStyles[idx].name} style chuna gaya!`);
    });
  });

  refreshScriptPreview();
  refreshMasterAndStyle();
  bindCopyButtons();
}
