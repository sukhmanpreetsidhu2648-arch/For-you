(() => {
  "use strict";

  // =========================================================================
  // EASY CUSTOMIZATION (edit handle, title, photo filename, or focus points)
  // =========================================================================
  const CONFIG = {
    title: "LOVE_LETTER.txt",
    handle: "@your_handle",
    imageSrc: "./photo.png",
    autoLoopSeconds: 22,
    // Normalized coordinates [0..1] calibrated for your uploaded portrait
    focalPoints: {
      word:     { x: 0.56, y: 0.45,  zoom: 26.0 }, // center between eyes for hero "I love you"
      portrait: { x: 0.50, y: 0.50,  zoom: 1.0  },
      eyes:     { x: 0.60, y: 0.445, zoom: 3.1  },
      smile:    { x: 0.60, y: 0.615, zoom: 3.8  },
      hair:     { x: 0.28, y: 0.66,  zoom: 2.6  },
    },
    // Multi-hue glow palette matching the video's romantic neon-pastel tones
    palette: [
      "#ff4d8d", "#ff7eb3", "#ffd166", "#ffb703", "#c77dff",
      "#e0aaff", "#ff758f", "#ff9e7d", "#f9f871", "#64dfdf",
      "#f72585", "#ffbe0b", "#fb8500", "#9b5de5", "#ffccd5"
    ],
  };

  // =========================================================================
  // 52 LANGUAGES — "I love you"
  // =========================================================================
  const LANGUAGES = [
    { lang: "English",    text: "I love you" },
    { lang: "Hindi",      text: "मैं तुमसे प्यार करता हूँ", font: "Noto Sans Devanagari" },
    { lang: "Punjabi",    text: "ਮੈਂ ਤੈਨੂੰ ਪਿਆਰ ਕਰਦਾ ਹਾਂ", font: "Noto Sans Gurmukhi" },
    { lang: "Bengali",    text: "আমি তোমায় ভালোবাসি", font: "Noto Sans Bengali" },
    { lang: "Telugu",     text: "నేను నిన్ను ప్రేమిస్తున్నాను", font: "Noto Sans Telugu" },
    { lang: "Tamil",      text: "நான் உன்னை காதலிக்கிறேன்", font: "Noto Sans Tamil" },
    { lang: "Gujarati",   text: "હું તને પ્રેમ કરું છું", font: "Noto Sans Gujarati" },
    { lang: "Marathi",    text: "मी तुझ्यावर प्रेम करतो", font: "Noto Sans Devanagari" },
    { lang: "Kannada",    text: "ನಾನು ನಿನ್ನನ್ನು ಪ್ರೀತಿಸುತ್ತೇನೆ", font: "Noto Sans Kannada" },
    { lang: "Malayalam",  text: "ഞാൻ നിന്നെ സ്നേഹിക്കുന്നു", font: "Noto Sans Malayalam" },
    { lang: "Odia",       text: "ମୁଁ ତୁମକୁ ଭଲପାଏ", font: "Noto Sans Oriya" },
    { lang: "Urdu",       text: "مجھے تم سے محبت ہے", font: "Noto Sans Arabic", rtl: true },
    { lang: "Spanish",    text: "Te amo" },
    { lang: "French",     text: "Je t'aime" },
    { lang: "Italian",    text: "Ti amo" },
    { lang: "Portuguese", text: "Eu te amo" },
    { lang: "German",     text: "Ich liebe dich" },
    { lang: "Dutch",      text: "Ik hou van jou" },
    { lang: "Russian",    text: "Я тебя люблю" },
    { lang: "Ukrainian",  text: "Я тебе кохаю" },
    { lang: "Polish",     text: "Kocham cię" },
    { lang: "Czech",      text: "Miluji tě" },
    { lang: "Slovak",     text: "Ľúbim ťa" },
    { lang: "Hungarian",  text: "Szeretlek" },
    { lang: "Romanian",   text: "Te iubesc" },
    { lang: "Greek",      text: "Σ' αγαπώ" },
    { lang: "Turkish",    text: "Seni seviyorum" },
    { lang: "Arabic",     text: "أحبك", font: "Noto Sans Arabic", rtl: true },
    { lang: "Persian",    text: "دوستت دارم", font: "Noto Sans Arabic", rtl: true },
    { lang: "Hebrew",     text: "אני אוהב אותך", font: "Noto Sans Hebrew", rtl: true },
    { lang: "Japanese",   text: "愛してる", font: "Noto Sans JP" },
    { lang: "Korean",     text: "사랑해", font: "Noto Sans KR" },
    { lang: "Chinese",    text: "我爱你", font: "Noto Sans SC" },
    { lang: "Vietnamese", text: "Anh yêu em" },
    { lang: "Thai",       text: "ฉันรักคุณ", font: "Noto Sans Thai" },
    { lang: "Indonesian", text: "Aku cinta kamu" },
    { lang: "Malay",      text: "Saya cinta padamu" },
    { lang: "Filipino",   text: "Mahal kita" },
    { lang: "Swahili",    text: "Nakupenda" },
    { lang: "Swedish",    text: "Jag älskar dig" },
    { lang: "Norwegian",  text: "Jeg elsker deg" },
    { lang: "Lithuanian", text: "Aš tave myliu" },
    { lang: "Finnish",    text: "Rakastan sinua" },
    { lang: "Icelandic",  text: "Ég elska þig" },
    { lang: "Irish",      text: "Is breá liom tú" },
    { lang: "Welsh",      text: "Rwy'n dy garu di" },
    { lang: "Catalan",    text: "T'estimo" },
    { lang: "Croatian",   text: "Volim te" },
    { lang: "Serbian",    text: "Волим те" },
    { lang: "Bulgarian",  text: "Обичам те" },
    { lang: "Armenian",   text: "Ես քեզ սիրում եմ", font: "Noto Sans Armenian" },
    { lang: "Georgian",   text: "მიყვარხარ", font: "Noto Sans Georgian" },
  ];

  // =========================================================================
  // DOM ELEMENTS
  // =========================================================================
  const viewport = document.getElementById("viewport");
  const canvas = document.getElementById("stage");
  const ctx = canvas.getContext("2d", { alpha: false });

  const hudTitle = document.getElementById("hudTitle");
  const hudHandle = document.getElementById("hudHandle");
  const hudStats = document.getElementById("hudStats");
  const hudTime = document.getElementById("hudTime");
  const hudStatus = document.getElementById("hudStatus");
  const hudZoom = document.getElementById("hudZoom");
  const statusDot = document.getElementById("statusDot");
  const captionEl = document.getElementById("caption");

  const langTooltip = document.getElementById("langTooltip");
  const tooltipLang = document.getElementById("tooltipLang");
  const tooltipText = document.getElementById("tooltipText");

  const uploadOverlay = document.getElementById("uploadOverlay");
  const uploadDesc = document.getElementById("uploadDesc");
  const overlayUploadBtn = document.getElementById("overlayUploadBtn");
  const fileInput = document.getElementById("fileInput");

  const codeDrawer = document.getElementById("codeDrawer");
  const codeBody = document.getElementById("codeBody");
  const codeFilename = document.getElementById("codeFilename");
  const codeStatus = document.getElementById("codeStatus");

  const settingsPanel = document.getElementById("settingsPanel");
  const optStickerClean = document.getElementById("optStickerClean");
  const optCaptions = document.getElementById("optCaptions");
  const optDensity = document.getElementById("optDensity");
  const optContrast = document.getElementById("optContrast");
  const optBrightness = document.getElementById("optBrightness");
  const optGlow = document.getElementById("optGlow");
  const valContrast = document.getElementById("valContrast");
  const valBrightness = document.getElementById("valBrightness");
  const valGlow = document.getElementById("valGlow");

  const modeBtns = Array.from(document.querySelectorAll(".mode-btn"));
  const uploadBtn = document.getElementById("uploadBtn");
  const codeBtn = document.getElementById("codeBtn");
  const saveBtn = document.getElementById("saveBtn");
  const settingsBtn = document.getElementById("settingsBtn");
  const closeSettingsBtn = document.getElementById("closeSettingsBtn");

  hudTitle.textContent = CONFIG.title;
  hudHandle.textContent = CONFIG.handle;
  codeFilename.textContent = `love-letter.js · ${CONFIG.handle}`;

  // =========================================================================
  // STATE & OFFSCREEN TEXTURES
  // =========================================================================
  const isSmallScreen = Math.min(window.innerWidth, window.innerHeight) < 650;
  const TEX_SIZE = isSmallScreen ? 1536 : 2048;
  const PORTRAIT_SCALE = 0.94; // tiny frame margin so full portrait breathes cleanly

  const settings = {
    stickerClean: true,
    showCaptions: true,
    densityRows: 112,
    contrast: 1.22,
    brightness: 1.05,
    glowScale: 1.0,
  };

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let baseScale = 1;

  // Offscreen canvases
  const textMaskCanvas = document.createElement("canvas");
  const colorTextCanvas = document.createElement("canvas");
  const monoPortraitCanvas = document.createElement("canvas");
  const colorPortraitCanvas = document.createElement("canvas");
  const spotCanvas = document.createElement("canvas");
  const grainCanvas = document.createElement("canvas");

  [textMaskCanvas, colorTextCanvas, monoPortraitCanvas, colorPortraitCanvas].forEach((c) => {
    c.width = TEX_SIZE;
    c.height = TEX_SIZE;
  });
  spotCanvas.width = 480;
  spotCanvas.height = 480;

  let loadedImage = null;
  let lumData = null;        // Float32Array(TEX_SIZE * TEX_SIZE) normalized [0..1]
  let fgMask = null;         // Float32Array(TEX_SIZE * TEX_SIZE) [0..1]
  let heroMapped = { x: 0.56, y: 0.45 };
  let wordsList = [];
  let rowBuckets = [];
  let lineHeightPx = 18;
  let baseFontPx = 14;
  let totalWordsCount = 0;
  let grainPattern = null;

  // Camera & Interaction state
  let mode = "auto";
  let autoElapsed = 0;
  let globalTime = 0;
  let lastFrameTs = 0;
  let ready = false;

  const cam = {
    cx: CONFIG.focalPoints.word.x,
    cy: CONFIG.focalPoints.word.y,
    zoom: CONFIG.focalPoints.word.zoom,
    colorMix: 1.0,
  };

  const targetCam = {
    cx: CONFIG.focalPoints.word.x,
    cy: CONFIG.focalPoints.word.y,
    zoom: CONFIG.focalPoints.word.zoom,
    colorMix: 1.0,
  };

  const pointer = {
    active: false,
    x: vw * 0.5,
    y: vh * 0.5,
    lastMoveAt: -999,
    dragging: false,
    dragStartX: 0,
    dragStartY: 0,
    dragCamX: 0.5,
    dragCamY: 0.5,
  };

  const spot = {
    sx: vw * 0.5,
    sy: vh * 0.5,
    alpha: 0,
    hue: 336,
    particles: [],
  };

  // Seed delicate floating shimmer particles around spotlight
  for (let i = 0; i < 24; i++) {
    spot.particles.push({
      angle: Math.random() * Math.PI * 2,
      dist: 0.15 + Math.random() * 0.72,
      speed: 0.25 + Math.random() * 0.55,
      size: 0.8 + Math.random() * 1.9,
      phase: Math.random() * Math.PI * 2,
    });
  }

  // Deterministic PRNG so layout stays rock-solid across redraws
  function mulberry32(seed) {
    let a = seed >>> 0;
    return () => {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(edge0, edge1, x) {
    const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
    return t * t * (3 - 2 * t);
  }

  function mapPortraitCoord(pt) {
    return {
      x: 0.5 + (pt.x - 0.5) * PORTRAIT_SCALE,
      y: 0.5 + (pt.y - 0.5) * PORTRAIT_SCALE,
    };
  }

  function getFontString(langObj, px, weight = 600) {
    const family = langObj.font
      ? `"${langObj.font}", "Inter", system-ui, sans-serif`
      : `"Inter", system-ui, -apple-system, sans-serif`;
    return `${weight} ${px}px ${family}`;
  }

  // =========================================================================
  // RESIZE & GRAIN
  // =========================================================================
  function resize() {
    vw = window.innerWidth;
    vh = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(vw * dpr);
    canvas.height = Math.floor(vh * dpr);
    canvas.style.width = `${vw}px`;
    canvas.style.height = `${vh}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    baseScale = (Math.min(vw, vh) * 0.94) / TEX_SIZE;
  }

  function createGrainPattern() {
    const size = 256;
    grainCanvas.width = size;
    grainCanvas.height = size;
    const gctx = grainCanvas.getContext("2d");
    const img = gctx.createImageData(size, size);
    const d = img.data;
    const rnd = mulberry32(2026);
    for (let i = 0; i < d.length; i += 4) {
      const v = Math.floor(rnd() * 255);
      d[i] = v;
      d[i + 1] = v;
      d[i + 2] = v;
      d[i + 3] = 20;
    }
    gctx.putImageData(img, 0, 0);
    grainPattern = ctx.createPattern(grainCanvas, "repeat");
  }

  // =========================================================================
  // SMART STICKER BORDER & WHITE BACKGROUND REMOVAL
  // (Cleanly strips black outer bg + grey drop shadow + jagged white border)
  // =========================================================================
  function processPortraitImage(img) {
    const tmp = document.createElement("canvas");
    tmp.width = TEX_SIZE;
    tmp.height = TEX_SIZE;
    const tctx = tmp.getContext("2d");

    // Fill pure black base
    tctx.fillStyle = "#000000";
    tctx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

    // Draw image centered with contain scaling
    const aspect = img.width / img.height;
    let drawW = TEX_SIZE * PORTRAIT_SCALE;
    let drawH = drawW / aspect;
    if (drawH > TEX_SIZE * PORTRAIT_SCALE) {
      drawH = TEX_SIZE * PORTRAIT_SCALE;
      drawW = drawH * aspect;
    }
    const ox = (TEX_SIZE - drawW) * 0.5;
    const oy = (TEX_SIZE - drawH) * 0.5;
    tctx.drawImage(img, ox, oy, drawW, drawH);

    // Work on a downscaled copy for fast BFS flood fill (512×512)
    const S = 512;
    const work = document.createElement("canvas");
    work.width = S;
    work.height = S;
    const wctx = work.getContext("2d");
    wctx.drawImage(tmp, 0, 0, S, S);

    const imgData = wctx.getImageData(0, 0, S, S);
    const data = imgData.data;
    const n = S * S;
    const bgMask = new Uint8Array(n);

    if (settings.stickerClean) {
      // Pass 1: Flood outer black background + flat cool-grey sticker drop shadow
      const queue = new Int32Array(n);
      let head = 0;
      let tail = 0;

      const push = (idx) => {
        if (!bgMask[idx]) {
          bgMask[idx] = 1;
          queue[tail++] = idx;
        }
      };

      for (let x = 0; x < S; x++) {
        push(x);
        push((S - 1) * S + x);
      }
      for (let y = 1; y < S - 1; y++) {
        push(y * S);
        push(y * S + S - 1);
      }

      const isBlackOrShadow = (p) => {
        const r = data[p], g = data[p + 1], b = data[p + 2];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const lum = 0.299 * r + 0.587 * g + 0.114 * b;
        if (max < 28) return true; // pure black border
        // flat cool-slate drop shadow on right & bottom edges
        return lum < 126 && (max - min) <= 24 && b >= r - 8;
      };

      while (head < tail) {
        const idx = queue[head++];
        const x = idx % S;
        const y = (idx - x) / S;
        const neighbors = [
          x > 0 ? idx - 1 : -1,
          x < S - 1 ? idx + 1 : -1,
          y > 0 ? idx - S : -1,
          y < S - 1 ? idx + S : -1,
        ];
        for (let k = 0; k < 4; k++) {
          const nb = neighbors[k];
          if (nb >= 0 && !bgMask[nb] && isBlackOrShadow(nb * 4)) {
            bgMask[nb] = 1;
            queue[tail++] = nb;
          }
        }
      }

      // Pass 2: Flood through pure flat white sticker border & white studio bg
      const queue2 = new Int32Array(n);
      let h2 = 0;
      let t2 = 0;
      const whiteVisited = new Uint8Array(n);

      const isPureWhite = (p) => {
        const r = data[p], g = data[p + 1], b = data[p + 2];
        const min = Math.min(r, g, b);
        const max = Math.max(r, g, b);
        // Strict enough to preserve cream cardigan & light-blue collar
        return min >= 244 && (max - min) <= 10;
      };

      for (let i = 0; i < n; i++) {
        if (!bgMask[i]) continue;
        const x = i % S;
        const y = (i - x) / S;
        const check = [
          x > 0 ? i - 1 : -1,
          x < S - 1 ? i + 1 : -1,
          y > 0 ? i - S : -1,
          y < S - 1 ? i + S : -1,
        ];
        for (let k = 0; k < 4; k++) {
          const nb = check[k];
          if (nb >= 0 && !bgMask[nb] && !whiteVisited[nb] && isPureWhite(nb * 4)) {
            whiteVisited[nb] = 1;
            queue2[t2++] = nb;
          }
        }
      }

      while (h2 < t2) {
        const idx = queue2[h2++];
        bgMask[idx] = 1;
        const x = idx % S;
        const y = (idx - x) / S;
        const check = [
          x > 0 ? idx - 1 : -1,
          x < S - 1 ? idx + 1 : -1,
          y > 0 ? idx - S : -1,
          y < S - 1 ? idx + S : -1,
        ];
        for (let k = 0; k < 4; k++) {
          const nb = check[k];
          if (nb >= 0 && !bgMask[nb] && !whiteVisited[nb] && isPureWhite(nb * 4)) {
            whiteVisited[nb] = 1;
            queue2[t2++] = nb;
          }
        }
      }

      // Pass 3: Shave 1px bright neutral anti-aliased fringe
      const fringe = [];
      for (let y = 1; y < S - 1; y++) {
        for (let x = 1; x < S - 1; x++) {
          const i = y * S + x;
          if (bgMask[i]) continue;
          const touchesBg =
            bgMask[i - 1] || bgMask[i + 1] || bgMask[i - S] || bgMask[i + S];
          if (!touchesBg) continue;
          const p = i * 4;
          const r = data[p], g = data[p + 1], b = data[p + 2];
          const max = Math.max(r, g, b);
          const min = Math.min(r, g, b);
          if (min >= 205 && (max - min) <= 18) fringe.push(i);
        }
      }
      for (let i = 0; i < fringe.length; i++) bgMask[fringe[i]] = 1;
    }

    // Build high-res smoothed foreground mask + luminance arrays
    const maskCanvas = document.createElement("canvas");
    maskCanvas.width = S;
    maskCanvas.height = S;
    const mctx = maskCanvas.getContext("2d");
    const mImg = mctx.createImageData(S, S);
    for (let i = 0; i < n; i++) {
      const val = bgMask[i] ? 0 : 255;
      mImg.data[i * 4] = val;
      mImg.data[i * 4 + 1] = val;
      mImg.data[i * 4 + 2] = val;
      mImg.data[i * 4 + 3] = 255;
    }
    mctx.putImageData(mImg, 0, 0);

    // Upscale with gentle feather
    const bigMaskCanvas = document.createElement("canvas");
    bigMaskCanvas.width = TEX_SIZE;
    bigMaskCanvas.height = TEX_SIZE;
    const bmctx = bigMaskCanvas.getContext("2d");
    bmctx.filter = settings.stickerClean ? "blur(2.5px)" : "none";
    bmctx.drawImage(maskCanvas, 0, 0, TEX_SIZE, TEX_SIZE);
    bmctx.filter = "none";

    const fullPixels = tctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;
    const maskPixels = bmctx.getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;
    const totalPx = TEX_SIZE * TEX_SIZE;

    // Auto-levels histogram across foreground pixels
    const hist = new Uint32Array(256);
    let fgCount = 0;
    for (let i = 0; i < totalPx; i++) {
      const m = maskPixels[i * 4] / 255;
      if (m > 0.35) {
        const p = i * 4;
        const l = Math.round(0.299 * fullPixels[p] + 0.587 * fullPixels[p + 1] + 0.114 * fullPixels[p + 2]);
        hist[l]++;
        fgCount++;
      }
    }

    let lowClip = 8;
    let highClip = 246;
    if (fgCount > 100) {
      let acc = 0;
      const lowTarget = fgCount * 0.025;
      const highTarget = fgCount * 0.985;
      for (let b = 0; b < 256; b++) {
        acc += hist[b];
        if (acc >= lowTarget) {
          lowClip = b;
          break;
        }
      }
      acc = 0;
      for (let b = 0; b < 256; b++) {
        acc += hist[b];
        if (acc >= highTarget) {
          highClip = b;
          break;
        }
      }
      if (highClip <= lowClip + 16) {
        lowClip = 0;
        highClip = 255;
      }
    }

    lumData = new Float32Array(totalPx);
    fgMask = new Float32Array(totalPx);
    const invSpan = 1 / (highClip - lowClip);
    const contrast = settings.contrast;
    const brightness = settings.brightness;

    for (let i = 0; i < totalPx; i++) {
      const p = i * 4;
      const m = settings.stickerClean ? maskPixels[p] / 255 : 1;
      fgMask[i] = m;
      const raw = 0.299 * fullPixels[p] + 0.587 * fullPixels[p + 1] + 0.114 * fullPixels[p + 2];
      let norm = clamp((raw - lowClip) * invSpan, 0, 1);
      // Contrast curve centered around mid-tone
      norm = clamp(((norm - 0.5) * contrast + 0.5) * brightness, 0, 1);
      lumData[i] = Math.pow(norm, 0.96);
    }
  }

  function sampleLum(nx, ny) {
    if (!lumData) return 0.5;
    const px = clamp(Math.floor(nx * TEX_SIZE), 0, TEX_SIZE - 1);
    const py = clamp(Math.floor(ny * TEX_SIZE), 0, TEX_SIZE - 1);
    const idx = py * TEX_SIZE + px;
    return lumData[idx] * fgMask[idx];
  }

  // =========================================================================
  // MULTILINGUAL TYPOGRAPHY ATLAS BUILDER
  // =========================================================================
  function buildTextLayers() {
    const rows = settings.densityRows;
    lineHeightPx = TEX_SIZE / rows;
    baseFontPx = lineHeightPx * 0.78;
    const gap = lineHeightPx * 0.42;

    const wmCtx = textMaskCanvas.getContext("2d");
    const wcCtx = colorTextCanvas.getContext("2d");

    wmCtx.fillStyle = "#000000";
    wmCtx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);
    wcCtx.fillStyle = "#000000";
    wcCtx.fillRect(0, 0, TEX_SIZE, TEX_SIZE);

    wmCtx.textAlign = "center";
    wmCtx.textBaseline = "middle";
    wcCtx.textAlign = "center";
    wcCtx.textBaseline = "middle";

    wordsList = [];
    rowBuckets = Array.from({ length: rows }, () => []);
    totalWordsCount = 0;

    const rnd = mulberry32(7168);
    heroMapped = mapPortraitCoord(CONFIG.focalPoints.word);
    const heroRow = clamp(Math.round(heroMapped.y * rows - 0.5), 0, rows - 1);
    const heroCenterX = heroMapped.x * TEX_SIZE;
    const widthCache = new Map();

    const measure = (langObj, fontPx, weight) => {
      const key = `${langObj.lang}_${fontPx.toFixed(1)}_${weight}`;
      if (widthCache.has(key)) return widthCache.get(key);
      wmCtx.font = getFontString(langObj, fontPx, weight);
      const w = wmCtx.measureText(langObj.text).width;
      widthCache.set(key, w);
      return w;
    };

    const pickLang = (avoidEnglish) => {
      let idx = Math.floor(rnd() * LANGUAGES.length);
      if (avoidEnglish && idx === 0) idx = 1 + Math.floor(rnd() * (LANGUAGES.length - 1));
      return LANGUAGES[idx];
    };

    const placeWord = (rowIdx, langObj, centerX, fontPx, weight, color, isHero = false) => {
      const y = rowIdx * lineHeightPx + lineHeightPx * 0.5;
      const w = measure(langObj, fontPx, weight);
      const entry = {
        lang: langObj.lang,
        text: langObj.text,
        font: langObj.font || null,
        rtl: !!langObj.rtl,
        cx: centerX,
        cy: y,
        w,
        fontPx,
        weight,
        color,
        isHero,
      };
      wordsList.push(entry);
      rowBuckets[rowIdx].push(entry);
      totalWordsCount += Math.max(1, langObj.text.trim().split(/\s+/).length);

      // Draw crisp white mask
      wmCtx.direction = entry.rtl ? "rtl" : "ltr";
      wmCtx.font = getFontString(langObj, fontPx, weight);
      wmCtx.fillStyle = isHero ? "#ffffff" : "#f5f5f5";
      wmCtx.fillText(entry.text, centerX, y);

      // Draw vibrant color text (used in zoom intro & glowing spotlight)
      wcCtx.direction = entry.rtl ? "rtl" : "ltr";
      wcCtx.font = getFontString(langObj, fontPx, weight);
      wcCtx.fillStyle = color;
      wcCtx.fillText(entry.text, centerX, y);

      return w;
    };

    // Place every row cleanly without overlap
    for (let r = 0; r < rows; r++) {
      if (r === heroRow) {
        // Pin crisp golden English "I love you" right at the hero focus point
        const eng = LANGUAGES[0];
        const heroW = placeWord(r, eng, heroCenterX, baseFontPx * 1.05, 700, "#fff0bd", true);

        // Fill leftwards from hero word
        let leftEdge = heroCenterX - heroW * 0.5 - gap;
        while (leftEdge > -200) {
          const lObj = pickLang(true);
          const col = CONFIG.palette[Math.floor(rnd() * CONFIG.palette.length)];
          const w = measure(lObj, baseFontPx, 600);
          placeWord(r, lObj, leftEdge - w * 0.5, baseFontPx, 600, col, false);
          leftEdge -= w + gap;
        }

        // Fill rightwards from hero word
        let rightEdge = heroCenterX + heroW * 0.5 + gap;
        while (rightEdge < TEX_SIZE + 200) {
          const lObj = pickLang(true);
          const col = CONFIG.palette[Math.floor(rnd() * CONFIG.palette.length)];
          const w = measure(lObj, baseFontPx, 600);
          placeWord(r, lObj, rightEdge + w * 0.5, baseFontPx, 600, col, false);
          rightEdge += w + gap;
        }
      } else {
        // Organic staggered start offset prevents vertical column lines
        let x = -rnd() * 140;
        while (x < TEX_SIZE + 140) {
          const lObj = pickLang(false);
          const col =
            lObj.lang === "English"
              ? "#ffe6a7"
              : CONFIG.palette[Math.floor(rnd() * CONFIG.palette.length)];
          const w = measure(lObj, baseFontPx, 600);
          placeWord(r, lObj, x + w * 0.5, baseFontPx, 600, col, false);
          x += w + gap;
        }
      }
    }

    hudStats.textContent = `words ${totalWordsCount.toLocaleString()} · langs ${LANGUAGES.length}`;
  }

  // =========================================================================
  // COMBINE TEXT ATLAS + PORTRAIT LUMINANCE INTO MONO & COLOR TEXTURES
  // =========================================================================
  function buildPortraitTextures() {
    if (!lumData || !fgMask) return;

    const totalPx = TEX_SIZE * TEX_SIZE;
    const maskPx = textMaskCanvas.getContext("2d").getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;
    const colPx = colorTextCanvas.getContext("2d").getImageData(0, 0, TEX_SIZE, TEX_SIZE).data;

    const monoCtx = monoPortraitCanvas.getContext("2d");
    const monoImg = monoCtx.createImageData(TEX_SIZE, TEX_SIZE);
    const md = monoImg.data;

    const colorCtx = colorPortraitCanvas.getContext("2d");
    const colorImg = colorCtx.createImageData(TEX_SIZE, TEX_SIZE);
    const cd = colorImg.data;

    const half = TEX_SIZE * 0.5;
    const invHalf = 1 / half;

    for (let y = 0; y < TEX_SIZE; y++) {
      const ny = (y - half) * invHalf;
      const ny2 = ny * ny;
      const rowOff = y * TEX_SIZE;

      for (let x = 0; x < TEX_SIZE; x++) {
        const i = rowOff + x;
        const p = i * 4;
        const nx = (x - half) * invHalf;

        // Soft circular vignette fading cleanly into pure #000000 edges
        const r2 = nx * nx + ny2;
        const vig = r2 < 0.55 ? 1 : clamp(1 - (r2 - 0.55) / 0.55, 0, 1);

        const lum = lumData[i];
        const fg = fgMask[i];

        // Monochrome luminance: subtle ambient words outside face, crisp glowing face
        const bgAmbient = 0.055;
        const fgVal = 0.08 + 0.94 * lum;
        const mWeight = lerp(bgAmbient, fgVal, fg) * vig;

        // Slight crisp punch on text brightness
        const textVal = maskPx[p] / 255;
        const mv = Math.min(255, Math.round(textVal * mWeight * 265));
        md[p] = mv;
        md[p + 1] = mv;
        md[p + 2] = mv;
        md[p + 3] = 255;

        // Color portrait layer (lifted luminance so dark hair still glows under spotlight!)
        const cWeight = lerp(0.18, 0.42 + 0.78 * Math.pow(lum, 0.85), fg) * vig;
        cd[p] = Math.min(255, Math.round(colPx[p] * cWeight));
        cd[p + 1] = Math.min(255, Math.round(colPx[p + 1] * cWeight));
        cd[p + 2] = Math.min(255, Math.round(colPx[p + 2] * cWeight));
        cd[p + 3] = 255;
      }
    }

    monoCtx.putImageData(monoImg, 0, 0);
    colorCtx.putImageData(colorImg, 0, 0);
  }

  // =========================================================================
  // LOOKUP WORD UNDER SCREEN COORDINATE (for language pill tooltip)
  // =========================================================================
  function findWordAtTex(tx, ty) {
    const r = Math.floor(ty / lineHeightPx);
    if (r < 0 || r >= rowBuckets.length) return null;
    const bucket = rowBuckets[r];
    for (let i = 0; i < bucket.length; i++) {
      const w = bucket[i];
      if (tx >= w.cx - w.w * 0.55 && tx <= w.cx + w.w * 0.55) {
        return w;
      }
    }
    return null;
  }

  // =========================================================================
  // LIVE-SYNCED CODE PANEL (matches reel bottom card)
  // =========================================================================
  const CODE_LINES = [
    `<span class="tok-cmt">// I wrote "I love you" 7,000 times...</span>`,
    `<span class="tok-kw">const</span> words = <span class="tok-fn">loveIn</span>(<span class="tok-num">52</span>) <span class="tok-cmt">// languages</span>`,
    `camera.<span class="tok-fn">zoomOut</span>({ from: <span class="tok-str">'I love you'</span> })`,
    `words.<span class="tok-fn">become</span>(myPhoto).<span class="tok-fn">blackAndWhite</span>()`,
    `cursor.<span class="tok-fn">visit</span>(eyes, smile, hair)`,
    `spot.<span class="tok-fn">colour</span>().<span class="tok-fn">shine</span>().<span class="tok-fn">float</span>()`,
    `camera.<span class="tok-fn">zoomIn</span>(<span class="tok-str">'I love you'</span>) <span class="tok-cmt">// loop</span>`,
  ];

  let lastCodeLine = -1;
  function updateCodeCard(activeLine, statusText) {
    if (codeDrawer.classList.contains("hidden")) return;
    if (activeLine === lastCodeLine) return;
    lastCodeLine = activeLine;

    let html = "";
    for (let i = 0; i < CODE_LINES.length; i++) {
      const isActive = i === activeLine;
      const cls = isActive ? "code-line active-line" : "code-line";
      const cursor = isActive ? `<span class="tok-cur"></span>` : "";
      html += `<span class="${cls}"><span class="ln">${i + 1}</span>${CODE_LINES[i]}${cursor}</span>\n`;
    }
    codeBody.innerHTML = html;
    codeStatus.textContent = statusText;
  }

  // =========================================================================
  // AUTO-TOUR TIMELINE (22-second loop modeled on video_1.mp4)
  // =========================================================================
  function evaluateAutoTour(t) {
    const pWord = mapPortraitCoord(CONFIG.focalPoints.word);
    const pEyes = mapPortraitCoord(CONFIG.focalPoints.eyes);
    const pSmile = mapPortraitCoord(CONFIG.focalPoints.smile);
    const pHair = mapPortraitCoord(CONFIG.focalPoints.hair);

    let cx = 0.5;
    let cy = 0.5;
    let zoom = 1.0;
    let colorMix = 0.0;
    let caption = "";
    let statusLabel = "PORTRAIT · live";
    let dotColor = "#ffe08a";
    let codeLine = 3;
    let autoSpot = null; // normalized portrait coord

    if (t < 2.2) {
      // Phase 1: Deep macro on central golden "I love you"
      const u = smoothstep(0, 2.2, t);
      zoom = Math.exp(lerp(Math.log(28), Math.log(11), u));
      cx = pWord.x;
      cy = pWord.y;
      colorMix = 1.0;
      caption = "every word, a different language...";
      statusLabel = "ZOOM IN · macro";
      dotColor = "#ffd166";
      codeLine = 1;
    } else if (t < 5.2) {
      // Phase 2: Pull back into monochrome portrait
      const u = smoothstep(2.2, 5.2, t);
      zoom = Math.exp(lerp(Math.log(11), Math.log(1.0), u));
      cx = lerp(pWord.x, 0.5, u);
      cy = lerp(pWord.y, 0.5, u);
      colorMix = 1 - smoothstep(2.2, 4.3, t);
      caption = t > 3.2 ? "till the letter became you." : "every word, a different language...";
      statusLabel = "ZOOM OUT · gathering";
      dotColor = "#e0aaff";
      codeLine = t > 3.5 ? 3 : 2;
    } else if (t < 6.4) {
      // Phase 3: Pure monochrome reveal breath
      zoom = 1.0;
      caption = "till the letter became you.";
      statusLabel = "PORTRAIT · monochrome";
      dotColor = "#ffffff";
      codeLine = 3;
    } else if (t < 15.6) {
      // Phase 4: Glowing cursor color tour over eyes, smile & hair
      const tourU = (t - 6.4) / 9.2;
      const waypoints = [
        { x: pEyes.x - 0.04, y: pEyes.y },
        { x: pEyes.x + 0.08, y: pEyes.y + 0.02 },
        { x: pSmile.x, y: pSmile.y },
        { x: pHair.x, y: pHair.y },
        { x: pEyes.x + 0.01, y: pEyes.y - 0.06 },
      ];
      const segFloat = tourU * (waypoints.length - 1);
      const idx = Math.min(waypoints.length - 2, Math.floor(segFloat));
      const f = smoothstep(0, 1, segFloat - idx);
      autoSpot = {
        x: lerp(waypoints[idx].x, waypoints[idx + 1].x, f),
        y: lerp(waypoints[idx].y, waypoints[idx + 1].y, f),
        alpha: Math.min(smoothstep(6.4, 7.2, t), 1 - smoothstep(14.8, 15.6, t)),
      };
      caption = t > 12.6 ? 'every glow is "I love you" in another language.' : "";
      statusLabel = "SPOTLIGHT · colour";
      dotColor = "#ff75a0";
      codeLine = t > 11.0 ? 5 : 4;
    } else if (t < 18.2) {
      // Phase 5: Closing portrait message
      zoom = 1.0;
      caption = "send this to the one you'd write it for";
      statusLabel = "PORTRAIT · full";
      dotColor = "#ffccd5";
      codeLine = 5;
    } else {
      // Phase 6: Smooth dive back into "I love you" to loop seamlessly
      const u = smoothstep(18.2, CONFIG.autoLoopSeconds, t);
      zoom = Math.exp(lerp(Math.log(1.0), Math.log(28), u));
      cx = lerp(0.5, pWord.x, u);
      cy = lerp(0.5, pWord.y, u);
      colorMix = smoothstep(19.0, 21.4, t);
      caption = "";
      statusLabel = "ZOOM IN · loop";
      dotColor = "#ffd166";
      codeLine = 6;
    }

    return { cx, cy, zoom, colorMix, caption, statusLabel, dotColor, codeLine, autoSpot };
  }

  // =========================================================================
  // VECTOR OVERLAY FOR RAZOR-SHARP TEXT AT DEEP ZOOM (> 2.2x)
  // =========================================================================
  function drawSharpZoomOverlay(dx, dy, s, overlayAlpha, colorMix) {
    if (overlayAlpha <= 0.01) return;

    const minTx = clamp(-dx / s - 220, -200, TEX_SIZE + 200);
    const maxTx = clamp((vw - dx) / s + 220, -200, TEX_SIZE + 200);
    const minTy = clamp(-dy / s - lineHeightPx, 0, TEX_SIZE);
    const maxTy = clamp((vh - dy) / s + lineHeightPx, 0, TEX_SIZE);

    const startRow = clamp(Math.floor(minTy / lineHeightPx), 0, rowBuckets.length - 1);
    const endRow = clamp(Math.ceil(maxTy / lineHeightPx), 0, rowBuckets.length - 1);

    // Dim raster background cleanly so zero double-vision ghosting occurs
    ctx.save();
    ctx.fillStyle = `rgba(0, 0, 0, ${overlayAlpha * 0.94})`;
    ctx.fillRect(0, 0, vw, vh);

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.globalAlpha = overlayAlpha;

    // Count visible words to decide whether glow shadowBlur is cheap enough for 60fps
    let drawn = 0;
    const useGlow = s * baseFontPx > 28;

    for (let r = startRow; r <= endRow; r++) {
      const bucket = rowBuckets[r];
      for (let i = 0; i < bucket.length; i++) {
        const w = bucket[i];
        if (w.cx + w.w * 0.6 < minTx || w.cx - w.w * 0.6 > maxTx) continue;

        const sx = dx + w.cx * s;
        const sy = dy + w.cy * s;
        const screenFontPx = w.fontPx * s;

        ctx.direction = w.rtl ? "rtl" : "ltr";
        ctx.font = getFontString(w, screenFontPx, w.weight);

        if (colorMix > 0.5 || w.isHero) {
          ctx.fillStyle = w.isHero && colorMix > 0.3 ? "#fff2c6" : w.color;
          if (useGlow && drawn < 48) {
            ctx.shadowColor = w.isHero ? "rgba(255, 212, 112, 0.9)" : w.color;
            ctx.shadowBlur = w.isHero ? Math.min(34, screenFontPx * 0.35) : Math.min(20, screenFontPx * 0.22);
          } else {
            ctx.shadowBlur = 0;
          }
        } else {
          // Match monochrome portrait brightness cleanly during mid-zooms (eyes/smile/hair)
          const l = sampleLum(w.cx / TEX_SIZE, w.cy / TEX_SIZE);
          const gray = Math.round(clamp((0.18 + 0.85 * l) * 255, 36, 255));
          ctx.fillStyle = `rgb(${gray},${gray},${gray})`;
          ctx.shadowBlur = 0;
        }

        // Crossfade between colorful & monochrome tones smoothly
        if (colorMix > 0.04 && colorMix <= 0.5 && !w.isHero) {
          const l = sampleLum(w.cx / TEX_SIZE, w.cy / TEX_SIZE);
          const gray = Math.round(clamp((0.18 + 0.85 * l) * 255, 36, 255));
          ctx.fillStyle = `rgb(${gray},${gray},${gray})`;
          ctx.fillText(w.text, sx, sy);
          ctx.save();
          ctx.globalAlpha = overlayAlpha * colorMix * 1.4;
          ctx.fillStyle = w.color;
          ctx.fillText(w.text, sx, sy);
          ctx.restore();
        } else {
          ctx.fillText(w.text, sx, sy);
        }

        drawn++;
      }
    }

    ctx.restore();
  }

  // =========================================================================
  // MAIN RENDER LOOP
  // =========================================================================
  function render(ts) {
    requestAnimationFrame(render);
    if (!lastFrameTs) lastFrameTs = ts;
    const dt = Math.min((ts - lastFrameTs) / 1000, 0.05);
    lastFrameTs = ts;
    globalTime += dt;

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, vw, vh);

    if (!ready) return;

    const userMovedRecently = globalTime - pointer.lastMoveAt < 2.2;
    let statusLabel = `${mode.toUpperCase()} · interactive`;
    let dotColor = "#ffe08a";
    let activeCaption = "";
    let activeCodeLine = 3;
    let tourSpot = null;

    if (mode === "auto") {
      autoElapsed = (autoElapsed + dt) % CONFIG.autoLoopSeconds;
      const ev = evaluateAutoTour(autoElapsed);
      targetCam.cx = ev.cx;
      targetCam.cy = ev.cy;
      targetCam.zoom = ev.zoom;
      targetCam.colorMix = ev.colorMix;
      statusLabel = ev.statusLabel;
      dotColor = ev.dotColor;
      activeCaption = ev.caption;
      activeCodeLine = ev.codeLine;
      tourSpot = ev.autoSpot;

      // Direct sync during smooth auto-tour curves so timing stays locked
      cam.cx = targetCam.cx;
      cam.cy = targetCam.cy;
      cam.zoom = targetCam.zoom;
      cam.colorMix = targetCam.colorMix;
    } else {
      const k = 1 - Math.exp(-6.5 * dt);
      cam.cx = lerp(cam.cx, targetCam.cx, k);
      cam.cy = lerp(cam.cy, targetCam.cy, k);
      cam.zoom = Math.exp(lerp(Math.log(cam.zoom), Math.log(targetCam.zoom), k));
      cam.colorMix = lerp(cam.colorMix, targetCam.colorMix, k);
      activeCodeLine = mode === "word" ? 1 : mode === "portrait" ? 3 : 4;
      dotColor = mode === "word" ? "#ffd166" : "#ff75a0";
    }

    const s = baseScale * cam.zoom;
    const dx = vw * 0.5 - cam.cx * TEX_SIZE * s;
    const dy = vh * 0.5 - cam.cy * TEX_SIZE * s;
    const dw = TEX_SIZE * s;
    const dh = TEX_SIZE * s;

    // 1. Base monochrome typographic portrait
    ctx.drawImage(monoPortraitCanvas, dx, dy, dw, dh);

    // 2. Smooth color wash when zoomed in / transitioning
    if (cam.colorMix > 0.01) {
      ctx.save();
      ctx.globalAlpha = cam.colorMix;
      ctx.drawImage(colorTextCanvas, dx, dy, dw, dh);
      ctx.restore();
    }

    // 3. Crisp live vector overlay when deeply zoomed (> 2.2x)
    const overlayAlpha = smoothstep(2.2, 4.4, cam.zoom);
    if (overlayAlpha > 0.01) {
      drawSharpZoomOverlay(dx, dy, s, overlayAlpha, cam.colorMix);
    }

    // 4. Interactive luminous color spotlight
    let targetSpotX = spot.sx;
    let targetSpotY = spot.sy;
    let targetSpotAlpha = 0;

    if (userMovedRecently && cam.zoom < 9) {
      targetSpotX = pointer.x;
      targetSpotY = pointer.y;
      targetSpotAlpha = 1;
    } else if (tourSpot && tourSpot.alpha > 0.01 && cam.zoom < 4) {
      targetSpotX = dx + tourSpot.x * TEX_SIZE * s;
      targetSpotY = dy + tourSpot.y * TEX_SIZE * s;
      targetSpotAlpha = tourSpot.alpha;
    }

    const sk = 1 - Math.exp(-9 * dt);
    spot.sx = lerp(spot.sx, targetSpotX, sk);
    spot.sy = lerp(spot.sy, targetSpotY, sk);
    spot.alpha = lerp(spot.alpha, targetSpotAlpha, 1 - Math.exp(-6 * dt));
    spot.hue = (330 + Math.sin(globalTime * 0.55) * 42 + globalTime * 9) % 360;

    if (spot.alpha > 0.02) {
      const spotR = Math.min(vw, vh) * 0.21 * settings.glowScale * (1 + Math.sin(globalTime * 2.2) * 0.04);
      const size = Math.min(480, Math.ceil(spotR * 2.2));
      if (spotCanvas.width !== size) {
        spotCanvas.width = size;
        spotCanvas.height = size;
      }

      const sctx = spotCanvas.getContext("2d");
      sctx.clearRect(0, 0, size, size);

      const ox = spot.sx - size * 0.5;
      const oy = spot.sy - size * 0.5;

      // Render aligned color portrait slice inside spotlight buffer
      sctx.save();
      sctx.translate(-ox, -oy);
      sctx.drawImage(colorPortraitCanvas, dx, dy, dw, dh);
      sctx.restore();

      // Mask softly into a luminous feathered circle
      sctx.save();
      sctx.globalCompositeOperation = "destination-in";
      const maskGrad = sctx.createRadialGradient(size * 0.5, size * 0.5, spotR * 0.06, size * 0.5, size * 0.5, spotR);
      maskGrad.addColorStop(0, "rgba(255,255,255,1)");
      maskGrad.addColorStop(0.45, "rgba(255,255,255,0.88)");
      maskGrad.addColorStop(0.78, "rgba(255,255,255,0.28)");
      maskGrad.addColorStop(1, "rgba(255,255,255,0)");
      sctx.fillStyle = maskGrad;
      sctx.fillRect(0, 0, size, size);
      sctx.restore();

      // Composite luminous colorized words onto portrait
      ctx.save();
      ctx.globalAlpha = spot.alpha;
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(spotCanvas, ox, oy);

      // Soft warm multi-hue aura halo
      const auraGrad = ctx.createRadialGradient(spot.sx, spot.sy, 2, spot.sx, spot.sy, spotR * 1.15);
      auraGrad.addColorStop(0, `hsla(${spot.hue}, 92%, 72%, 0.28)`);
      auraGrad.addColorStop(0.35, `hsla(${(spot.hue + 38) % 360}, 88%, 58%, 0.16)`);
      auraGrad.addColorStop(0.7, `hsla(${(spot.hue + 85) % 360}, 82%, 48%, 0.06)`);
      auraGrad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = auraGrad;
      ctx.beginPath();
      ctx.arc(spot.sx, spot.sy, spotR * 1.15, 0, Math.PI * 2);
      ctx.fill();

      // Delicate floating shimmer dust motes around cursor
      for (let i = 0; i < spot.particles.length; i++) {
        const pt = spot.particles[i];
        const a = pt.angle + globalTime * pt.speed * 0.45;
        const r = spotR * (pt.dist + Math.sin(globalTime * 1.4 + pt.phase) * 0.08);
        const px = spot.sx + Math.cos(a) * r;
        const py = spot.sy + Math.sin(a) * r;
        const twinkle = 0.25 + 0.75 * Math.pow(Math.sin(globalTime * 3.1 + pt.phase) * 0.5 + 0.5, 2);
        ctx.fillStyle = `hsla(${(spot.hue + i * 14) % 360}, 95%, 80%, ${twinkle * 0.65})`;
        ctx.beginPath();
        ctx.arc(px, py, pt.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // Update floating language tooltip pill
      const tx = (spot.sx - dx) / s;
      const ty = (spot.sy - dy) / s;
      const hovered = findWordAtTex(tx, ty);
      if (hovered) {
        tooltipLang.textContent = hovered.lang.toUpperCase();
        tooltipText.textContent = hovered.text;
        langTooltip.style.left = `${clamp(spot.sx, 95, vw - 95)}px`;
        langTooltip.style.top = `${clamp(spot.sy, 70, vh - 90)}px`;
        langTooltip.classList.add("visible");
        statusLabel = `SPOTLIGHT · ${hovered.lang}`;
      } else {
        langTooltip.classList.remove("visible");
      }
    } else {
      langTooltip.classList.remove("visible");
    }

    // 5. Subtle animated film grain overlay
    if (grainPattern) {
      ctx.save();
      ctx.globalCompositeOperation = "screen";
      ctx.globalAlpha = 0.28;
      const gx = (Math.random() * 256) | 0;
      const gy = (Math.random() * 256) | 0;
      ctx.translate(-gx, -gy);
      ctx.fillStyle = grainPattern;
      ctx.fillRect(gx, gy, vw, vh);
      ctx.restore();
    }

    // 6. Update minimal HUD & caption & code drawer
    const secs = Math.floor(mode === "auto" ? autoElapsed : globalTime);
    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    hudTime.textContent = `${mm}:${ss}`;
    hudStatus.textContent = statusLabel;
    hudZoom.textContent = `zoom ${cam.zoom.toFixed(1)}x`;
    statusDot.style.background = dotColor;
    statusDot.style.boxShadow = `0 0 8px ${dotColor}`;

    if (settings.showCaptions && activeCaption) {
      captionEl.textContent = activeCaption;
      captionEl.classList.add("visible");
    } else {
      captionEl.classList.remove("visible");
    }

    updateCodeCard(activeCodeLine, `canvas · ${statusLabel.toLowerCase()} · ${cam.zoom.toFixed(1)}x`);
  }

  // =========================================================================
  // CAMERA PRESETS & CONTROLS
  // =========================================================================
  function setMode(nextMode) {
    mode = nextMode;
    modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === nextMode));

    if (nextMode === "auto") {
      autoElapsed = 0;
      return;
    }

    const pt = CONFIG.focalPoints[nextMode] || CONFIG.focalPoints.portrait;
    const mapped = mapPortraitCoord(pt);
    targetCam.cx = mapped.x;
    targetCam.cy = mapped.y;
    targetCam.zoom = pt.zoom;
    targetCam.colorMix = nextMode === "word" ? 1.0 : 0.0;
  }

  function bindEvents() {
    window.addEventListener("resize", resize);

    // Mode buttons
    modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.dataset.mode));
    });

    // Pointer hover / drag pan
    canvas.addEventListener("pointermove", (e) => {
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.lastMoveAt = globalTime;

      if (pointer.dragging) {
        const s = baseScale * cam.zoom;
        const ddx = (e.clientX - pointer.dragStartX) / (TEX_SIZE * s);
        const ddy = (e.clientY - pointer.dragStartY) / (TEX_SIZE * s);
        targetCam.cx = clamp(pointer.dragCamX - ddx, 0.05, 0.95);
        targetCam.cy = clamp(pointer.dragCamY - ddy, 0.05, 0.95);
      }
    });

    canvas.addEventListener("pointerdown", (e) => {
      pointer.dragging = true;
      pointer.dragStartX = e.clientX;
      pointer.dragStartY = e.clientY;
      pointer.dragCamX = targetCam.cx;
      pointer.dragCamY = targetCam.cy;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.lastMoveAt = globalTime;
      viewport.classList.add("dragging");

      if (mode === "auto") {
        // Freeze into portrait interactive control when dragging
        mode = "portrait";
        modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === "portrait"));
      }
    });

    window.addEventListener("pointerup", () => {
      pointer.dragging = false;
      viewport.classList.remove("dragging");
    });

    canvas.addEventListener("dblclick", () => setMode("portrait"));

    // Scroll zoom
    canvas.addEventListener(
      "wheel",
      (e) => {
        e.preventDefault();
        if (mode === "auto") {
          mode = "portrait";
          modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.mode === "portrait"));
        }
        const factor = Math.exp(-e.deltaY * 0.0014);
        targetCam.zoom = clamp(targetCam.zoom * factor, 0.85, 42);
        targetCam.colorMix = smoothstep(5.5, 13, targetCam.zoom);
      },
      { passive: false }
    );

    // Drag & drop any image file onto the page
    window.addEventListener("dragover", (e) => e.preventDefault());
    window.addEventListener("drop", (e) => {
      e.preventDefault();
      const file = e.dataTransfer?.files?.[0];
      if (file && file.type.startsWith("image/")) loadFile(file);
    });

    // Buttons
    uploadBtn.addEventListener("click", () => fileInput.click());
    overlayUploadBtn.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (file) loadFile(file);
    });

    codeBtn.addEventListener("click", () => {
      const hidden = codeDrawer.classList.toggle("hidden");
      codeBtn.classList.toggle("active", !hidden);
      lastCodeLine = -1;
    });

    settingsBtn.addEventListener("click", () => {
      const hidden = settingsPanel.classList.toggle("hidden");
      settingsBtn.classList.toggle("active", !hidden);
    });

    closeSettingsBtn.addEventListener("click", () => {
      settingsPanel.classList.add("hidden");
      settingsBtn.classList.remove("active");
    });

    saveBtn.addEventListener("click", () => {
      const link = document.createElement("a");
      link.download = `love-letter-portrait-${Date.now()}.png`;
      link.href = canvas.toDataURL("image/png");
      link.click();
    });

    // Settings controls
    const reprocessPortrait = () => {
      if (!loadedImage) return;
      processPortraitImage(loadedImage);
      buildPortraitTextures();
    };

    optStickerClean.addEventListener("change", () => {
      settings.stickerClean = optStickerClean.checked;
      reprocessPortrait();
    });

    optCaptions.addEventListener("change", () => {
      settings.showCaptions = optCaptions.checked;
    });

    optDensity.addEventListener("change", () => {
      settings.densityRows = Number(optDensity.value);
      buildTextLayers();
      buildPortraitTextures();
    });

    optContrast.addEventListener("input", () => {
      settings.contrast = Number(optContrast.value);
      valContrast.textContent = settings.contrast.toFixed(2);
      reprocessPortrait();
    });

    optBrightness.addEventListener("input", () => {
      settings.brightness = Number(optBrightness.value);
      valBrightness.textContent = settings.brightness.toFixed(2);
      reprocessPortrait();
    });

    optGlow.addEventListener("input", () => {
      settings.glowScale = Number(optGlow.value);
      valGlow.textContent = settings.glowScale.toFixed(2);
    });

    // Keyboard shortcuts
    window.addEventListener("keydown", (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "SELECT") return;
      if (e.code === "Space") {
        e.preventDefault();
        setMode(mode === "auto" ? "portrait" : "auto");
      } else if (e.key === "1") setMode("auto");
      else if (e.key === "2") setMode("word");
      else if (e.key === "3") setMode("portrait");
      else if (e.key === "4") setMode("eyes");
      else if (e.key === "5") setMode("smile");
      else if (e.key === "6") setMode("hair");
      else if (e.key.toLowerCase() === "c") codeBtn.click();
      else if (e.key.toLowerCase() === "r") setMode("portrait");
    });
  }

  // =========================================================================
  // IMAGE LOADING (handles local photo.png + file:// drag-drop fallback)
  // =========================================================================
  function loadFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => initializeWithImage(img);
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  }

  function showUploadPrompt(message) {
    uploadDesc.textContent = message;
    uploadOverlay.classList.remove("hidden");
  }

  async function waitForFonts() {
    if (!document.fonts || !document.fonts.ready) return;
    await Promise.race([
      document.fonts.ready,
      new Promise((resolve) => setTimeout(resolve, 2500)),
    ]);
  }

  async function initializeWithImage(img) {
    loadedImage = img;
    uploadOverlay.classList.add("hidden");
    hudStatus.textContent = "BUILDING · typography";

    try {
      await waitForFonts();
      processPortraitImage(img);
      buildTextLayers();
      buildPortraitTextures();
      ready = true;
      autoElapsed = 0;
    } catch (err) {
      // Triggered if opened straight via file:// without a local HTTP server
      showUploadPrompt(
        "Browser security blocked reading photo.png via file://. Click Choose Photo (or drop your image here), or host on GitHub Pages / Live Server."
      );
    }
  }

  function boot() {
    resize();
    createGrainPattern();
    bindEvents();
    requestAnimationFrame(render);

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => initializeWithImage(img);
    img.onerror = () => {
      showUploadPrompt(
        "Could not find photo.png next to index.html. Drop your photo anywhere on this screen or click Choose Photo to start."
      );
    };
    img.src = CONFIG.imageSrc;
  }

  boot();
})();
