/* ==========================================================================
   RESET IN WORDS — 3-STYLE AUTO-GENERATING CAROUSEL ENGINE
   ========================================================================== */

const BRAND_CONFIG = {
  brandName: "RESET IN WORDS",
  handle: "@resetinwords",
  exportPrefix: "resetinwords-slide",
  storageKeyScript: "resetinwords_last_script",
  storageKeyStyle: "resetinwords_last_style",
  dimensions: { width: 1080, height: 1350 },
};

/* 3 Curated Styles for Wellness, Health & Journaling */
const STYLE_PRESETS = {
  ivory: {
    id: "ivory",
    name: "Ivory Editorial",
    desc: "Warm & minimal",
    cssClass: "style-ivory",
    swatches: ["#F4EFE6", "#49372E", "#A3A886"],
    svgColors: { main: "#49372E", a1: "#A3A886", a2: "#C49B78", bg: "#FBF8F2" },
  },
  sage: {
    id: "sage",
    name: "Sage Botanical",
    desc: "Calm & organic",
    cssClass: "style-sage",
    swatches: ["#EBF0E8", "#24352B", "#B87D62"],
    svgColors: { main: "#24352B", a1: "#6E8271", a2: "#B87D62", bg: "#F7F9F5" },
  },
  midnight: {
    id: "midnight",
    name: "Midnight Journal",
    desc: "Deep reflection",
    cssClass: "style-midnight",
    swatches: ["#1C1917", "#EFE8DC", "#C9A97E"],
    svgColors: { main: "#EFE8DC", a1: "#94A68D", a2: "#C9A97E", bg: "#25211E" },
  },
};

const DEFAULT_SCRIPT = `R.E.S.E.T. — what it actually means
Reset your mind, in words.

R — Restore your energy before you spend it.
Burnout begins when you give from an empty reserve. Quiet replenishment is how you begin the day whole.

E — Energy is a resource, not a mood. Protect it.
Treat your attention like a finite budget and spend your capacity on what matters.

S — Stillness is not laziness. It's recovery.
Your nervous system cannot heal in constant noise. Unhurried quiet is where clarity returns.

E — Empower yourself with one honest page a day.
Five unedited minutes on paper turns scattered noise into grounded clarity.

T — Transform happens quietly, in small daily resets.
Lasting personal growth is built in the quiet habits you return to every day.

CTA: Save this. Follow @resetinwords for a daily reset.`;

const MIDDLE_LAYOUTS = [
  "editorial-letter",
  "framed-statement",
  "arch-stillness",
  "journal-page",
  "asymmetric-transform",
];

const MIDDLE_ICONS = ["horizon", "vessel", "breathe", "pen", "phases"];

/* Dynamic SVG Generator — Matches Active Style Colors Automatically */
function getSvg(name, styleId) {
  const c = STYLE_PRESETS[styleId].svgColors;
  const svgs = {
    coverArch: `<svg width="110" height="72" viewBox="0 0 110 72" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 64H98" stroke="${c.a2}" stroke-width="1.6" stroke-linecap="round"/><path d="M27 64C27 42 39.5 26 55 26C70.5 26 83 42 83 64" stroke="${c.main}" stroke-width="1.6"/><circle cx="55" cy="14" r="4" fill="${c.a1}"/><path d="M55 26V64" stroke="${c.a1}" stroke-width="1.3" stroke-dasharray="3 5"/></svg>`,
    horizon: `<svg width="88" height="64" viewBox="0 0 88 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 44H80" stroke="${c.main}" stroke-width="1.6" stroke-linecap="round"/><path d="M24 44C24 32.954 32.954 24 44 24C55.046 24 64 32.954 64 44" stroke="${c.a2}" stroke-width="1.8"/><path d="M44 10V16M20 20L24 24M68 20L64 24" stroke="${c.a1}" stroke-width="1.6" stroke-linecap="round"/></svg>`,
    vessel: `<svg width="68" height="68" viewBox="0 0 68 68" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18 10H50M18 58H50" stroke="${c.main}" stroke-width="1.8" stroke-linecap="round"/><path d="M22 10C22 24 34 28 34 34C34 40 22 44 22 58" stroke="${c.main}" stroke-width="1.6"/><path d="M46 10C46 24 34 28 34 34C34 40 46 44 46 58" stroke="${c.main}" stroke-width="1.6"/><circle cx="34" cy="49" r="3.5" fill="${c.a1}"/></svg>`,
    breathe: `<svg width="92" height="92" viewBox="0 0 92 92" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="46" cy="46" r="40" stroke="${c.a2}" stroke-width="1.4" stroke-dasharray="4 6"/><circle cx="46" cy="46" r="27" stroke="${c.a1}" stroke-width="1.6"/><circle cx="46" cy="46" r="13" stroke="${c.main}" stroke-width="1.6"/><circle cx="46" cy="46" r="3.5" fill="${c.main}"/></svg>`,
    pen: `<svg width="72" height="72" viewBox="0 0 72 72" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16 56L26 24L48 16L56 24L48 46L16 56Z" stroke="${c.main}" stroke-width="1.6" stroke-linejoin="round"/><path d="M16 56L34 38" stroke="${c.a2}" stroke-width="1.6" stroke-linecap="round"/><path d="M14 62H58" stroke="${c.a1}" stroke-width="1.5" stroke-linecap="round"/></svg>`,
    phases: `<svg width="164" height="44" viewBox="0 0 164 44" fill="none" xmlns="http://www.w3.org/2000/svg"><line x1="16" y1="22" x2="148" y2="22" stroke="${c.a2}" stroke-width="1.3"/><circle cx="22" cy="22" r="7" fill="${c.bg}" stroke="${c.main}" stroke-width="1.5"/><circle cx="62" cy="22" r="9" fill="${c.bg}" stroke="${c.a1}" stroke-width="1.6"/><circle cx="104" cy="22" r="11" fill="${c.a2}" fill-opacity="0.28" stroke="${c.a2}" stroke-width="1.6"/><circle cx="144" cy="22" r="13" fill="${c.a1}" fill-opacity="0.35" stroke="${c.main}" stroke-width="1.6"/></svg>`,
    oliveCrest: `<svg width="96" height="64" viewBox="0 0 96 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M48 54V12" stroke="${c.main}" stroke-width="1.5" stroke-linecap="round"/><path d="M48 42C36 42 28 35 26 24C37 24 46 30 48 42Z" stroke="${c.a1}" stroke-width="1.6" fill="${c.a1}" fill-opacity="0.22"/><path d="M48 34C60 34 68 27 70 16C59 16 50 22 48 34Z" stroke="${c.a2}" stroke-width="1.6" fill="${c.a2}" fill-opacity="0.22"/><circle cx="48" cy="10" r="3" fill="${c.main}"/></svg>`,
    bookmarkIcon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 4H18V20L12 15.5L6 20V4Z" stroke="${c.main}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    shareIcon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 3L10 14M21 3L14 21L10 14L3 10L21 3Z" stroke="${c.main}" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
    followIcon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="10" cy="8" r="4" stroke="${c.main}" stroke-width="1.8"/><path d="M3 20C3 16.5 6.1 14 10 14C13.9 14 17 16.5 17 20" stroke="${c.main}" stroke-width="1.8" stroke-linecap="round"/><path d="M19 8V14M16 11H22" stroke="${c.a1}" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  };
  return svgs[name] || "";
}

/* ==========================================================================
   SCRIPT PARSER
   ========================================================================== */

function escapeHtml(text) {
  return text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

function highlightFirstWord(text, accentClass) {
  const safe = escapeHtml(text.trim());
  const parts = safe.split(/\s+/);
  if (parts.length <= 1) return `<span class="${accentClass}">${safe}</span>`;
  return `<span class="${accentClass}">${parts[0]}</span> ${parts.slice(1).join(" ")}`;
}

function parseScriptToSlides(rawText) {
  const cleaned = rawText.replace(/\r\n/g, "\n").trim();
  if (!cleaned) return [];

  let blocks = cleaned.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
  if (blocks.length === 1) {
    blocks = cleaned.split("\n").map((l) => l.trim()).filter(Boolean);
  }

  return blocks.map((block, index) => {
    const lines = block
      .split("\n")
      .map((l) => l.trim().replace(/^(\d+[\.\)]\s*|Slide\s*\d+\s*[:\-–—]\s*)/i, ""))
      .filter(Boolean);

    const firstLine = lines[0] || "";
    const restText = lines.slice(1).join(" ");
    const isFirst = index === 0;
    const isLast = index === blocks.length - 1 && blocks.length > 1;
    const bgVariant = index % 2 === 0 ? "primary" : "alt";

    if (isFirst) {
      const cleanTitleLine = firstLine.replace(/^(Title\s*slide|Title)\s*[:\-–—]\s*/i, "");
      const [mainTitle, ...subParts] = cleanTitleLine.split(/\s+[—–-]\s+/);
      return {
        layout: "cover",
        bgVariant,
        navTitle: `Cover · ${mainTitle.slice(0, 24)}`,
        eyebrow: "MINDFUL LIVING",
        title: mainTitle,
        subtitle: subParts.join(" — "),
        tagline: restText.replace(/^Tagline\s*[:\-–—]\s*/i, ""),
        footerRight: "Swipe",
      };
    }

    const looksLikeCta =
      /^CTA\s*[:\-–—]/i.test(firstLine) ||
      (isLast && /(follow|save this|share|@resetinwords)/i.test(block));

    if (looksLikeCta) {
      const ctaClean = firstLine.replace(/^CTA\s*[:\-–—]\s*/i, "");
      return {
        layout: "closing-cta",
        bgVariant,
        navTitle: `${padNumber(index + 1)} · Closing CTA`,
        eyebrow: "YOUR DAILY PRACTICE",
        headline: restText ? ctaClean : "Reset your mind, in words.",
        ctaText: restText || ctaClean,
        handle: BRAND_CONFIG.handle,
        footerRight: "DAILY RESET",
        icon: "oliveCrest",
      };
    }

    const middleIdx = index - 1;
    const layout = MIDDLE_LAYOUTS[middleIdx % MIDDLE_LAYOUTS.length];
    const icon = MIDDLE_ICONS[middleIdx % MIDDLE_ICONS.length];
    const accentClass = middleIdx % 2 === 0 ? "accent-1" : "accent-2";

    const letterMatch = firstLine.match(/^([A-Z])\s*[—–-]\s*(.+)$/);
    const letter = letterMatch ? letterMatch[1] : padNumber(index);
    const headlineRaw = letterMatch ? letterMatch[2] : firstLine;

    return {
      layout,
      bgVariant,
      navTitle: `${padNumber(index + 1)} · ${headlineRaw.slice(0, 24)}`,
      letter,
      eyebrow: `PART ${padNumber(index)}`,
      headlineHtml: highlightFirstWord(headlineRaw, accentClass),
      body: restText,
      icon,
    };
  });
}

/* ==========================================================================
   STATE, DOM & RENDERER
   ========================================================================== */

let slides = [];
let currentSlideIndex = 0;
let activeStyleId = "ivory";
let isExporting = false;

const els = {
  styleSelector: document.getElementById("style-selector"),
  activeStyleLabel: document.getElementById("active-style-label"),
  scriptInput: document.getElementById("script-input"),
  btnGenerate: document.getElementById("btn-generate"),
  btnLoadExample: document.getElementById("btn-load-example"),
  previewViewport: document.getElementById("preview-viewport"),
  previewFrameShell: document.getElementById("preview-frame-shell"),
  previewMount: document.getElementById("preview-mount"),
  exportStage: document.getElementById("export-stage"),
  thumbnailStrip: document.getElementById("thumbnail-strip"),
  slideBadge: document.getElementById("current-slide-badge"),
  slideTitle: document.getElementById("current-slide-title"),
  exportStatus: document.getElementById("export-status"),
  btnPrev: document.getElementById("btn-prev"),
  btnNext: document.getElementById("btn-next"),
  btnReset: document.getElementById("btn-reset"),
  btnExportCurrent: document.getElementById("btn-export-current"),
  btnExportZip: document.getElementById("btn-export-zip"),
};

function padNumber(num) {
  return String(num).padStart(2, "0");
}

function formatPageCounter(index, total) {
  return `${padNumber(index + 1)} / ${padNumber(total)}`;
}

function setStatus(message) {
  els.exportStatus.textContent = message;
}

function setExportButtonsDisabled(disabled) {
  isExporting = disabled;
  els.btnExportCurrent.disabled = disabled;
  els.btnExportZip.disabled = disabled;
  els.btnReset.disabled = disabled;
  els.btnGenerate.disabled = disabled;
}

function buildSlideHTML(slide, index, total) {
  const stylePreset = STYLE_PRESETS[activeStyleId];
  const pageLabel = formatPageCounter(index, total);
  const bgClass = slide.bgVariant === "alt" ? "slide--alt" : "slide--primary";
  const isLastSlide = index === total - 1;

  const headerHTML = `
    <div class="slide-header">
      <span class="brand-wordmark">${BRAND_CONFIG.brandName}</span>
      <span class="slide-page-num">${pageLabel}</span>
    </div>`;

  const footerHTML = `
    <div class="slide-footer">
      <span class="footer-handle">${BRAND_CONFIG.handle}</span>
      ${
        isLastSlide
          ? `<span class="footer-tag">${slide.footerRight || "DAILY RESET"}</span>`
          : `<span class="footer-swipe">${slide.footerRight || "Next"} <span>&#8594;</span></span>`
      }
    </div>`;

  let bodyHTML = "";

  if (slide.layout === "cover") {
    bodyHTML = `
      <div class="layout-cover-body">
        <div class="cover-inner-border"></div>
        <div class="cover-svg-wrap">${getSvg("coverArch", activeStyleId)}</div>
        <span class="eyebrow">${slide.eyebrow}</span>
        <h1 class="cover-title-acronym">${escapeHtml(slide.title)}</h1>
        ${slide.subtitle ? `<p class="cover-subtitle">${escapeHtml(slide.subtitle)}</p>` : ""}
        ${slide.tagline ? `<p class="cover-tagline">“${escapeHtml(slide.tagline)}”</p>` : ""}
      </div>`;
  } else if (slide.layout === "editorial-letter") {
    bodyHTML = `
      <div class="layout-editorial-letter">
        <div class="watermark-letter">${escapeHtml(slide.letter)}</div>
        <div class="letter-top-row">
          <div class="letter-badge">
            <div class="letter-monogram">${escapeHtml(slide.letter)}</div>
            <span class="eyebrow">${slide.eyebrow}</span>
          </div>
          <div>${getSvg(slide.icon, activeStyleId)}</div>
        </div>
        <h2 class="editorial-headline">${slide.headlineHtml}</h2>
        ${slide.body ? `<div class="editorial-rule-box"><p class="body-copy">${escapeHtml(slide.body)}</p></div>` : ""}
      </div>`;
  } else if (slide.layout === "framed-statement") {
    bodyHTML = `
      <div class="layout-framed-body">
        <div class="framed-card">
          <div class="framed-card-top">
            <span class="eyebrow eyebrow--accent2">${slide.eyebrow}</span>
            <div>${getSvg(slide.icon, activeStyleId)}</div>
          </div>
          <h2 class="framed-headline">${slide.headlineHtml}</h2>
          ${slide.body ? `<div class="framed-divider"></div><p class="body-copy">${escapeHtml(slide.body)}</p>` : ""}
        </div>
      </div>`;
  } else if (slide.layout === "arch-stillness") {
    bodyHTML = `
      <div class="layout-arch-body">
        <div class="arch-panel">
          <div>${getSvg(slide.icon, activeStyleId)}</div>
          <span class="eyebrow">${slide.eyebrow}</span>
          <h2 class="arch-headline">${slide.headlineHtml}</h2>
          ${slide.body ? `<span class="hairline-short"></span><p class="body-copy arch-copy">${escapeHtml(slide.body)}</p>` : ""}
        </div>
      </div>`;
  } else if (slide.layout === "journal-page") {
    bodyHTML = `
      <div class="layout-journal-body">
        <div class="journal-top-meta">
          <span class="eyebrow eyebrow--accent2">${slide.eyebrow}</span>
          <div>${getSvg(slide.icon, activeStyleId)}</div>
        </div>
        <h2 class="journal-headline">${slide.headlineHtml}</h2>
        ${slide.body ? `<div class="journal-ruled-lines"><p class="body-copy">${escapeHtml(slide.body)}</p></div>` : ""}
      </div>`;
  } else if (slide.layout === "asymmetric-transform") {
    bodyHTML = `
      <div class="layout-transform-body">
        <div class="transform-grid">
          <div class="transform-accent-bar"></div>
          <div class="transform-content">
            <div>${getSvg(slide.icon, activeStyleId)}</div>
            <span class="eyebrow">${slide.eyebrow}</span>
            <h2 class="transform-headline">${slide.headlineHtml}</h2>
            ${slide.body ? `<p class="body-copy">${escapeHtml(slide.body)}</p>` : ""}
          </div>
        </div>
      </div>`;
  } else if (slide.layout === "closing-cta") {
    bodyHTML = `
      <div class="layout-closing-body">
        <div>${getSvg(slide.icon, activeStyleId)}</div>
        <span class="eyebrow" style="margin-top: 22px;">${slide.eyebrow}</span>
        <h2 class="closing-headline">${escapeHtml(slide.headline)}</h2>
        <p class="closing-cta-statement">${escapeHtml(slide.ctaText)}</p>
        <div class="closing-handle-pill">${slide.handle}</div>
        <div class="closing-actions-row">
          <div class="closing-action-item">${getSvg("bookmarkIcon", activeStyleId)}<span>Save</span></div>
          <div class="closing-action-item">${getSvg("shareIcon", activeStyleId)}<span>Share</span></div>
          <div class="closing-action-item">${getSvg("followIcon", activeStyleId)}<span>Follow</span></div>
        </div>
      </div>`;
  }

  return `<article class="slide ${stylePreset.cssClass} ${bgClass}">${headerHTML}${bodyHTML}${footerHTML}</article>`;
}

/* ==========================================================================
   STYLE SELECTOR, PREVIEW & THUMBNAILS
   ========================================================================== */

function renderStyleSelector() {
  els.styleSelector.innerHTML = Object.values(STYLE_PRESETS)
    .map(
      (preset) => `
      <button
        type="button"
        class="style-card ${preset.id === activeStyleId ? "is-selected" : ""}"
        data-style-id="${preset.id}"
      >
        <div class="style-swatches">
          ${preset.swatches.map((hex) => `<span class="swatch" style="background:${hex}"></span>`).join("")}
        </div>
        <span class="style-card-name">${preset.name}</span>
        <span class="style-card-desc">${preset.desc}</span>
      </button>`
    )
    .join("");

  els.styleSelector.querySelectorAll(".style-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStyleId = btn.dataset.styleId;
      localStorage.setItem(BRAND_CONFIG.storageKeyStyle, activeStyleId);
      els.activeStyleLabel.textContent = STYLE_PRESETS[activeStyleId].name;
      renderStyleSelector();
      renderThumbnailStrip();
      renderActiveSlide();
      setStatus(`Style switched to ${STYLE_PRESETS[activeStyleId].name}`);
    });
  });
}

function updatePreviewScale() {
  const rect = els.previewViewport.getBoundingClientRect();
  const scale = Math.min(
    Math.max(220, rect.width - 16) / BRAND_CONFIG.dimensions.width,
    Math.max(280, rect.height - 16) / BRAND_CONFIG.dimensions.height
  );

  els.previewFrameShell.style.width = `${Math.round(BRAND_CONFIG.dimensions.width * scale)}px`;
  els.previewFrameShell.style.height = `${Math.round(BRAND_CONFIG.dimensions.height * scale)}px`;
  els.previewMount.style.transform = `scale(${scale})`;
}

function renderActiveSlide() {
  if (!slides.length) return;
  const total = slides.length;
  const slide = slides[currentSlideIndex];

  els.previewMount.innerHTML = buildSlideHTML(slide, currentSlideIndex, total);
  els.slideBadge.textContent = formatPageCounter(currentSlideIndex, total);
  els.slideTitle.textContent = slide.navTitle;
  els.btnPrev.disabled = currentSlideIndex === 0;
  els.btnNext.disabled = currentSlideIndex === total - 1;

  els.thumbnailStrip.querySelectorAll(".thumb-btn").forEach((btn, idx) => {
    btn.classList.toggle("is-active", idx === currentSlideIndex);
  });

  updatePreviewScale();
}

function renderThumbnailStrip() {
  const total = slides.length;
  const thumbScale = 72 / BRAND_CONFIG.dimensions.width;

  els.thumbnailStrip.innerHTML = slides
    .map(
      (slide, idx) => `
      <button type="button" class="thumb-btn ${idx === currentSlideIndex ? "is-active" : ""}" data-thumb-index="${idx}">
        <div class="thumb-canvas-scaler" style="transform: scale(${thumbScale});">
          ${buildSlideHTML(slide, idx, total)}
        </div>
        <span class="thumb-index">${padNumber(idx + 1)}</span>
      </button>`
    )
    .join("");

  els.thumbnailStrip.querySelectorAll(".thumb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSlideIndex = Number(btn.dataset.thumbIndex);
      renderActiveSlide();
    });
  });
}

function generateFromScriptBox() {
  const raw = els.scriptInput.value;
  const parsed = parseScriptToSlides(raw);
  if (!parsed.length) {
    setStatus("Paste a script first to generate slides.");
    return;
  }
  localStorage.setItem(BRAND_CONFIG.storageKeyScript, raw);
  slides = parsed;
  currentSlideIndex = 0;
  renderThumbnailStrip();
  renderActiveSlide();
  setStatus(`Generated ${slides.length} slides · ${STYLE_PRESETS[activeStyleId].name}`);
}

/* ==========================================================================
   EXACT 1080 × 1350 PNG & ZIP EXPORT
   ========================================================================== */

async function waitForAssetsAndPaint() {
  if (document.fonts && document.fonts.ready) await document.fonts.ready;
  await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
}

async function renderSlideToBlob(slideIndex) {
  els.exportStage.innerHTML = buildSlideHTML(slides[slideIndex], slideIndex, slides.length);
  const slideEl = els.exportStage.querySelector(".slide");
  await waitForAssetsAndPaint();

  const canvas = await window.html2canvas(slideEl, {
    width: BRAND_CONFIG.dimensions.width,
    height: BRAND_CONFIG.dimensions.height,
    windowWidth: BRAND_CONFIG.dimensions.width,
    windowHeight: BRAND_CONFIG.dimensions.height,
    scale: 1,
    useCORS: true,
    allowTaint: false,
    backgroundColor: null,
    scrollX: 0,
    scrollY: 0,
    logging: false,
  });

  els.exportStage.innerHTML = "";
  return new Promise((resolve, reject) => {
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("PNG export failed"))), "image/png", 1.0);
  });
}

function triggerDownload(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

async function handleExportCurrentSlide() {
  if (isExporting || !slides.length) return;
  try {
    setExportButtonsDisabled(true);
    const num = padNumber(currentSlideIndex + 1);
    const filename = `${BRAND_CONFIG.exportPrefix}-${activeStyleId}-${num}.png`;
    setStatus(`Rendering slide ${num} at 1080 × 1350…`);
    const blob = await renderSlideToBlob(currentSlideIndex);
    triggerDownload(blob, filename);
    setStatus(`Exported ${filename}`);
  } catch (err) {
    console.error(err);
    setStatus("Export failed. Check console.");
  } finally {
    setExportButtonsDisabled(false);
  }
}

async function handleExportAllZip() {
  if (isExporting || !slides.length) return;
  try {
    setExportButtonsDisabled(true);
    const zip = new window.JSZip();
    for (let i = 0; i < slides.length; i += 1) {
      const num = padNumber(i + 1);
      setStatus(`Rendering slide ${num} of ${padNumber(slides.length)}…`);
      const blob = await renderSlideToBlob(i);
      zip.file(`${BRAND_CONFIG.exportPrefix}-${num}.png`, blob);
    }
    setStatus("Packaging ZIP…");
    const zipBlob = await zip.generateAsync({ type: "blob" });
    triggerDownload(zipBlob, `resetinwords-${activeStyleId}-carousel.zip`);
    setStatus(`Exported all ${slides.length} slides as ZIP`);
  } catch (err) {
    console.error(err);
    setStatus("ZIP export failed. Check console.");
  } finally {
    setExportButtonsDisabled(false);
  }
}

/* ==========================================================================
   INIT
   ========================================================================== */

function bindEvents() {
  els.btnGenerate.addEventListener("click", generateFromScriptBox);
  els.btnLoadExample.addEventListener("click", () => {
    els.scriptInput.value = DEFAULT_SCRIPT;
    generateFromScriptBox();
  });
  els.btnPrev.addEventListener("click", () => {
    if (currentSlideIndex > 0) {
      currentSlideIndex -= 1;
      renderActiveSlide();
    }
  });
  els.btnNext.addEventListener("click", () => {
    if (currentSlideIndex < slides.length - 1) {
      currentSlideIndex += 1;
      renderActiveSlide();
    }
  });
  els.btnReset.addEventListener("click", () => {
    currentSlideIndex = 0;
    renderActiveSlide();
  });
  els.btnExportCurrent.addEventListener("click", handleExportCurrentSlide);
  els.btnExportZip.addEventListener("click", handleExportAllZip);

  new ResizeObserver(() => updatePreviewScale()).observe(els.previewViewport);
}

async function init() {
  const savedStyle = localStorage.getItem(BRAND_CONFIG.storageKeyStyle);
  if (savedStyle && STYLE_PRESETS[savedStyle]) {
    activeStyleId = savedStyle;
  }
  els.activeStyleLabel.textContent = STYLE_PRESETS[activeStyleId].name;

  bindEvents();
  renderStyleSelector();

  const savedScript = localStorage.getItem(BRAND_CONFIG.storageKeyScript);
  els.scriptInput.value = savedScript || DEFAULT_SCRIPT;
  generateFromScriptBox();

  if (document.fonts && document.fonts.ready) {
    await document.fonts.ready;
    updatePreviewScale();
  }
}

document.addEventListener("DOMContentLoaded", init);