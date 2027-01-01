(() => {
  const THEMES = /*__THEMES_PLACEHOLDER__*/{};
  const THEME_KEYS = Object.keys(THEMES);
  const DEFAULT_THEME_KEY = THEME_KEYS[0] || 'Default';

  const STORAGE_THEME = 'agy_theme_v3';
  const STORAGE_BUBBLE = 'agy_bubble_v3';
  const STORAGE_INPUT = 'agy_input_v3';
  const STORAGE_DIMMING = 'agy_dimming_v3';
  const STORAGE_WP_ENABLED = 'agy_wp_enabled_v3';
  const STORAGE_CUSTOM_WP = 'agy_custom_wp_v3';
  const STORAGE_USER_AVATAR = 'agy_user_avatar_v3';
  const STORAGE_AGENT_AVATAR = 'agy_agent_avatar_v3';
  const STORAGE_GLASS_BLUR = 'agy_glass_blur_v3';
  const STORAGE_SIDE_DIM = 'agy_side_dim_v3';
  const STORAGE_CENTER_DIM = 'agy_center_dim_v3';
  const STORAGE_CENTER_BLUR = 'agy_center_blur_v3';
  const STORAGE_AVATAR_SIZE = 'agy_avatar_size_v3';
  const STORAGE_AVATAR_RADIUS = 'agy_avatar_radius_v3';
  const STORAGE_WP_POS_X = 'agy_wp_pos_x_v3';
  const STORAGE_WP_POS_Y = 'agy_wp_pos_y_v3';
  const STORAGE_WP_ZOOM = 'agy_wp_zoom_v3';
  const STORAGE_WP_BLUR = 'agy_wp_blur_v3';
  const STORAGE_WP_FIT_CONTAIN = 'agy_wp_fit_contain_v3';
  const STORAGE_CUSTOM_PRIMARY = 'agy_custom_primary_v3';
  const STORAGE_CUSTOM_SECONDARY = 'agy_custom_secondary_v3';
  const STORAGE_CUSTOM_TINT = 'agy_custom_tint_v3';
  const STORAGE_SLIDESHOW_LIST = 'agy_slideshow_list_v3';
  const STORAGE_SLIDESHOW_ON = 'agy_slideshow_on_v3';
  const STORAGE_SLIDESHOW_SEC = 'agy_slideshow_sec_v3';
  const STORAGE_SLIDESHOW_IDX = 'agy_slideshow_idx_v3';
  const STORAGE_SLIDESHOW_SHUFFLE = 'agy_slideshow_shuffle_v3';
  const STORAGE_SLIDESHOW_FOLDER = 'agy_slideshow_folder_v3';
  const STORAGE_SLIDESHOW_FOLDERS = 'agy_slideshow_folders_v3';
  const STORAGE_SLIDESHOW_RANDOM_START = 'agy_slideshow_random_start_v3';
  const STORAGE_SLIDESHOW_FX = 'agy_slideshow_fx_v3';
  const STORAGE_ASCII_MODE = 'agy_ascii_mode_v3';
  const STORAGE_ASCII_DENSITY = 'agy_ascii_density_v3';
  const STORAGE_ASCII_DETAIL = 'agy_ascii_detail_v3';
  const STORAGE_ASCII_CLARITY = 'agy_ascii_clarity_v3';
  const STORAGE_ASCII_BOOST = 'agy_ascii_boost_v3';
  const STORAGE_ASCII_COLOR = 'agy_ascii_color_v3';
  const STORAGE_SCENE_ID = 'agy_scene_id_v3';
  const STORAGE_SCENE_PAUSED = 'agy_scene_paused_v3';
  const STORAGE_SAVED_PROFILES = 'agy_saved_profiles_v3';
  const STORAGE_GIT_ENABLED = 'agy_git_enabled_v3';
  const STORAGE_GIT_PINNED = 'agy_git_pinned_v3';
  const STORAGE_GIT_ROOTS = 'agy_git_roots_v3';
  const STORAGE_GIT_PALETTE = 'agy_git_palette_v3';
  const STORAGE_GIT_CUSTOM_COLOR = 'agy_git_custom_color_v3';
  const STORAGE_GIT_AUTHOR_ONLY = 'agy_git_author_only_v3';
  const STORAGE_GIT_YEAR = 'agy_git_year_v3';
  const STORAGE_GIT_POSITION = 'agy_git_position_v3';
  const STORAGE_GIT_SOURCE = 'agy_git_source_v3';
  const STORAGE_COMP_BG = 'agy_comp_bg_v3';

  // Promise bridge to local theme_daemon.js for zero-copy local folder reading
  window.__AGY_DAEMON_CBS__ = window.__AGY_DAEMON_CBS__ || {};
  window.__AGY_DAEMON_REPLY__ = (reqId, data) => {
    const cb = window.__AGY_DAEMON_CBS__[reqId];
    if (cb) {
      delete window.__AGY_DAEMON_CBS__[reqId];
      cb(data);
    }
  };
  function callDaemonAction(action, payload = {}) {
    return new Promise((resolve) => {
      if (typeof window.agyThemeAction !== 'function') return resolve({ _error: 'NO_BINDING' });
      const reqId = 'r_' + Date.now() + '_' + Math.random().toString(36).slice(2, 8);
      window.__AGY_DAEMON_CBS__[reqId] = resolve;
      try {
        window.agyThemeAction(JSON.stringify({ reqId, action, ...payload }));
      } catch (e) {
        delete window.__AGY_DAEMON_CBS__[reqId];
        resolve({ _error: 'CALL_FAILED' });
      }
      const timeoutMs = action === 'pickFolder' ? 125000 : (action === 'scanGitActivity' ? 120000 : 6000);
      setTimeout(() => {
        if (window.__AGY_DAEMON_CBS__[reqId]) {
          delete window.__AGY_DAEMON_CBS__[reqId];
          resolve({ _error: 'TIMEOUT' });
        }
      }, timeoutMs);
    });
  }
  const ASCII_GLYPHS = {
    katakana: ' ･ｰ｡+=*ﾅﾓﾐｼｶｷｸｹｺｻｽｾｿﾀﾁﾂﾃﾄﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾑﾒﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ#',
    ascii: ' .\'`^",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@',
    braille: ' ⠁⠂⠃⠄⠅⠆⠇⠈⠉⠊⠋⠌⠍⠎⠏⠐⠑⠒⠓⠔⠕⠖⠗⠘⠙⠚⠛⠜⠝⠞⠟⠠⠡⠢⠣⠤⠥⠦⠧⠨⠩⠪⠫⠬⠭⠮⠯⠰⠱⠲⠳⠴⠵⠶⠷⠸⠹⠺⠻⠼⠽⠾⠿⣿',
    blocks: ' ·∙░▒▓█'
  };
  const ASCII_CELL_PX = { ultra: 6, fine: 8, normal: 11, chunky: 16 };
  const DARK_SCENES = [
    { id: 'none', name: 'Wallpaper / Slideshow', tag: 'Photo' },
    { id: 'digital_rain', name: 'Katakana Digital Rain', tag: 'Matrix' },
    { id: 'tokyo_rain', name: 'Tokyo Night Rain', tag: 'Cyber' },
    { id: 'aurora', name: 'Aurora Borealis', tag: 'Night' },
    { id: 'black_hole', name: 'Black Hole', tag: 'Space' },
    { id: 'sakura_night', name: 'Sakura Midnight', tag: 'Zen' },
    { id: 'koi_pond', name: 'Koi Pond', tag: 'Zen' },
    { id: 'cyber_synthwave', name: 'Cyber Synthwave', tag: 'Neon' },
    { id: 'jellyfish', name: 'Abyssal Jellyfish', tag: 'Ocean' }
  ];

  // Curated Soft & Natural Git Heatmap Palettes (+ Match Active Theme & Custom Single Color)
  const GIT_HEATMAP_PALETTES = [
    {
      id: 'coffee_oak',
      name: 'Coffee & Wicker Oak',
      tag: 'Natural Warm',
      stops: ['#5c4332', '#8f6544', '#c5925d', '#ecc48e']
    },
    {
      id: 'moss_sage',
      name: 'Moss & Sage Forest',
      tag: 'Natural Green',
      stops: ['#2d4a39', '#497a5a', '#7ab084', '#b8dfb8']
    },
    {
      id: 'aurora_soft',
      name: 'Aurora Soft',
      tag: 'Uncommon Soft',
      stops: ['#4a7c82', '#6e8ec4', '#a084ca', '#e39ec1']
    },
    {
      id: 'dusk_terracotta',
      name: 'Dusk Terracotta',
      tag: 'Soft Earthy',
      stops: ['#6b4b5c', '#9e6268', '#d0886d', '#efc39a']
    },
    {
      id: 'seafoam_opal',
      name: 'Seafoam & Opal',
      tag: 'Soft Mineral',
      stops: ['#3b5578', '#4f8699', '#73b5ae', '#b9e3d2']
    },
    {
      id: 'match_theme',
      name: 'Match Active Theme',
      tag: 'Dynamic',
      stops: null
    },
    {
      id: 'custom_single',
      name: 'Custom Single Color',
      tag: 'Any Color',
      stops: null
    }
  ];

  function mixHexColor(hexA, hexB, t) {
    const a = hexToRgb(hexA) || [24, 24, 28];
    const b = hexToRgb(hexB) || [160, 200, 170];
    const r = Math.round(a[0] + (b[0] - a[0]) * t);
    const g = Math.round(a[1] + (b[1] - a[1]) * t);
    const bl = Math.round(a[2] + (b[2] - a[2]) * t);
    return `rgb(${r}, ${g}, ${bl})`;
  }

  function resolveGitPaletteStops(paletteId, customHex, mainTheme) {
    const baseDark = '#1c1b20';
    if (paletteId === 'custom_single') {
      const hex = /^#[0-9a-fA-F]{6}$/.test(String(customHex || '')) ? customHex : '#8fb996';
      return [
        mixHexColor(baseDark, hex, 0.36),
        mixHexColor(baseDark, hex, 0.60),
        mixHexColor(baseDark, hex, 0.84),
        mixHexColor(hex, '#ffffff', 0.16)
      ];
    }
    if (paletteId === 'match_theme') {
      const p1 = (mainTheme && mainTheme.primary) || '#8f6544';
      const p2 = (mainTheme && (mainTheme.secondary || mainTheme.primary)) || '#ecc48e';
      return [
        mixHexColor(baseDark, p1, 0.45),
        mixHexColor(p1, p2, 0.32),
        mixHexColor(p1, p2, 0.68),
        mixHexColor(p2, '#ffffff', 0.14)
      ];
    }
    const found = GIT_HEATMAP_PALETTES.find(p => p.id === paletteId);
    return (found && found.stops) ? found.stops : GIT_HEATMAP_PALETTES[2].stops;
  }

  function asciiDetailToCellPx(detailPct) {
    const pct = Math.max(0, Math.min(100, Number.isFinite(detailPct) ? detailPct : 90));
    return Math.max(4, Math.round(18 - (pct / 100) * 14));
  }

  function renderAsciiToCanvas(img, outC, opts) {
    const outW = outC.width;
    const outH = outC.height;
    const ctx = outC.getContext('2d');
    if (!ctx) return;

    // Aspect-ratio preserving cover crop (never stretches or squishes any photo)
    const natW = img.naturalWidth || outW;
    const natH = img.naturalHeight || outH;
    const imgRatio = natW / Math.max(1, natH);
    const outRatio = outW / Math.max(1, outH);
    let sx = 0, sy = 0, sw = natW, sh = natH;
    if (imgRatio > outRatio) {
      sw = natH * outRatio;
      sx = (natW - sw) * 0.5;
    } else {
      sh = natW / outRatio;
      sy = (natH - sh) * 0.5;
    }

    if (!opts.mode || opts.mode === 'off' || !ASCII_GLYPHS[opts.mode]) {
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
      return;
    }
    const cell = Math.max(4, opts.cellPx || 5);
    const cols = Math.max(36, Math.floor(outW / cell));
    const rows = Math.max(20, Math.floor(outH / cell));

    const sampC = document.createElement('canvas');
    sampC.width = cols;
    sampC.height = rows;
    const sctx = sampC.getContext('2d', { willReadFrequently: true });
    if (!sctx) return;
    sctx.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    const data = sctx.getImageData(0, 0, cols, rows).data;

    ctx.fillStyle = '#050508';
    ctx.fillRect(0, 0, outW, outH);
    const clarityAlpha = Math.max(0, Math.min(0.55, (opts.clarityPct ?? 18) / 100));
    if (clarityAlpha > 0.005) {
      ctx.globalAlpha = clarityAlpha;
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, outW, outH);
      ctx.globalAlpha = 1.0;
    }

    const ramp = ASCII_GLYPHS[opts.mode];
    const rLen = ramp.length - 1;
    const pRgb = hexToRgb(opts.primaryHex) || [244, 63, 94];
    const sRgb = hexToRgb(opts.secondaryHex) || [253, 164, 175];
    const boost = Math.max(0.7, Math.min(2.0, (opts.boostPct || 125) / 100));
    const fontPx = Math.max(4, Math.round(cell * 1.18));
    ctx.font = `600 ${fontPx}px Consolas, "Cascadia Mono", "MS Gothic", monospace`;
    ctx.textBaseline = 'top';

    const cellW = outW / cols;
    const cellH = outH / rows;

    for (let y = 0; y < rows; y++) {
      const py = y * cellH;
      for (let x = 0; x < cols; x++) {
        const idx = (y * cols + x) * 4;
        const r = data[idx];
        const g = data[idx + 1];
        const b = data[idx + 2];
        const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
        if (lum < 0.025) continue;
        const chIdx = Math.min(rLen, Math.max(1, Math.round(Math.pow(lum, 0.86) * rLen)));
        const ch = ramp[chIdx];
        if (opts.colorMode === 'tint') {
          const t = Math.min(1, lum * 1.35 * (boost / 1.25));
          const cr = Math.min(255, Math.round(pRgb[0] * (1 - t * 0.48) + sRgb[0] * t * 0.85 + 24 * t));
          const cg = Math.min(255, Math.round(pRgb[1] * (1 - t * 0.48) + sRgb[1] * t * 0.85 + 24 * t));
          const cb = Math.min(255, Math.round(pRgb[2] * (1 - t * 0.48) + sRgb[2] * t * 0.85 + 24 * t));
          ctx.fillStyle = `rgb(${cr},${cg},${cb})`;
        } else {
          ctx.fillStyle = `rgb(${Math.min(255, Math.round(r * boost))},${Math.min(255, Math.round(g * boost))},${Math.min(255, Math.round(b * boost))})`;
        }
        ctx.fillText(ch, x * cellW, py);
      }
    }
  }

  // Ultra-detailed Photo -> Katakana/ASCII/Braille/Blocks baker (0% idle GPU/CPU, LRU cached)
  function getPrebakedAsciiWallpaper(wpUrl, mode, detailPct, clarityPct, boostPct, colorMode, primaryHex, secondaryHex, onReady) {
    if (!wpUrl || !mode || mode === 'off' || !ASCII_GLYPHS[mode]) return wpUrl;
    const cellPx = asciiDetailToCellPx(detailPct);
    window.__AGY_ASCII_CACHE__ = window.__AGY_ASCII_CACHE__ || new Map();
    const key = `${wpUrl.slice(0, 64)}|${wpUrl.length}|${mode}|${cellPx}|${clarityPct}|${boostPct}|${colorMode}|${primaryHex}|${secondaryHex}`;
    if (window.__AGY_ASCII_CACHE__.has(key)) return window.__AGY_ASCII_CACHE__.get(key);
    window.__AGY_ASCII_PENDING__ = window.__AGY_ASCII_PENDING__ || new Set();
    if (window.__AGY_ASCII_PENDING__.has(key)) return wpUrl;
    window.__AGY_ASCII_PENDING__.add(key);

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const natW = img.naturalWidth || 1920;
        const natH = img.naturalHeight || 1080;
        const maxW = 1920;
        const scale = natW > maxW ? maxW / natW : 1;
        const outW = Math.max(320, Math.round(natW * scale));
        const outH = Math.max(180, Math.round(natH * scale));

        const outC = document.createElement('canvas');
        outC.width = outW;
        outC.height = outH;
        renderAsciiToCanvas(img, outC, { mode, cellPx, clarityPct, boostPct, colorMode, primaryHex, secondaryHex });

        const baked = outC.toDataURL('image/webp', 0.90);
        if (window.__AGY_ASCII_CACHE__.size >= 4) {
          const firstKey = window.__AGY_ASCII_CACHE__.keys().next().value;
          window.__AGY_ASCII_CACHE__.delete(firstKey);
        }
        window.__AGY_ASCII_CACHE__.set(key, baked);
        window.__AGY_ASCII_PENDING__.delete(key);
        if (onReady) onReady(baked);
      } catch (e) {
        window.__AGY_ASCII_PENDING__.delete(key);
      }
    };
    img.onerror = () => window.__AGY_ASCII_PENDING__.delete(key);
    img.src = wpUrl;
    return wpUrl;
  }

  // Async ASCII pre-baker used BEFORE wallpaper transitions so ASCII dissolves directly into ASCII (zero raw photo flash)
  function prebakeAsciiAsync(wpUrl, st, mainTheme) {
    return new Promise((resolve) => {
      if (!wpUrl || !st || !st.asciiMode || st.asciiMode === 'off' || !ASCII_GLYPHS[st.asciiMode]) {
        return resolve(wpUrl);
      }
      const primaryHex = mainTheme.primary || '#501902';
      const secondaryHex = mainTheme.secondary || primaryHex;
      const cellPx = asciiDetailToCellPx(st.asciiDetail);
      window.__AGY_ASCII_CACHE__ = window.__AGY_ASCII_CACHE__ || new Map();
      const key = `${wpUrl.slice(0, 64)}|${wpUrl.length}|${st.asciiMode}|${cellPx}|${st.asciiClarity}|${st.asciiBoost}|${st.asciiColor}|${primaryHex}|${secondaryHex}`;
      if (window.__AGY_ASCII_CACHE__.has(key)) {
        return resolve(window.__AGY_ASCII_CACHE__.get(key));
      }
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        try {
          const natW = img.naturalWidth || 1920;
          const natH = img.naturalHeight || 1080;
          const maxW = 1920;
          const scale = natW > maxW ? maxW / natW : 1;
          const outW = Math.max(320, Math.round(natW * scale));
          const outH = Math.max(180, Math.round(natH * scale));
          const outC = document.createElement('canvas');
          outC.width = outW;
          outC.height = outH;
          renderAsciiToCanvas(img, outC, {
            mode: st.asciiMode,
            cellPx,
            clarityPct: st.asciiClarity,
            boostPct: st.asciiBoost,
            colorMode: st.asciiColor,
            primaryHex,
            secondaryHex
          });
          const baked = outC.toDataURL('image/webp', 0.90);
          if (window.__AGY_ASCII_CACHE__.size >= 4) {
            const firstKey = window.__AGY_ASCII_CACHE__.keys().next().value;
            window.__AGY_ASCII_CACHE__.delete(firstKey);
          }
          window.__AGY_ASCII_CACHE__.set(key, baked);
          resolve(baked);
        } catch (e) {
          resolve(wpUrl);
        }
      };
      img.onerror = () => resolve(wpUrl);
      img.src = wpUrl;
    });
  }

  function normalizeFoldersList(folders, legacyFolder) {
    const out = [];
    const seen = new Set();
    const pushOne = (raw) => {
      const clean = String(raw || '').trim().replace(/^"+|"+$/g, '');
      if (!clean) return;
      const key = clean.toLowerCase();
      if (!seen.has(key)) {
        seen.add(key);
        out.push(clean);
      }
    };
    if (Array.isArray(folders)) folders.forEach(pushOne);
    if (legacyFolder) pushOne(legacyFolder);
    return out;
  }

  function pickInitialSlideIdx(total, st, fallbackIdx = 0) {
    if (!total || total <= 1) return 0;
    if (st && (st.slideshowRandomStart || st.slideshowShuffle)) {
      let pick = Math.floor(Math.random() * total);
      const last = window.__AGY_LAST_SHOWN_IDX__;
      for (let t = 0; t < 5 && pick === last; t++) {
        pick = Math.floor(Math.random() * total);
      }
      return pick;
    }
    return ((fallbackIdx % total) + total) % total;
  }

  // 1-Click Auto Palette Extractor from current wallpaper
  function extractWallpaperPalette(wpUrl, callback) {
    if (!wpUrl) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const c = document.createElement('canvas');
        c.width = 64;
        c.height = 36;
        const ctx = c.getContext('2d', { willReadFrequently: true });
        if (!ctx) return;
        ctx.drawImage(img, 0, 0, 64, 36);
        const d = ctx.getImageData(0, 0, 64, 36).data;
        let bestSat = -1, pR = 244, pG = 63, pB = 94;
        let bestHi = -1, sR = 253, sG = 164, sB = 175;
        let sumR = 0, sumG = 0, sumB = 0, cnt = 0;
        for (let i = 0; i < d.length; i += 4) {
          const r = d[i], g = d[i + 1], b = d[i + 2];
          const max = Math.max(r, g, b), min = Math.min(r, g, b);
          const sat = max > 0 ? (max - min) / max : 0;
          const lum = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
          if (lum > 0.16 && lum < 0.78 && sat > bestSat) {
            bestSat = sat; pR = r; pG = g; pB = b;
          }
          if (lum > 0.55 && lum < 0.94 && (sat * 0.7 + lum * 0.3) > bestHi) {
            bestHi = sat * 0.7 + lum * 0.3; sR = r; sG = g; sB = b;
          }
          sumR += r; sumG += g; sumB += b; cnt++;
        }
        const toHex = (r, g, b) => '#' + [r, g, b].map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
        const tR = Math.round((sumR / Math.max(1, cnt)) * 0.16);
        const tG = Math.round((sumG / Math.max(1, cnt)) * 0.14);
        const tB = Math.round((sumB / Math.max(1, cnt)) * 0.16);
        callback({
          customPrimary: toHex(pR, pG, pB),
          customSecondary: toHex(sR, sG, sB),
          customTint: toHex(tR, tG, tB)
        });
      } catch (e) {}
    };
    img.src = wpUrl;
  }

  function getSavedProfiles() {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_PROFILES);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter(p => p && p.id && p.name && p.state) : [];
    } catch (e) { return []; }
  }
  function saveProfilesList(list) {
    try { localStorage.setItem(STORAGE_SAVED_PROFILES, JSON.stringify(list || [])); } catch (e) {}
  }
  function getAllScenes() {
    return DARK_SCENES;
  }

  function renderProceduralSceneFrame(ctx, cw, ch, opts, t) {
    const cellPx = opts.cellPx || 11;
    const cols = Math.max(20, Math.floor(cw / cellPx));
    const rows = Math.max(12, Math.floor(ch / cellPx));
    const ramp = ASCII_GLYPHS[opts.glyphKey] || ASCII_GLYPHS.katakana;
    const pRgb = opts.pRgb || [52, 211, 153];
    const sRgb = opts.sRgb || [56, 189, 248];
    const bgStr = opts.bgStr || '6, 8, 12';
    const dimAlpha = opts.dimAlpha || 0;
    const id = opts.pattern || 'digital_rain';
    const hash2 = (x, y) => {
      let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263);
      h = Math.imul(h ^ (h >>> 13), 1274126177);
      return ((h ^ (h >>> 16)) >>> 0) / 4294967296;
    };

    ctx.fillStyle = `rgb(${bgStr})`;
    ctx.fillRect(0, 0, cw, ch);
    ctx.font = `600 ${Math.max(7, Math.round(cellPx * 0.95))}px Consolas, "Cascadia Mono", "MS Gothic", monospace`;
    ctx.textBaseline = 'top';

    if (id === 'digital_rain') {
      for (let x = 0; x < cols; x++) {
        const spd = 0.4 + hash2(x, 1) * 0.85;
        const len = 7 + Math.floor(hash2(x, 2) * 14);
        const seed = hash2(x, 3) * 100;
        const headY = ((hash2(x, 4) * rows + t * spd * 12) % (rows + len)) - len * 0.2;
        for (let k = 0; k < len; k++) {
          const ry = Math.floor(headY - k);
          if (ry < 0 || ry >= rows) continue;
          const fade = 1 - k / len;
          const ch = ramp[1 + Math.floor(hash2(x + Math.floor(t * 4), ry + Math.floor(seed)) * (ramp.length - 1))];
          ctx.fillStyle = k === 0 ? '#eafff5' : `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},${(fade * 0.88).toFixed(2)})`;
          ctx.fillText(ch, x * cellPx, ry * cellPx);
        }
      }
    } else if (id === 'tokyo_rain') {
      for (let x = 0; x < cols; x++) {
        const bH = Math.floor(rows * (0.28 + 0.42 * hash2(Math.floor(x / 4), 11)));
        const topY = rows - bH;
        for (let y = topY; y < rows; y++) {
          const isWin = (x % 2 === 0) && (y % 2 === 0) && hash2(x, y) > 0.60;
          if (isWin) {
            const neon = hash2(x, y + 7) > 0.5;
            ctx.fillStyle = neon ? `rgba(${sRgb[0]},${sRgb[1]},${sRgb[2]},0.78)` : `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},0.75)`;
            ctx.fillText('▪', x * cellPx, y * cellPx);
          } else if (y === topY) {
            ctx.fillStyle = `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},0.38)`;
            ctx.fillText('─', x * cellPx, y * cellPx);
          }
        }
      }
      ctx.fillStyle = `rgba(${sRgb[0]},${sRgb[1]},${sRgb[2]},0.52)`;
      for (let i = 0; i < cols * 1.3; i++) {
        const rx = ((hash2(i, 3) * cols - t * 9) % cols + cols) % cols;
        const ry = ((hash2(i, 9) * rows + t * 26) % rows);
        ctx.fillText('/', Math.floor(rx) * cellPx, Math.floor(ry) * cellPx);
      }
    } else if (id === 'aurora') {
      for (let y = 0; y < rows; y++) {
        const ny = y / rows;
        for (let x = 0; x < cols; x++) {
          const nx = x / cols;
          const wave = Math.sin(nx * 5.2 + t * 0.65) * 0.14 + Math.sin(nx * 11.0 - t * 0.4) * 0.06;
          const band = Math.exp(-Math.pow((ny - (0.34 + wave)) * 5.5, 2));
          const band2 = Math.exp(-Math.pow((ny - (0.48 - wave * 0.8)) * 6.2, 2));
          const v = Math.min(1, band * 0.85 + band2 * 0.65);
          if (v > 0.14) {
            const ch = ramp[Math.min(ramp.length - 1, Math.floor(v * (ramp.length - 1)))];
            const mix = band / Math.max(0.01, band + band2);
            const r = Math.round(pRgb[0] * mix + sRgb[0] * (1 - mix));
            const g = Math.round(pRgb[1] * mix + sRgb[1] * (1 - mix));
            const b = Math.round(pRgb[2] * mix + sRgb[2] * (1 - mix));
            ctx.fillStyle = `rgba(${r},${g},${b},${(v * 0.88).toFixed(2)})`;
            ctx.fillText(ch, x * cellPx, y * cellPx);
          } else if (ny < 0.72 && hash2(x, y) > 0.990) {
            ctx.fillStyle = `rgba(226,232,240,${(0.4 + 0.5 * Math.sin(t * 2 + x)).toFixed(2)})`;
            ctx.fillText('·', x * cellPx, y * cellPx);
          }
        }
      }
    } else if (id === 'black_hole') {
      const cx = cols * 0.5, cy = rows * 0.5;
      const asp = cw / Math.max(1, ch);
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const dx = ((x - cx) / (cols * 0.5)) * asp;
          const dy = (y - cy) / (rows * 0.5);
          const r = Math.hypot(dx, dy);
          if (r < 0.22) continue;
          const ang = Math.atan2(dy, dx);
          const disk = Math.exp(-Math.pow((r - 0.44) * 4.8, 2)) * (0.55 + 0.45 * Math.sin(ang * 3 - t * 2.2 + r * 12));
          const ring = Math.exp(-Math.pow((r - 0.25) * 16.0, 2));
          const v = Math.min(1, disk + ring * 0.95);
          if (v > 0.12) {
            const ch = ramp[Math.min(ramp.length - 1, Math.floor(v * (ramp.length - 1)))];
            ctx.fillStyle = ring > 0.45
              ? `rgba(255,236,195,${Math.min(1, v).toFixed(2)})`
              : `rgba(${Math.round(pRgb[0] * v + sRgb[0] * (1 - v))},${Math.round(pRgb[1] * v + sRgb[1] * (1 - v))},${Math.round(pRgb[2] * v + sRgb[2] * (1 - v))},${(v * 0.9).toFixed(2)})`;
            ctx.fillText(ch, x * cellPx, y * cellPx);
          } else if (hash2(x, y) > 0.992) {
            ctx.fillStyle = 'rgba(203,213,225,0.45)';
            ctx.fillText('.', x * cellPx, y * cellPx);
          }
        }
      }
    } else if (id === 'sakura_night') {
      const mx = cols * 0.78, my = rows * 0.24;
      const moonR = Math.max(2.6, Math.min(5.5, rows * 0.12));
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const dMoon = Math.hypot((x - mx) * 0.85, y - my);
          if (dMoon < moonR) {
            ctx.fillStyle = dMoon < moonR * 0.78 ? 'rgba(254,243,199,0.82)' : 'rgba(254,243,199,0.25)';
            ctx.fillText(dMoon < moonR * 0.78 ? '░' : '·', x * cellPx, y * cellPx);
          }
        }
      }
      for (let x = 0; x < cols * 0.58; x++) {
        const sway = Math.sin(t * 0.9 + x * 0.08) * 0.7;
        const by = Math.floor(rows * 0.10 + Math.pow(x / (cols * 0.58), 1.4) * rows * 0.28 + sway);
        ctx.fillStyle = 'rgba(130,85,95,0.8)';
        ctx.fillText('═', x * cellPx, by * cellPx);
        if (x % 2 === 0) {
          ctx.fillStyle = `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},0.88)`;
          ctx.fillText('✿', x * cellPx, (by - 1) * cellPx);
        }
      }
      const pCount = Math.max(16, Math.floor(cols * 0.45));
      for (let i = 0; i < pCount; i++) {
        const px = ((hash2(i, 11) * cols - t * (1.2 + hash2(i, 12) * 1.8) + Math.sin(t + i) * 1.8) % cols + cols) % cols;
        const py = ((hash2(i, 13) * rows + t * (1.0 + hash2(i, 14) * 1.4)) % rows + rows) % rows;
        ctx.fillStyle = i % 2 === 0 ? `rgba(${sRgb[0]},${sRgb[1]},${sRgb[2]},0.85)` : `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},0.75)`;
        ctx.fillText(i % 3 === 0 ? '❀' : '･', Math.floor(px) * cellPx, Math.floor(py) * cellPx);
      }
    } else if (id === 'koi_pond') {
      const kois = [
        { cx: cols * (0.5 + 0.26 * Math.cos(t * 0.35)), cy: rows * (0.5 + 0.24 * Math.sin(t * 0.45)), ang: t * 0.45 + 1.5, col: `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},0.90)` },
        { cx: cols * (0.5 - 0.28 * Math.cos(t * 0.28 + 2)), cy: rows * (0.48 + 0.26 * Math.sin(t * 0.32 + 1)), ang: -t * 0.32, col: 'rgba(248,250,252,0.85)' },
        { cx: cols * (0.52 + 0.22 * Math.sin(t * 0.4 + 4)), cy: rows * (0.52 - 0.22 * Math.cos(t * 0.38 + 2)), ang: t * 0.38 + 3, col: `rgba(${sRgb[0]},${sRgb[1]},${sRgb[2]},0.85)` }
      ];
      for (let r = 0; r < 3; r++) {
        const rx = cols * (0.25 + r * 0.25), ry = rows * (0.3 + (r % 2) * 0.4);
        const rad = ((t * 4 + r * 6) % Math.max(8, rows * 0.35)) + 2;
        const alpha = Math.max(0, (1 - rad / Math.max(9, rows * 0.38)) * 0.4);
        ctx.fillStyle = `rgba(${sRgb[0]},${sRgb[1]},${sRgb[2]},${alpha.toFixed(2)})`;
        for (let a = 0; a < 20; a++) {
          const th = (a / 20) * 6.283;
          ctx.fillText('~', Math.floor(rx + Math.cos(th) * rad * 1.4) * cellPx, Math.floor(ry + Math.sin(th) * rad * 0.85) * cellPx);
        }
      }
      kois.forEach((k) => {
        ctx.fillStyle = k.col;
        for (let seg = 0; seg < 6; seg++) {
          const wag = Math.sin(t * 5 - seg * 0.7) * 0.55 * (seg / 5);
          const px = Math.floor(k.cx - Math.cos(k.ang + wag) * seg * 1.1);
          const py = Math.floor(k.cy - Math.sin(k.ang + wag) * seg * 0.7);
          ctx.fillText(seg < 2 ? '@' : (seg < 4 ? 'O' : '~'), px * cellPx, py * cellPx);
        }
      });
    } else if (id === 'cyber_synthwave') {
      const horiz = Math.floor(rows * 0.54);
      const cx = cols * 0.5;
      const sunR = Math.max(3.5, Math.min(10, rows * 0.22));
      for (let y = Math.floor(rows * 0.12); y < horiz; y++) {
        for (let x = Math.floor(cx - sunR * 1.5); x < Math.floor(cx + sunR * 1.5); x++) {
          const d = Math.hypot((x - cx) * 0.75, y - horiz + sunR * 0.35);
          if (d < sunR && (y % 2 === 0 || y < horiz - sunR * 0.45)) {
            const frac = (y - rows * 0.12) / Math.max(1, horiz - rows * 0.12);
            ctx.fillStyle = `rgba(251,${Math.round(191 - frac * 120)},${Math.round(60 + frac * 90)},0.88)`;
            ctx.fillText('▓', x * cellPx, y * cellPx);
          }
        }
      }
      for (let y = horiz; y < rows; y++) {
        const depth = (y - horiz + 1) / Math.max(1, rows - horiz);
        const isHLine = Math.floor(((1 / Math.max(0.08, depth)) + t * 2.5) * 1.5) % 3 === 0;
        for (let x = 0; x < cols; x++) {
          const gx = ((x - cx) / Math.max(0.12, depth * 1.8));
          const isVLine = Math.abs(gx - Math.round(gx / 6) * 6) < 0.38;
          if (isHLine || isVLine) {
            ctx.fillStyle = isVLine ? `rgba(${sRgb[0]},${sRgb[1]},${sRgb[2]},${(0.28 + depth * 0.6).toFixed(2)})` : `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},${(0.24 + depth * 0.58).toFixed(2)})`;
            ctx.fillText(isHLine && isVLine ? '+' : (isHLine ? '─' : '|'), x * cellPx, y * cellPx);
          }
        }
      }
    } else if (id === 'jellyfish') {
      const szScale = Math.max(0.55, Math.min(1, rows / 44));
      const jellies = [
        { x: cols * 0.24, y: rows * 0.42, ph: 0, sz: 5.5 * szScale, col: `rgba(${sRgb[0]},${sRgb[1]},${sRgb[2]},0.86)` },
        { x: cols * 0.74, y: rows * 0.56, ph: 2.1, sz: 4.8 * szScale, col: `rgba(${pRgb[0]},${pRgb[1]},${pRgb[2]},0.86)` },
        { x: cols * 0.48, y: rows * 0.34, ph: 4.2, sz: 4.2 * szScale, col: 'rgba(244,114,182,0.82)' }
      ];
      jellies.forEach((j) => {
        const pulse = Math.sin(t * 1.8 + j.ph);
        const jy = ((j.y - t * 1.4 + pulse * 1.1) % (rows + 12) + (rows + 12)) % (rows + 12) - 5;
        ctx.fillStyle = j.col;
        for (let dy = -Math.ceil(j.sz); dy <= 0; dy++) {
          for (let dx = -Math.ceil(j.sz); dx <= Math.ceil(j.sz); dx++) {
            const e = (dx / (j.sz * (1 + pulse * 0.14))) ** 2 + (dy / (j.sz * 0.75)) ** 2;
            if (e <= 1 && e >= 0.42) {
              ctx.fillText(ramp[Math.min(ramp.length - 1, Math.floor((1 - e) * ramp.length + 3))], Math.floor(j.x + dx) * cellPx, Math.floor(jy + dy) * cellPx);
            }
          }
        }
        for (let tent = -2; tent <= 2; tent++) {
          for (let s = 1; s <= Math.max(4, Math.round(8 * szScale)); s++) {
            const tx = j.x + tent * 1.4 + Math.sin(t * 2.5 - s * 0.45 + j.ph) * 0.9;
            ctx.fillText('~', Math.floor(tx) * cellPx, Math.floor(jy + s) * cellPx);
          }
        }
      });
    }

    if (dimAlpha > 0.02) {
      ctx.fillStyle = `rgba(${bgStr}, ${dimAlpha.toFixed(2)})`;
      ctx.fillRect(0, 0, cw, ch);
    }
  }

  function getSceneRenderPreset(sceneObj, st, mainTheme) {
    const defaults = {
      digital_rain: { p: [52, 211, 153], s: [167, 243, 208], bg: '4, 10, 8' },
      tokyo_rain: { p: [244, 63, 94], s: [56, 189, 248], bg: '8, 7, 16' },
      aurora: { p: [45, 235, 170], s: [167, 95, 250], bg: '5, 8, 16' },
      black_hole: { p: [251, 146, 60], s: [180, 45, 45], bg: '6, 5, 8' },
      sakura_night: { p: [244, 114, 182], s: [251, 207, 232], bg: '12, 7, 14' },
      koi_pond: { p: [251, 146, 60], s: [56, 189, 248], bg: '5, 12, 18' },
      cyber_synthwave: { p: [236, 72, 153], s: [56, 189, 248], bg: '12, 6, 22' },
      jellyfish: { p: [192, 132, 252], s: [56, 189, 248], bg: '4, 8, 18' }
    };
    if (sceneObj && sceneObj.isCustom) {
      const bgRgb = hexToRgb(sceneObj.bg) || [6, 8, 14];
      return {
        pattern: sceneObj.pattern,
        glyphKey: sceneObj.glyphs || 'katakana',
        pRgb: hexToRgb(sceneObj.primary) || [52, 211, 153],
        sRgb: hexToRgb(sceneObj.secondary) || [56, 189, 248],
        bgStr: `${bgRgb[0]}, ${bgRgb[1]}, ${bgRgb[2]}`,
        speed: Number(sceneObj.speed) || 1.0
      };
    }
    const id = (sceneObj && sceneObj.id) || st.sceneId || 'digital_rain';
    const d = defaults[id] || { p: hexToRgb(mainTheme.primary) || [52, 211, 153], s: hexToRgb(mainTheme.secondary) || [56, 189, 248], bg: mainTheme.overlayRgb || '6, 8, 12' };
    const glyphKey = st.asciiMode && st.asciiMode !== 'off' && ASCII_GLYPHS[st.asciiMode] ? st.asciiMode : 'katakana';
    return { pattern: id, glyphKey, pRgb: d.p, sRgb: d.s, bgStr: d.bg, speed: 1.0 };
  }

  // 8 Popular Dark + Custom Procedural Animated ASCII/Katakana Scenes (capped 24fps, auto-pause on hidden/paused)
  function syncDarkSceneEngine(st, mainTheme) {
    const shell = document.querySelector('.agy-shell');
    const stopScene = () => {
      if (window.__AGY_SCENE_RAF__) {
        cancelAnimationFrame(window.__AGY_SCENE_RAF__);
        window.__AGY_SCENE_RAF__ = 0;
      }
      const old = document.getElementById('agy-scene-canvas');
      if (old) old.remove();
      window.__AGY_SCENE_KEY__ = '';
    };

    if (!shell || !st.wpEnabled || !st.sceneId || st.sceneId === 'none') {
      stopScene();
      return;
    }

    const allScenes = getAllScenes();
    const sceneObj = allScenes.find(s => s.id === st.sceneId) || { id: st.sceneId };
    const preset = getSceneRenderPreset(sceneObj, st, mainTheme);
    const cellPx = st.asciiDensity === 'ultra' ? 9 : (st.asciiDensity === 'fine' ? 11 : (st.asciiDensity === 'chunky' ? 17 : 13));
    const sceneKey = `${st.sceneId}|${preset.glyphKey}|${cellPx}|${st.dimming}|${preset.bgStr}|${preset.speed}|${st.scenePaused}`;
    if (window.__AGY_SCENE_KEY__ === sceneKey && document.getElementById('agy-scene-canvas')) return;

    stopScene();
    window.__AGY_SCENE_KEY__ = sceneKey;

    const canvas = document.createElement('canvas');
    canvas.id = 'agy-scene-canvas';
    canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;';
    shell.prepend(canvas);
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const dimAlpha = Math.min(0.85, Math.max(0.05, ((st.dimming - 15) / 85) * 0.72));
    let cw = 1280, ch = 720;
    const resize = () => {
      const r = shell.getBoundingClientRect();
      cw = Math.max(320, Math.round(r.width));
      ch = Math.max(200, Math.round(r.height));
      canvas.width = cw;
      canvas.height = ch;
    };
    resize();

    const opts = { ...preset, cellPx, dimAlpha };
    let lastTs = 0;
    const interval = 1000 / 24;
    const startTs = performance.now();
    renderProceduralSceneFrame(ctx, cw, ch, opts, 1.2);

    const loop = (now) => {
      if (window.__AGY_SCENE_KEY__ !== sceneKey) return;
      if (!document.hidden && !st.scenePaused && now - lastTs >= interval) {
        lastTs = now;
        renderProceduralSceneFrame(ctx, cw, ch, opts, ((now - startTs) / 1000) * (preset.speed || 1));
      }
      window.__AGY_SCENE_RAF__ = requestAnimationFrame(loop);
    };
    window.__AGY_SCENE_RAF__ = requestAnimationFrame(loop);
  }

  window.__AGY_FOLDER_FILES__ = window.__AGY_FOLDER_FILES__ || [];

  // Rank #1: Pure Vanilla WebGL1 Organic Pixel/Noise Dissolve (0% idle GPU, auto-frees textures & canvas)
  function runPixelDissolveTransition(prevUrl, nextUrl, st, mainTheme, onCommit) {
    const shell = document.querySelector('.agy-shell');
    if (!shell || !prevUrl || !nextUrl || prevUrl === nextUrl || !st.slideshowFx || !st.wpEnabled) {
      onCommit();
      return;
    }
    if (window.__AGY_WP_FX_CANCEL__) {
      try { window.__AGY_WP_FX_CANCEL__(); } catch (e) {}
    }

    const loadImg = (src) => new Promise((res) => {
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => res(im);
      im.onerror = () => res(null);
      im.src = src;
    });

    Promise.all([loadImg(prevUrl), loadImg(nextUrl)]).then(([img1, img2]) => {
      if (!img1 || !img2) { onCommit(); return; }
      const rect = shell.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const cw = Math.max(1, Math.min(1920, Math.round(rect.width * dpr)));
      const ch = Math.max(1, Math.min(1080, Math.round(rect.height * dpr)));

      const oldCanvas = document.getElementById('agy-wp-transition-canvas');
      if (oldCanvas) oldCanvas.remove();

      const canvas = document.createElement('canvas');
      canvas.id = 'agy-wp-transition-canvas';
      canvas.width = cw;
      canvas.height = ch;
      canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:1;transition:opacity 0.22s ease;';
      shell.classList.add('agy-wp-transitioning');
      shell.prepend(canvas);

      const gl = canvas.getContext('webgl', { alpha: false, antialias: false, depth: false, stencil: false, preserveDrawingBuffer: false });
      if (!gl) {
        canvas.remove();
        onCommit();
        return;
      }

      const vsSrc = `attribute vec2 aPos; varying vec2 vUv; void main(){ vUv = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`;
      const fsSrc = `
        precision mediump float;
        uniform sampler2D uTex1;
        uniform sampler2D uTex2;
        uniform vec2 uRes;
        uniform vec2 uSize1;
        uniform vec2 uSize2;
        uniform vec2 uShift;
        uniform float uZoom;
        uniform float uFitContain;
        uniform vec3 uOverlayRgb;
        uniform float uOverlayAlpha;
        uniform float uProgress;
        varying vec2 vUv;

        float hash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }
        float vnoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
            mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }
        float fbm(vec2 p) {
          float v = 0.0;
          float a = 0.52;
          for (int i = 0; i < 3; i++) {
            v += a * vnoise(p);
            p *= 2.15;
            a *= 0.5;
          }
          return v;
        }
        vec2 fitUv(vec2 uv, vec2 imgSize) {
          vec2 screenUv = vec2(uv.x, 1.0 - uv.y);
          float scale = uFitContain > 0.5
            ? min(uRes.x / imgSize.x, uRes.y / imgSize.y)
            : max(uRes.x / imgSize.x, uRes.y / imgSize.y) * uZoom;
          vec2 scaled = imgSize * scale;
          vec2 shift = uFitContain > 0.5 ? vec2(0.0, 0.0) : uShift;
          return (screenUv * uRes - (uRes - scaled) * 0.5 - shift) / scaled;
        }
        vec3 sampleFitted(sampler2D tex, vec2 uv) {
          if (uFitContain > 0.5 && (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0)) {
            return uOverlayRgb;
          }
          return texture2D(tex, clamp(uv, 0.001, 0.999)).rgb;
        }
        void main() {
          vec2 uv1 = fitUv(vUv, uSize1);
          vec2 uv2 = fitUv(vUv, uSize2);
          float macro = fbm(vUv * vec2(7.0, 4.5));
          float grain = hash(floor(vUv * uRes * 0.35));
          float field = macro * 0.74 + grain * 0.26;
          float soft = 0.28;
          float p = uProgress * (1.0 + soft * 2.0) - soft;
          float mask = smoothstep(field - soft, field + soft, p);
          float edge = mask * (1.0 - mask);
          vec2 jitter = (vec2(hash(vUv * 41.0), hash(vUv * 73.0)) - 0.5) * 0.004 * edge;
          vec3 c1 = sampleFitted(uTex1, uv1 + jitter);
          vec3 c2 = sampleFitted(uTex2, uv2 - jitter);
          vec3 blended = mix(c1, c2, mask);
          vec3 dimmed = mix(blended, uOverlayRgb, uOverlayAlpha);
          gl_FragColor = vec4(dimmed, 1.0);
        }
      `;

      const compile = (type, src) => {
        const sh = gl.createShader(type);
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        return sh;
      };
      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const makeTex = (unit, img) => {
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unit);
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
        return t;
      };
      const t1 = makeTex(0, img1);
      const t2 = makeTex(1, img2);

      const tRgb = hexToRgb(st.customTint);
      const ovRgbStr = tRgb ? `${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}` : (mainTheme.overlayRgb || '10, 7, 6');
      const ovParts = String(ovRgbStr).split(',').map(v => Math.max(0, Math.min(255, parseInt(v, 10) || 0)) / 255);
      const ovAlpha = mainTheme.clearBackdrop
        ? Math.min(0.92, Math.max(0.0, ((st.dimming - 10) / 82) * 0.85))
        : Math.min(0.92, Math.max(0.12, (st.dimming / 100) * 0.78));
      const shiftX = ((st.wpPosX - 50) * 0.8 / 100) * cw;
      const shiftY = ((st.wpPosY - 50) * 0.8 / 100) * ch;
      const zoom = st.wpZoom > 100 ? st.wpZoom / 100 : 1.0;

      gl.uniform1i(gl.getUniformLocation(prog, 'uTex1'), 0);
      gl.uniform1i(gl.getUniformLocation(prog, 'uTex2'), 1);
      gl.uniform2f(gl.getUniformLocation(prog, 'uRes'), cw, ch);
      gl.uniform2f(gl.getUniformLocation(prog, 'uSize1'), img1.naturalWidth || cw, img1.naturalHeight || ch);
      gl.uniform2f(gl.getUniformLocation(prog, 'uSize2'), img2.naturalWidth || cw, img2.naturalHeight || ch);
      gl.uniform2f(gl.getUniformLocation(prog, 'uShift'), shiftX, shiftY);
      gl.uniform1f(gl.getUniformLocation(prog, 'uZoom'), zoom);
      gl.uniform1f(gl.getUniformLocation(prog, 'uFitContain'), st.wpFitContain ? 1.0 : 0.0);
      gl.uniform3f(gl.getUniformLocation(prog, 'uOverlayRgb'), ovParts[0] || 0, ovParts[1] || 0, ovParts[2] || 0);
      gl.uniform1f(gl.getUniformLocation(prog, 'uOverlayAlpha'), ovAlpha);
      const uProgLoc = gl.getUniformLocation(prog, 'uProgress');

      gl.viewport(0, 0, cw, ch);

      let rafId = 0;
      let finishTimer = 0;
      let cancelled = false;
      const cleanup = () => {
        cancelled = true;
        if (rafId) cancelAnimationFrame(rafId);
        if (finishTimer) clearTimeout(finishTimer);
        try {
          gl.deleteTexture(t1);
          gl.deleteTexture(t2);
          gl.deleteBuffer(buf);
          gl.deleteProgram(prog);
          gl.deleteShader(vs);
          gl.deleteShader(fs);
          const ext = gl.getExtension('WEBGL_lose_context');
          if (ext) ext.loseContext();
        } catch (e) {}
        shell.classList.remove('agy-wp-transitioning');
        canvas.remove();
        window.__AGY_WP_FX_CANCEL__ = null;
      };
      window.__AGY_WP_FX_CANCEL__ = cleanup;

      // Commit CSS background + pre-baked L-glass immediately UNDERNEATH the canvas so there is zero snap when canvas finishes
      onCommit();

      const duration = 2800;
      const start = performance.now();

      const tick = (now) => {
        if (cancelled) return;
        const raw = Math.min(1, (now - start) / duration);
        const eased = raw < 0.5 ? 2 * raw * raw : 1 - Math.pow(-2 * raw + 2, 2) / 2;
        gl.uniform1f(uProgLoc, eased);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        if (raw >= 1) {
          shell.classList.remove('agy-wp-transitioning');
          canvas.style.opacity = '0';
          finishTimer = setTimeout(() => cleanup(), 240);
          return;
        }
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    });
  }

  window.__AGY_WP_HISTORY__ = window.__AGY_WP_HISTORY__ || [];
  function stepSlideshow(delta = 1) {
    const cur = getState();
    if (cur.sceneId && cur.sceneId !== 'none') {
      const ids = getAllScenes().filter(s => s.id !== 'none').map(s => s.id);
      const curPos = Math.max(0, ids.indexOf(cur.sceneId));
      const nextScene = ids[((curPos + delta) % ids.length + ids.length) % ids.length];
      applyTheme({ sceneId: nextScene, wpEnabled: true });
      return;
    }
    const fList = window.__AGY_FOLDER_FILES__ || [];
    if (fList.length > 0) {
      let nextIdx;
      if (delta < 0 && window.__AGY_WP_HISTORY__.length > 0) {
        nextIdx = window.__AGY_WP_HISTORY__.pop();
      } else {
        if (delta > 0) {
          window.__AGY_WP_HISTORY__.push(cur.slideshowIdx);
          if (window.__AGY_WP_HISTORY__.length > 50) window.__AGY_WP_HISTORY__.shift();
        }
        nextIdx = ((cur.slideshowIdx + delta) % fList.length + fList.length) % fList.length;
        if (delta > 0 && cur.slideshowShuffle && fList.length > 1) {
          let pick = nextIdx;
          for (let t = 0; t < 5 && pick === cur.slideshowIdx; t++) pick = Math.floor(Math.random() * fList.length);
          nextIdx = pick;
        }
      }
      showFolderSlideAt(nextIdx);
      return;
    }
    const list = getSlideshowList();
    if (!list.length) return;
    const nextIdx = ((cur.slideshowIdx + delta) % list.length + list.length) % list.length;
    applyTheme({ slideshowIdx: nextIdx, customWp: list[nextIdx], wpEnabled: true });
  }

  function syncTopBarWpPlayIcon() {
    const btn = document.getElementById('agy-topbar-wp-play');
    if (!btn) return;
    const st = getState();
    const isPlaying = (st.sceneId && st.sceneId !== 'none') ? !st.scenePaused : st.slideshowOn;
    btn.title = isPlaying ? 'Pause Wallpaper / Scene' : 'Resume Wallpaper / Scene';
    btn.setAttribute('aria-label', btn.title);
    btn.innerHTML = isPlaying
      ? '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/></svg>'
      : '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>';
  }

  async function showFolderSlideAt(idx, skipTransition = false) {
    const files = window.__AGY_FOLDER_FILES__ || [];
    if (!files.length) return;
    const safeIdx = ((idx % files.length) + files.length) % files.length;
    window.__AGY_LAST_SHOWN_IDX__ = safeIdx;
    const res = await callDaemonAction('readImage', { filePath: files[safeIdx] });
    if (res && res.dataUrl) {
      const st = getState();
      const baseMain = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
      const mainTheme = {
        ...baseMain,
        primary: st.customPrimary || baseMain.primary,
        secondary: st.customSecondary || baseMain.secondary || baseMain.primary
      };
      const prevRawWp = window.__AGY_RUNTIME_WP__ || st.customWp || mainTheme.wallpaper || '';
      const isAsciiOn = Boolean(st.asciiMode && st.asciiMode !== 'off' && ASCII_GLYPHS[st.asciiMode]);

      // Pre-bake next (and prev) wallpaper into ASCII before dissolving so there is zero 1-2s raw photo flash
      let prevFxUrl = prevRawWp;
      let nextFxUrl = res.dataUrl;
      if (isAsciiOn) {
        [prevFxUrl, nextFxUrl] = await Promise.all([
          prevRawWp ? prebakeAsciiAsync(prevRawWp, st, mainTheme) : Promise.resolve(''),
          prebakeAsciiAsync(res.dataUrl, st, mainTheme)
        ]);
      }

      const commit = () => {
        window.__AGY_RUNTIME_WP__ = res.dataUrl;
        applyTheme({ slideshowIdx: safeIdx, wpEnabled: true });
      };
      if (skipTransition || !prevFxUrl) {
        commit();
      } else {
        runPixelDissolveTransition(prevFxUrl, nextFxUrl, st, mainTheme, commit);
      }
    }
  }
  const STORAGE_COMP_BORDER = 'agy_comp_border_v3';
  const STORAGE_COMP_RADIUS = 'agy_comp_radius_v3';
  const STORAGE_COMP_OPACITY = 'agy_comp_opacity_v3';
  const STORAGE_COMP_GLOW = 'agy_comp_glow_v3';
  const STORAGE_USER_BUB_BG = 'agy_user_bub_bg_v3';
  const STORAGE_USER_BUB_TEXT = 'agy_user_bub_text_v3';
  const STORAGE_USER_BUB_OPACITY = 'agy_user_bub_opacity_v3';
  const STORAGE_USER_BORDERLESS = 'agy_user_borderless_v3';
  const STORAGE_AI_BUB_BG = 'agy_ai_bub_bg_v3';
  const STORAGE_AI_BUB_OPACITY = 'agy_ai_bub_opacity_v3';
  const STORAGE_AI_BORDERLESS = 'agy_ai_borderless_v3';
  const STORAGE_SAVED_DEFAULT = 'agy_saved_default_v3';

  const BUILTIN_USER_DEFAULT = {
    themeName: 'Crimson Spotlight',
    bubbleName: 'Crimson Spotlight',
    inputStyle: 'double_gold',
    dimming: 69,
    wpEnabled: true,
    customWp: '',
    userAvatar: 'none',
    agentAvatar: 'none',
    glassBlur: 3,
    avatarSize: 32,
    avatarRadius: 50,
    wpPosX: 33,
    wpPosY: 50,
    wpZoom: 100,
    wpBlur: 2,
    wpFitContain: false,
    customPrimary: '#501902',
    customSecondary: '#f7cca1',
    customTint: '#190a00',
    slideshowOn: false,
    slideshowSec: 30,
    slideshowIdx: 0,
    slideshowShuffle: false,
    slideshowRandomStart: true,
    slideshowFolders: [],
    gitEnabled: true,
    gitPinned: false,
    gitRoots: [],
    gitPalette: 'aurora_soft',
    gitCustomColor: '#8fb996',
    gitAuthorOnly: false,
    gitYear: 'recent',
    gitPosition: 'top',
    gitSource: 'hybrid',
    compBg: '',
    compBorder: '',
    compRadius: 16,
    compOpacity: 88,
    compGlow: 40,
    userBubBg: '',
    userBubText: '',
    userBubOpacity: 88,
    userBorderless: false,
    aiBubBg: '',
    aiBubOpacity: 72,
    aiBorderless: true
  };

  function getSavedDefault() {
    try {
      const raw = localStorage.getItem(STORAGE_SAVED_DEFAULT);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return { ...BUILTIN_USER_DEFAULT, ...parsed };
      }
    } catch (e) {}
    return { ...BUILTIN_USER_DEFAULT };
  }

  function hexToRgb(hex) {
    const clean = String(hex || '').replace('#', '').trim();
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return null;
    return [
      parseInt(clean.slice(0, 2), 16),
      parseInt(clean.slice(2, 4), 16),
      parseInt(clean.slice(4, 6), 16)
    ];
  }

  function rgbTupleToHex(tupleStr, fallback = '#0a0a0f') {
    const parts = String(tupleStr || '').split(',').map(v => parseInt(v.trim(), 10));
    if (parts.length !== 3 || parts.some(n => !Number.isFinite(n))) return fallback;
    return '#' + parts.map(n => Math.max(0, Math.min(255, n)).toString(16).padStart(2, '0')).join('');
  }

  // Unlimited IndexedDB storage for folder-based wallpaper slideshows (bypasses 5MB localStorage limit)
  window.__AGY_SLIDES_MEM__ = window.__AGY_SLIDES_MEM__ || null;

  function openSlideDb() {
    return new Promise((resolve, reject) => {
      try {
        const req = indexedDB.open('agy_custom_theme_slides_v1', 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains('slides')) {
            db.createObjectStore('slides', { keyPath: 'id', autoIncrement: true });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
      } catch (e) {
        reject(e);
      }
    });
  }

  async function loadSlidesFromDb() {
    try {
      const db = await openSlideDb();
      const rows = await new Promise((resolve, reject) => {
        const tx = db.transaction('slides', 'readonly');
        const req = tx.objectStore('slides').getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
      if (rows.length > 0) {
        window.__AGY_SLIDES_MEM__ = rows.map(r => r.url).filter(Boolean);
        return window.__AGY_SLIDES_MEM__;
      }
    } catch (e) {}
    // Migrate legacy localStorage slides if any
    try {
      const raw = localStorage.getItem(STORAGE_SLIDESHOW_LIST);
      const parsed = raw ? JSON.parse(raw) : [];
      if (Array.isArray(parsed) && parsed.length > 0) {
        window.__AGY_SLIDES_MEM__ = parsed.filter(u => typeof u === 'string' && u.length > 0);
        await saveSlidesToDb(window.__AGY_SLIDES_MEM__);
        localStorage.removeItem(STORAGE_SLIDESHOW_LIST);
        return window.__AGY_SLIDES_MEM__;
      }
    } catch (e) {}
    window.__AGY_SLIDES_MEM__ = [];
    return [];
  }

  async function saveSlidesToDb(list) {
    window.__AGY_SLIDES_MEM__ = list.slice();
    try {
      const db = await openSlideDb();
      await new Promise((resolve, reject) => {
        const tx = db.transaction('slides', 'readwrite');
        const store = tx.objectStore('slides');
        store.clear();
        list.forEach((url) => store.add({ url }));
        tx.oncomplete = () => resolve(true);
        tx.onerror = () => reject(tx.error);
      });
      return true;
    } catch (e) {
      return false;
    }
  }

  function getSlideshowList() {
    if (Array.isArray(window.__AGY_SLIDES_MEM__)) return window.__AGY_SLIDES_MEM__;
    try {
      const raw = localStorage.getItem(STORAGE_SLIDESHOW_LIST);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter(u => typeof u === 'string' && u.length > 0) : [];
    } catch (e) {
      return [];
    }
  }

  function compressSlideImage(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const rawUrl = String(reader.result || '');
        const img = new Image();
        img.onload = () => {
          try {
            const maxDim = 1920;
            const natW = img.naturalWidth || 1920;
            const natH = img.naturalHeight || 1080;
            const longest = Math.max(natW, natH);
            const scale = longest > maxDim ? maxDim / longest : 1;
            const w = Math.max(1, Math.round(natW * scale));
            const h = Math.max(1, Math.round(natH * scale));
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            if (!ctx) return resolve(rawUrl);
            ctx.drawImage(img, 0, 0, w, h);
            resolve(canvas.toDataURL('image/webp', 0.84));
          } catch (e) {
            resolve(rawUrl);
          }
        };
        img.onerror = () => resolve('');
        img.src = rawUrl;
      };
      reader.onerror = () => resolve('');
      reader.readAsDataURL(file);
    });
  }

  const CHECK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

  const INPUT_STYLES = {
    'sync': {
      label: 'Synced Ornament Frame',
      desc: 'Follows the active theme borders & decorative SVG ornament'
    },
    'double_gold': {
      label: 'Amber Gold Double Border',
      desc: 'Warm metallic double border with corner filigree'
    },
    'glass': {
      label: 'Translucent Crystal Glass',
      desc: 'Lets more of your background artwork shine through'
    },
    'minimal': {
      label: 'Minimal Clean',
      desc: 'Sleek subtle border without top decorative stickers'
    }
  };

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function safeCssUrl(url) {
    return String(url || '').replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/'/g, '%27');
  }

  function parseFiniteInt(val, fallback) {
    if (val === undefined || val === null || val === '') return fallback;
    const n = parseInt(val, 10);
    return Number.isFinite(n) ? n : fallback;
  }

  function getState() {
    const init = window.__AGY_INITIAL_CONFIG__ || {};
    const rawTheme = localStorage.getItem(STORAGE_THEME) || init.themeName || DEFAULT_THEME_KEY;
    const themeName = THEMES[rawTheme] ? rawTheme : DEFAULT_THEME_KEY;
    const rawBubble = localStorage.getItem(STORAGE_BUBBLE) || init.bubbleName || themeName;
    const bubbleName = THEMES[rawBubble] ? rawBubble : themeName;
    const inputStyle = localStorage.getItem(STORAGE_INPUT) || init.inputStyle || 'sync';
    const dimming = parseFiniteInt(localStorage.getItem(STORAGE_DIMMING) ?? init.dimming, 69);
    const wpEnabled = localStorage.getItem(STORAGE_WP_ENABLED) !== null
      ? localStorage.getItem(STORAGE_WP_ENABLED) !== 'false'
      : (init.wpEnabled !== undefined ? init.wpEnabled : true);
    const customWp = localStorage.getItem(STORAGE_CUSTOM_WP) || init.customWp || '';
    const userAvatar = localStorage.getItem(STORAGE_USER_AVATAR) ?? init.userAvatar ?? '';
    const agentAvatar = localStorage.getItem(STORAGE_AGENT_AVATAR) ?? init.agentAvatar ?? '';
    const glassBlur = parseFiniteInt(localStorage.getItem(STORAGE_GLASS_BLUR) ?? init.glassBlur, 3);
    const sideDim = parseFiniteInt(localStorage.getItem(STORAGE_SIDE_DIM) ?? init.sideDim, 0);
    const centerDim = parseFiniteInt(localStorage.getItem(STORAGE_CENTER_DIM) ?? init.centerDim, 0);
    const centerBlur = parseFiniteInt(localStorage.getItem(STORAGE_CENTER_BLUR) ?? init.centerBlur, 0);
    const avatarSize = parseFiniteInt(localStorage.getItem(STORAGE_AVATAR_SIZE) ?? init.avatarSize, 32);
    const avatarRadius = parseFiniteInt(localStorage.getItem(STORAGE_AVATAR_RADIUS) ?? init.avatarRadius, 50);
    const wpPosX = parseFiniteInt(localStorage.getItem(STORAGE_WP_POS_X) ?? init.wpPosX, 50);
    const wpPosY = parseFiniteInt(localStorage.getItem(STORAGE_WP_POS_Y) ?? init.wpPosY, 50);
    const wpZoom = parseFiniteInt(localStorage.getItem(STORAGE_WP_ZOOM) ?? init.wpZoom, 100);
    const wpBlur = parseFiniteInt(localStorage.getItem(STORAGE_WP_BLUR) ?? init.wpBlur, 0);
    const wpFitContain = localStorage.getItem(STORAGE_WP_FIT_CONTAIN) !== null
      ? localStorage.getItem(STORAGE_WP_FIT_CONTAIN) === 'true'
      : Boolean(init.wpFitContain);
    const customPrimary = localStorage.getItem(STORAGE_CUSTOM_PRIMARY) || init.customPrimary || '';
    const customSecondary = localStorage.getItem(STORAGE_CUSTOM_SECONDARY) || init.customSecondary || '';
    const customTint = localStorage.getItem(STORAGE_CUSTOM_TINT) || init.customTint || '';
    const slideshowOn = localStorage.getItem(STORAGE_SLIDESHOW_ON) === 'true';
    const slideshowSec = parseFiniteInt(localStorage.getItem(STORAGE_SLIDESHOW_SEC), 30);
    const slideshowIdx = parseFiniteInt(localStorage.getItem(STORAGE_SLIDESHOW_IDX), 0);
    const slideshowShuffle = localStorage.getItem(STORAGE_SLIDESHOW_SHUFFLE) !== null
      ? localStorage.getItem(STORAGE_SLIDESHOW_SHUFFLE) === 'true'
      : Boolean(init.slideshowShuffle);
    const slideshowRandomStart = localStorage.getItem(STORAGE_SLIDESHOW_RANDOM_START) !== null
      ? localStorage.getItem(STORAGE_SLIDESHOW_RANDOM_START) !== 'false'
      : (init.slideshowRandomStart !== undefined ? Boolean(init.slideshowRandomStart) : true);
    const legacyFolder = localStorage.getItem(STORAGE_SLIDESHOW_FOLDER) || init.slideshowFolder || '';
    let parsedFolders = null;
    try {
      const rawFolders = localStorage.getItem(STORAGE_SLIDESHOW_FOLDERS);
      if (rawFolders !== null) {
        const arr = JSON.parse(rawFolders);
        if (Array.isArray(arr)) parsedFolders = arr;
      }
    } catch (e) {}
    const slideshowFolders = parsedFolders !== null
      ? normalizeFoldersList(parsedFolders, '')
      : normalizeFoldersList(init.slideshowFolders, legacyFolder);
    const slideshowFolder = slideshowFolders[0] || '';
    const slideshowFx = localStorage.getItem(STORAGE_SLIDESHOW_FX) !== null
      ? localStorage.getItem(STORAGE_SLIDESHOW_FX) !== 'false'
      : (init.slideshowFx !== undefined ? Boolean(init.slideshowFx) : true);
    const asciiMode = localStorage.getItem(STORAGE_ASCII_MODE) || init.asciiMode || 'off';
    const asciiDensity = localStorage.getItem(STORAGE_ASCII_DENSITY) || init.asciiDensity || 'ultra';
    const asciiDetail = parseFiniteInt(localStorage.getItem(STORAGE_ASCII_DETAIL) ?? init.asciiDetail, 90);
    const asciiClarity = parseFiniteInt(localStorage.getItem(STORAGE_ASCII_CLARITY) ?? init.asciiClarity, 18);
    const asciiBoost = parseFiniteInt(localStorage.getItem(STORAGE_ASCII_BOOST) ?? init.asciiBoost, 125);
    const asciiColor = localStorage.getItem(STORAGE_ASCII_COLOR) || init.asciiColor || 'true';
    const sceneId = localStorage.getItem(STORAGE_SCENE_ID) || init.sceneId || 'none';
    const scenePaused = localStorage.getItem(STORAGE_SCENE_PAUSED) === 'true';
    const gitEnabled = localStorage.getItem(STORAGE_GIT_ENABLED) !== null
      ? localStorage.getItem(STORAGE_GIT_ENABLED) !== 'false'
      : (init.gitEnabled !== undefined ? Boolean(init.gitEnabled) : true);
    const gitPinned = localStorage.getItem(STORAGE_GIT_PINNED) !== null
      ? localStorage.getItem(STORAGE_GIT_PINNED) === 'true'
      : Boolean(init.gitPinned);
    let parsedGitRoots = null;
    try {
      const rawGr = localStorage.getItem(STORAGE_GIT_ROOTS);
      if (rawGr !== null) {
        const arr = JSON.parse(rawGr);
        if (Array.isArray(arr)) parsedGitRoots = arr;
      }
    } catch (e) {}
    const gitRoots = parsedGitRoots !== null
      ? normalizeFoldersList(parsedGitRoots, '')
      : normalizeFoldersList(init.gitRoots, '');
    const gitPalette = localStorage.getItem(STORAGE_GIT_PALETTE) || init.gitPalette || 'aurora_soft';
    const gitCustomColor = localStorage.getItem(STORAGE_GIT_CUSTOM_COLOR) || init.gitCustomColor || '#8fb996';
    const gitAuthorOnly = localStorage.getItem(STORAGE_GIT_AUTHOR_ONLY) !== null
      ? localStorage.getItem(STORAGE_GIT_AUTHOR_ONLY) === 'true'
      : Boolean(init.gitAuthorOnly);
    const gitYear = localStorage.getItem(STORAGE_GIT_YEAR) || init.gitYear || 'recent';
    const gitPosition = localStorage.getItem(STORAGE_GIT_POSITION) || init.gitPosition || 'top';
    const gitSource = localStorage.getItem(STORAGE_GIT_SOURCE) || init.gitSource || 'hybrid';
    const compBg = localStorage.getItem(STORAGE_COMP_BG) || init.compBg || '';
    const compBorder = localStorage.getItem(STORAGE_COMP_BORDER) || init.compBorder || '';
    const compRadius = parseFiniteInt(localStorage.getItem(STORAGE_COMP_RADIUS) ?? init.compRadius, 16);
    const compOpacity = parseFiniteInt(localStorage.getItem(STORAGE_COMP_OPACITY) ?? init.compOpacity, 88);
    const compGlow = parseFiniteInt(localStorage.getItem(STORAGE_COMP_GLOW) ?? init.compGlow, 40);
    const userBubBg = localStorage.getItem(STORAGE_USER_BUB_BG) || init.userBubBg || '';
    const userBubText = localStorage.getItem(STORAGE_USER_BUB_TEXT) || init.userBubText || '';
    const userBubOpacity = parseFiniteInt(localStorage.getItem(STORAGE_USER_BUB_OPACITY) ?? init.userBubOpacity, 88);
    const userBorderless = localStorage.getItem(STORAGE_USER_BORDERLESS) === 'true';
    const aiBubBg = localStorage.getItem(STORAGE_AI_BUB_BG) || init.aiBubBg || '';
    const aiBubOpacity = parseFiniteInt(localStorage.getItem(STORAGE_AI_BUB_OPACITY) ?? init.aiBubOpacity, 72);
    const aiBorderless = localStorage.getItem(STORAGE_AI_BORDERLESS) !== null
      ? localStorage.getItem(STORAGE_AI_BORDERLESS) === 'true'
      : (init.aiBorderless !== undefined ? Boolean(init.aiBorderless) : true);
    return {
      themeName, bubbleName, inputStyle, dimming, wpEnabled, customWp,
      userAvatar, agentAvatar, glassBlur, sideDim, centerDim, centerBlur, avatarSize, avatarRadius,
      wpPosX, wpPosY, wpZoom, wpBlur, wpFitContain, customPrimary, customSecondary, customTint,
      slideshowOn, slideshowSec, slideshowIdx, slideshowShuffle, slideshowRandomStart, slideshowFolder, slideshowFolders, slideshowFx,
      asciiMode, asciiDensity, asciiDetail, asciiClarity, asciiBoost, asciiColor, sceneId, scenePaused,
      gitEnabled, gitPinned, gitRoots, gitPalette, gitCustomColor, gitAuthorOnly, gitYear, gitPosition, gitSource,
      compBg, compBorder, compRadius, compOpacity, compGlow,
      userBubBg, userBubText, userBubOpacity, userBorderless, aiBubBg, aiBubOpacity, aiBorderless
    };
  }

  // Pre-bake blurred wallpaper once offscreen (zero live CSS blur -> 60fps scrolling)
  function getPrebakedWallpaper(wpUrl, blurPx, onReady) {
    if (!wpUrl || !blurPx || blurPx <= 0) return wpUrl;
    window.__AGY_WP_BLUR_CACHE__ = window.__AGY_WP_BLUR_CACHE__ || {};
    const key = `${wpUrl.slice(0, 64)}|${wpUrl.length}|${blurPx}`;
    if (window.__AGY_WP_BLUR_CACHE__[key]) return window.__AGY_WP_BLUR_CACHE__[key];
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const maxW = 1600;
        const natW = img.naturalWidth || 1600;
        const natH = img.naturalHeight || 900;
        const s = natW > maxW ? maxW / natW : 1;
        const w = Math.max(1, Math.round(natW * s));
        const h = Math.max(1, Math.round(natH * s));
        const c = document.createElement('canvas');
        c.width = w;
        c.height = h;
        const ctx = c.getContext('2d');
        if (!ctx) return;
        ctx.filter = `blur(${Math.min(18, blurPx)}px)`;
        const pad = Math.min(36, blurPx * 2);
        ctx.drawImage(img, -pad, -pad, w + pad * 2, h + pad * 2);
        const out = c.toDataURL('image/webp', 0.86);
        window.__AGY_WP_BLUR_CACHE__[key] = out;
        if (onReady) onReady(out);
      } catch (e) {}
    };
    img.src = wpUrl;
    return wpUrl;
  }

  function syncSlideshowTimer(st) {
    if (window.__AGY_SLIDESHOW_TIMER__) {
      clearInterval(window.__AGY_SLIDESHOW_TIMER__);
      window.__AGY_SLIDESHOW_TIMER__ = 0;
    }
    if (window.__AGY_GIT_SYNC_TIMER__) {
      clearInterval(window.__AGY_GIT_SYNC_TIMER__);
      window.__AGY_GIT_SYNC_TIMER__ = 0;
    }
    const folderFiles = window.__AGY_FOLDER_FILES__ || [];
    const memList = getSlideshowList();
    const total = folderFiles.length > 0 ? folderFiles.length : memList.length;
    if (!st.slideshowOn || total < 2) return;
    const ms = Math.max(3, st.slideshowSec || 30) * 1000;
    window.__AGY_SLIDESHOW_TIMER__ = setInterval(() => {
      const fList = window.__AGY_FOLDER_FILES__ || [];
      const curSt = getState();
      if (fList.length >= 2) {
        let nextIdx = (curSt.slideshowIdx + 1) % fList.length;
        if (curSt.slideshowShuffle) {
          let pick = nextIdx;
          for (let t = 0; t < 5 && pick === curSt.slideshowIdx; t++) pick = Math.floor(Math.random() * fList.length);
          nextIdx = pick;
        }
        showFolderSlideAt(nextIdx);
        return;
      }
      const curList = getSlideshowList();
      if (curList.length < 2) return;
      let nextIdx = (curSt.slideshowIdx + 1) % curList.length;
      if (curSt.slideshowShuffle) {
        let pick = nextIdx;
        for (let tries = 0; tries < 5 && pick === curSt.slideshowIdx; tries++) {
          pick = Math.floor(Math.random() * curList.length);
        }
        nextIdx = pick;
      }
      applyTheme({ slideshowIdx: nextIdx, customWp: curList[nextIdx] });
    }, ms);
  }

  // Downscale custom wallpaper uploads to max 2560px WebP so localStorage (5MB limit) & theme_config.json stay fast
  function compressWallpaperFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const rawUrl = String(reader.result || '');
      const img = new Image();
      img.onload = () => {
        try {
          const maxDim = 2560;
          const natW = img.naturalWidth || 1920;
          const natH = img.naturalHeight || 1080;
          const longest = Math.max(natW, natH);
          const scale = longest > maxDim ? maxDim / longest : 1;
          const w = Math.max(1, Math.round(natW * scale));
          const h = Math.max(1, Math.round(natH * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            callback(rawUrl);
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          const out = canvas.toDataURL('image/webp', 0.86);
          if (out && out.startsWith('data:image/webp') && (scale < 1 || out.length < rawUrl.length)) {
            callback(out);
          } else {
            callback(rawUrl);
          }
        } catch (e) {
          callback(rawUrl);
        }
      };
      img.onerror = () => callback(rawUrl);
      img.src = rawUrl;
    };
    reader.readAsDataURL(file);
  }

  // Downscale user/agent avatar uploads to 192x192 WebP once so theme_config.json stays tiny
  function compressAvatarFile(file, callback) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        try {
          const size = 192;
          const canvas = document.createElement('canvas');
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext('2d');
          const natW = img.naturalWidth || size;
          const natH = img.naturalHeight || size;
          const side = Math.min(natW, natH);
          const sx = Math.max(0, Math.floor((natW - side) / 2));
          const sy = Math.max(0, Math.floor((natH - side) / 2));
          ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
          const out = canvas.toDataURL('image/webp', 0.88);
          callback(out && out.startsWith('data:image/webp') ? out : canvas.toDataURL('image/png'));
        } catch (e) {
          callback(String(reader.result || ''));
        }
      };
      img.onerror = () => callback(String(reader.result || ''));
      img.src = String(reader.result || '');
    };
    reader.readAsDataURL(file);
  }

  // Pre-bake 1:1 framed glass blur for any CSS variable (Side L-glass or Center chat pane)
  function syncPrebakedGlass(wpUrl, overlayRgb, overlayAlpha, tintBg, blurStr, cssVarName = '--agy-l-glass-bg', stateKey = '__AGY_LAST_GLASS__') {
    const shell = document.querySelector('.agy-shell');
    const pxMatch = String(blurStr !== undefined ? blurStr : '3px').match(/(\d+(?:\.\d+)?)/);
    const rawBlur = pxMatch ? parseFloat(pxMatch[1]) : 3;
    const scaledBlur = Math.max(0, Math.min(16, Math.round(rawBlur * 0.75)));
    if (!wpUrl || scaledBlur <= 0) {
      window[stateKey] = null;
      if (shell) shell.style.removeProperty(cssVarName);
      return;
    }
    const key = `v2|${wpUrl.slice(0, 64)}|${wpUrl.length}|${overlayRgb}|${overlayAlpha.toFixed(3)}|${tintBg}|${scaledBlur}`;
    window.__AGY_BLUR_CACHE__ = window.__AGY_BLUR_CACHE__ || {};
    const cached = window.__AGY_BLUR_CACHE__[key];
    if (cached) {
      window[stateKey] = { key, url: cached };
      if (shell) shell.style.setProperty(cssVarName, 'url("' + cached + '")');
      return;
    }
    window[stateKey] = { key, url: null };
    const img = new Image();
    img.onload = () => {
      try {
        const w = 800;
        const h = Math.max(180, Math.round((img.naturalHeight || 1440) * (w / (img.naturalWidth || 2560))));
        const pad = Math.min(32, scaledBlur * 2);
        const srcC = document.createElement('canvas');
        srcC.width = w + pad * 2;
        srcC.height = h + pad * 2;
        const sctx = srcC.getContext('2d');
        if (!sctx) return;
        sctx.drawImage(img, 0, 0, srcC.width, srcC.height);
        sctx.drawImage(img, pad, pad, w, h);

        const blurC = document.createElement('canvas');
        blurC.width = srcC.width;
        blurC.height = srcC.height;
        const bctx = blurC.getContext('2d');
        if (!bctx) return;
        bctx.filter = `blur(${scaledBlur}px)`;
        bctx.drawImage(srcC, 0, 0);

        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(blurC, pad, pad, w, h, 0, 0, w, h);
        ctx.fillStyle = `rgba(${overlayRgb}, ${overlayAlpha})`;
        ctx.fillRect(0, 0, w, h);
        if (tintBg) {
          ctx.fillStyle = tintBg;
          ctx.fillRect(0, 0, w, h);
        }
        const baked = canvas.toDataURL('image/webp', 0.85);
        window.__AGY_BLUR_CACHE__[key] = baked;
        if (window[stateKey] && window[stateKey].key === key) {
          window[stateKey].url = baked;
          const curShell = document.querySelector('.agy-shell');
          if (curShell) curShell.style.setProperty(cssVarName, 'url("' + baked + '")');
        }
      } catch (e) {}
    };
    img.src = wpUrl;
  }

  function applyTheme(overrides = {}) {
    const st = { ...getState(), ...overrides };
    try {
      localStorage.setItem(STORAGE_THEME, st.themeName);
      localStorage.setItem(STORAGE_BUBBLE, st.bubbleName);
      localStorage.setItem(STORAGE_INPUT, st.inputStyle);
      localStorage.setItem(STORAGE_DIMMING, String(st.dimming));
      localStorage.setItem(STORAGE_WP_ENABLED, String(st.wpEnabled));
      if (overrides.customWp !== undefined) {
        localStorage.setItem(STORAGE_CUSTOM_WP, overrides.customWp);
      }
      if (overrides.userAvatar !== undefined) {
        localStorage.setItem(STORAGE_USER_AVATAR, overrides.userAvatar);
      }
      if (overrides.agentAvatar !== undefined) {
        localStorage.setItem(STORAGE_AGENT_AVATAR, overrides.agentAvatar);
      }
      if (overrides.glassBlur !== undefined) {
        localStorage.setItem(STORAGE_GLASS_BLUR, String(overrides.glassBlur));
      }
      if (overrides.sideDim !== undefined) {
        localStorage.setItem(STORAGE_SIDE_DIM, String(overrides.sideDim));
      }
      if (overrides.centerDim !== undefined) {
        localStorage.setItem(STORAGE_CENTER_DIM, String(overrides.centerDim));
      }
      if (overrides.centerBlur !== undefined) {
        localStorage.setItem(STORAGE_CENTER_BLUR, String(overrides.centerBlur));
      }
      if (overrides.avatarSize !== undefined) {
        localStorage.setItem(STORAGE_AVATAR_SIZE, String(overrides.avatarSize));
      }
      if (overrides.avatarRadius !== undefined) {
        localStorage.setItem(STORAGE_AVATAR_RADIUS, String(overrides.avatarRadius));
      }
      if (overrides.wpPosX !== undefined) localStorage.setItem(STORAGE_WP_POS_X, String(overrides.wpPosX));
      if (overrides.wpPosY !== undefined) localStorage.setItem(STORAGE_WP_POS_Y, String(overrides.wpPosY));
      if (overrides.wpZoom !== undefined) localStorage.setItem(STORAGE_WP_ZOOM, String(overrides.wpZoom));
      if (overrides.wpBlur !== undefined) localStorage.setItem(STORAGE_WP_BLUR, String(overrides.wpBlur));
      if (overrides.wpFitContain !== undefined) localStorage.setItem(STORAGE_WP_FIT_CONTAIN, String(overrides.wpFitContain));
      if (overrides.customPrimary !== undefined) localStorage.setItem(STORAGE_CUSTOM_PRIMARY, overrides.customPrimary);
      if (overrides.customSecondary !== undefined) localStorage.setItem(STORAGE_CUSTOM_SECONDARY, overrides.customSecondary);
      if (overrides.customTint !== undefined) localStorage.setItem(STORAGE_CUSTOM_TINT, overrides.customTint);
      if (overrides.slideshowOn !== undefined) localStorage.setItem(STORAGE_SLIDESHOW_ON, String(overrides.slideshowOn));
      if (overrides.slideshowSec !== undefined) localStorage.setItem(STORAGE_SLIDESHOW_SEC, String(overrides.slideshowSec));
      if (overrides.slideshowIdx !== undefined) localStorage.setItem(STORAGE_SLIDESHOW_IDX, String(overrides.slideshowIdx));
      if (overrides.slideshowShuffle !== undefined) localStorage.setItem(STORAGE_SLIDESHOW_SHUFFLE, String(overrides.slideshowShuffle));
      if (overrides.slideshowRandomStart !== undefined) localStorage.setItem(STORAGE_SLIDESHOW_RANDOM_START, String(overrides.slideshowRandomStart));
      if (overrides.slideshowFolders !== undefined) {
        const normF = normalizeFoldersList(overrides.slideshowFolders, '');
        localStorage.setItem(STORAGE_SLIDESHOW_FOLDERS, JSON.stringify(normF));
        localStorage.setItem(STORAGE_SLIDESHOW_FOLDER, normF[0] || '');
      } else if (overrides.slideshowFolder !== undefined) {
        const normF = normalizeFoldersList([], overrides.slideshowFolder);
        localStorage.setItem(STORAGE_SLIDESHOW_FOLDERS, JSON.stringify(normF));
        localStorage.setItem(STORAGE_SLIDESHOW_FOLDER, normF[0] || '');
      }
      if (overrides.slideshowFx !== undefined) localStorage.setItem(STORAGE_SLIDESHOW_FX, String(overrides.slideshowFx));
      if (overrides.asciiMode !== undefined) localStorage.setItem(STORAGE_ASCII_MODE, overrides.asciiMode);
      if (overrides.asciiDensity !== undefined) localStorage.setItem(STORAGE_ASCII_DENSITY, overrides.asciiDensity);
      if (overrides.asciiDetail !== undefined) localStorage.setItem(STORAGE_ASCII_DETAIL, String(overrides.asciiDetail));
      if (overrides.asciiClarity !== undefined) localStorage.setItem(STORAGE_ASCII_CLARITY, String(overrides.asciiClarity));
      if (overrides.asciiBoost !== undefined) localStorage.setItem(STORAGE_ASCII_BOOST, String(overrides.asciiBoost));
      if (overrides.asciiColor !== undefined) localStorage.setItem(STORAGE_ASCII_COLOR, overrides.asciiColor);
      if (overrides.sceneId !== undefined) localStorage.setItem(STORAGE_SCENE_ID, overrides.sceneId);
      if (overrides.scenePaused !== undefined) localStorage.setItem(STORAGE_SCENE_PAUSED, String(overrides.scenePaused));
      if (overrides.gitEnabled !== undefined) localStorage.setItem(STORAGE_GIT_ENABLED, String(overrides.gitEnabled));
      if (overrides.gitPinned !== undefined) localStorage.setItem(STORAGE_GIT_PINNED, String(overrides.gitPinned));
      if (overrides.gitRoots !== undefined) localStorage.setItem(STORAGE_GIT_ROOTS, JSON.stringify(normalizeFoldersList(overrides.gitRoots, '')));
      if (overrides.gitPalette !== undefined) localStorage.setItem(STORAGE_GIT_PALETTE, overrides.gitPalette);
      if (overrides.gitCustomColor !== undefined) localStorage.setItem(STORAGE_GIT_CUSTOM_COLOR, overrides.gitCustomColor);
      if (overrides.gitAuthorOnly !== undefined) localStorage.setItem(STORAGE_GIT_AUTHOR_ONLY, String(overrides.gitAuthorOnly));
      if (overrides.gitYear !== undefined) localStorage.setItem(STORAGE_GIT_YEAR, String(overrides.gitYear));
      if (overrides.gitPosition !== undefined) localStorage.setItem(STORAGE_GIT_POSITION, String(overrides.gitPosition));
      if (overrides.gitSource !== undefined) localStorage.setItem(STORAGE_GIT_SOURCE, String(overrides.gitSource));
      if (overrides.compBg !== undefined) localStorage.setItem(STORAGE_COMP_BG, overrides.compBg);
      if (overrides.compBorder !== undefined) localStorage.setItem(STORAGE_COMP_BORDER, overrides.compBorder);
      if (overrides.compRadius !== undefined) localStorage.setItem(STORAGE_COMP_RADIUS, String(overrides.compRadius));
      if (overrides.compOpacity !== undefined) localStorage.setItem(STORAGE_COMP_OPACITY, String(overrides.compOpacity));
      if (overrides.compGlow !== undefined) localStorage.setItem(STORAGE_COMP_GLOW, String(overrides.compGlow));
      if (overrides.userBubBg !== undefined) localStorage.setItem(STORAGE_USER_BUB_BG, overrides.userBubBg);
      if (overrides.userBubText !== undefined) localStorage.setItem(STORAGE_USER_BUB_TEXT, overrides.userBubText);
      if (overrides.userBubOpacity !== undefined) localStorage.setItem(STORAGE_USER_BUB_OPACITY, String(overrides.userBubOpacity));
      if (overrides.userBorderless !== undefined) localStorage.setItem(STORAGE_USER_BORDERLESS, String(overrides.userBorderless));
      if (overrides.aiBubBg !== undefined) localStorage.setItem(STORAGE_AI_BUB_BG, overrides.aiBubBg);
      if (overrides.aiBubOpacity !== undefined) localStorage.setItem(STORAGE_AI_BUB_OPACITY, String(overrides.aiBubOpacity));
      if (overrides.aiBorderless !== undefined) localStorage.setItem(STORAGE_AI_BORDERLESS, String(overrides.aiBorderless));
    } catch (e) {}

    if (window.agySaveThemeConfig) {
      try {
        window.agySaveThemeConfig(JSON.stringify(st));
      } catch (e) {}
    }

    const baseMain = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY];
    const baseBubble = THEMES[st.bubbleName] || baseMain;
    const mainTheme = { ...baseMain };
    const bubbleTheme = { ...baseBubble };

    // Apply user custom colors if selected
    const pRgb = hexToRgb(st.customPrimary);
    const sRgb = hexToRgb(st.customSecondary);
    const tRgb = hexToRgb(st.customTint);
    if (pRgb) {
      const pStr = `${pRgb[0]}, ${pRgb[1]}, ${pRgb[2]}`;
      mainTheme.primary = st.customPrimary;
      bubbleTheme.primary = st.customPrimary;
      mainTheme.glow = `rgba(${pStr}, 0.28)`;
      bubbleTheme.glow = `rgba(${pStr}, 0.28)`;
      mainTheme.borderColor = `rgba(${pStr}, 0.38)`;
      bubbleTheme.borderColor = `rgba(${pStr}, 0.38)`;
      mainTheme.sidebarHoverBg = `rgba(${pStr}, 0.16)`;
      mainTheme.aiCardBorder = `rgba(${pStr}, 0.22)`;
      mainTheme.headerBorder = `rgba(${pStr}, 0.16)`;
      const secHex = sRgb ? `${sRgb[0]}, ${sRgb[1]}, ${sRgb[2]}` : pStr;
      mainTheme.frameBg = `linear-gradient(135deg, rgba(${pStr}, 0.80) 0%, rgba(${secHex}, 0.58) 100%)`;
      bubbleTheme.frameBg = mainTheme.frameBg;
    }
    if (sRgb) {
      const sStr = `${sRgb[0]}, ${sRgb[1]}, ${sRgb[2]}`;
      mainTheme.secondary = st.customSecondary;
      bubbleTheme.secondary = st.customSecondary;
      mainTheme.secondaryGlow = `rgba(${sStr}, 0.22)`;
      mainTheme.innerBorder = `1px solid rgba(${sStr}, 0.22)`;
      bubbleTheme.innerBorder = mainTheme.innerBorder;
    }
    if (tRgb) {
      const tStr = `${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}`;
      mainTheme.overlayRgb = tStr;
      mainTheme.sidebarBg = `rgba(${tStr}, 0.32)`;
      mainTheme.headerBg = `rgba(${tStr}, 0.30)`;
      mainTheme.aiCardBg = `rgba(${tStr}, 0.74)`;
      mainTheme.modalBg = `rgba(${tStr}, 0.96)`;
      mainTheme.cardBg = `rgba(${tStr}, 0.84)`;
      mainTheme.inputGlassBg = `rgba(${tStr}, 0.58)`;
      mainTheme.inputCardBg = `linear-gradient(145deg, rgba(${tStr}, 0.86) 0%, rgba(${tStr}, 0.94) 100%)`;
      bubbleTheme.bg = `linear-gradient(145deg, rgba(${tStr}, 0.86) 0%, rgba(${tStr}, 0.94) 100%)`;
    }

    // Apply custom User Bubble & AI Card overrides
    const ubRgb = hexToRgb(st.userBubBg) || tRgb || hexToRgb(rgbTupleToHex(mainTheme.overlayRgb, '#190a00'));
    const uAlpha = Math.max(0, Math.min(1, st.userBubOpacity / 100)).toFixed(2);
    if (ubRgb && (st.userBubBg || st.userBubOpacity !== 88)) {
      bubbleTheme.bg = `rgba(${ubRgb[0]}, ${ubRgb[1]}, ${ubRgb[2]}, ${uAlpha})`;
    }
    if (st.userBubText) {
      bubbleTheme.textColor = st.userBubText;
    }
    const aiRgb = hexToRgb(st.aiBubBg) || tRgb || hexToRgb(rgbTupleToHex(mainTheme.overlayRgb, '#0a080c'));
    if (aiRgb && (st.aiBubBg || st.aiBubOpacity !== 72)) {
      const aAlpha = Math.max(0, Math.min(0.95, st.aiBubOpacity / 100)).toFixed(2);
      mainTheme.aiCardBg = `rgba(${aiRgb[0]}, ${aiRgb[1]}, ${aiRgb[2]}, ${aAlpha})`;
    }

    // Lightweight Plugin Iframe Theme Bridge (Solid dark tint - OOPIF iframes cannot composite transparent over host)
    if (!document.querySelector('.agy-shell')) {
      const pStyleRoot = document.head || document.documentElement;
      if (!pStyleRoot) return;
      let pEl = document.getElementById('antigravity-plugin-theme-active');
      if (!pEl) {
        pEl = document.createElement('style');
        pEl.id = 'antigravity-plugin-theme-active';
        pStyleRoot.appendChild(pEl);
      }
      const pOverlay = mainTheme.overlayRgb || '16, 10, 8';
      pEl.textContent = `
        :root {
          --agy-theme-primary: ${mainTheme.primary};
          --agy-theme-secondary: ${mainTheme.secondary || mainTheme.primary};
          --gc-bg: rgb(${pOverlay});
          --gc-accent: ${mainTheme.primary};
          --accent: ${mainTheme.primary};
        }
        html, body {
          background-color: rgb(${pOverlay}) !important;
          color: #f4f4f5 !important;
        }
        #root, #app, main {
          background-color: rgb(${pOverlay}) !important;
        }
        ::-webkit-scrollbar-thumb {
          background: ${mainTheme.borderColor} !important;
        }
      `;
      return;
    }

    const rawWpUrl = window.__AGY_RUNTIME_WP__ || st.customWp || mainTheme.wallpaper || '';
    const isSceneActive = Boolean(st.wpEnabled && st.sceneId && st.sceneId !== 'none');
    const asciiWpUrl = (!isSceneActive && st.asciiMode && st.asciiMode !== 'off')
      ? getPrebakedAsciiWallpaper(rawWpUrl, st.asciiMode, st.asciiDetail, st.asciiClarity, st.asciiBoost, st.asciiColor, mainTheme.primary, mainTheme.secondary || mainTheme.primary, () => applyTheme())
      : rawWpUrl;
    const wpUrl = isSceneActive
      ? ''
      : (st.wpBlur > 0
        ? getPrebakedWallpaper(asciiWpUrl, st.wpBlur, () => applyTheme())
        : asciiWpUrl);
    syncDarkSceneEngine(st, mainTheme);
    syncSlideshowTimer(st);
    syncTopBarWpPlayIcon();
    syncTopBarGitPill(st, mainTheme);
    if (window.__AGY_GIT_OPEN__ || st.gitPinned) {
      renderGitHeatmapBar(st, mainTheme);
    } else {
      const existingBar = document.getElementById('agy-git-heatmap-bar');
      if (existingBar) existingBar.remove();
    }

    const oldLegacy = document.getElementById('antigravity-ho-ly-chibi-theme');
    if (oldLegacy) oldLegacy.remove();

    const styleRoot = document.head || document.documentElement;
    if (!styleRoot) return;
    let styleEl = document.getElementById('antigravity-custom-theme-active');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'antigravity-custom-theme-active';
      styleRoot.appendChild(styleEl);
    }

    const overlayAlpha = mainTheme.clearBackdrop
      ? Math.min(0.92, Math.max(0.0, ((st.dimming - 10) / 82) * 0.85))
      : Math.min(0.92, Math.max(0.12, (st.dimming / 100) * 0.78));
    const overlayRgb = mainTheme.overlayRgb || '10, 7, 6';
    const shiftX = ((st.wpPosX - 50) * 0.8).toFixed(1);
    const shiftY = ((st.wpPosY - 50) * 0.8).toFixed(1);
    const bgPosition = st.wpFitContain ? 'center center' : `calc(50% + ${shiftX}vw) calc(50% + ${shiftY}vh)`;
    const bgSize = st.wpFitContain ? 'contain' : (st.wpZoom > 100 ? `${st.wpZoom}% auto` : 'cover');
    const secondaryGlowStop = mainTheme.secondaryGlow
      ? `, radial-gradient(circle at 22% 72%, ${mainTheme.secondaryGlow} 0%, transparent 55%)`
      : '';

    let bgLayers = '';
    if (isSceneActive) {
      bgLayers = 'none';
    } else if (wpUrl) {
      bgLayers = mainTheme.clearBackdrop
        ? `linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%), url("${wpUrl}")`
        : `radial-gradient(circle at 75% 40%, ${mainTheme.glow} 0%, transparent 65%)${secondaryGlowStop}, linear-gradient(180deg, rgba(${overlayRgb}, ${overlayAlpha * 0.85}) 0%, rgba(${overlayRgb}, ${overlayAlpha}) 100%), url("${wpUrl}")`;
    } else {
      bgLayers = mainTheme.pureBg || `radial-gradient(circle at 75% 30%, ${mainTheme.glow} 0%, transparent 60%), linear-gradient(160deg, rgba(${overlayRgb}, 0.96) 0%, #070910 100%)`;
    }

    const wpCss = st.wpEnabled ? `
      .agy-shell {
        background-color: rgb(${overlayRgb}) !important;
        background-image: ${bgLayers} !important;
        background-size: ${bgSize} !important;
        background-position: ${bgPosition} !important;
        background-repeat: no-repeat !important;
        image-rendering: auto !important;
      }
      /* Keep transparent scrollers on GPU composited-scrolling layers */
      .agy-shell .overflow-y-auto {
        will-change: scroll-position;
      }
      .agy-sheet,
      .agy-inset-shell,
      .browser-hole-opaque,
      [data-main-content-body="true"],
      [data-side-panel-body="true"],
      [class*="agy-inset-shell"],
      [class*="--shell-canvas"],
      .agy-shell div.absolute.bottom-0.pointer-events-none,
      .agy-shell [class*="z-50"] .pointer-events-none.right-full,
      .agy-shell .bg-background:not(.settings-modal-container):not(.settings-modal-container *):not(#agy-custom-theme-modal-backdrop *) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      /* Browser split-pane hole cutout: keep wallpaper & L-glass visible outside [data-browser-hole] without covering live BrowserView */
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"]::after {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 0;
        pointer-events: none;
        background-image: ${bgLayers};
        background-size: ${bgSize};
        background-position: ${bgPosition};
        background-repeat: no-repeat;
        clip-path: var(--agy-hole-clip, none);
        will-change: transform;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] > :not([data-has-browser-hole="true"]):not([data-browser-hole]:not([data-browser-hole="false"])):not(.settings-modal-container),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] .browser-hole-opaque:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-pane-id]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-tiling-pane]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-main-content-header]:not([data-has-browser-hole="true"]),
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-side-panel-strip]:not([data-has-browser-hole="true"]) {
        background: transparent !important;
        background-color: transparent !important;
        background-image: none !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] :is([data-main-content-body], [data-side-panel-body]):not([data-has-browser-hole="true"]) {
        box-shadow: none !important;
      }
      body[data-has-browser-hole="true"] .agy-shell[data-agy-hole-active="1"] [data-split-sash] {
        background: ${mainTheme.borderColor || 'rgba(56, 189, 248, 0.14)'} !important;
        background-image: none !important;
      }
    ` : `
      .agy-shell {
        background: #111113 !important;
      }
    `;

    const defaultCornerSvg = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Cpath d='M2 20 L2 6 Q2 2 6 2 L20 2' stroke='%23fbbf24' stroke-width='1.5' fill='none' opacity='0.65'/%3E%3Ccircle cx='6' cy='6' r='2' fill='%23fbbf24' opacity='0.75'/%3E%3C/svg%3E";
    const cornerFiligreeUrl = bubbleTheme.cornerSvg || defaultCornerSvg;

    const bubbleStickerCss = bubbleTheme.sticker ? (bubbleTheme.isOrnament ? `
      .group\\/user-input-step {
        padding-top: 18px !important;
      }
      .agy-user-bubble-frame::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: ${bubbleTheme.stickerRight}px;
        width: ${bubbleTheme.stickerW}px;
        height: ${bubbleTheme.stickerH}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 25;
        pointer-events: none;
        transition: transform 0.2s ease;
      }
    ` : `
      .group\\/user-input-step {
        padding-top: ${Math.max(36, Math.abs(bubbleTheme.stickerTop) + 8)}px !important;
      }
      .agy-user-bubble-frame::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: ${bubbleTheme.stickerRight}px;
        width: ${bubbleTheme.stickerW}px;
        height: ${bubbleTheme.stickerH}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: bottom center;
        background-repeat: no-repeat;
        z-index: 25;
        pointer-events: none;
        transition: transform 0.2s ease;
      }
    `) : `
      .agy-user-bubble-frame::before { display: none !important; }
    `;

    const showInputSticker = st.inputStyle !== 'minimal' && bubbleTheme.sticker;
    const inputStickerCss = showInputSticker ? (bubbleTheme.isOrnament ? `
      .surface-composer {
        margin-top: 16px !important;
        overflow: visible !important;
      }
      .surface-composer::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop}px;
        right: 16px;
        width: ${bubbleTheme.stickerW + 8}px;
        height: ${bubbleTheme.stickerH + 2}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: center;
        background-repeat: no-repeat;
        z-index: 30;
        pointer-events: none;
      }
      .surface-composer::after {
        content: "";
        position: absolute;
        bottom: 3px;
        left: 4px;
        width: 16px;
        height: 16px;
        background-image: url("${cornerFiligreeUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        transform: rotate(180deg);
        z-index: 25;
        pointer-events: none;
        opacity: 0.78;
      }
    ` : `
      .surface-composer {
        margin-top: 28px !important;
        overflow: visible !important;
      }
      .surface-composer::before {
        content: "";
        position: absolute;
        top: ${bubbleTheme.stickerTop - 4}px;
        right: 16px;
        width: ${bubbleTheme.stickerW + 6}px;
        height: ${bubbleTheme.stickerH + 6}px;
        background-image: url("${bubbleTheme.sticker}");
        background-size: contain;
        background-position: bottom center;
        background-repeat: no-repeat;
        z-index: 30;
        pointer-events: none;
      }
      .surface-composer::after { display: none !important; }
    `) : `
      .surface-composer::before,
      .surface-composer::after { display: none !important; }
    `;

    const compBgRgb = hexToRgb(st.compBg);
    const compBorderRgb = hexToRgb(st.compBorder);
    const compAlpha = Math.max(0, Math.min(1, st.compOpacity / 100)).toFixed(2);
    const compRad = Math.max(8, Math.min(32, st.compRadius || 16));
    const compGlowAlpha = Math.max(0, Math.min(0.85, (st.compGlow / 100) * 0.65)).toFixed(2);
    const glowSrcRgb = compBorderRgb || pRgb || [244, 63, 94];
    const compGlowCss = st.compGlow > 0
      ? `0 6px 24px rgba(0, 0, 0, 0.45), 0 0 ${Math.round(st.compGlow * 0.3)}px rgba(${glowSrcRgb[0]}, ${glowSrcRgb[1]}, ${glowSrcRgb[2]}, ${compGlowAlpha})`
      : '0 4px 16px rgba(0, 0, 0, 0.35)';

    const baseCompRgb = compBgRgb || tRgb || hexToRgb(rgbTupleToHex(mainTheme.overlayRgb, '#190a00')) || [20, 12, 10];
    const inputCardBg = `rgba(${baseCompRgb[0]}, ${baseCompRgb[1]}, ${baseCompRgb[2]}, ${compAlpha})`;

    const inputOuterBorderColor = compBorderRgb
      ? `rgba(${compBorderRgb[0]}, ${compBorderRgb[1]}, ${compBorderRgb[2]}, 0.85)`
      : (st.inputStyle === 'double_gold'
        ? 'rgba(245, 158, 11, 0.72)'
        : (mainTheme.borderColor || 'rgba(255, 255, 255, 0.18)'));

    const sidebarBg = mainTheme.sidebarBg || 'rgba(14, 10, 8, 0.68)';
    const sidebarHoverBg = mainTheme.sidebarHoverBg || 'rgba(255, 255, 255, 0.08)';
    const btnBg = mainTheme.btnBg || 'rgba(48, 30, 22, 0.62)';
    const modalBg = mainTheme.modalBg || 'rgba(14, 12, 12, 0.96)';
    const innerBubbleBorder = bubbleTheme.isScroll
      ? '2px solid #78350f'
      : (bubbleTheme.innerBorder || '1px solid rgba(255, 255, 255, 0.06)');

    const isLight = Boolean(mainTheme.isLight);
    const uiInk = mainTheme.uiTextColor || (isLight ? '#0f172a' : 'rgba(248, 250, 252, 0.96)');
    const uiMutedInk = mainTheme.uiMutedColor || (isLight ? '#334155' : 'rgba(241, 245, 249, 0.92)');
    const uiShadow = isLight ? 'none' : '0 1px 4px rgba(0, 0, 0, 0.92), 0 0 8px rgba(0, 0, 0, 0.68)';
    const pillBg = mainTheme.pillBg || (isLight ? 'rgba(255, 255, 255, 0.78)' : 'rgba(6, 11, 24, 0.78)');
    const pillHoverBg = mainTheme.pillHoverBg || (isLight ? 'rgba(255, 255, 255, 0.94)' : 'rgba(10, 18, 38, 0.92)');
    const pillText = mainTheme.pillTextColor || (isLight ? '#0f172a' : '#f8fafc');
    const pillBorder = mainTheme.pillBorder || (isLight ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.16)');
    const preCodeBg = isLight ? `rgba(${overlayRgb}, 0.72)` : `rgba(${overlayRgb}, 0.56)`;

    const effectiveUserAvatar = st.userAvatar === 'none' ? '' : (st.userAvatar || mainTheme.userAvatar || '');
    const effectiveAgentAvatar = st.agentAvatar === 'none' ? '' : (st.agentAvatar || mainTheme.agentAvatar || '');
    const avSize = Math.min(52, Math.max(22, Number(st.avatarSize) || 32));
    const avAgentSize = Math.max(22, avSize - 2);
    const avRadius = Math.min(50, Math.max(0, Number.isFinite(Number(st.avatarRadius)) ? Number(st.avatarRadius) : 50));

    const avatarCss = `
      ${effectiveUserAvatar ? `
      .agy-shell [data-testid="user-message"] {
        position: relative !important;
        padding-right: ${avSize + 10}px !important;
      }
      .agy-shell [data-testid="user-message"]::after {
        content: "";
        position: absolute;
        right: 0;
        bottom: 6px;
        width: ${avSize}px;
        height: ${avSize}px;
        border-radius: ${avRadius}%;
        background-image: url("${effectiveUserAvatar}");
        background-size: cover;
        background-position: center;
        border: 1.5px solid ${mainTheme.primary};
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4), 0 0 8px ${mainTheme.glow};
        pointer-events: none;
      }
      ` : ''}
      ${effectiveAgentAvatar ? `
      .agy-shell [data-testid="agent-response"] {
        position: relative !important;
        padding-left: ${avAgentSize + 22}px !important;
        min-height: ${avAgentSize + 20}px !important;
      }
      .agy-shell [data-testid="agent-response"]::before {
        content: "";
        position: absolute;
        top: 12px;
        left: 12px;
        width: ${avAgentSize}px;
        height: ${avAgentSize}px;
        border-radius: ${avRadius}%;
        background-image: url("${effectiveAgentAvatar}");
        background-size: cover;
        background-position: center;
        border: 1.5px solid ${mainTheme.secondary || mainTheme.primary};
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.4), 0 0 8px ${mainTheme.secondaryGlow || mainTheme.glow};
        pointer-events: none;
      }
      ` : ''}
    `;

    const sidebarEnhanceCss = (mainTheme.sidebarEnhanceText || isLight) ? `
      .agy-shell .bg-sidebar a,
      .agy-shell .bg-sidebar span,
      .agy-shell .bg-sidebar button {
        color: ${isLight ? uiInk : 'inherit'};
        text-shadow: ${isLight ? 'none' : '0 1px 3px rgba(0, 0, 0, 0.88)'};
      }
      .agy-shell .bg-sidebar .text-muted-foreground,
      .agy-shell .bg-sidebar .text-secondary-foreground {
        color: ${uiMutedInk} !important;
      }
    ` : '';

    const isBorderlessAi = Boolean(st.aiBorderless) || st.aiBubOpacity === 0;
    const aiCardBoxRule = isBorderlessAi ? `
      /* Borderless chat messages directly over wallpaper with crisp text contrast */
      .agy-shell [data-testid="agent-response"] {
        background: transparent !important;
        ${isLight ? `color: ${uiInk} !important;` : ''}
        backdrop-filter: none !important;
        border: none !important;
        border-radius: 0 !important;
        padding: 4px 2px !important;
        box-shadow: none !important;
        text-shadow: ${isLight ? 'none' : '0 1px 4px rgba(0, 0, 0, 0.88)'} !important;
        box-sizing: border-box !important;
        overflow: visible !important;
      }
    ` : `
      /* Translucent reading card for AI responses (zero live backdrop-filter for max 120fps scroll) */
      .agy-shell [data-testid="agent-response"] {
        background: ${mainTheme.aiCardBg} !important;
        ${isLight ? `color: ${uiInk} !important;` : ''}
        backdrop-filter: none !important;
        border: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.12)' : 'rgba(255, 255, 255, 0.1)')} !important;
        border-radius: 14px !important;
        padding: 12px 16px !important;
        box-shadow: ${isLight ? '0 4px 14px rgba(15, 23, 42, 0.08)' : '0 4px 14px rgba(0, 0, 0, 0.28)'} !important;
        box-sizing: border-box !important;
        overflow: hidden !important;
      }
    `;
    const aiCardCss = (mainTheme.aiCardBg || isBorderlessAi) ? `
      ${aiCardBoxRule}
      .agy-shell [data-testid="agent-response"] .md-table-bleed,
      .agy-shell [data-testid="agent-response"] .md-table-host {
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        margin-left: 0 !important;
        margin-right: 0 !important;
        margin-inline: 0 !important;
        left: auto !important;
        right: auto !important;
        transform: none !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-scroll,
      .agy-shell [data-testid="agent-response"] :has(> table):not(.md-table-frame) {
        display: block !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        padding-left: 0 !important;
        padding-right: 0 !important;
        padding-bottom: 2px !important;
        box-sizing: border-box !important;
        /* Keep standard scrollbar-width: auto so Chromium does not disable ::-webkit-scrollbar */
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] .md-table-frame {
        /* .md-table-frame sits INSIDE .md-table-scroll; forcing width:100% + overflow:hidden hid overflow from .md-table-scroll */
        width: fit-content !important;
        min-width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        transform: none !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-math-display, .katex-display) {
        display: block !important;
        width: 100% !important;
        min-width: 0 !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        padding-bottom: 4px !important;
        box-sizing: border-box !important;
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] :not(.md-math-display):not(.katex-display) > .katex {
        display: inline-block !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        overflow-y: hidden !important;
        vertical-align: middle !important;
        box-sizing: border-box !important;
        scrollbar-width: auto !important;
        scrollbar-color: auto !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar {
        height: 8px !important;
        display: block !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-track {
        background: ${isLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'} !important;
        border-radius: 9999px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-thumb {
        background: ${isLight ? 'rgba(15, 23, 42, 0.34)' : 'rgba(148, 163, 184, 0.48)'} !important;
        border-radius: 9999px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(.md-table-scroll, :has(> table):not(.md-table-frame), .md-math-display, .katex-display, :not(.md-math-display):not(.katex-display) > .katex)::-webkit-scrollbar-thumb:hover {
        background: ${isLight ? 'rgba(15, 23, 42, 0.54)' : 'rgba(148, 163, 184, 0.72)'} !important;
      }
      .agy-shell [data-testid="agent-response"] table {
        width: 100% !important;
        min-width: 100% !important;
        max-width: none !important;
        margin: 0 !important;
        table-layout: auto !important;
        box-sizing: border-box !important;
      }
      .agy-shell [data-testid="agent-response"] :is(th, td) {
        max-width: none !important;
        white-space: normal !important;
        word-break: normal !important;
        overflow-wrap: break-word !important;
        padding: 8px 12px !important;
      }
      .agy-shell [data-testid="agent-response"] :is(td, th) .inline-pill-wrap {
        min-width: 0 !important;
      }
      ${isLight ? `
      .agy-shell [data-main-content-body="true"],
      .agy-shell [data-testid="agent-response"] :is(p, li, span, code, h1, h2, h3, h4, strong, td, th) {
        color: ${uiInk};
      }
      ` : ''}
      .agy-shell [data-main-content-body="true"] h1,
      .agy-shell [data-main-content-body="true"] h2 {
        text-shadow: ${isLight ? 'none' : '0 2px 10px rgba(0, 0, 0, 0.85)'};
      }
    ` : '';

    const sideDimAlpha = Math.max(0, Math.min(0.85, (st.sideDim || 0) / 100)).toFixed(2);
    const sideScrimBg = st.sideDim > 0 ? `rgba(${overlayRgb}, ${sideDimAlpha})` : 'transparent';
    const centerDimAlpha = Math.max(0, Math.min(0.85, (st.centerDim || 0) / 100)).toFixed(2);
    const centerScrimBg = st.centerDim > 0 ? `rgba(${overlayRgb}, ${centerDimAlpha})` : 'transparent';

    const useUnifiedGlass = Boolean(st.wpEnabled && wpUrl && mainTheme.unifiedGlass);
    if (useUnifiedGlass && typeof syncShellMetrics === 'function') {
      syncShellMetrics();
    }
    if (useUnifiedGlass) {
      const effectiveBlur = Number.isFinite(st.glassBlur) ? `${st.glassBlur}px` : (mainTheme.headerBlur || '3px');
      syncPrebakedGlass(wpUrl, overlayRgb, overlayAlpha, st.sideDim > 0 ? sideScrimBg : '', effectiveBlur, '--agy-l-glass-bg', '__AGY_LAST_GLASS__');
    } else {
      syncPrebakedGlass(null, overlayRgb, overlayAlpha, '', '0px', '--agy-l-glass-bg', '__AGY_LAST_GLASS__');
    }
    if (st.wpEnabled && wpUrl && st.centerBlur > 0) {
      syncPrebakedGlass(wpUrl, overlayRgb, overlayAlpha, st.centerDim > 0 ? centerScrimBg : '', `${st.centerBlur}px`, '--agy-center-glass-bg', '__AGY_LAST_CENTER_GLASS__');
    } else {
      syncPrebakedGlass(null, overlayRgb, overlayAlpha, '', '0px', '--agy-center-glass-bg', '__AGY_LAST_CENTER_GLASS__');
    }

    const centerPaneCss = (st.wpEnabled && (st.centerDim > 0 || st.centerBlur > 0)) ? `
      .agy-shell [data-main-content-body="true"] {
        background-color: ${st.centerBlur > 0 ? 'transparent' : centerScrimBg} !important;
        background-image: ${st.centerBlur > 0 ? 'var(--agy-center-glass-bg, none)' : 'none'} !important;
        background-attachment: fixed !important;
        background-size: ${bgSize} !important;
        background-position: ${bgPosition} !important;
        background-repeat: no-repeat !important;
      }
      .agy-shell.agy-wp-transitioning [data-main-content-body="true"] {
        background-image: none !important;
      }
    ` : '';

    const sidePanelCss = st.wpEnabled ? `
      /* Frosted pre-baked glass + dark/light reading scrim for right-side Artifact / Text / Diff split panels */
      ${useUnifiedGlass ? `
      .agy-shell[data-agy-side-glass="1"]::before {
        clip-path: polygon(
          evenodd,
          0 0,
          100% 0,
          100% var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) 100%,
          0 100%,
          0 0,
          var(--agy-side-l, 100%) var(--agy-side-t, 75px),
          var(--agy-side-r, 100%) var(--agy-side-t, 75px),
          var(--agy-side-r, 100%) var(--agy-side-b, 100%),
          var(--agy-side-l, 100%) var(--agy-side-b, 100%),
          var(--agy-side-l, 100%) var(--agy-side-t, 75px)
        ) !important;
      }
      ` : ''}
      body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) {
        background: ${useUnifiedGlass ? 'transparent' : sideScrimBg} !important;
        ${isLight ? `color: ${uiInk} !important;` : ''}
        backdrop-filter: none !important;
        border-left: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)')} !important;
        box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04) !important;
      }
      body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:has(iframe) {
        background: transparent !important;
      }
      body:not([data-has-browser-hole="true"]) .agy-shell [data-side-panel-body="true"]:not([data-has-browser-hole="true"]):not(:has([data-browser-hole]:not([data-browser-hole="false"]))) pre {
        background: ${preCodeBg} !important;
        border: 1px solid ${mainTheme.aiCardBorder || (isLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.14)')} !important;
        border-radius: 10px !important;
      }
      .agy-shell [data-side-panel-body="true"] :is(h1, h2, h3, h4) {
        ${isLight ? `color: ${uiInk} !important;` : ''}
        text-shadow: ${isLight ? 'none' : '0 1px 6px rgba(0, 0, 0, 0.85)'};
      }
    ` : '';

    const headerCss = mainTheme.headerBg ? `
      /* Frosted top titlebar & seamless L-shaped unified glass (zero live backdrop-filter) */
      ${useUnifiedGlass ? `
      .agy-shell {
        position: relative !important;
      }
      .agy-shell > div:first-of-type {
        position: relative !important;
        z-index: 3 !important;
      }
      .agy-shell > div:not(:first-of-type) {
        position: relative !important;
        z-index: 2 !important;
      }
      .agy-shell::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: 1;
        pointer-events: none;
        background-color: ${sideScrimBg};
        background-image: var(--agy-l-glass-bg, none);
        background-size: ${bgSize};
        background-position: ${bgPosition};
        background-repeat: no-repeat;
        backdrop-filter: none !important;
        will-change: transform;
        clip-path: polygon(
          0 0,
          100% 0,
          100% var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) var(--agy-hdr-h, 75px),
          var(--agy-sidebar-w, 256px) 100%,
          0 100%
        );
        transition: opacity 0.22s ease;
      }
      .agy-shell.agy-wp-transitioning::before {
        background-image: none !important;
      }
      .agy-shell [class*="@container/titlebar"] {
        background: transparent !important;
        backdrop-filter: none !important;
        border-bottom: 1px solid ${mainTheme.headerBorder || 'rgba(56, 189, 248, 0.10)'} !important;
      }
      ` : `
      .agy-shell [class*="@container/titlebar"] {
        background: ${mainTheme.headerBg} !important;
        backdrop-filter: none !important;
        border-bottom: 1px solid ${mainTheme.headerBorder || 'rgba(56, 189, 248, 0.15)'} !important;
      }
      `}
      .agy-shell [class*="@container/titlebar"] [data-testid="breadcrumb-segment"],
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button,
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] span {
        color: ${uiInk} !important;
        text-shadow: ${uiShadow};
      }
      .agy-shell [class*="@container/titlebar"] [data-testid="pane-titlebar-toolbar"] button.border {
        background: ${isLight ? 'rgba(255, 255, 255, 0.56)' : 'rgba(6, 11, 24, 0.36)'} !important;
        border-color: ${pillBorder} !important;
      }
    ` : '';

    const sidebarOuterCss = useUnifiedGlass ? `
      .agy-shell aside,
      .agy-shell [data-sidebar="true"],
      .agy-shell .bg-sidebar:not(.surface-opaque) {
        background: transparent !important;
        backdrop-filter: none !important;
      }
    ` : `
      .agy-shell aside,
      .agy-shell [data-sidebar="true"],
      .agy-shell .bg-sidebar:not(.surface-opaque) {
        background: ${sidebarBg} !important;
        backdrop-filter: none !important;
      }
    `;

    styleEl.textContent = `
      ${wpCss}

      /* Translucent themed glass sidebar (unified via ::before when unifiedGlass is active) */
      ${sidebarOuterCss}
      .agy-shell .bg-sidebar:not(.surface-opaque) .bg-sidebar:not(.surface-opaque),
      .agy-shell [data-sidebar="true"] .bg-sidebar:not(.surface-opaque),
      .agy-shell .bg-sidebar:not(.surface-opaque) [class*="group/headerbtn"],
      .agy-shell .bg-sidebar:not(.surface-opaque) [class*="group/section-header"] {
        background: transparent !important;
        backdrop-filter: none !important;
      }
      /* Keep floating menubar dropdowns & opaque popovers readable (never inherit transparent sidebar bg) */
      .agy-shell .surface-opaque.bg-sidebar,
      .agy-shell .surface-opaque.border-menu-border {
        background: ${modalBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 12px 32px rgba(0, 0, 0, ${isLight ? '0.18' : '0.65'}) !important;
        backdrop-filter: none !important;
      }
      /* Preserve virtual list positioning; hide sticky headers only while scrolled */
      .agy-shell .bg-sidebar .agy-scrolled > .w-full.relative > .bg-sidebar[style*="position: sticky"] {
        opacity: 0 !important;
        pointer-events: none !important;
        transition: opacity 0.14s ease !important;
      }
      .agy-shell .bg-sidebar [class*="group/headerbtn"]:hover,
      .agy-shell .bg-sidebar a:hover {
        background: ${sidebarHoverBg} !important;
      }
      ${sidebarEnhanceCss}
      ${aiCardCss}
      ${centerPaneCss}
      ${sidePanelCss}
      ${avatarCss}
      ${headerCss}

      /* "+ New Conversation" button glow */
      .agy-button-custom.border.border-border {
        background: ${btnBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 2px 12px rgba(0, 0, 0, 0.3) !important;
      }

      /* User Chat Bubble Double-Border Frame & Ornament */
      .agy-user-bubble-frame {
        background: ${bubbleTheme.frameBg} !important;
        border-radius: ${bubbleTheme.isScroll ? '6px' : '14px'} !important;
        box-shadow: 0 4px 18px rgba(0, 0, 0, 0.45), 0 0 12px ${bubbleTheme.glow} !important;
        position: relative !important;
        overflow: visible !important;
        padding: 1.2px !important;
      }

      .agy-user-bubble-frame::after {
        content: "";
        position: absolute;
        top: 3px;
        left: 3px;
        width: ${bubbleTheme.isOrnament ? '16px' : '14px'};
        height: ${bubbleTheme.isOrnament ? '16px' : '14px'};
        background-image: url("${cornerFiligreeUrl}");
        background-size: contain;
        background-repeat: no-repeat;
        pointer-events: none;
        opacity: ${bubbleTheme.isOrnament ? '0.85' : '0.65'};
      }

      .agy-user-bubble {
        background: ${(st.userBorderless || st.userBubOpacity === 0) ? 'transparent' : bubbleTheme.bg} !important;
        border-radius: ${(st.userBorderless || st.userBubOpacity === 0) ? '0' : (bubbleTheme.isScroll ? '5px' : '13px')} !important;
        padding: ${(st.userBorderless || st.userBubOpacity === 0) ? '4px 2px' : '8px 16px'} !important;
        color: ${bubbleTheme.textColor} !important;
        border: ${(st.userBorderless || st.userBubOpacity === 0) ? 'none' : innerBubbleBorder} !important;
        box-shadow: ${(st.userBorderless || st.userBubOpacity === 0) ? 'none' : 'inherit'} !important;
        text-shadow: ${(st.userBorderless || st.userBubOpacity === 0) ? '0 1px 4px rgba(0, 0, 0, 0.88)' : 'none'} !important;
        overflow: visible !important;
        font-weight: 450 !important;
      }
      ${(st.userBorderless || st.userBubOpacity === 0) ? `
      .agy-shell [data-testid="user-message"] > div,
      .agy-shell [data-testid="user-message"] .agy-user-bubble-frame {
        background: transparent !important;
        border: none !important;
        box-shadow: none !important;
        padding: 0 !important;
      }
      ` : ''}

      .agy-user-bubble * {
        color: ${bubbleTheme.textColor} !important;
      }

      /* True Transparent-Capable Input Composer (0% - 100% Opacity) */
      .surface-composer {
        background: transparent !important;
        border: 1.5px solid ${inputOuterBorderColor} !important;
        border-radius: ${compRad}px !important;
        padding: 0 !important;
        box-shadow: ${compGlowCss} !important;
        position: relative !important;
      }

      .surface-composer-card {
        background: ${inputCardBg} !important;
        background-color: ${inputCardBg} !important;
        backdrop-filter: none !important;
        border-radius: ${Math.max(6, compRad - 1.5)}px !important;
        border: ${bubbleTheme.innerBorder || '1px solid rgba(255, 255, 255, 0.07)'} !important;
      }
      .surface-composer-card > div:not([role="button"]),
      .surface-composer-card form,
      .surface-composer-card [contenteditable="true"] {
        background: transparent !important;
        background-color: transparent !important;
      }

      /* Make side-panel plugin iframes & wrappers fully transparent so wallpaper shows behind Usage Monitor */
      .agy-shell [data-side-panel-body="true"],
      .agy-shell [data-side-panel-body="true"] > div,
      .agy-shell [data-side-panel-body="true"] iframe,
      .agy-shell [data-tiling-pane] {
        background: transparent !important;
        background-color: transparent !important;
      }

      /* High-contrast pill badges for top composer bar (adaptive light/dark theme) */
      .surface-composer [data-testid="project-selector-trigger"],
      .surface-composer [data-testid="branch-pill-trigger"],
      .surface-composer [aria-label="Select Environment"],
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"] {
        background: ${pillBg} !important;
        color: ${pillText} !important;
        border: 1px solid ${pillBorder} !important;
        border-radius: 9999px !important;
        font-weight: 500 !important;
        box-shadow: 0 1px 6px rgba(0, 0, 0, 0.25) !important;
        margin: 1px 2px !important;
        transition: background-color 0.15s ease, border-color 0.15s ease !important;
      }
      .surface-composer [data-testid="branch-pill-trigger"],
      .surface-composer [aria-label="Select Environment"],
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button:not([data-testid="project-selector-trigger"]),
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"]:not([data-testid="project-selector-trigger"]) {
        padding-left: 8px !important;
        padding-right: 7px !important;
        gap: 4px !important;
      }
      .surface-composer [data-testid="project-selector-trigger"]:hover,
      .surface-composer [data-testid="branch-pill-trigger"]:hover,
      .surface-composer [aria-label="Select Environment"]:hover,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button:hover,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"]:hover {
        background: ${pillHoverBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        color: ${pillText} !important;
      }
      .surface-composer [data-testid="project-selector-trigger"] *,
      .surface-composer [data-testid="branch-pill-trigger"] *,
      .surface-composer [aria-label="Select Environment"] *,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] button *,
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] [role="button"] * {
        color: ${pillText} !important;
      }
      .surface-composer > :not(.surface-composer-card) [data-testid="input-box-bottom-toolbar"] .ml-auto > * {
        background: ${pillBg} !important;
        color: ${pillText} !important;
        border-radius: 9999px !important;
        padding: 2px 8px !important;
      }

      ${bubbleStickerCss}
      ${inputStickerCss}

      @media (max-width: 640px) {
        .agy-user-bubble-frame::before,
        .surface-composer::before {
          transform: scale(0.78);
          transform-origin: bottom right;
        }
      }

      .settings-modal-container {
        background: ${modalBg} !important;
        border: 1px solid ${mainTheme.borderColor} !important;
        box-shadow: 0 12px 48px rgba(0, 0, 0, 0.75), 0 0 24px ${mainTheme.glow} !important;
        backdrop-filter: none !important;
      }

      #agy-custom-theme-modal-dialog {
        background: ${modalBg} !important;
        border-color: ${mainTheme.borderColor} !important;
        box-shadow: 0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px ${mainTheme.glow} !important;
      }
      #agy-custom-theme-modal-header {
        background: ${mainTheme.modalHeaderBg || 'rgba(22, 16, 14, 0.85)'} !important;
      }
      #agy-custom-theme-badge {
        color: ${mainTheme.primary} !important;
        border-color: ${mainTheme.borderColor} !important;
        background: ${mainTheme.glow} !important;
      }
      #agy-custom-theme-sidebar-btn svg {
        color: ${mainTheme.primary} !important;
      }
    `.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, ' ').replace(/\s{2,}/g, ' ').trim();

    syncTitleBarOverlay(st);
    scheduleTitleBarSync(st);
  }

  function syncTitleBarOverlay(stOverride) {
    const st = stOverride || getState();
    const activeTh = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    if (window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
      try {
        window.electronNative.setTitleBarOverlay({
          color: st.wpEnabled ? '#00000000' : '#111114',
          symbolColor: (st.wpEnabled && activeTh.isLight) ? '#0f172a' : '#f8fafc'
        });
      } catch (e) {}
    }
  }

  function clearTitleBarTimers() {
    if (Array.isArray(window.__AGY_TBO_TIMERS__)) {
      window.__AGY_TBO_TIMERS__.forEach(id => clearTimeout(id));
    }
    window.__AGY_TBO_TIMERS__ = [];
  }

  function scheduleTitleBarSync(stOverride) {
    clearTitleBarTimers();
    const st = stOverride || getState();
    syncTitleBarOverlay(st);
    [300, 900, 2000, 4000, 7000].forEach(ms => {
      window.__AGY_TBO_TIMERS__.push(setTimeout(() => syncTitleBarOverlay(), ms));
    });
  }

  function removeCustomTheme() {
    clearTitleBarTimers();
    if (window.__AGY_TICK_TIMER__) {
      clearTimeout(window.__AGY_TICK_TIMER__);
      window.__AGY_TICK_TIMER__ = 0;
    }
    if (window.__AGY_SLIDESHOW_TIMER__) {
      clearInterval(window.__AGY_SLIDESHOW_TIMER__);
      window.__AGY_SLIDESHOW_TIMER__ = 0;
    }
    if (window.__AGY_GIT_SYNC_TIMER__) {
      clearInterval(window.__AGY_GIT_SYNC_TIMER__);
      window.__AGY_GIT_SYNC_TIMER__ = 0;
    }
    if (window.__AGY_TICK_RAF__) {
      cancelAnimationFrame(window.__AGY_TICK_RAF__);
      window.__AGY_TICK_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RAF__) {
      cancelAnimationFrame(window.__AGY_SHELL_RAF__);
      window.__AGY_SHELL_RAF__ = 0;
    }
    if (window.__AGY_SCENE_RAF__) {
      cancelAnimationFrame(window.__AGY_SCENE_RAF__);
      window.__AGY_SCENE_RAF__ = 0;
    }
    window.__AGY_SCENE_KEY__ = '';
    const staleScene = document.getElementById('agy-scene-canvas');
    if (staleScene) staleScene.remove();
    if (window.__AGY_MODAL_OBSERVER__) {
      try { window.__AGY_MODAL_OBSERVER__.disconnect(); } catch (e) {}
      window.__AGY_MODAL_OBSERVER__ = null;
    }
    if (window.__AGY_SHELL_RO__) {
      try { window.__AGY_SHELL_RO__.disconnect(); } catch (e) {}
      window.__AGY_SHELL_RO__ = null;
    }
    if (window.__AGY_SCROLL_AC__) {
      try { window.__AGY_SCROLL_AC__.abort(); } catch (e) {}
      window.__AGY_SCROLL_AC__ = null;
    }
    window.__AGY_LAST_GLASS__ = null;
    window.__AGY_HOLE_EL__ = null;
    window.__AGY_SIDE_EL__ = null;
    window.__AGY_SIDEBAR_PANE_EL__ = null;
    const styleEl = document.getElementById('antigravity-custom-theme-active');
    if (styleEl) styleEl.remove();
    const navBtn = document.getElementById('agy-custom-theme-sidebar-btn');
    if (navBtn) navBtn.remove();
    const settingsBtn = document.getElementById('agy-custom-theme-settings-btn');
    if (settingsBtn) settingsBtn.remove();
    const modal = document.getElementById('agy-custom-theme-modal-backdrop');
    if (modal) modal.remove();
    document.querySelectorAll('[data-agy-scroll-bound]').forEach(el => {
      delete el.dataset.agyScrollBound;
      el.classList.remove('agy-scrolled');
    });
    const shell = document.querySelector('.agy-shell');
    if (shell) {
      delete shell.dataset.agyHoleActive;
      delete shell.dataset.agySideGlass;
      delete shell.dataset.agyTboMounted;
      ['--agy-hole-clip', '--agy-l-glass-bg', '--agy-sidebar-w', '--agy-hdr-h', '--agy-side-l', '--agy-side-t', '--agy-side-r', '--agy-side-b'].forEach(prop => {
        shell.style.removeProperty(prop);
      });
    }
    if (window.electronNative && typeof window.electronNative.setTitleBarOverlay === 'function') {
      try {
        window.electronNative.setTitleBarOverlay({ color: '#111114', symbolColor: '#f8fafc' });
      } catch (e) {}
    }
  }

  window.__ANTIGRAVITY_APPLY_CUSTOM_THEME__ = applyTheme;
  window.__ANTIGRAVITY_REMOVE_CUSTOM_THEME__ = removeCustomTheme;
  window.__ANTIGRAVITY_OPEN_THEME_MODAL__ = openCustomThemeModal;

  function openCustomThemeModal() {
    const stInit = getState();
    const initTheme = THEMES[stInit.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const modalLight = Boolean(initTheme.isLight);
    let backdrop = document.getElementById('agy-custom-theme-modal-backdrop');
    if (!backdrop) {
      backdrop = document.createElement('div');
      backdrop.id = 'agy-custom-theme-modal-backdrop';
      backdrop.style.cssText = `
        position: fixed;
        inset: 0;
        z-index: 99999;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 32px;
        background: rgba(0, 0, 0, 0.65);
        backdrop-filter: blur(10px);
      `;

      backdrop.innerHTML = `
        <div id="agy-custom-theme-modal-dialog" style="background: rgba(16, 12, 11, 0.97); border: 1.2px solid rgba(212, 148, 106, 0.35); border-radius: 18px; width: 100%; max-width: 900px; height: 86vh; max-height: 860px; display: flex; flex-direction: column; overflow: hidden; box-shadow: 0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px rgba(224, 142, 85, 0.25); font-family: system-ui, -apple-system, sans-serif;">
          <div id="agy-custom-theme-modal-header" style="display: flex; justify-content: space-between; align-items: center; padding: 18px 26px; border-bottom: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.08)'}; background: rgba(22, 16, 14, 0.85);">
            <div style="display: flex; align-items: center; gap: 10px;">
              <span id="agy-theme-modal-title" style="font-size: 17px; font-weight: 600; color: ${modalLight ? '#0f172a' : '#f4f4f5'}; letter-spacing: -0.2px;">Custom Theme Studio</span>
              <span id="agy-custom-theme-badge" style="font-size: 11.5px; padding: 2.5px 9px; border-radius: 9999px; background: rgba(224, 142, 85, 0.2); color: #e08e55; font-weight: 500; border: 1px solid rgba(224, 142, 85, 0.3);">${THEME_KEYS.length} Preset${THEME_KEYS.length > 1 ? 's' : ''}</span>
            </div>
            <button id="agy-theme-modal-close-btn" type="button" style="background: ${modalLight ? 'rgba(15, 23, 42, 0.06)' : 'rgba(255, 255, 255, 0.06)'}; border: 1px solid ${modalLight ? 'rgba(15, 23, 42, 0.14)' : 'rgba(255, 255, 255, 0.1)'}; color: ${modalLight ? '#334155' : '#d4d4d8'}; cursor: pointer; width: 30px; height: 30px; border-radius: 8px; font-size: 15px; display: flex; align-items: center; justify-content: center; transition: all 0.15s ease;">✕</button>
          </div>
          <div id="agy-theme-modal-body" style="flex: 1; overflow-y: auto; height: 100%;"></div>
        </div>
      `;

      document.body.appendChild(backdrop);

      backdrop.addEventListener('click', (e) => {
        if (e.target === backdrop) backdrop.style.display = 'none';
      });
      backdrop.querySelector('#agy-theme-modal-close-btn').addEventListener('click', () => {
        backdrop.style.display = 'none';
      });
      const keyOpts = window.__AGY_SCROLL_AC__ ? { signal: window.__AGY_SCROLL_AC__.signal } : undefined;
      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && backdrop.style.display !== 'none') {
          backdrop.style.display = 'none';
        }
      }, keyOpts);
    }

    backdrop.style.display = 'flex';
    const body = backdrop.querySelector('#agy-theme-modal-body');
    renderThemePanels(body);
  }

  function renderThemePanels(container) {
    const st = getState();
    const baseMainTheme = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY];
    const mainTheme = {
      ...baseMainTheme,
      primary: st.customPrimary || baseMainTheme.primary,
      secondary: st.customSecondary || baseMainTheme.secondary
    };
    const activePrimaryHex = st.customPrimary || (mainTheme.primary && mainTheme.primary.startsWith('#') ? mainTheme.primary : '#f43f5e');
    const activeSecondaryHex = st.customSecondary || (mainTheme.secondary && mainTheme.secondary.startsWith('#') ? mainTheme.secondary : '#fda4af');
    const activeTintHex = st.customTint || rgbTupleToHex(mainTheme.overlayRgb, '#0a0a0f');
    const activeCompBgHex = st.compBg || activeTintHex;
    const activeCompBorderHex = st.compBorder || activePrimaryHex;
    const activeUserBubHex = st.userBubBg || activeTintHex;
    const activeUserTextHex = st.userBubText || '#f8fafc';
    const activeAiBubHex = st.aiBubBg || activeTintHex;
    const slideList = getSlideshowList();
    const effUserAv = st.userAvatar === 'none' ? '' : (st.userAvatar || mainTheme.userAvatar || '');
    const effAgentAv = st.agentAvatar === 'none' ? '' : (st.agentAvatar || mainTheme.agentAvatar || '');
    // Match active theme's warm palette while guaranteeing crisp readable button text contrast
    const isLightModal = Boolean(mainTheme.isLight);
    const pRgbModal = hexToRgb(activePrimaryHex) || [244, 63, 94];
    const pLum = (0.299 * pRgbModal[0] + 0.587 * pRgbModal[1] + 0.114 * pRgbModal[2]) / 255;
    const primaryBtnText = pLum > 0.55 ? '#090d16' : '#ffffff';
    const mText = isLightModal ? '#0f172a' : '#f4f4f5';
    const mHeading = isLightModal ? '#0f172a' : '#ffffff';
    const mLabel = isLightModal ? '#334155' : '#e4e4e7';
    const mMuted = isLightModal ? '#475569' : '#a1a1aa';
    const mDivider = isLightModal ? 'rgba(15, 23, 42, 0.10)' : 'rgba(255, 255, 255, 0.10)';
    const mBorder = isLightModal ? 'rgba(15, 23, 42, 0.16)' : 'rgba(255, 255, 255, 0.18)';
    const mBtnBg = isLightModal ? 'rgba(15, 23, 42, 0.07)' : 'rgba(255, 255, 255, 0.10)';
    const mCardBg = mainTheme.cardBg || (isLightModal ? 'rgba(255, 255, 255, 0.84)' : 'rgba(14, 12, 12, 0.82)');
    const mCardSelBg = mainTheme.cardSelectedBg || (isLightModal ? 'rgba(226, 232, 240, 0.90)' : 'rgba(42, 34, 30, 0.72)');
    const mCardSelBorder = isLightModal ? `1.5px solid ${mainTheme.primary}` : '1.5px solid #f4f4f5';
    const mInputBg = isLightModal ? 'rgba(15, 23, 42, 0.06)' : 'rgba(0, 0, 0, 0.38)';
    const modalBoxEl = document.getElementById('agy-custom-theme-modal-box');
    if (modalBoxEl) modalBoxEl.style.background = mainTheme.modalBg || (isLightModal ? 'rgba(248, 250, 252, 0.96)' : 'rgba(12, 8, 10, 0.96)');
    const modalTitleEl = document.getElementById('agy-theme-modal-title');
    if (modalTitleEl) modalTitleEl.style.color = mText;
    const modalHeaderEl = document.getElementById('agy-custom-theme-modal-header');
    if (modalHeaderEl) {
      modalHeaderEl.style.background = mainTheme.modalHeaderBg || mCardBg;
      modalHeaderEl.style.borderBottomColor = mDivider;
    }
    const modalCloseEl = document.getElementById('agy-theme-modal-close-btn');
    if (modalCloseEl) {
      modalCloseEl.style.background = mBtnBg;
      modalCloseEl.style.borderColor = mBorder;
      modalCloseEl.style.color = mLabel;
    }

    const activeTab = (window.__AGY_MODAL_TAB__ === 'scenes' || window.__AGY_MODAL_TAB__ === 'git') ? window.__AGY_MODAL_TAB__ : 'wallpaper';
    const allScenes = getAllScenes();
    const savedProfiles = getSavedProfiles();
    const activeWpThumb = window.__AGY_RUNTIME_WP__ || st.customWp || mainTheme.wallpaper || '';

    container.innerHTML = `
      <div id="agy-theme-scroll-container" style="padding: 18px 32px 48px 32px; max-width: 880px; margin: 0 auto; overflow-y: auto; height: 100%; color: ${mText};">
        <div style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px; margin-bottom: 14px; padding-bottom: 12px; border-bottom: 1px solid ${mDivider};">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <button type="button" class="agy-modal-tab-btn" data-tab="wallpaper" style="padding: 7px 14px; border-radius: 9px; font-size: 12.5px; font-weight: 600; cursor: pointer; background: ${activeTab === 'wallpaper' ? mainTheme.primary : mBtnBg}; color: ${activeTab === 'wallpaper' ? primaryBtnText : mText}; border: 1px solid ${activeTab === 'wallpaper' ? mainTheme.primary : mBorder};">Wallpaper & Colors</button>
            <button type="button" class="agy-modal-tab-btn" data-tab="scenes" style="padding: 7px 14px; border-radius: 9px; font-size: 12.5px; font-weight: 600; cursor: pointer; background: ${activeTab === 'scenes' ? mainTheme.primary : mBtnBg}; color: ${activeTab === 'scenes' ? primaryBtnText : mText}; border: 1px solid ${activeTab === 'scenes' ? mainTheme.primary : mBorder};">Dark Scenes & ASCII (${allScenes.length - 1})</button>
            <button type="button" class="agy-modal-tab-btn" data-tab="git" style="padding: 7px 14px; border-radius: 9px; font-size: 12.5px; font-weight: 600; cursor: pointer; background: ${activeTab === 'git' ? mainTheme.primary : mBtnBg}; color: ${activeTab === 'git' ? primaryBtnText : mText}; border: 1px solid ${activeTab === 'git' ? mainTheme.primary : mBorder};">Git Activity</button>
          </div>
          <div style="display: flex; align-items: center; gap: 6px;">
            <input id="agy-profile-name-input" type="text" placeholder="Profile name (e.g. Editorial)" style="width: 175px; padding: 5px 9px; border-radius: 7px; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; font-size: 12px;" />
            <button id="agy-profile-save-btn" type="button" title="Save complete current theme, colors, slideshow, blur & ASCII settings as a 1-click profile" style="padding: 6px 11px; border-radius: 7px; background: ${mainTheme.primary}; color: ${primaryBtnText}; font-weight: 600; font-size: 12px; border: 1px solid ${mBorder}; cursor: pointer; white-space: nowrap;">+ Save Profile</button>
          </div>
        </div>
        ${savedProfiles.length > 0 ? `
        <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap; margin-bottom: 14px;">
          <span style="font-size: 11.5px; color: ${mMuted}; margin-right: 4px;">Saved Profiles:</span>
          ${savedProfiles.map(p => `
            <span style="display: inline-flex; align-items: center; border-radius: 8px; background: ${mCardBg}; border: 1px solid ${mBorder}; overflow: hidden;">
              <button type="button" class="agy-profile-load-btn" data-profile-id="${escapeHtml(p.id)}" title="Load full saved profile: ${escapeHtml(p.name)}" style="padding: 4px 10px; background: transparent; border: none; color: ${mText}; font-size: 12px; font-weight: 500; cursor: pointer;">${escapeHtml(p.name)}</button>
              <button type="button" class="agy-profile-del-btn" data-del-profile="${escapeHtml(p.id)}" title="Delete profile" style="padding: 4px 7px; background: transparent; border: none; border-left: 1px solid ${mDivider}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">×</button>
            </span>
          `).join('')}
        </div>
        ` : ''}

        <div id="agy-tab-wallpaper" style="display: ${activeTab === 'wallpaper' ? 'block' : 'none'};">
        <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 16px 20px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 12px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 14.5px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Wallpaper, Pre-Baked Blur & Config</div>
              <div style="font-size: 12.5px; color: ${mMuted};">Balance artwork clarity, 120fps pre-baked frosted glass blur, or share config JSON.</div>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12.5px; color: ${mLabel}; cursor: pointer;">
                <input id="agy-wp-toggle" type="checkbox" ${st.wpEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                Backdrop
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
                Dim
                <input id="agy-dim-slider" type="range" min="15" max="92" value="${st.dimming}" style="width: 96px; cursor: pointer; accent-color: ${isLightModal ? mainTheme.primary : '#ffffff'}; height: 5px;" />
                <span id="agy-dim-val" style="min-width: 32px; text-align: right;">${st.dimming}%</span>
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};" title="Adjust blur strength on Sidebar & Header only (0px = crystal clear)">
                Side Blur
                <input id="agy-blur-slider" type="range" min="0" max="16" value="${st.glassBlur}" style="width: 72px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-blur-val" style="min-width: 28px; text-align: right;">${st.glassBlur}px</span>
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};" title="Extra dark tint on Left/Right panels (0% = exact same brightness as center)">
                Side Dim
                <input id="agy-sidedim-slider" type="range" min="0" max="80" value="${st.sideDim}" style="width: 72px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-sidedim-val" style="min-width: 30px; text-align: right;">${st.sideDim}%</span>
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};" title="Extra dark tint on Center Chat pane only">
                Center Dim
                <input id="agy-centerdim-slider" type="range" min="0" max="85" value="${st.centerDim}" style="width: 72px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-centerdim-val" style="min-width: 30px; text-align: right;">${st.centerDim}%</span>
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};" title="Pre-baked blur on Center Chat pane only (0px = sharp)">
                Center Blur
                <input id="agy-centerblur-slider" type="range" min="0" max="16" value="${st.centerBlur}" style="width: 72px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-centerblur-val" style="min-width: 28px; text-align: right;">${st.centerBlur}px</span>
              </label>
              <label style="padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Custom Image
                <input id="agy-wp-upload" type="file" accept="image/*" style="display: none;" />
              </label>
              <button id="agy-export-btn" type="button" style="padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Export JSON
              </button>
              <button id="agy-import-toggle" type="button" style="padding: 5px 10px; border-radius: 8px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Import JSON
              </button>
              <button id="agy-save-default-btn" type="button" style="padding: 5px 10px; border-radius: 8px; background: rgba(34, 197, 94, 0.16); border: 1px solid rgba(34, 197, 94, 0.38); color: ${isLightModal ? '#15803d' : '#86efac'}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Save Default
              </button>
              <button id="agy-reset-btn" type="button" style="padding: 5px 10px; border-radius: 8px; background: rgba(239, 68, 68, 0.14); border: 1px solid rgba(239, 68, 68, 0.35); color: ${isLightModal ? '#b91c1c' : '#fca5a5'}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                Reset
              </button>
            </div>
          </div>
          <div id="agy-import-box" style="display: none; flex-direction: column; gap: 8px; padding-top: 8px; border-top: 1px solid ${mDivider};">
            <textarea id="agy-import-text" rows="3" placeholder='Paste exported theme config JSON here (e.g. {"themeName":"WLOP Cosmic","dimming":45,...})' style="width: 100%; box-sizing: border-box; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mainTheme.borderColor}; border-radius: 8px; padding: 8px 10px; font-family: monospace; font-size: 12px; resize: vertical;"></textarea>
            <div style="display: flex; justify-content: flex-end; align-items: center; gap: 8px;">
              <span id="agy-import-msg" style="font-size: 12px; color: ${isLightModal ? '#b91c1c' : '#fca5a5'};"></span>
              <button id="agy-import-apply" type="button" style="padding: 5px 12px; border-radius: 7px; background: ${mainTheme.primary}; color: #090d16; font-weight: 600; font-size: 12px; border: none; cursor: pointer;">Apply JSON</button>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap; padding-top: 10px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              Pos X
              <input id="agy-wpx-slider" type="range" min="0" max="100" value="${st.wpPosX}" style="width: 84px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-wpx-val" style="min-width: 34px;">${st.wpPosX}%</span>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              Pos Y
              <input id="agy-wpy-slider" type="range" min="0" max="100" value="${st.wpPosY}" style="width: 84px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-wpy-val" style="min-width: 34px;">${st.wpPosY}%</span>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              Zoom
              <input id="agy-wpzoom-slider" type="range" min="100" max="180" value="${st.wpZoom}" style="width: 84px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-wpzoom-val" style="min-width: 38px;">${st.wpZoom}%</span>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              BG Blur
              <input id="agy-wpblur-slider" type="range" min="0" max="14" value="${st.wpBlur}" style="width: 78px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-wpblur-val" style="min-width: 30px;">${st.wpBlur}px</span>
            </label>
            <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;" title="Fit the entire image inside the window without cropping (centers portrait & landscape photos cleanly)">
              <input id="agy-wpfit-contain" type="checkbox" ${st.wpFitContain ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
              No Crop (Fit)
            </label>
            <button id="agy-wppos-reset" type="button" style="padding: 4px 9px; border-radius: 7px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Center</button>
          </div>
        </div>

        <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Custom Theme Colors (Any Palette)</div>
              <div style="font-size: 12px; color: ${mMuted};">Pick any primary accent, secondary highlight, or dark/light glass tint live.</div>
            </div>
            <div style="display: flex; align-items: center; gap: 12px; flex-wrap: wrap;">
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                Primary
                <input id="agy-color-primary" type="color" value="${activePrimaryHex}" style="width: 28px; height: 24px; border: 1px solid ${mBorder}; border-radius: 6px; background: transparent; cursor: pointer; padding: 0;" />
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                Secondary
                <input id="agy-color-secondary" type="color" value="${activeSecondaryHex}" style="width: 28px; height: 24px; border: 1px solid ${mBorder}; border-radius: 6px; background: transparent; cursor: pointer; padding: 0;" />
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                Glass Tint
                <input id="agy-color-tint" type="color" value="${activeTintHex}" style="width: 28px; height: 24px; border: 1px solid ${mBorder}; border-radius: 6px; background: transparent; cursor: pointer; padding: 0;" />
              </label>
              <button id="agy-auto-palette-btn" type="button" title="Extract matching Primary, Secondary & Glass Tint colors from the active wallpaper" style="padding: 4px 10px; border-radius: 7px; background: ${mainTheme.primary}; color: ${primaryBtnText}; font-weight: 600; border: 1px solid ${mBorder}; font-size: 11.5px; cursor: pointer;">Auto Palette</button>
              <button id="agy-color-reset" type="button" style="padding: 4px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 11.5px; cursor: pointer;">Reset Colors</button>
            </div>
          </div>
        </div>

        <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Composer & Chat Bubbles (Custom Colors & Shape)</div>
              <div style="font-size: 12px; color: ${mMuted};">Customize chat input box, user bubble, and AI response card colors, radius, opacity & glow live.</div>
            </div>
            <button id="agy-comp-reset" type="button" style="padding: 4px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 11.5px; cursor: pointer;">Reset Composer & Bubbles</button>
          </div>
          <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding-top: 6px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
              Composer BG
              <input id="agy-comp-bg" type="color" value="${activeCompBgHex}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer; padding: 0;" />
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
              Border
              <input id="agy-comp-border" type="color" value="${activeCompBorderHex}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer; padding: 0;" />
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              Radius
              <input id="agy-comp-rad" type="range" min="8" max="32" value="${st.compRadius}" style="width: 72px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-comp-rad-val" style="min-width: 30px;">${st.compRadius}px</span>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              Opacity
              <input id="agy-comp-op" type="range" min="0" max="100" value="${st.compOpacity}" style="width: 72px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-comp-op-val" style="min-width: 34px;">${st.compOpacity}%</span>
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              Glow
              <input id="agy-comp-glow" type="range" min="0" max="100" value="${st.compGlow}" style="width: 68px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-comp-glow-val" style="min-width: 34px;">${st.compGlow}%</span>
            </label>
          </div>
          <div style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap; padding-top: 6px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
              User Bubble
              <input id="agy-ubub-bg" type="color" value="${activeUserBubHex}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer; padding: 0;" />
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
              User Text
              <input id="agy-ubub-text" type="color" value="${activeUserTextHex}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer; padding: 0;" />
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              User Opacity
              <input id="agy-ubub-op" type="range" min="0" max="100" value="${st.userBubOpacity}" style="width: 72px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-ubub-op-val" style="min-width: 34px;">${st.userBubOpacity}%</span>
            </label>
            <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
              <input id="agy-user-borderless" type="checkbox" ${st.userBorderless ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
              No User Box
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
              AI Card BG
              <input id="agy-aibub-bg" type="color" value="${activeAiBubHex}" style="width: 26px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer; padding: 0;" />
            </label>
            <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mMuted};">
              AI Card Opacity
              <input id="agy-aibub-op" type="range" min="0" max="95" value="${st.aiBubOpacity}" style="width: 78px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-aibub-op-val" style="min-width: 34px;">${st.aiBubOpacity}%</span>
            </label>
            <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
              <input id="agy-ai-borderless" type="checkbox" ${st.aiBorderless ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
              No AI Box
            </label>
          </div>
        </div>

        <div style="border: 1px solid ${mBorder}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Wallpaper Slideshow (${(window.__AGY_FOLDER_FILES__ || []).length > 0 ? `${(window.__AGY_FOLDER_FILES__ || []).length} images across ${st.slideshowFolders.length || 1} folder${(st.slideshowFolders.length || 1) > 1 ? 's' : ''}` : `${slideList.length} loaded`})</div>
              <div style="font-size: 12px; color: ${mMuted};">Add one or multiple local folders with ZERO file copying. Single-image mode stays fixed; Folder mode supports Mix/Sequential + Random Start.</div>
            </div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
              <button id="agy-pick-folder-btn" type="button" style="padding: 6px 12px; border-radius: 8px; background: ${mainTheme.primary}; color: ${primaryBtnText}; font-weight: 600; font-size: 12px; border: 1px solid ${mBorder}; cursor: pointer; white-space: nowrap;">
                + Add Folder (Zero-Copy)
              </button>
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                <input id="agy-slide-toggle" type="checkbox" ${st.slideshowOn ? 'checked' : ''} style="accent-color: #f4f4f5; cursor: pointer;" />
                Auto
              </label>
              <select id="agy-slide-order" title="Slideshow playback order" style="background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 4px 8px; font-size: 12px; cursor: pointer;">
                <option value="sequential" ${!st.slideshowShuffle ? 'selected' : ''}>Sequential</option>
                <option value="shuffle" ${st.slideshowShuffle ? 'selected' : ''}>Mix / Shuffle</option>
              </select>
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;" title="In Folder Mode, pick a random starting image whenever opening Antigravity or loading a saved profile">
                <input id="agy-slide-random-start" type="checkbox" ${st.slideshowRandomStart ? 'checked' : ''} style="accent-color: #f4f4f5; cursor: pointer;" />
                Random Start
              </label>
              <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;" title="Smooth WebGL Pixel Dissolve (0% idle GPU)">
                <input id="agy-slide-fx" type="checkbox" ${st.slideshowFx ? 'checked' : ''} style="accent-color: #f4f4f5; cursor: pointer;" />
                Pixel Dissolve
              </label>
              <label style="display: inline-flex; align-items: center; gap: 4px; font-size: 12px; color: ${mLabel};">
                <input id="agy-slide-sec" type="number" min="3" max="86400" step="1" value="${st.slideshowSec}" style="width: 62px; padding: 4px 6px; border-radius: 7px; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; font-size: 12px; text-align: center;" />
                <span>s</span>
              </label>
              <button id="agy-slide-next" type="button" style="padding: 5px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; cursor: pointer;">Next</button>
              ${(st.slideshowFolders.length > 0 || slideList.length > 0) ? `<button id="agy-slide-clear" type="button" style="padding: 5px 9px; border-radius: 7px; background: rgba(239, 68, 68, 0.18); border: 1px solid rgba(239, 68, 68, 0.45); color: #fca5a5; font-size: 11.5px; cursor: pointer;">Clear All</button>` : ''}
            </div>
          </div>
          <div style="display: flex; gap: 8px; align-items: center; padding-top: 6px; border-top: 1px solid ${mDivider};">
            <input id="agy-folder-path-input" type="text" value="" placeholder="Paste a local folder path (e.g. D:\\Gemini\\Editorial) and click + Add Path" style="flex: 1; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 6px 10px; font-size: 12px; font-family: monospace;" />
            <button id="agy-folder-load-btn" type="button" style="padding: 6px 12px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; font-weight: 500; cursor: pointer; white-space: nowrap;">+ Add Path</button>
          </div>
          ${st.slideshowFolders.length > 0 ? `
            <div style="display: flex; flex-direction: column; gap: 5px; padding-top: 2px;">
              ${st.slideshowFolders.map((dir, i) => {
                const cnt = (window.__AGY_FOLDER_COUNTS__ && window.__AGY_FOLDER_COUNTS__[dir] !== undefined) ? window.__AGY_FOLDER_COUNTS__[dir] : null;
                return `
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 5px 10px; border-radius: 7px; background: ${mInputBg}; border: 1px solid ${mBorder}; font-size: 11.5px;">
                    <span style="color: ${mText}; font-family: monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(dir)}">${escapeHtml(dir)}${cnt !== null ? ` <span style="color: ${mMuted}; font-family: inherit;">(${cnt} images)</span>` : ''}</span>
                    <button class="agy-folder-remove-btn" data-folder-idx="${i}" type="button" title="Remove this folder" style="padding: 2px 7px; border-radius: 5px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 12px; cursor: pointer; line-height: 1.2;">&times;</button>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
          <div id="agy-folder-status" style="font-size: 11.5px; color: ${mMuted}; display: none;"></div>
        </div>

        <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 20px; margin-bottom: 6px; display: flex; flex-direction: column; gap: 10px;">
          <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 12px;">
            <div>
              <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Chat Avatars (User & AI Agent)</div>
              <div style="font-size: 12px; color: ${mMuted};">Profile badges rendered beside chat messages (auto-compressed WebP).</div>
            </div>
            <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap;">
              <div style="display: flex; align-items: center; gap: 8px;">
                <div id="agy-user-av-preview" style="width: 30px; height: 30px; border-radius: ${st.avatarRadius}%; border: 1.5px solid ${mainTheme.primary}; background: ${mBtnBg} ${effUserAv ? `url('${safeCssUrl(effUserAv)}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: ${mMuted};">${effUserAv ? '' : 'U'}</div>
                <label style="padding: 4px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                  User
                  <input id="agy-user-av-upload" type="file" accept="image/*" style="display: none;" />
                </label>
                <button id="agy-user-av-clear" type="button" style="padding: 4px 8px; border-radius: 7px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Off</button>
              </div>
              <div style="display: flex; align-items: center; gap: 8px;">
                <div id="agy-agent-av-preview" style="width: 30px; height: 30px; border-radius: ${st.avatarRadius}%; border: 1.5px solid ${mainTheme.secondary || mainTheme.primary}; background: ${mBtnBg} ${effAgentAv ? `url('${safeCssUrl(effAgentAv)}') center/cover no-repeat` : ''}; display: flex; align-items: center; justify-content: center; font-size: 11px; color: ${mMuted};">${effAgentAv ? '' : 'AI'}</div>
                <label style="padding: 4px 10px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mainTheme.borderColor}; color: ${mText}; font-size: 12px; cursor: pointer; white-space: nowrap;">
                  Agent
                  <input id="agy-agent-av-upload" type="file" accept="image/*" style="display: none;" />
                </label>
                <button id="agy-agent-av-clear" type="button" style="padding: 4px 8px; border-radius: 7px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 11.5px; cursor: pointer;">Off</button>
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 20px; flex-wrap: wrap; padding-top: 6px; border-top: 1px solid ${mDivider};">
            <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: ${mMuted};">
              Size
              <input id="agy-av-size" type="range" min="22" max="52" value="${st.avatarSize}" style="width: 100px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-av-size-val" style="min-width: 34px;">${st.avatarSize}px</span>
            </label>
            <label style="display: flex; align-items: center; gap: 8px; font-size: 12px; color: ${mMuted};">
              Corner Radius
              <input id="agy-av-rad" type="range" min="0" max="50" value="${st.avatarRadius}" style="width: 100px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
              <span id="agy-av-rad-val" style="min-width: 34px;">${st.avatarRadius}%</span>
            </label>
          </div>
        </div>
        </div>

        <div id="agy-tab-scenes" style="display: ${activeTab === 'scenes' ? 'block' : 'none'};">
          <div style="border: 1px solid ${mainTheme.borderColor}; background: ${mCardBg}; border-radius: 12px; padding: 14px 18px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 12px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Wallpaper -> Katakana / ASCII Art Studio</div>
                <div style="font-size: 12px; color: ${mMuted};">Turn any photo or slideshow into crisp Katakana / ASCII / Braille / Blocks art. Slide Detail to 100% for maximum 4px HD clarity.</div>
              </div>
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                <label style="padding: 5px 10px; border-radius: 7px; background: ${mainTheme.primary}; color: ${primaryBtnText}; font-weight: 600; font-size: 12px; border: 1px solid ${mBorder}; cursor: pointer; white-space: nowrap;">
                  + Pick Photo
                  <input id="agy-ascii-photo-upload" type="file" accept="image/*" style="display: none;" />
                </label>
                <select id="agy-ascii-mode" style="padding: 5px 8px; border-radius: 7px; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; font-size: 12px; cursor: pointer;">
                  <option value="off" ${st.asciiMode === 'off' ? 'selected' : ''}>Off (Normal Photo)</option>
                  <option value="katakana" ${st.asciiMode === 'katakana' ? 'selected' : ''}>Katakana</option>
                  <option value="ascii" ${st.asciiMode === 'ascii' ? 'selected' : ''}>ASCII</option>
                  <option value="braille" ${st.asciiMode === 'braille' ? 'selected' : ''}>Braille</option>
                  <option value="blocks" ${st.asciiMode === 'blocks' ? 'selected' : ''}>Blocks</option>
                </select>
                <select id="agy-ascii-color" style="padding: 5px 8px; border-radius: 7px; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; font-size: 12px; cursor: pointer;">
                  <option value="true" ${st.asciiColor === 'true' ? 'selected' : ''}>Photo Colors</option>
                  <option value="tint" ${st.asciiColor === 'tint' ? 'selected' : ''}>Theme Tint</option>
                </select>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 16px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid ${mDivider};">
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel}; flex: 1; min-width: 190px;" title="Slide right for maximum HD micro-glyph detail (100% = 4px Ultra HD)">
                Detail
                <input id="agy-ascii-detail" type="range" min="0" max="100" value="${st.asciiDetail}" style="flex: 1; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-ascii-detail-val" style="min-width: 68px; text-align: right; color: ${mMuted};">${st.asciiDetail}% (${asciiDetailToCellPx(st.asciiDetail)}px)</span>
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel};" title="How much original photo detail blends behind the glyphs">
                Clarity
                <input id="agy-ascii-clarity" type="range" min="0" max="45" value="${st.asciiClarity}" style="width: 82px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-ascii-clarity-val" style="min-width: 32px; text-align: right; color: ${mMuted};">${st.asciiClarity}%</span>
              </label>
              <label style="display: flex; align-items: center; gap: 6px; font-size: 12px; color: ${mLabel};" title="Boost glyph brightness for dark wallpapers">
                Bright
                <input id="agy-ascii-boost" type="range" min="80" max="180" value="${st.asciiBoost}" style="width: 82px; cursor: pointer; accent-color: ${mainTheme.primary}; height: 5px;" />
                <span id="agy-ascii-boost-val" style="min-width: 38px; text-align: right; color: ${mMuted};">${st.asciiBoost}%</span>
              </label>
            </div>
            <canvas id="agy-ascii-preview-canvas" width="720" height="280" style="width: 100%; aspect-ratio: 720 / 280; border-radius: 10px; border: 1px solid ${mBorder}; background: #050508; display: block;"></canvas>
          </div>

          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;">
            ${allScenes.map(sc => {
              const isSelected = st.sceneId === sc.id;
              return `
                <div class="agy-scene-card" data-scene="${escapeHtml(sc.id)}" style="position: relative; border-radius: 12px; border: ${isSelected ? mCardSelBorder : '1px solid ' + mBorder}; background: ${mCardBg}; overflow: hidden; cursor: pointer; display: flex; flex-direction: column;">
                  ${sc.id === 'none'
                    ? `<div style="height: 104px; width: 100%; background: ${activeWpThumb ? `url('${safeCssUrl(activeWpThumb)}') center/cover no-repeat` : 'linear-gradient(135deg, #1e1b2e, #09090f)'};"></div>`
                    : `<canvas class="agy-scene-thumb" data-scene="${escapeHtml(sc.id)}" width="240" height="104" style="display: block; width: 100%; height: 104px; background: #06080c;"></canvas>`}
                  <div style="padding: 8px 10px; display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                    <div style="min-width: 0;">
                      <div style="font-size: 12.5px; font-weight: 600; color: ${mText}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${escapeHtml(sc.name)}</div>
                      <div style="font-size: 11px; color: ${mMuted};">${escapeHtml(sc.tag || (sc.isCustom ? 'Custom' : 'Dark'))}</div>
                    </div>
                    <div style="display: flex; align-items: center; gap: 4px; flex-shrink: 0;">
                      ${isSelected ? CHECK_SVG : ''}
                    </div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <div id="agy-tab-git" style="display: ${activeTab === 'git' ? 'block' : 'none'};">
          <div style="border: 1px solid ${mBorder}; background: ${mCardBg}; border-radius: 12px; padding: 14px 18px; margin-bottom: 14px; display: flex; flex-direction: column; gap: 10px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Git Activity Heatmap (Top Bar & Full History)</div>
                <div style="font-size: 12px; color: ${mMuted};">Scan local Git repositories across one or multiple folders (zero API keys, 0% idle CPU).</div>
              </div>
              <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                  <input id="agy-git-enabled" type="checkbox" ${st.gitEnabled ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Show Pill
                </label>
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">
                  <span>Source</span>
                  <select id="agy-git-source" style="background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 6px; padding: 3px 7px; font-size: 11.5px; cursor: pointer;">
                    <option value="hybrid" ${st.gitSource !== 'github' && st.gitSource !== 'local' ? 'selected' : ''}>Hybrid (GitHub + Local)</option>
                    <option value="github" ${st.gitSource === 'github' ? 'selected' : ''}>GitHub Official (gh CLI)</option>
                    <option value="local" ${st.gitSource === 'local' ? 'selected' : ''}>Local Repos Only</option>
                  </select>
                </label>
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel};">
                  <span>Position</span>
                  <select id="agy-git-position" style="background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 6px; padding: 3px 7px; font-size: 11.5px; cursor: pointer;">
                    <option value="top" ${st.gitPosition !== 'bottom' ? 'selected' : ''}>Top Bar (Drop Down)</option>
                    <option value="bottom" ${st.gitPosition === 'bottom' ? 'selected' : ''}>Bottom Composer (Pop Up)</option>
                  </select>
                </label>
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;">
                  <input id="agy-git-pinned" type="checkbox" ${st.gitPinned ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  Pin Open
                </label>
                <label style="display: flex; align-items: center; gap: 5px; font-size: 12px; color: ${mLabel}; cursor: pointer;" title="Filter commits to your global git user.email / user.name">
                  <input id="agy-git-author-only" type="checkbox" ${st.gitAuthorOnly ? 'checked' : ''} style="accent-color: ${mainTheme.primary}; cursor: pointer;" />
                  My Commits Only
                </label>
                <button id="agy-git-refresh-btn" type="button" style="padding: 5px 11px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; font-weight: 500; cursor: pointer;">Refresh Now</button>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; padding-top: 8px; border-top: 1px solid ${mDivider};">
              <button id="agy-git-pick-root-btn" type="button" style="padding: 6px 12px; border-radius: 8px; background: ${mainTheme.primary}; color: ${primaryBtnText}; font-weight: 600; font-size: 12px; border: 1px solid ${mBorder}; cursor: pointer; white-space: nowrap;">+ Add Projects Folder</button>
              <input id="agy-git-root-input" type="text" value="" placeholder="Paste a local projects or repo folder path (e.g. D:\\Projects) and click + Add" style="flex: 1; min-width: 220px; background: ${mInputBg}; color: ${mText}; border: 1px solid ${mBorder}; border-radius: 7px; padding: 6px 10px; font-size: 12px; font-family: monospace;" />
              <button id="agy-git-add-root-btn" type="button" style="padding: 6px 12px; border-radius: 7px; background: ${mBtnBg}; border: 1px solid ${mBorder}; color: ${mText}; font-size: 12px; font-weight: 500; cursor: pointer; white-space: nowrap;">+ Add Path</button>
            </div>
            ${st.gitRoots.length > 0 ? `
              <div style="display: flex; flex-direction: column; gap: 5px;">
                ${st.gitRoots.map((dir, i) => `
                  <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 5px 10px; border-radius: 7px; background: ${mInputBg}; border: 1px solid ${mBorder}; font-size: 11.5px;">
                    <span style="color: ${mText}; font-family: monospace; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;" title="${escapeHtml(dir)}">${escapeHtml(dir)}</span>
                    <button class="agy-git-root-del-btn" data-git-root-idx="${i}" type="button" title="Remove folder" style="padding: 2px 7px; border-radius: 5px; background: transparent; border: 1px solid ${mBorder}; color: ${mMuted}; font-size: 12px; cursor: pointer; line-height: 1.2;">&times;</button>
                  </div>
                `).join('')}
              </div>
            ` : `<div style="font-size: 12px; color: ${mMuted};">No project folders added yet. Click <strong>+ Add Projects Folder</strong> to scan your local Git repositories.</div>`}
            <div id="agy-git-scan-summary" style="font-size: 11.5px; color: ${mMuted};">
              ${window.__AGY_GIT_DATA__ ? `Scanned ${window.__AGY_GIT_DATA__.repoCount} repo(s) · ${window.__AGY_GIT_DATA__.totalCommits.toLocaleString()} total commits across ${window.__AGY_GIT_DATA__.years.length || 0} year(s).` : ''}
            </div>
          </div>

          <div style="border: 1px solid ${mBorder}; background: ${mCardBg}; border-radius: 12px; padding: 14px 18px;">
            <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; margin-bottom: 12px;">
              <div>
                <div style="font-size: 14px; font-weight: 600; color: ${mText}; margin-bottom: 2px;">Heatmap Color Themes (Natural, Soft Multicolor & Custom Single)</div>
                <div style="font-size: 12px; color: ${mMuted};">Pick a curated natural/soft palette, match your active theme, or choose any single custom color.</div>
              </div>
              <label style="display: inline-flex; align-items: center; gap: 7px; font-size: 12px; color: ${mLabel}; cursor: pointer; padding: 4px 10px; border-radius: 8px; background: ${mInputBg}; border: 1px solid ${mBorder};">
                <span>Single Color</span>
                <input id="agy-git-custom-color" type="color" value="${escapeHtml(st.gitCustomColor)}" style="width: 24px; height: 22px; border: 1px solid ${mBorder}; border-radius: 5px; background: transparent; cursor: pointer; padding: 0;" />
              </label>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(225px, 1fr)); gap: 10px;">
              ${GIT_HEATMAP_PALETTES.map(pal => {
                const stops = resolveGitPaletteStops(pal.id, st.gitCustomColor, mainTheme);
                const isSel = st.gitPalette === pal.id;
                return `
                  <button type="button" class="agy-git-palette-card" data-git-palette="${escapeHtml(pal.id)}" style="text-align: left; padding: 10px 12px; border-radius: 10px; background: ${mInputBg}; border: ${isSel ? mCardSelBorder : '1px solid ' + mBorder}; cursor: pointer; display: flex; flex-direction: column; gap: 8px;">
                    <div style="display: flex; justify-content: space-between; align-items: center; gap: 6px;">
                      <span style="font-size: 12.5px; font-weight: 600; color: ${mText};">${escapeHtml(pal.name)}</span>
                      <span style="font-size: 10.5px; color: ${mMuted};">${escapeHtml(pal.tag)}</span>
                    </div>
                    <div style="display: flex; align-items: center; gap: 5px;">
                      <span style="width: 16px; height: 16px; border-radius: 4px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.08);"></span>
                      ${stops.map(c => `<span style="width: 16px; height: 16px; border-radius: 4px; background: ${c};"></span>`).join('')}
                    </div>
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      </div>
    `;

    function updateInputPreviews(bName) {
      const activeTh = THEMES[bName] || THEMES[DEFAULT_THEME_KEY];
      container.querySelectorAll('.agy-input-card').forEach(card => {
        const key = card.dataset.style;
        const outer = card.querySelector('.agy-input-preview-outer');
        if (outer) {
          outer.style.background = key === 'double_gold'
            ? 'linear-gradient(135deg, #f59e0b, #fbbf24)'
            : activeTh.frameBg;
        }
        const inner = card.querySelector('.agy-input-preview-inner');
        if (inner) {
          inner.style.background = key === 'glass'
            ? (activeTh.inputGlassBg || 'rgba(20, 15, 13, 0.45)')
            : (activeTh.inputCardBg || 'rgba(26, 18, 15, 0.92)');
        }
        const sticker = card.querySelector('.agy-input-preview-sticker');
        if (sticker) {
          if (key !== 'minimal' && activeTh.sticker) {
            sticker.style.display = 'block';
            sticker.style.backgroundImage = `url('${activeTh.sticker}')`;
            if (activeTh.isOrnament) {
              sticker.style.top = '-12px';
              sticker.style.width = '72px';
              sticker.style.height = '22px';
              sticker.style.backgroundPosition = 'center';
            } else {
              sticker.style.top = '-22px';
              sticker.style.width = '32px';
              sticker.style.height = '28px';
              sticker.style.backgroundPosition = 'bottom center';
            }
          } else {
            sticker.style.display = 'none';
          }
        }
        const turbo = card.querySelector('.agy-input-preview-turbo');
        if (turbo) {
          turbo.style.color = activeTh.primary;
        }
      });
    }

    const slider = container.querySelector('#agy-dim-slider');
    const valLabel = container.querySelector('#agy-dim-val');
    slider.addEventListener('input', (e) => {
      const v = parseInt(e.target.value, 10);
      valLabel.textContent = v + '%';
      applyTheme({ dimming: v });
    });

    const sideDimSlider = container.querySelector('#agy-sidedim-slider');
    const sideDimVal = container.querySelector('#agy-sidedim-val');
    if (sideDimSlider) {
      sideDimSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (sideDimVal) sideDimVal.textContent = v + '%';
        applyTheme({ sideDim: v });
      });
    }
    const centerDimSlider = container.querySelector('#agy-centerdim-slider');
    const centerDimVal = container.querySelector('#agy-centerdim-val');
    if (centerDimSlider) {
      centerDimSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (centerDimVal) centerDimVal.textContent = v + '%';
        applyTheme({ centerDim: v });
      });
    }
    const centerBlurSlider = container.querySelector('#agy-centerblur-slider');
    const centerBlurVal = container.querySelector('#agy-centerblur-val');
    if (centerBlurSlider) {
      centerBlurSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (centerBlurVal) centerBlurVal.textContent = v + 'px';
        applyTheme({ centerBlur: v });
      });
    }

    const wpToggle = container.querySelector('#agy-wp-toggle');
    wpToggle.addEventListener('change', (e) => {
      applyTheme({ wpEnabled: e.target.checked });
    });

    const wpUpload = container.querySelector('#agy-wp-upload');
    wpUpload.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      compressWallpaperFile(file, (dataUrl) => {
        applyTheme({ customWp: dataUrl, wpEnabled: true });
        const toggle = container.querySelector('#agy-wp-toggle');
        if (toggle) toggle.checked = true;
      });
    });

    container.querySelectorAll('.agy-modal-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        window.__AGY_MODAL_TAB__ = btn.dataset.tab || 'wallpaper';
        renderThemePanels(container);
      });
    });

    // Full-System Saved Profiles (1-click save, switch & delete)
    const profInput = container.querySelector('#agy-profile-name-input');
    const profSaveBtn = container.querySelector('#agy-profile-save-btn');
    if (profSaveBtn) {
      const doSaveProfile = () => {
        const name = (profInput?.value || '').trim() || `Profile ${getSavedProfiles().length + 1}`;
        const list = getSavedProfiles().filter(p => p.name.toLowerCase() !== name.toLowerCase());
        const snap = getState();
        // In Folder Mode, keep profile lightweight and never pin a stale single image
        if (snap.slideshowFolders && snap.slideshowFolders.length > 0) {
          snap.customWp = '';
        }
        list.unshift({ id: 'prof_' + Date.now(), name, state: snap });
        saveProfilesList(list.slice(0, 12));
        renderThemePanels(container);
      };
      profSaveBtn.addEventListener('click', doSaveProfile);
      if (profInput) {
        profInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doSaveProfile(); } });
      }
    }
    container.querySelectorAll('.agy-profile-load-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const pid = btn.dataset.profileId;
        const found = getSavedProfiles().find(p => p.id === pid);
        if (!found || !found.state) return;
        const profFolders = normalizeFoldersList(found.state.slideshowFolders, found.state.slideshowFolder);
        if (profFolders.length > 0) {
          const nextState = {
            ...found.state,
            slideshowFolders: profFolders,
            slideshowFolder: profFolders[0] || '',
            slideshowRandomStart: found.state.slideshowRandomStart !== undefined ? Boolean(found.state.slideshowRandomStart) : true,
            customWp: ''
          };
          applyTheme(nextState);
          const res = await callDaemonAction('listFolders', { folders: profFolders });
          if (res && Array.isArray(res.files) && res.files.length > 0) {
            window.__AGY_FOLDER_FILES__ = res.files;
            window.__AGY_FOLDER_COUNTS__ = res.counts || {};
            const startIdx = pickInitialSlideIdx(res.files.length, nextState, nextState.slideshowIdx || 0);
            await showFolderSlideAt(startIdx);
            syncSlideshowTimer(getState());
          }
        } else {
          // Single-image or procedural scene profile: clear folder pool and apply exact saved wallpaper
          window.__AGY_FOLDER_FILES__ = [];
          window.__AGY_FOLDER_COUNTS__ = {};
          window.__AGY_RUNTIME_WP__ = '';
          applyTheme({ ...found.state, slideshowFolders: [], slideshowFolder: '' });
        }
        renderThemePanels(container);
      });
    });
    container.querySelectorAll('.agy-profile-del-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const delId = btn.dataset.delProfile;
        saveProfilesList(getSavedProfiles().filter(p => p.id !== delId));
        renderThemePanels(container);
      });
    });

    const autoPaletteBtn = container.querySelector('#agy-auto-palette-btn');
    if (autoPaletteBtn) {
      autoPaletteBtn.addEventListener('click', () => {
        const cur = getState();
        const th = THEMES[cur.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
        const srcWp = window.__AGY_RUNTIME_WP__ || cur.customWp || th.wallpaper || '';
        if (!srcWp) return;
        extractWallpaperPalette(srcWp, (pal) => {
          applyTheme(pal);
          renderThemePanels(container);
        });
      });
    }
    const asciiModeEl = container.querySelector('#agy-ascii-mode');
    const asciiColEl = container.querySelector('#agy-ascii-color');
    const asciiDetailEl = container.querySelector('#agy-ascii-detail');
    const asciiDetailVal = container.querySelector('#agy-ascii-detail-val');
    const asciiClarityEl = container.querySelector('#agy-ascii-clarity');
    const asciiClarityVal = container.querySelector('#agy-ascii-clarity-val');
    const asciiBoostEl = container.querySelector('#agy-ascii-boost');
    const asciiBoostVal = container.querySelector('#agy-ascii-boost-val');
    const asciiPhotoUp = container.querySelector('#agy-ascii-photo-upload');
    const asciiPrevCanvas = container.querySelector('#agy-ascii-preview-canvas');

    let asciiPreviewTimer = 0;
    const drawAsciiLivePreview = (overrideSt = {}) => {
      if (!asciiPrevCanvas || activeTab !== 'scenes') return;
      const cur = { ...getState(), ...overrideSt };
      const th = THEMES[cur.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
      const srcWp = window.__AGY_RUNTIME_WP__ || cur.customWp || th.wallpaper || '';
      if (!srcWp) return;
      const im = new Image();
      im.crossOrigin = 'anonymous';
      im.onload = () => {
        if (!document.body.contains(asciiPrevCanvas)) return;
        const cellPx = Math.max(4, Math.round(asciiDetailToCellPx(cur.asciiDetail) * 0.85));
        renderAsciiToCanvas(im, asciiPrevCanvas, {
          mode: cur.asciiMode,
          cellPx,
          clarityPct: cur.asciiClarity,
          boostPct: cur.asciiBoost,
          colorMode: cur.asciiColor,
          primaryHex: cur.customPrimary || th.primary,
          secondaryHex: cur.customSecondary || th.secondary || th.primary
        });
      };
      im.src = srcWp;
    };
    const commitAsciiDebounced = (patch) => {
      drawAsciiLivePreview(patch);
      clearTimeout(asciiPreviewTimer);
      asciiPreviewTimer = setTimeout(() => applyTheme({ ...patch, sceneId: 'none', wpEnabled: true }), 140);
    };

    if (activeTab === 'scenes') drawAsciiLivePreview();
    if (asciiPhotoUp) {
      asciiPhotoUp.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressWallpaperFile(file, (dataUrl) => {
          window.__AGY_RUNTIME_WP__ = '';
          const cur = getState();
          const nextMode = cur.asciiMode === 'off' ? 'katakana' : cur.asciiMode;
          applyTheme({ customWp: dataUrl, asciiMode: nextMode, sceneId: 'none', wpEnabled: true });
          renderThemePanels(container);
        });
      });
    }
    if (asciiModeEl) asciiModeEl.addEventListener('change', (e) => commitAsciiDebounced({ asciiMode: e.target.value }));
    if (asciiColEl) asciiColEl.addEventListener('change', (e) => commitAsciiDebounced({ asciiColor: e.target.value }));
    if (asciiDetailEl) {
      asciiDetailEl.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (asciiDetailVal) asciiDetailVal.textContent = `${v}% (${asciiDetailToCellPx(v)}px)`;
        commitAsciiDebounced({ asciiDetail: v });
      });
    }
    if (asciiClarityEl) {
      asciiClarityEl.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (asciiClarityVal) asciiClarityVal.textContent = `${v}%`;
        commitAsciiDebounced({ asciiClarity: v });
      });
    }
    if (asciiBoostEl) {
      asciiBoostEl.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (asciiBoostVal) asciiBoostVal.textContent = `${v}%`;
        commitAsciiDebounced({ asciiBoost: v });
      });
    }

    // Render live static visual thumbnails on Dark Scenes tab (0% idle CPU)
    if (activeTab === 'scenes') {
      container.querySelectorAll('.agy-scene-thumb').forEach(cv => {
        const sid = cv.dataset.scene;
        const scObj = allScenes.find(s => s.id === sid);
        const cctx = cv.getContext('2d', { alpha: false });
        if (scObj && cctx) {
          const preset = getSceneRenderPreset(scObj, st, mainTheme);
          renderProceduralSceneFrame(cctx, cv.width, cv.height, { ...preset, cellPx: 8, dimAlpha: 0 }, 2.4);
        }
      });
    }
    container.querySelectorAll('.agy-scene-card').forEach(card => {
      card.addEventListener('click', () => {
        applyTheme({ sceneId: card.dataset.scene, scenePaused: false, wpEnabled: true });
        renderThemePanels(container);
      });
    });

    const userAvUpload = container.querySelector('#agy-user-av-upload');
    const userAvPreview = container.querySelector('#agy-user-av-preview');
    const userAvClear = container.querySelector('#agy-user-av-clear');
    const agentAvUpload = container.querySelector('#agy-agent-av-upload');
    const agentAvPreview = container.querySelector('#agy-agent-av-preview');
    const agentAvClear = container.querySelector('#agy-agent-av-clear');

    function syncAvPreview(el, url, fallbackText) {
      if (!el) return;
      if (url) {
        el.style.backgroundImage = `url("${url}")`;
        el.style.backgroundSize = 'cover';
        el.style.backgroundPosition = 'center';
        el.textContent = '';
      } else {
        el.style.backgroundImage = 'none';
        el.textContent = fallbackText;
      }
    }

    if (userAvUpload) {
      userAvUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressAvatarFile(file, (dataUrl) => {
          applyTheme({ userAvatar: dataUrl });
          syncAvPreview(userAvPreview, dataUrl, 'U');
        });
      });
    }
    if (userAvClear) {
      userAvClear.addEventListener('click', () => {
        applyTheme({ userAvatar: 'none' });
        syncAvPreview(userAvPreview, '', 'U');
      });
    }
    if (agentAvUpload) {
      agentAvUpload.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        compressAvatarFile(file, (dataUrl) => {
          applyTheme({ agentAvatar: dataUrl });
          syncAvPreview(agentAvPreview, dataUrl, 'AI');
        });
      });
    }
    if (agentAvClear) {
      agentAvClear.addEventListener('click', () => {
        applyTheme({ agentAvatar: 'none' });
        syncAvPreview(agentAvPreview, '', 'AI');
      });
    }

    const blurSlider = container.querySelector('#agy-blur-slider');
    const blurLabel = container.querySelector('#agy-blur-val');
    if (blurSlider) {
      blurSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (blurLabel) blurLabel.textContent = v + 'px';
        applyTheme({ glassBlur: v });
      });
    }

    // Wallpaper X/Y Position, Zoom, Background Blur controls
    const bindRange = (id, valId, suffix, key) => {
      const el = container.querySelector(id);
      const valEl = container.querySelector(valId);
      if (!el) return;
      el.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (valEl) valEl.textContent = v + suffix;
        applyTheme({ [key]: v });
      });
    };
    bindRange('#agy-wpx-slider', '#agy-wpx-val', '%', 'wpPosX');
    bindRange('#agy-wpy-slider', '#agy-wpy-val', '%', 'wpPosY');
    bindRange('#agy-wpzoom-slider', '#agy-wpzoom-val', '%', 'wpZoom');
    bindRange('#agy-wpblur-slider', '#agy-wpblur-val', 'px', 'wpBlur');

    const wpFitEl = container.querySelector('#agy-wpfit-contain');
    if (wpFitEl) {
      wpFitEl.addEventListener('change', (e) => applyTheme({ wpFitContain: e.target.checked }));
    }

    const wpPosReset = container.querySelector('#agy-wppos-reset');
    if (wpPosReset) {
      wpPosReset.addEventListener('click', () => {
        const def = getSavedDefault();
        applyTheme({ wpPosX: def.wpPosX, wpPosY: def.wpPosY, wpZoom: def.wpZoom, wpBlur: def.wpBlur });
        renderThemePanels(container);
      });
    }

    // Custom Color Pickers (Primary, Secondary, Tint)
    const cPrimary = container.querySelector('#agy-color-primary');
    const cSecondary = container.querySelector('#agy-color-secondary');
    const cTint = container.querySelector('#agy-color-tint');
    const cReset = container.querySelector('#agy-color-reset');
    if (cPrimary) cPrimary.addEventListener('input', (e) => applyTheme({ customPrimary: e.target.value }));
    if (cSecondary) cSecondary.addEventListener('input', (e) => applyTheme({ customSecondary: e.target.value }));
    if (cTint) cTint.addEventListener('input', (e) => applyTheme({ customTint: e.target.value }));
    if (cReset) {
      cReset.addEventListener('click', () => {
        const def = getSavedDefault();
        applyTheme({ customPrimary: def.customPrimary, customSecondary: def.customSecondary, customTint: def.customTint });
        renderThemePanels(container);
      });
    }

    // Composer & Chat Bubble Custom Controls
    const bindColor = (id, key) => {
      const el = container.querySelector(id);
      if (el) el.addEventListener('input', (e) => applyTheme({ [key]: e.target.value }));
    };
    bindColor('#agy-comp-bg', 'compBg');
    bindColor('#agy-comp-border', 'compBorder');
    bindColor('#agy-ubub-bg', 'userBubBg');
    bindColor('#agy-ubub-text', 'userBubText');
    bindColor('#agy-aibub-bg', 'aiBubBg');
    bindRange('#agy-comp-rad', '#agy-comp-rad-val', 'px', 'compRadius');
    bindRange('#agy-comp-op', '#agy-comp-op-val', '%', 'compOpacity');
    bindRange('#agy-comp-glow', '#agy-comp-glow-val', '%', 'compGlow');
    bindRange('#agy-aibub-op', '#agy-aibub-op-val', '%', 'aiBubOpacity');
    bindRange('#agy-ubub-op', '#agy-ubub-op-val', '%', 'userBubOpacity');
    const userBorderlessEl = container.querySelector('#agy-user-borderless');
    if (userBorderlessEl) {
      userBorderlessEl.addEventListener('change', (e) => applyTheme({ userBorderless: e.target.checked }));
    }
    const aiBorderlessEl = container.querySelector('#agy-ai-borderless');
    if (aiBorderlessEl) {
      aiBorderlessEl.addEventListener('change', (e) => applyTheme({ aiBorderless: e.target.checked }));
    }

    const compReset = container.querySelector('#agy-comp-reset');
    if (compReset) {
      compReset.addEventListener('click', () => {
        [STORAGE_COMP_BG, STORAGE_COMP_BORDER, STORAGE_COMP_RADIUS, STORAGE_COMP_OPACITY, STORAGE_COMP_GLOW, STORAGE_USER_BUB_BG, STORAGE_USER_BUB_TEXT, STORAGE_AI_BUB_BG, STORAGE_AI_BUB_OPACITY]
          .forEach(k => localStorage.removeItem(k));
        applyTheme({
          compBg: '', compBorder: '', compRadius: 16, compOpacity: 88, compGlow: 40,
          userBubBg: '', userBubText: '', aiBubBg: '', aiBubOpacity: 72
        });
        renderThemePanels(container);
      });
    }

    // Zero-Copy Local Multi-Folder Slideshow Controls (reads directly from disk via theme_daemon.js)
    const pickFolderBtn = container.querySelector('#agy-pick-folder-btn');
    const folderPathInput = container.querySelector('#agy-folder-path-input');
    const folderLoadBtn = container.querySelector('#agy-folder-load-btn');
    const slideToggle = container.querySelector('#agy-slide-toggle');
    const slideOrder = container.querySelector('#agy-slide-order');
    const slideRandomStart = container.querySelector('#agy-slide-random-start');
    const slideFx = container.querySelector('#agy-slide-fx');
    const slideSec = container.querySelector('#agy-slide-sec');
    const slideNext = container.querySelector('#agy-slide-next');
    const slideClear = container.querySelector('#agy-slide-clear');

    const folderStatusEl = container.querySelector('#agy-folder-status');
    const syncMultiFolders = async (nextFolders, showFirst = true) => {
      const cleanList = normalizeFoldersList(nextFolders, '');
      if (cleanList.length === 0) {
        window.__AGY_FOLDER_FILES__ = [];
        window.__AGY_FOLDER_COUNTS__ = {};
        window.__AGY_RUNTIME_WP__ = '';
        localStorage.removeItem(STORAGE_SLIDESHOW_FOLDER);
        localStorage.removeItem(STORAGE_SLIDESHOW_FOLDERS);
        applyTheme({ slideshowFolders: [], slideshowFolder: '', slideshowOn: false, slideshowIdx: 0, customWp: '' });
        renderThemePanels(container);
        return;
      }
      const res = await callDaemonAction('listFolders', { folders: cleanList });
      if (!res || res._error) {
        if (folderStatusEl) {
          folderStatusEl.style.display = 'block';
          folderStatusEl.textContent = 'Theme daemon did not respond. Restart daemon or check path.';
        }
        return;
      }
      if (!Array.isArray(res.files) || res.files.length === 0) {
        if (folderStatusEl) {
          folderStatusEl.style.display = 'block';
          folderStatusEl.textContent = `No images found inside: ${cleanList.join(', ')}`;
        }
        return;
      }
      window.__AGY_FOLDER_FILES__ = res.files;
      window.__AGY_FOLDER_COUNTS__ = res.counts || {};
      const curSt = getState();
      const startIdx = pickInitialSlideIdx(res.files.length, curSt, 0);
      applyTheme({
        slideshowFolders: res.folders || cleanList,
        slideshowFolder: (res.folders && res.folders[0]) || cleanList[0] || '',
        slideshowOn: res.files.length > 1 ? (curSt.slideshowOn || true) : false,
        slideshowIdx: startIdx,
        customWp: ''
      });
      if (showFirst) {
        await showFolderSlideAt(startIdx);
      }
      renderThemePanels(container);
    };

    if (pickFolderBtn) {
      pickFolderBtn.addEventListener('click', async () => {
        pickFolderBtn.textContent = 'Opening Folder...';
        const res = await callDaemonAction('pickFolder');
        pickFolderBtn.textContent = '+ Add Folder (Zero-Copy)';
        if (!res || res._error) {
          if (folderStatusEl) {
            folderStatusEl.style.display = 'block';
            folderStatusEl.textContent = 'Theme daemon did not respond.';
          }
          return;
        }
        if (!res.folder) return;
        const curFolders = getState().slideshowFolders || [];
        await syncMultiFolders([...curFolders, res.folder], true);
      });
    }
    if (folderLoadBtn && folderPathInput) {
      const doAddPath = async () => {
        const dir = folderPathInput.value.trim().replace(/^"+|"+$/g, '');
        if (!dir) return;
        folderLoadBtn.textContent = 'Adding...';
        const curFolders = getState().slideshowFolders || [];
        await syncMultiFolders([...curFolders, dir], true);
        folderLoadBtn.textContent = '+ Add Path';
      };
      folderLoadBtn.addEventListener('click', doAddPath);
      folderPathInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          doAddPath();
        }
      });
    }
    container.querySelectorAll('.agy-folder-remove-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const remIdx = parseInt(btn.dataset.folderIdx, 10);
        const curFolders = (getState().slideshowFolders || []).filter((_, i) => i !== remIdx);
        await syncMultiFolders(curFolders, curFolders.length > 0);
      });
    });
    if (slideToggle) {
      slideToggle.addEventListener('change', (e) => applyTheme({ slideshowOn: e.target.checked }));
    }
    if (slideOrder) {
      slideOrder.addEventListener('change', (e) => applyTheme({ slideshowShuffle: e.target.value === 'shuffle' }));
    }
    if (slideRandomStart) {
      slideRandomStart.addEventListener('change', (e) => applyTheme({ slideshowRandomStart: e.target.checked }));
    }
    if (slideFx) {
      slideFx.addEventListener('change', (e) => applyTheme({ slideshowFx: e.target.checked }));
    }
    if (slideSec) {
      slideSec.addEventListener('change', (e) => {
        const v = Math.max(3, Math.min(86400, parseInt(e.target.value, 10) || 30));
        e.target.value = String(v);
        applyTheme({ slideshowSec: v });
      });
    }
    if (slideNext) {
      slideNext.addEventListener('click', () => stepSlideshow(1));
    }
    if (slideClear) {
      slideClear.addEventListener('click', async () => {
        window.__AGY_FOLDER_FILES__ = [];
        window.__AGY_FOLDER_COUNTS__ = {};
        window.__AGY_RUNTIME_WP__ = '';
        await saveSlidesToDb([]);
        localStorage.removeItem(STORAGE_SLIDESHOW_FOLDER);
        localStorage.removeItem(STORAGE_SLIDESHOW_FOLDERS);
        applyTheme({ slideshowFolders: [], slideshowFolder: '', slideshowOn: false, slideshowIdx: 0, customWp: '' });
        renderThemePanels(container);
      });
    }

    const avSizeSlider = container.querySelector('#agy-av-size');
    const avSizeVal = container.querySelector('#agy-av-size-val');
    if (avSizeSlider) {
      avSizeSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (avSizeVal) avSizeVal.textContent = v + 'px';
        applyTheme({ avatarSize: v });
      });
    }

    const avRadSlider = container.querySelector('#agy-av-rad');
    const avRadVal = container.querySelector('#agy-av-rad-val');
    if (avRadSlider) {
      avRadSlider.addEventListener('input', (e) => {
        const v = parseInt(e.target.value, 10);
        if (avRadVal) avRadVal.textContent = v + '%';
        if (userAvPreview) userAvPreview.style.borderRadius = v + '%';
        if (agentAvPreview) agentAvPreview.style.borderRadius = v + '%';
        applyTheme({ avatarRadius: v });
      });
    }

    const exportBtn = container.querySelector('#agy-export-btn');
    const importToggle = container.querySelector('#agy-import-toggle');
    const importBox = container.querySelector('#agy-import-box');
    const importText = container.querySelector('#agy-import-text');
    const importApply = container.querySelector('#agy-import-apply');
    const importMsg = container.querySelector('#agy-import-msg');

    if (exportBtn) {
      exportBtn.addEventListener('click', () => {
        const json = JSON.stringify(getState(), null, 2);
        if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
          navigator.clipboard.writeText(json).then(() => {
            exportBtn.textContent = 'Copied ✓';
            setTimeout(() => { exportBtn.textContent = 'Export JSON'; }, 1500);
          }).catch(() => {
            if (importBox && importText) {
              importBox.style.display = 'flex';
              importText.value = json;
              importText.select();
            }
          });
        } else if (importBox && importText) {
          importBox.style.display = 'flex';
          importText.value = json;
          importText.select();
        }
      });
    }
    if (importToggle && importBox) {
      importToggle.addEventListener('click', () => {
        importBox.style.display = importBox.style.display === 'none' ? 'flex' : 'none';
        if (importMsg) importMsg.textContent = '';
      });
    }
    if (importApply && importText) {
      importApply.addEventListener('click', () => {
        try {
          const parsed = JSON.parse(importText.value.trim());
          if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
            throw new Error('Config must be a JSON object');
          }
          const allowed = {};
          const keys = ['themeName', 'bubbleName', 'inputStyle', 'dimming', 'wpEnabled', 'customWp', 'userAvatar', 'agentAvatar', 'glassBlur', 'avatarSize', 'avatarRadius'];
          keys.forEach((k) => {
            if (parsed[k] !== undefined) allowed[k] = parsed[k];
          });
          applyTheme(allowed);
          renderThemePanels(container);
        } catch (err) {
          if (importMsg) importMsg.textContent = 'Invalid JSON: ' + err.message;
        }
      });
    }

    const saveDefaultBtn = container.querySelector('#agy-save-default-btn');
    if (saveDefaultBtn) {
      saveDefaultBtn.addEventListener('click', () => {
        try {
          localStorage.setItem(STORAGE_SAVED_DEFAULT, JSON.stringify(getState()));
          saveDefaultBtn.textContent = 'Saved ✓';
          setTimeout(() => { saveDefaultBtn.textContent = 'Save Default'; }, 1500);
        } catch (e) {}
      });
    }

    const resetBtn = container.querySelector('#agy-reset-btn');
    resetBtn.addEventListener('click', () => {
      const def = getSavedDefault();
      applyTheme(def);
      renderThemePanels(container);
    });

    // Git Activity Tab Event Handlers
    const gitEnabledEl = container.querySelector('#agy-git-enabled');
    const gitSourceEl = container.querySelector('#agy-git-source');
    const gitPositionEl = container.querySelector('#agy-git-position');
    const gitPinnedEl = container.querySelector('#agy-git-pinned');
    const gitAuthorEl = container.querySelector('#agy-git-author-only');
    const gitRefreshBtn = container.querySelector('#agy-git-refresh-btn');
    const gitPickRootBtn = container.querySelector('#agy-git-pick-root-btn');
    const gitRootInput = container.querySelector('#agy-git-root-input');
    const gitAddRootBtn = container.querySelector('#agy-git-add-root-btn');
    const gitCustomColorEl = container.querySelector('#agy-git-custom-color');

    if (gitEnabledEl) {
      gitEnabledEl.addEventListener('change', (e) => applyTheme({ gitEnabled: e.target.checked }));
    }
    if (gitSourceEl) {
      gitSourceEl.addEventListener('change', async (e) => {
        applyTheme({ gitSource: e.target.value });
        await fetchGitActivity(true);
        renderThemePanels(container);
      });
    }
    if (gitPositionEl) {
      gitPositionEl.addEventListener('change', (e) => {
        const oldPill = document.getElementById('agy-topbar-git-pill');
        if (oldPill) oldPill.remove();
        applyTheme({ gitPosition: e.target.value });
      });
    }
    if (gitPinnedEl) {
      gitPinnedEl.addEventListener('change', (e) => {
        window.__AGY_GIT_OPEN__ = e.target.checked;
        applyTheme({ gitPinned: e.target.checked });
      });
    }
    if (gitAuthorEl) {
      gitAuthorEl.addEventListener('change', async (e) => {
        applyTheme({ gitAuthorOnly: e.target.checked });
        await fetchGitActivity(true);
        renderThemePanels(container);
      });
    }
    if (gitRefreshBtn) {
      gitRefreshBtn.addEventListener('click', async () => {
        gitRefreshBtn.textContent = 'Scanning...';
        await fetchGitActivity(true);
        gitRefreshBtn.textContent = 'Refresh Now';
        renderThemePanels(container);
      });
    }
    const addGitRootDir = async (dir) => {
      const clean = String(dir || '').trim().replace(/^"+|"+$/g, '');
      if (!clean) return;
      const nextRoots = normalizeFoldersList([...(getState().gitRoots || []), clean], '');
      applyTheme({ gitRoots: nextRoots });
      await fetchGitActivity(true);
      renderThemePanels(container);
    };
    if (gitPickRootBtn) {
      gitPickRootBtn.addEventListener('click', async () => {
        gitPickRootBtn.textContent = 'Opening Folder...';
        const res = await callDaemonAction('pickFolder');
        gitPickRootBtn.textContent = '+ Add Projects Folder';
        if (res && res.folder) await addGitRootDir(res.folder);
      });
    }
    if (gitAddRootBtn && gitRootInput) {
      const doAdd = async () => {
        const val = gitRootInput.value.trim();
        if (!val) return;
        gitAddRootBtn.textContent = 'Scanning...';
        await addGitRootDir(val);
        gitAddRootBtn.textContent = '+ Add Path';
      };
      gitAddRootBtn.addEventListener('click', doAdd);
      gitRootInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); doAdd(); } });
    }
    container.querySelectorAll('.agy-git-root-del-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const idx = parseInt(btn.dataset.gitRootIdx, 10);
        const nextRoots = (getState().gitRoots || []).filter((_, i) => i !== idx);
        applyTheme({ gitRoots: nextRoots });
        await fetchGitActivity(true);
        renderThemePanels(container);
      });
    });
    container.querySelectorAll('.agy-git-palette-card').forEach(card => {
      card.addEventListener('click', () => {
        const palId = card.dataset.gitPalette || 'aurora_soft';
        applyTheme({ gitPalette: palId });
        renderThemePanels(container);
      });
    });
    if (gitCustomColorEl) {
      gitCustomColorEl.addEventListener('input', (e) => {
        applyTheme({ gitCustomColor: e.target.value, gitPalette: 'custom_single' });
      });
      gitCustomColorEl.addEventListener('change', () => renderThemePanels(container));
    }
  }

  // ===== Git Activity Heatmap Engine (Top Bar Pill + Hover/Click-Lock Strip + Dynamic Per-Project Hover Tooltip) =====
  window.__AGY_GIT_DATA__ = window.__AGY_GIT_DATA__ || null;
  window.__AGY_GIT_LOADING__ = window.__AGY_GIT_LOADING__ || false;
  window.__AGY_GIT_OPEN__ = window.__AGY_GIT_OPEN__ || false;
  window.__AGY_GIT_LOCKED__ = window.__AGY_GIT_LOCKED__ || false;
  window.__AGY_GIT_HOVER_TIMER__ = window.__AGY_GIT_HOVER_TIMER__ || 0;

  function cancelGitHoverClose() {
    if (window.__AGY_GIT_HOVER_TIMER__) {
      clearTimeout(window.__AGY_GIT_HOVER_TIMER__);
      window.__AGY_GIT_HOVER_TIMER__ = 0;
    }
  }

  function scheduleGitHoverClose() {
    cancelGitHoverClose();
    window.__AGY_GIT_HOVER_TIMER__ = setTimeout(() => {
      window.__AGY_GIT_HOVER_TIMER__ = 0;
      const cur = getState();
      if (!window.__AGY_GIT_LOCKED__ && !cur.gitPinned) {
        window.__AGY_GIT_OPEN__ = false;
        const bar = document.getElementById('agy-git-heatmap-bar');
        if (bar) bar.remove();
        hideGitDayTooltip();
      }
    }, 260);
  }

  function formatLocalYmd(dateObj) {
    const y = dateObj.getFullYear();
    const m = String(dateObj.getMonth() + 1).padStart(2, '0');
    const d = String(dateObj.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function computeGitSummaryStats(data) {
    const days = (data && data.days) || {};
    const todayStr = formatLocalYmd(new Date());
    const todayCount = (days[todayStr] && days[todayStr].total) || 0;
    const activeDays = Object.keys(days).length;
    let streak = 0;
    const cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    if (!days[formatLocalYmd(cursor)]) cursor.setDate(cursor.getDate() - 1);
    while (days[formatLocalYmd(cursor)]) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }
    return { todayStr, todayCount, activeDays, streak };
  }

  async function fetchGitActivity(force = false) {
    const st = getState();
    const roots = st.gitRoots || [];
    const loadAge = Date.now() - (window.__AGY_GIT_LOADING_AT__ || 0);
    if (window.__AGY_GIT_LOADING__ && !force && loadAge < 35000) return window.__AGY_GIT_DATA__;
    window.__AGY_GIT_LOADING__ = true;
    window.__AGY_GIT_LOADING_AT__ = Date.now();
    const baseMain0 = THEMES[st.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const mTheme0 = { ...baseMain0, primary: st.customPrimary || baseMain0.primary, secondary: st.customSecondary || baseMain0.secondary };
    if (!window.__AGY_GIT_DATA__ && (window.__AGY_GIT_OPEN__ || st.gitPinned)) renderGitHeatmapBar(st, mTheme0);
    const res = await callDaemonAction('scanGitActivity', { roots, authorOnly: st.gitAuthorOnly, force, source: st.gitSource || 'hybrid' });
    window.__AGY_GIT_LOADING__ = false;
    if (res && !res._error) {
      window.__AGY_GIT_DATA__ = res;
      window.__AGY_GIT_LAST_SYNC__ = Date.now();
    }
    const cur = getState();
    const baseMain = THEMES[cur.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const mTheme = { ...baseMain, primary: cur.customPrimary || baseMain.primary, secondary: cur.customSecondary || baseMain.secondary };
    syncTopBarGitPill(cur, mTheme);
    if (window.__AGY_GIT_OPEN__ || cur.gitPinned) renderGitHeatmapBar(cur, mTheme);
    return window.__AGY_GIT_DATA__;
  }

  // Real-time push receiver: daemon pushes instant updates within 8s whenever any local repo gets a new commit
  window.__AGY_ON_GIT_PUSH__ = (payload) => {
    if (!payload || payload._error) return;
    window.__AGY_GIT_DATA__ = payload;
    window.__AGY_GIT_LAST_SYNC__ = Date.now();
    window.__AGY_GIT_LOADING__ = false;
    const cur = getState();
    if (!cur.gitEnabled) return;
    const baseMain = THEMES[cur.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const mTheme = { ...baseMain, primary: cur.customPrimary || baseMain.primary, secondary: cur.customSecondary || baseMain.secondary };
    syncTopBarGitPill(cur, mTheme);
    if (window.__AGY_GIT_OPEN__ || cur.gitPinned) renderGitHeatmapBar(cur, mTheme);
  };

  function fetchGitActivityIfStale(maxAgeMs = 15000) {
    const cur = getState();
    if (!cur.gitEnabled) return;
    const last = window.__AGY_GIT_LAST_SYNC__ || 0;
    const noData = !window.__AGY_GIT_DATA__ || window.__AGY_GIT_DATA__.repoCount === 0;
    if (noData || (Date.now() - last) >= maxAgeMs) {
      fetchGitActivity(false);
    }
  }

  function setupGitAutoSync() {
    if (window.__AGY_GIT_SYNC_TIMER__) {
      clearInterval(window.__AGY_GIT_SYNC_TIMER__);
      window.__AGY_GIT_SYNC_TIMER__ = 0;
    }
    if (window.__AGY_GIT_SYNC_AC__) {
      try { window.__AGY_GIT_SYNC_AC__.abort(); } catch (e) {}
    }
    window.__AGY_GIT_SYNC_AC__ = new AbortController();
    const sig = window.__AGY_GIT_SYNC_AC__.signal;

    // Periodic 60s incremental sync (daemon checks .git mtime in <0.5ms per repo, 0% idle CPU)
    window.__AGY_GIT_SYNC_TIMER__ = setInterval(() => {
      if (document.hidden) return;
      fetchGitActivityIfStale(55000);
    }, 60000);

    // Instant refresh when returning from VS Code / terminal or waking laptop
    window.addEventListener('focus', () => fetchGitActivityIfStale(15000), { signal: sig });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) fetchGitActivityIfStale(15000);
    }, { signal: sig });
  }

  function ensureGitTooltipEl() {
    let tip = document.getElementById('agy-git-tooltip');
    if (!tip) {
      tip = document.createElement('div');
      tip.id = 'agy-git-tooltip';
      tip.style.cssText = 'position:fixed;z-index:2147483647;pointer-events:none;display:none;min-width:190px;max-width:290px;padding:10px 12px;border-radius:10px;background:#141216;border:1px solid rgba(255,255,255,0.16);color:#f4f4f5;font-size:11.5px;line-height:1.45;font-family:system-ui,-apple-system,sans-serif;';
      document.body.appendChild(tip);
    }
    return tip;
  }

  function showGitDayTooltip(e, ymd, info, stops) {
    const tip = ensureGitTooltipEl();
    const dParts = ymd.split('-').map(Number);
    const dt = new Date(dParts[0], (dParts[1] || 1) - 1, dParts[2] || 1);
    const prettyDate = dt.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
    const total = info ? info.total : 0;
    const reposObj = (info && info.repos) || {};
    const repoEntries = Object.entries(reposObj).sort((a, b) => b[1] - a[1]);

    let html = `<div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:${repoEntries.length ? '7px' : '0'};padding-bottom:${repoEntries.length ? '6px' : '0'};border-bottom:${repoEntries.length ? '1px solid rgba(255,255,255,0.1)' : 'none'};">`;
    html += `<span style="font-weight:600;color:#fafafa;">${escapeHtml(prettyDate)}</span>`;
    html += `<span style="font-weight:700;color:${total > 0 ? stops[3] : '#a1a1aa'};">${total} commit${total === 1 ? '' : 's'}</span>`;
    html += `</div>`;
    if (repoEntries.length > 0) {
      html += `<div style="display:flex;flex-direction:column;gap:4px;">`;
      repoEntries.forEach(([rName, cnt], idx) => {
        const dotColor = stops[Math.min(3, Math.max(0, 3 - (idx % 4)))];
        html += `<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">`;
        html += `<span style="display:inline-flex;align-items:center;gap:6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#e4e4e7;"><span style="width:7px;height:7px;border-radius:2px;background:${dotColor};flex-shrink:0;"></span><span style="overflow:hidden;text-overflow:ellipsis;">${escapeHtml(rName)}</span></span>`;
        html += `<span style="font-weight:600;color:#fafafa;flex-shrink:0;">${cnt}</span>`;
        html += `</div>`;
      });
      html += `</div>`;
    } else {
      html += `<div style="color:#a1a1aa;font-size:11px;margin-top:2px;">No commits on this day</div>`;
    }
    tip.innerHTML = html;
    tip.style.display = 'block';
    const rect = tip.getBoundingClientRect();
    let x = e.clientX + 14;
    let y = e.clientY + 14;
    if (x + rect.width > window.innerWidth - 10) x = Math.max(10, e.clientX - rect.width - 14);
    if (y + rect.height > window.innerHeight - 10) y = Math.max(10, e.clientY - rect.height - 14);
    tip.style.left = `${x}px`;
    tip.style.top = `${y}px`;
  }

  function hideGitDayTooltip() {
    const tip = document.getElementById('agy-git-tooltip');
    if (tip) tip.style.display = 'none';
  }

  function syncTopBarGitPill(st, mainTheme) {
    const existing = document.getElementById('agy-topbar-git-pill');
    if (!st.gitEnabled) {
      if (existing) existing.remove();
      return;
    }
    const isBottom = st.gitPosition === 'bottom';
    let targetHost = null;
    let insertBeforeEl = null;
    if (isBottom) {
      const compScope = document.querySelector('.surface-composer-card') || document.querySelector('.surface-composer') || document;
      const permBtn = compScope.querySelector('[data-testid="permissions-selector-trigger"]');
      if (permBtn && permBtn.parentElement) {
        targetHost = permBtn.parentElement;
        insertBeforeEl = permBtn;
      } else {
        const compToolbar = compScope.querySelector('[data-testid="input-box-bottom-toolbar"]');
        if (compToolbar) targetHost = compToolbar.querySelector('.ml-auto') || compToolbar;
      }
    }
    if (!targetHost) {
      targetHost = document.querySelector('[data-testid="pane-titlebar-toolbar"]')
        || document.querySelector('.agy-shell [class*="@container/titlebar"]');
    }
    if (!targetHost) return;

    const stops = resolveGitPaletteStops(st.gitPalette, st.gitCustomColor, mainTheme);
    const stats = computeGitSummaryStats(window.__AGY_GIT_DATA__);
    let pill = existing;
    if (pill && pill.parentNode !== targetHost) {
      pill.remove();
      pill = null;
    }
    if (!pill) {
      pill = document.createElement('button');
      pill.id = 'agy-topbar-git-pill';
      pill.type = 'button';
      const baseStyle = isBottom
        ? 'display:inline-flex;align-items:center;gap:5px;margin-right:4px;padding:0 8px;height:26px;border-radius:7px;background:transparent;border:none;color:rgba(248,250,252,0.88);font-size:11.5px;font-weight:600;cursor:pointer;flex-shrink:0;transition:background-color 0.15s ease;'
        : 'display:inline-flex;align-items:center;gap:5px;margin-right:6px;padding:2px 8px;height:26px;border-radius:8px;background:rgba(12,10,12,0.38);border:none;color:rgba(248,250,252,0.92);font-size:11.5px;font-weight:600;cursor:pointer;-webkit-app-region:no-drag;app-region:no-drag;transition:background-color 0.15s ease;';
      pill.style.cssText = baseStyle;
      pill.addEventListener('mouseenter', () => {
        pill.style.background = 'rgba(255,255,255,0.12)';
        cancelGitHoverClose();
        const cur = getState();
        if (!window.__AGY_GIT_OPEN__ && !cur.gitPinned) {
          window.__AGY_GIT_OPEN__ = true;
          const bMain = THEMES[cur.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
          const mTh = { ...bMain, primary: cur.customPrimary || bMain.primary, secondary: cur.customSecondary || bMain.secondary };
          renderGitHeatmapBar(cur, mTh);
        }
        fetchGitActivityIfStale(15000);
      });
      pill.addEventListener('mouseleave', () => {
        pill.style.background = isBottom ? 'transparent' : 'rgba(12,10,12,0.38)';
        scheduleGitHoverClose();
      });
      pill.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        cancelGitHoverClose();
        const cur = getState();
        if (window.__AGY_GIT_LOCKED__ || cur.gitPinned) {
          window.__AGY_GIT_LOCKED__ = false;
          window.__AGY_GIT_OPEN__ = false;
          if (cur.gitPinned) applyTheme({ gitPinned: false });
          else {
            const bar = document.getElementById('agy-git-heatmap-bar');
            if (bar) bar.remove();
            hideGitDayTooltip();
          }
        } else {
          window.__AGY_GIT_LOCKED__ = true;
          window.__AGY_GIT_OPEN__ = true;
          const bMain = THEMES[cur.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
          const mTh = { ...bMain, primary: cur.customPrimary || bMain.primary, secondary: cur.customSecondary || bMain.secondary };
          renderGitHeatmapBar(cur, mTh);
          fetchGitActivityIfStale(15000);
        }
      });
      if (isBottom) {
        if (insertBeforeEl && insertBeforeEl.parentNode === targetHost) {
          targetHost.insertBefore(pill, insertBeforeEl);
        } else {
          targetHost.insertBefore(pill, targetHost.firstChild);
        }
      } else {
        const wpCtrl = document.getElementById('agy-topbar-wp-controls');
        if (wpCtrl && wpCtrl.parentNode === targetHost) {
          targetHost.insertBefore(pill, wpCtrl.nextSibling);
        } else {
          targetHost.insertBefore(pill, targetHost.firstChild);
        }
      }
    }
    const labelText = window.__AGY_GIT_DATA__ ? `${stats.todayCount}` : 'Git';
    pill.title = window.__AGY_GIT_DATA__
      ? `Git Activity — Today: ${stats.todayCount} · Streak: ${stats.streak}d · Total: ${window.__AGY_GIT_DATA__.totalCommits.toLocaleString()} (Hover to preview, click to lock)`
      : 'Git Activity Heatmap (Hover to preview, click to lock)';
    pill.innerHTML = `
      <span style="display:inline-grid;grid-template-columns:repeat(2,5px);gap:1.5px;">
        <span style="width:5px;height:5px;border-radius:1.5px;background:${stops[0]};"></span>
        <span style="width:5px;height:5px;border-radius:1.5px;background:${stops[2]};"></span>
        <span style="width:5px;height:5px;border-radius:1.5px;background:${stops[1]};"></span>
        <span style="width:5px;height:5px;border-radius:1.5px;background:${stops[3]};"></span>
      </span>
      <span>${escapeHtml(labelText)}</span>
    `;
  }

  function positionGitHeatmapBar(bar, st) {
    if (!bar) return;
    const isBottom = st.gitPosition === 'bottom';
    const centerPane = document.querySelector('[data-main-content-body="true"]');
    const compCard = document.querySelector('.surface-composer-card') || document.querySelector('.surface-composer');
    const pad = 12;

    if (isBottom && compCard) {
      const cr = compCard.getBoundingClientRect();
      const maxW = Math.max(280, Math.min(cr.width, window.innerWidth - 24));
      const left = Math.max(12, Math.min(cr.left, window.innerWidth - maxW - 12));
      const bottomPx = Math.max(68, window.innerHeight - cr.top + 8);
      bar.style.left = `${Math.round(left)}px`;
      bar.style.width = `${Math.round(maxW)}px`;
      bar.style.top = 'auto';
      bar.style.bottom = `${Math.round(bottomPx)}px`;
      bar.style.transform = 'none';
      return;
    }

    if (centerPane) {
      const pr = centerPane.getBoundingClientRect();
      if (pr.width > 240) {
        const availW = Math.max(280, pr.width - pad * 2);
        const w = Math.min(availW, 820);
        const left = pr.left + (pr.width - w) / 2;
        bar.style.left = `${Math.round(Math.max(10, left))}px`;
        bar.style.width = `${Math.round(w)}px`;
        bar.style.top = '42px';
        bar.style.bottom = 'auto';
        bar.style.transform = 'none';
        return;
      }
    }

    bar.style.left = '50%';
    bar.style.transform = 'translateX(-50%)';
    bar.style.width = 'min(calc(100vw - 36px), 780px)';
    bar.style.top = '42px';
    bar.style.bottom = 'auto';
  }

  function ensureGitResizeObserver() {
    if (window.__AGY_GIT_RO__) return;
    const update = () => {
      const bar = document.getElementById('agy-git-heatmap-bar');
      if (bar) positionGitHeatmapBar(bar, getState());
    };
    window.addEventListener('resize', update);
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(update);
      const pane = document.querySelector('[data-main-content-body="true"]');
      if (pane) ro.observe(pane);
      const comp = document.querySelector('.surface-composer-card');
      if (comp) ro.observe(comp);
      window.__AGY_GIT_RO__ = ro;
    }
  }

  function renderGitHeatmapBar(st, mainTheme) {
    if (!document.body) return;
    let bar = document.getElementById('agy-git-heatmap-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'agy-git-heatmap-bar';
      document.body.appendChild(bar);
    }

    const tRgb = hexToRgb(st.customTint);
    const ovStr = tRgb ? `${tRgb[0]}, ${tRgb[1]}, ${tRgb[2]}` : (mainTheme.overlayRgb || '14, 12, 16');
    const stops = resolveGitPaletteStops(st.gitPalette, st.gitCustomColor, mainTheme);
    const data = window.__AGY_GIT_DATA__;
    const daysMap = (data && data.days) || {};
    const years = (data && data.years) || [];
    const stats = computeGitSummaryStats(data);
    const selYear = st.gitYear || 'recent';

    // Build date range for selected view: 'recent' (Last 52w), 'all' (full history), or specific year
    const today = new Date();
    today.setHours(12, 0, 0, 0);
    let startDate = new Date(today);
    let endDate = new Date(today);

    if (selYear === 'all' && years.length > 0) {
      const allDates = Object.keys(daysMap).sort();
      if (allDates.length > 0) {
        const p = allDates[0].split('-').map(Number);
        startDate = new Date(p[0], (p[1] || 1) - 1, p[2] || 1, 12, 0, 0);
      } else {
        startDate.setDate(startDate.getDate() - 364);
      }
    } else if (/^\d{4}$/.test(selYear)) {
      const yNum = parseInt(selYear, 10);
      startDate = new Date(yNum, 0, 1, 12, 0, 0);
      endDate = yNum === today.getFullYear() ? new Date(today) : new Date(yNum, 11, 31, 12, 0, 0);
    } else {
      startDate.setDate(startDate.getDate() - 364);
    }
    // Align startDate back to Sunday
    startDate.setDate(startDate.getDate() - startDate.getDay());

    // Build weeks matrix and dynamic quantile thresholds for soft color intensity
    const weeks = [];
    const cur = new Date(startDate);
    const nonZeroCounts = [];
    let rangeTotal = 0;
    let rangeActive = 0;
    while (cur <= endDate) {
      const week = [];
      for (let dow = 0; dow < 7; dow++) {
        const ymd = formatLocalYmd(cur);
        const inRange = cur <= endDate;
        const info = inRange ? (daysMap[ymd] || null) : null;
        const cnt = info ? info.total : 0;
        if (cnt > 0) {
          nonZeroCounts.push(cnt);
          rangeTotal += cnt;
          rangeActive += 1;
        }
        week.push({ ymd, inRange, cnt, info, month: cur.getMonth(), day: cur.getDate(), year: cur.getFullYear() });
        cur.setDate(cur.getDate() + 1);
      }
      weeks.push(week);
    }

    nonZeroCounts.sort((a, b) => a - b);
    const q = (p) => nonZeroCounts.length ? nonZeroCounts[Math.min(nonZeroCounts.length - 1, Math.floor(nonZeroCounts.length * p))] : 1;
    const t1 = Math.max(1, q(0.25));
    const t2 = Math.max(t1 + 1, q(0.55));
    const t3 = Math.max(t2 + 1, q(0.82));
    const levelFor = (c) => {
      if (!c || c <= 0) return 0;
      if (c <= t1) return 1;
      if (c <= t2) return 2;
      if (c <= t3) return 3;
      return 4;
    };

    const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const palObj = GIT_HEATMAP_PALETTES.find(p => p.id === st.gitPalette) || GIT_HEATMAP_PALETTES[2];

    const cRgb = hexToRgb(st.compBg) || hexToRgb(st.customTint);
    const surfaceBg = cRgb ? `rgb(${cRgb[0]}, ${cRgb[1]}, ${cRgb[2]})` : `rgb(${ovStr})`;
    const ctrlBg = 'rgba(255,255,255,0.065)';

    bar.style.cssText = `position:fixed;box-sizing:border-box;z-index:9998;border-radius:14px;background:${surfaceBg};border:none;color:#f4f4f5;padding:9px 12px 8px 12px;font-family:system-ui,-apple-system,sans-serif;-webkit-app-region:no-drag;app-region:no-drag;`;
    positionGitHeatmapBar(bar, st);
    ensureGitResizeObserver();

    if (!bar.dataset.agyHoverBound) {
      bar.dataset.agyHoverBound = '1';
      bar.addEventListener('mouseenter', () => cancelGitHoverClose());
      bar.addEventListener('mouseleave', () => scheduleGitHoverClose());
    }

    const hasData = Boolean(data && (data.repoCount > 0 || data.totalCommits > 0));
    const yearOpts = [
      { val: 'recent', label: 'Last 12m' },
      { val: 'all', label: 'All' },
      ...years.map(y => ({ val: String(y), label: String(y) }))
    ];

    bar.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:6px;">
        <div style="display:flex;align-items:center;gap:7px;flex-wrap:wrap;">
          <span style="font-size:12px;font-weight:700;color:#fafafa;">Git</span>
          ${hasData ? `
            <span style="font-size:11px;color:#d4d4d8;"><strong>${rangeTotal.toLocaleString()}</strong></span>
            <span style="font-size:10.5px;color:#71717a;">·</span>
            <span style="font-size:11px;color:#a1a1aa;">${rangeActive}d</span>
            <span style="font-size:10.5px;color:#71717a;">·</span>
            <span style="font-size:11px;color:${stops[3]};font-weight:600;">${stats.streak}d streak</span>
            <span style="font-size:10.5px;color:#71717a;">·</span>
            <span style="font-size:11px;color:#a1a1aa;">${data.repoCount} repos</span>
          ` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;">
          <select id="agy-git-year-sel" style="background:${ctrlBg};color:#e4e4e7;border:none;border-radius:6px;padding:3px 6px;font-size:11px;cursor:pointer;outline:none;">
            ${yearOpts.map(o => `<option value="${o.val}" style="background:#18181b;color:#f4f4f5;" ${selYear === o.val ? 'selected' : ''}>${o.label}</option>`).join('')}
          </select>
          <button id="agy-git-bar-pin" type="button" title="Pin open" style="padding:3px 7px;border-radius:6px;background:${st.gitPinned ? mainTheme.primary : ctrlBg};color:${st.gitPinned ? '#090d16' : '#e4e4e7'};border:none;font-size:11px;font-weight:600;cursor:pointer;">${st.gitPinned ? 'Pinned' : 'Pin'}</button>
          <button id="agy-git-bar-refresh" type="button" title="Rescan repos" style="padding:3px 7px;border-radius:6px;background:${ctrlBg};color:#e4e4e7;border:none;font-size:11px;cursor:pointer;">Refresh</button>
          <button id="agy-git-bar-settings" type="button" title="Themes, Position & Folders" style="padding:3px 7px;border-radius:6px;background:${ctrlBg};color:#e4e4e7;border:none;font-size:11px;cursor:pointer;">Themes</button>
          <button id="agy-git-bar-close" type="button" title="Close" style="padding:2px 6px;border-radius:6px;background:transparent;color:#a1a1aa;border:none;font-size:13px;line-height:1;cursor:pointer;">&times;</button>
        </div>
      </div>
      ${window.__AGY_GIT_LOADING__ && !hasData ? `
        <div style="padding:14px;text-align:center;font-size:11.5px;color:#a1a1aa;">Scanning local Git repositories...</div>
      ` : (!hasData ? `
        <div style="padding:12px;text-align:center;border-radius:8px;background:rgba(255,255,255,0.04);font-size:11.5px;color:#d4d4d8;">
          No Git repositories found.
          <button id="agy-git-bar-setup-btn" type="button" style="margin-left:8px;padding:3px 9px;border-radius:6px;background:${mainTheme.primary};color:#090d16;font-weight:600;font-size:11px;border:none;cursor:pointer;">Add Folder</button>
        </div>
      ` : `
        <div id="agy-git-grid-scroll" style="overflow-x:auto;scrollbar-width:thin;scrollbar-color:rgba(255,255,255,0.16) transparent;">
          <div style="display:inline-flex;gap:5px;align-items:flex-start;">
            <div style="display:flex;flex-direction:column;gap:2.5px;padding-top:14px;font-size:9px;color:#71717a;user-select:none;">
              <span style="height:10px;"></span>
              <span style="height:10px;line-height:10px;">M</span>
              <span style="height:10px;"></span>
              <span style="height:10px;line-height:10px;">W</span>
              <span style="height:10px;"></span>
              <span style="height:10px;line-height:10px;">F</span>
              <span style="height:10px;"></span>
            </div>
            <div style="display:flex;gap:2.5px;">
              ${weeks.map((wk, wIdx) => {
                const firstDay = wk[0];
                const prevWk = weeks[wIdx - 1];
                let mLabel = '';
                if (wIdx === 0 || (prevWk && prevWk[0].month !== firstDay.month)) {
                  mLabel = (selYear === 'all' && firstDay.month === 0) ? String(firstDay.year) : MONTHS[firstDay.month];
                }
                return `
                  <div style="display:flex;flex-direction:column;gap:2.5px;">
                    <div style="height:12px;font-size:9px;color:#a1a1aa;line-height:12px;white-space:nowrap;user-select:none;">${mLabel}</div>
                    ${wk.map(cell => {
                      if (!cell.inRange) {
                        return `<div style="width:10px;height:10px;border-radius:2.5px;opacity:0;"></div>`;
                      }
                      const lv = levelFor(cell.cnt);
                      const bg = lv === 0 ? 'rgba(255,255,255,0.06)' : stops[lv - 1];
                      return `<div class="agy-git-cell" data-ymd="${cell.ymd}" style="width:10px;height:10px;border-radius:2.5px;background:${bg};cursor:pointer;transition:transform 0.1s ease;"></div>`;
                    }).join('')}
                  </div>
                `;
              }).join('')}
            </div>
          </div>
        </div>
      `)}
    `;

    // Scroll to latest (rightmost) edge automatically so recent weeks are immediately visible
    const scroller = bar.querySelector('#agy-git-grid-scroll');
    if (scroller) scroller.scrollLeft = scroller.scrollWidth;

    const yearSel = bar.querySelector('#agy-git-year-sel');
    if (yearSel) yearSel.addEventListener('change', (e) => applyTheme({ gitYear: e.target.value }));

    const pinBtn = bar.querySelector('#agy-git-bar-pin');
    if (pinBtn) {
      pinBtn.addEventListener('click', () => {
        const nextPin = !getState().gitPinned;
        window.__AGY_GIT_OPEN__ = nextPin;
        applyTheme({ gitPinned: nextPin });
      });
    }
    const refBtn = bar.querySelector('#agy-git-bar-refresh');
    if (refBtn) {
      refBtn.addEventListener('click', async () => {
        refBtn.textContent = '...';
        await fetchGitActivity(true);
      });
    }
    const openGitTab = () => {
      window.__AGY_MODAL_TAB__ = 'git';
      openCustomThemeModal();
    };
    const setBtn = bar.querySelector('#agy-git-bar-settings');
    if (setBtn) setBtn.addEventListener('click', openGitTab);
    const setupBtn = bar.querySelector('#agy-git-bar-setup-btn');
    if (setupBtn) setupBtn.addEventListener('click', openGitTab);

    const closeBtn = bar.querySelector('#agy-git-bar-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        window.__AGY_GIT_LOCKED__ = false;
        window.__AGY_GIT_OPEN__ = false;
        hideGitDayTooltip();
        if (getState().gitPinned) applyTheme({ gitPinned: false });
        else bar.remove();
      });
    }

    bar.querySelectorAll('.agy-git-cell').forEach(cell => {
      cell.addEventListener('mouseenter', (e) => {
        cell.style.transform = 'scale(1.22)';
        const ymd = cell.dataset.ymd;
        showGitDayTooltip(e, ymd, daysMap[ymd] || null, stops);
      });
      cell.addEventListener('mousemove', (e) => {
        const ymd = cell.dataset.ymd;
        showGitDayTooltip(e, ymd, daysMap[ymd] || null, stops);
      });
      cell.addEventListener('mouseleave', () => {
        cell.style.transform = 'scale(1)';
        hideGitDayTooltip();
      });
    });
  }

  function injectTopBarWallpaperControls() {
    if (document.getElementById('agy-topbar-wp-controls')) {
      syncTopBarWpPlayIcon();
      const curSt = getState();
      const bMain = THEMES[curSt.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
      syncTopBarGitPill(curSt, { ...bMain, primary: curSt.customPrimary || bMain.primary, secondary: curSt.customSecondary || bMain.secondary });
      return;
    }
    const toolbar = document.querySelector('[data-testid="pane-titlebar-toolbar"]')
      || document.querySelector('.agy-shell [class*="@container/titlebar"]');
    if (!toolbar) return;

    const wrap = document.createElement('div');
    wrap.id = 'agy-topbar-wp-controls';
    wrap.style.cssText = 'display:inline-flex;align-items:center;gap:2px;margin-right:6px;padding:2px 4px;border-radius:8px;background:rgba(12,10,12,0.38);border:1px solid rgba(255,255,255,0.12);-webkit-app-region:no-drag;app-region:no-drag;';

    const mkBtn = (id, title, svg) => {
      const b = document.createElement('button');
      b.id = id;
      b.type = 'button';
      b.title = title;
      b.setAttribute('aria-label', title);
      b.style.cssText = 'display:inline-flex;align-items:center;justify-content:center;width:22px;height:20px;border-radius:5px;border:none;background:transparent;color:rgba(248,250,252,0.85);cursor:pointer;padding:0;-webkit-app-region:no-drag;transition:background-color 0.15s ease, color 0.15s ease;';
      b.innerHTML = svg;
      b.addEventListener('mouseenter', () => { b.style.background = 'rgba(255,255,255,0.12)'; b.style.color = '#ffffff'; });
      b.addEventListener('mouseleave', () => { b.style.background = 'transparent'; b.style.color = 'rgba(248,250,252,0.85)'; });
      return b;
    };

    const prevBtn = mkBtn(
      'agy-topbar-wp-prev',
      'Previous Wallpaper',
      '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>'
    );
    const playBtn = mkBtn('agy-topbar-wp-play', 'Toggle Wallpaper Slideshow', '');
    const nextBtn = mkBtn(
      'agy-topbar-wp-next',
      'Next Wallpaper',
      '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>'
    );

    prevBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); stepSlideshow(-1); });
    playBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const cur = getState();
      if (cur.sceneId && cur.sceneId !== 'none') {
        applyTheme({ scenePaused: !cur.scenePaused });
      } else {
        applyTheme({ slideshowOn: !cur.slideshowOn });
      }
      syncTopBarWpPlayIcon();
    });
    nextBtn.addEventListener('click', (e) => { e.preventDefault(); e.stopPropagation(); stepSlideshow(1); });

    wrap.appendChild(prevBtn);
    wrap.appendChild(playBtn);
    wrap.appendChild(nextBtn);
    toolbar.insertBefore(wrap, toolbar.firstChild);
    syncTopBarWpPlayIcon();
    const curSt = getState();
    const bMain = THEMES[curSt.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    syncTopBarGitPill(curSt, { ...bMain, primary: curSt.customPrimary || bMain.primary, secondary: curSt.customSecondary || bMain.secondary });
  }

  function injectMainSidebarButton() {
    if (document.getElementById('agy-custom-theme-sidebar-btn')) return;

    const sidebar = document.querySelector('.bg-sidebar') || document.querySelector('[data-testid="sidebar-split"]')?.firstElementChild;
    if (!sidebar) return;

    const spans = Array.from(sidebar.querySelectorAll('span, a, button'));
    const anchor = spans.find(s => {
      const t = s.textContent?.trim();
      return t === 'Customizations' || t === 'Plugins' || t === 'Skills' || t === 'Settings';
    });

    const btn = document.createElement('button');
    btn.id = 'agy-custom-theme-sidebar-btn';
    btn.type = 'button';
    btn.className = 'w-full flex items-center gap-2.5 px-3 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground rounded-lg transition-colors cursor-pointer select-none';
    btn.style.cssText = 'text-align: left;';
    btn.title = 'Custom Theme Studio (Alt+Shift+T)';
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><line x1="21" x2="14" y1="4" y2="4"/><line x1="10" x2="3" y1="4" y2="4"/><line x1="21" x2="12" y1="12" y2="12"/><line x1="8" x2="3" y1="12" y2="12"/><line x1="21" x2="16" y1="20" y2="20"/><line x1="12" x2="3" y1="20" y2="20"/><line x1="14" x2="14" y1="2" y2="6"/><line x1="8" x2="8" y1="10" y2="14"/><line x1="16" x2="16" y1="18" y2="22"/></svg>
      <span style="flex:1; overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">Custom Theme</span>
    `;

    const row = anchor ? (anchor.closest('a, button, div[role="button"], .group\\/headerbtn') || anchor.parentElement) : null;
    if (row && row.parentNode) {
      row.parentNode.insertBefore(btn, row.nextSibling);
    } else {
      btn.style.cssText = 'position: fixed; left: 14px; bottom: 14px; z-index: 9999; width: auto; padding: 7px 12px; border-radius: 999px; background: rgba(16, 12, 18, 0.88); color: #f8fafc; border: 1px solid rgba(244, 63, 94, 0.45); display: inline-flex; align-items: center; gap: 7px; font-size: 12px; font-weight: 600; cursor: pointer;';
      document.body.appendChild(btn);
    }

    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
    });
  }

  function injectSettingsModalButton() {
    const modal = document.querySelector('.settings-modal-container');
    if (!modal || document.getElementById('agy-custom-theme-settings-btn')) return;

    const headers = Array.from(modal.querySelectorAll('h2, h3'));
    const appearanceHeader = headers.find(h => h.textContent?.trim() === 'Appearance');
    if (!appearanceHeader) return;

    let targetContainer = appearanceHeader.parentElement;
    while (targetContainer && !targetContainer.className.includes('justify-between') && targetContainer !== modal) {
      targetContainer = targetContainer.parentElement;
    }

    if (!targetContainer || !targetContainer.parentNode) return;

    Array.from(targetContainer.parentNode.children).forEach(child => {
      if (child.id === 'agy-custom-theme-settings-btn') child.remove();
    });

    const activeSt = getState();
    const activeTh = THEMES[activeSt.themeName] || THEMES[DEFAULT_THEME_KEY] || {};
    const btn = document.createElement('button');
    btn.id = 'agy-custom-theme-settings-btn';
    btn.type = 'button';
    btn.className = 'select-none rounded px-3 py-1.5 text-sm font-medium transition-colors cursor-pointer';
    btn.style.cssText = `background: ${activeTh.btnBg || 'rgba(15, 30, 58, 0.72)'}; color: ${activeTh.isLight ? '#0f172a' : '#f8fafc'}; border: 1px solid ${activeTh.borderColor || 'rgba(255, 255, 255, 0.25)'}; box-shadow: 0 2px 10px ${activeTh.glow || 'rgba(0, 0, 0, 0.25)'}; margin-top: 8px; margin-bottom: 8px; display: inline-flex; align-items: center; gap: 6px;`;
    btn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
      <span>Open Custom Theme Studio</span>
    `;

    targetContainer.parentNode.insertBefore(btn, targetContainer.nextSibling);

    btn.addEventListener('click', () => {
      window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
    });
  }

  function hookSidebarScroll() {
    if (!window.__AGY_SCROLL_AC__) return;
    const scrollers = document.querySelectorAll('.agy-shell .bg-sidebar .overflow-y-auto');
    scrollers.forEach(sc => {
      if (sc.dataset.agyScrollBound) return;
      sc.dataset.agyScrollBound = '1';
      const sync = () => sc.classList.toggle('agy-scrolled', sc.scrollTop > 2);
      sync();
      sc.addEventListener('scroll', sync, { passive: true, signal: window.__AGY_SCROLL_AC__.signal });
    });
  }

  function syncShellMetrics() {
    const shell = document.querySelector('.agy-shell');
    if (!shell) return;
    const split = shell.querySelector('[data-testid="sidebar-split"]');
    const sidebarPane = split ? split.firstElementChild : null;
    const titleBar = shell.querySelector('[class*="@container/titlebar"]');
    const sw = sidebarPane ? Math.round(sidebarPane.getBoundingClientRect().width) : 0;
    const shellRect = shell.getBoundingClientRect();
    const hdrBottom = titleBar ? Math.round(titleBar.getBoundingClientRect().bottom - shellRect.top) : 35;
    shell.style.setProperty('--agy-sidebar-w', sw + 'px');
    shell.style.setProperty('--agy-hdr-h', hdrBottom + 'px');

    const hasHoleAttr = document.body.getAttribute('data-has-browser-hole') === 'true';
    const holeEl = hasHoleAttr ? shell.querySelector('[data-browser-hole]:not([data-browser-hole="false"])') : null;
    if (holeEl) {
      if (window.__AGY_SHELL_RO__ && window.__AGY_HOLE_EL__ !== holeEl) {
        try { window.__AGY_SHELL_RO__.observe(holeEl); } catch (e) {}
        window.__AGY_HOLE_EL__ = holeEl;
      }
      const hRect = holeEl.getBoundingClientRect();
      if (hRect.width > 1 && hRect.height > 1) {
        const l = Math.max(0, Math.round(hRect.left - shellRect.left));
        const t = Math.max(0, Math.round(hRect.top - shellRect.top));
        const r = Math.max(l, Math.round(hRect.right - shellRect.left));
        const b = Math.max(t, Math.round(hRect.bottom - shellRect.top));
        shell.style.setProperty(
          '--agy-hole-clip',
          `polygon(evenodd, 0 0, 100% 0, 100% 100%, 0 100%, 0 0, ${l}px ${t}px, ${r}px ${t}px, ${r}px ${b}px, ${l}px ${b}px, ${l}px ${t}px)`
        );
        shell.dataset.agyHoleActive = '1';
        delete shell.dataset.agySideGlass;
        return;
      }
    }
    window.__AGY_HOLE_EL__ = null;
    delete shell.dataset.agyHoleActive;
    shell.style.removeProperty('--agy-hole-clip');

    const sideBody = shell.querySelector('[data-side-panel-body="true"]');
    if (sideBody) {
      if (window.__AGY_SHELL_RO__ && window.__AGY_SIDE_EL__ !== sideBody) {
        try { window.__AGY_SHELL_RO__.observe(sideBody); } catch (e) {}
        window.__AGY_SIDE_EL__ = sideBody;
      }
      const sRect = sideBody.getBoundingClientRect();
      const hasContent = sideBody.children.length > 0;
      if (hasContent && sRect.width > 24 && sRect.height > 24 && sRect.left < shellRect.right - 8 && sRect.right > shellRect.left + 8) {
        const sl = Math.max(sw, Math.round(sRect.left - shellRect.left));
        const st = Math.max(hdrBottom, Math.round(sRect.top - shellRect.top));
        const sr = Math.min(Math.round(shellRect.width), Math.max(sl, Math.round(sRect.right - shellRect.left)));
        const sb = Math.min(Math.round(shellRect.height), Math.max(st, Math.round(sRect.bottom - shellRect.top)));
        if (sr - sl > 20 && sb - st > 20) {
          shell.style.setProperty('--agy-side-l', sl + 'px');
          shell.style.setProperty('--agy-side-t', st + 'px');
          shell.style.setProperty('--agy-side-r', sr + 'px');
          shell.style.setProperty('--agy-side-b', sb + 'px');
          shell.dataset.agySideGlass = '1';
          return;
        }
      }
    }
    delete shell.dataset.agySideGlass;
  }

  function hookShellMetrics(forceSync = false) {
    const shell = document.querySelector('.agy-shell');
    if (!shell) return;
    let needsSync = forceSync;
    if (!shell.dataset.agyTboMounted) {
      shell.dataset.agyTboMounted = '1';
      scheduleTitleBarSync();
      needsSync = true;
    }
    if (window.__AGY_LAST_GLASS__ && window.__AGY_LAST_GLASS__.url && !shell.style.getPropertyValue('--agy-l-glass-bg')) {
      shell.style.setProperty('--agy-l-glass-bg', 'url("' + window.__AGY_LAST_GLASS__.url + '")');
    }
    if (!window.__AGY_SHELL_RO__ && typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(syncShellMetrics);
      ro.observe(shell);
      window.__AGY_SHELL_RO__ = ro;
      needsSync = true;
    }
    if (window.__AGY_SHELL_RO__) {
      const sidebarPane = shell.querySelector('[data-testid="sidebar-split"]')?.firstElementChild;
      if (sidebarPane && window.__AGY_SIDEBAR_PANE_EL__ !== sidebarPane) {
        try { window.__AGY_SHELL_RO__.observe(sidebarPane); } catch (e) {}
        window.__AGY_SIDEBAR_PANE_EL__ = sidebarPane;
        needsSync = true;
      }
    }
    const holeEl = document.body.getAttribute('data-has-browser-hole') === 'true'
      ? shell.querySelector('[data-browser-hole]:not([data-browser-hole="false"])')
      : null;
    const sideBody = shell.querySelector('[data-side-panel-body="true"]');
    if (holeEl !== window.__AGY_HOLE_EL__ || sideBody !== window.__AGY_SIDE_EL__) {
      needsSync = true;
    }
    if (needsSync) syncShellMetrics();
  }

  function tick(forceShell = false) {
    injectMainSidebarButton();
    injectTopBarWallpaperControls();
    injectSettingsModalButton();
    hookSidebarScroll();
    hookShellMetrics(forceShell);
  }

  function scheduleShellSync() {
    if (window.__AGY_SHELL_RAF__) return;
    window.__AGY_SHELL_RAF__ = requestAnimationFrame(() => {
      window.__AGY_SHELL_RAF__ = 0;
      hookShellMetrics(true);
    });
  }

  // Coalesce rapid React DOM updates (e.g., AI token streaming) to ~5Hz so layout/reflow stays near 0% CPU
  function scheduleTick() {
    if (window.__AGY_TICK_TIMER__ || window.__AGY_TICK_RAF__) return;
    window.__AGY_TICK_TIMER__ = setTimeout(() => {
      window.__AGY_TICK_TIMER__ = 0;
      window.__AGY_TICK_RAF__ = requestAnimationFrame(() => {
        window.__AGY_TICK_RAF__ = 0;
        tick(false);
      });
    }, 200);
  }

  function onDomMutation(mutations) {
    let attrChanged = false;
    let relevantChildChange = false;
    const sidebarBtnExists = Boolean(document.getElementById('agy-custom-theme-sidebar-btn'));
    for (let i = 0; i < mutations.length; i++) {
      const m = mutations[i];
      if (m.type === 'attributes') {
        attrChanged = true;
        break;
      }
      if (m.type === 'childList') {
        const t = m.target;
        // Skip high-frequency chat token streaming inside agent responses when shell & sidebar button are already mounted
        if (sidebarBtnExists && t && t.nodeType === 1 && t.closest && t.closest('[data-testid="agent-response"]')) {
          continue;
        }
        relevantChildChange = true;
      }
    }
    if (attrChanged) {
      scheduleShellSync();
    } else if (relevantChildChange || !sidebarBtnExists) {
      scheduleTick();
    }
  }

  function boot() {
    clearTitleBarTimers();
    if (window.__AGY_TICK_TIMER__) {
      clearTimeout(window.__AGY_TICK_TIMER__);
      window.__AGY_TICK_TIMER__ = 0;
    }
    if (window.__AGY_SLIDESHOW_TIMER__) {
      clearInterval(window.__AGY_SLIDESHOW_TIMER__);
      window.__AGY_SLIDESHOW_TIMER__ = 0;
    }
    if (window.__AGY_GIT_SYNC_TIMER__) {
      clearInterval(window.__AGY_GIT_SYNC_TIMER__);
      window.__AGY_GIT_SYNC_TIMER__ = 0;
    }
    if (window.__AGY_TICK_RAF__) {
      cancelAnimationFrame(window.__AGY_TICK_RAF__);
      window.__AGY_TICK_RAF__ = 0;
    }
    if (window.__AGY_SHELL_RAF__) {
      cancelAnimationFrame(window.__AGY_SHELL_RAF__);
      window.__AGY_SHELL_RAF__ = 0;
    }
    if (window.__AGY_SCENE_RAF__) {
      cancelAnimationFrame(window.__AGY_SCENE_RAF__);
      window.__AGY_SCENE_RAF__ = 0;
    }
    window.__AGY_SCENE_KEY__ = '';
    const staleScene = document.getElementById('agy-scene-canvas');
    if (staleScene) staleScene.remove();
    if (window.__AGY_SHELL_RO__) {
      try { window.__AGY_SHELL_RO__.disconnect(); } catch (e) {}
      window.__AGY_SHELL_RO__ = null;
    }
    if (window.__AGY_SCROLL_AC__) {
      try { window.__AGY_SCROLL_AC__.abort(); } catch (e) {}
    }
    window.__AGY_SCROLL_AC__ = new AbortController();
    window.addEventListener('load', () => scheduleTitleBarSync(), { signal: window.__AGY_SCROLL_AC__.signal });
    window.addEventListener('focus', () => syncTitleBarOverlay(), { signal: window.__AGY_SCROLL_AC__.signal });
    window.addEventListener('keydown', (e) => {
      if (e.altKey && e.shiftKey && (e.key === 'T' || e.key === 't')) {
        e.preventDefault();
        window.__ANTIGRAVITY_OPEN_THEME_MODAL__();
      }
    }, { signal: window.__AGY_SCROLL_AC__.signal });
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) syncTitleBarOverlay();
    }, { signal: window.__AGY_SCROLL_AC__.signal });
    document.querySelectorAll('[data-agy-scroll-bound]').forEach(el => delete el.dataset.agyScrollBound);
    document.querySelectorAll('[data-agy-tbo-mounted]').forEach(el => delete el.dataset.agyTboMounted);
    const staleBackdrop = document.getElementById('agy-custom-theme-modal-backdrop');
    if (staleBackdrop) staleBackdrop.remove();
    const staleSidebarBtn = document.getElementById('agy-custom-theme-sidebar-btn');
    if (staleSidebarBtn) staleSidebarBtn.remove();
    const staleTopBarCtrl = document.getElementById('agy-topbar-wp-controls');
    if (staleTopBarCtrl) staleTopBarCtrl.remove();
    const staleGitPill = document.getElementById('agy-topbar-git-pill');
    if (staleGitPill) staleGitPill.remove();
    const staleGitBar = document.getElementById('agy-git-heatmap-bar');
    if (staleGitBar) staleGitBar.remove();
    const staleGitTip = document.getElementById('agy-git-tooltip');
    if (staleGitTip) staleGitTip.remove();
    const staleSettingsBtn = document.getElementById('agy-custom-theme-settings-btn');
    if (staleSettingsBtn) staleSettingsBtn.remove();

    window.__AGY_HOLE_EL__ = null;
    window.__AGY_SIDE_EL__ = null;
    window.__AGY_SIDEBAR_PANE_EL__ = null;
    window.__AGY_GIT_LOADING__ = false;
    window.__AGY_GIT_LOADING_AT__ = 0;
    applyTheme();
    const bootSt = getState();
    if (window.__AGY_GIT_DATA__ && window.__AGY_GIT_DATA__.repoCount === 0) {
      window.__AGY_GIT_DATA__ = null;
    }
    setupGitAutoSync();
    if (bootSt.gitEnabled) {
      fetchGitActivity(false);
    }
    const bootFolders = normalizeFoldersList(bootSt.slideshowFolders, bootSt.slideshowFolder);
    if (bootFolders.length > 0) {
      callDaemonAction('listFolders', { folders: bootFolders }).then((res) => {
        if (res && Array.isArray(res.files) && res.files.length > 0) {
          window.__AGY_FOLDER_FILES__ = res.files;
          window.__AGY_FOLDER_COUNTS__ = res.counts || {};
          const startIdx = pickInitialSlideIdx(res.files.length, bootSt, bootSt.slideshowIdx || 0);
          showFolderSlideAt(startIdx, true);
          syncSlideshowTimer(getState());
        }
      });
    } else {
      loadSlidesFromDb().then((list) => {
        if (list.length > 0) syncSlideshowTimer(getState());
      });
    }
    if (window.__AGY_MODAL_OBSERVER__) {
      window.__AGY_MODAL_OBSERVER__.disconnect();
    }
    if (document.body) {
      window.__AGY_MODAL_OBSERVER__ = new MutationObserver(onDomMutation);
      window.__AGY_MODAL_OBSERVER__.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['data-has-browser-hole', 'data-browser-hole']
      });
    }
    tick(true);
  }

  if (document.body && (document.head || document.documentElement)) {
    boot();
  } else {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  }

  return 'Antigravity Custom Theme Engine Ready!';
})();
