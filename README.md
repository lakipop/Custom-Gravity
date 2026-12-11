# Custom-Gravity

**Custom-Gravity** is a lightweight, zero-patch live theming & wallpaper studio for **Google Antigravity Desktop (v2.33+)**.

It injects a clean, GPU-friendly visual layer over Antigravity via Chrome DevTools Protocol (`CDP`) — **never modifying `app.asar`**, surviving app updates, and using **0% idle GPU** with **zero file duplication**.

---

## Features

- **Zero-Copy Local Folder Wallpaper Slideshow** — Point directly to any local folder (`Pick Folder` or paste path) with **zero file copying or uploading**. Supports custom interval seconds (`3s`–`86400s`) and **Shuffle** mode with back-history.
- **Organic WebGL Pixel Dissolve (`2.8s`)** — Pure vanilla WebGL1 fragment shader (zero Three.js / zero GSAP) that blends two wallpapers pixel-by-pixel with organic noise and immediately frees textures & context when done (**0% idle CPU/GPU**).
- **Top Titlebar Mini-Controls (`< | ⏸ / ▶ | >`)** — Switch to previous/next wallpaper or pause/resume the slideshow right from the Antigravity titlebar.
- **Ultra-Detailed Photo -> ASCII / Katakana / Braille / Blocks Art** — Turn any wallpaper or slideshow photo into razor-sharp character art (`Ultra Fine 6px` ~57,000+ glyphs, `Fine 8px`, `Normal 11px`, `Chunky 16px`) in **Photo Colors** or **Theme Tint** with **0% idle GPU**.
- **8 Dark Procedural Animated Scenes** — Built-in zero-dependency dark scenes (*Katakana Digital Rain*, *Tokyo Night Rain*, *Aurora Borealis*, *Black Hole*, *Sakura Midnight*, *Koi Pond*, *Cyber Synthwave*, *Abyssal Jellyfish*) capped at 24fps with automatic pause when hidden.
- **1-Click Auto Palette Extractor** — Automatically extract matching Primary, Secondary, and dark Glass Tint colors directly from your active wallpaper.
- **Independent Side & Center Controls** — Separate `Side Dim` / `Side Blur` and `Center Dim` / `Center Blur` sliders with 1:1 pixel-aligned pre-baked glass (zero live `backdrop-filter` lag on 120Hz scrolling).
- **Full Custom Palette & Transparency** — Live **Primary**, **Secondary**, and **Glass Tint** color pickers (auto-synced to sidebar, header, modal, and plugin side panels like Usage Monitor / Git Control).
- **Customizable Composer & Chat Bubbles** — True `0%`–`100%` transparent composer opacity, custom BG/border/radius/glow, **No AI Box** and **No User Box** borderless chat modes, plus custom User/Agent avatars.
- **Save Default & JSON Export/Import** — Save your exact setup as your personal reset baseline or export/share as JSON.
- **Quick Shortcut** — Press `Alt + Shift + T` (or click **Custom Theme** in the sidebar) anytime.

---

## Requirements

- **Google Antigravity Desktop** (v2.33+)
- **Node.js >= 22** (uses built-in `WebSocket`, zero `npm install` required)
- **Python 3** (to bundle `engine/core.js` + `themes/themes.json` into `dist/theme_payload.js`)

---

## Quick Install

### Windows (PowerShell)
```powershell
git clone https://github.com/lakipop/Custom-Gravity.git
cd Custom-Gravity
python scripts/build_payload.py
powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1
```

### macOS / Linux
```bash
git clone https://github.com/lakipop/Custom-Gravity.git
cd Custom-Gravity
python3 scripts/build_payload.py
bash scripts/install-unix.sh
```

> **Note for Antigravity v2.33+:** Antigravity must be launched with `--remote-debugging-port=0` so `DevToolsActivePort` is created. `install-win.ps1` automatically patches your Start Menu / Desktop / Taskbar Antigravity shortcuts for you — just quit Antigravity completely (System Tray -> Quit) and reopen it once.

---

## Usage

1. Press **`Alt + Shift + T`** (or click **Custom Theme** in the left sidebar) to open **Custom Theme Studio**.
2. Click **Pick Folder (Zero-Copy)** or paste a local wallpaper folder path (e.g. `D:\Wallpapers`) and click **Load Path**.
3. Set your custom slideshow interval in seconds, toggle **Pixel Dissolve**, adjust **Dim / Side Blur / Pos X / Pos Y / Zoom**, and pick your **Primary / Secondary / Glass Tint** and **Composer Opacity**.
4. Click **Save Default** to lock in your personal baseline.
5. Use the compact **`< | ⏸ | >`** buttons in the top titlebar anytime to control wallpapers.

---

## Verification & Uninstall

Verify live CDP injection and zero live-blur compliance:
```bash
node scripts/verify_cdp.js
```

Uninstall cleanly (stops daemon, removes startup entry, restores default Antigravity appearance):
```bash
node scripts/uninstall.js
```

---

## Architecture

- `engine/core.js` — Client-side theme engine, WebGL1 Pixel Dissolve shader, pre-baked L-glass generator, Custom Theme Studio modal, and top-bar controls.
- `daemon/theme_daemon.js` — Zero-dependency Node.js >= 22 CDP background daemon (connects via `DevToolsActivePort`, bridges zero-copy local folder reads & native folder picker, persists `theme_config.json`, hot-reloads on `dist/theme_payload.js` rebuild).
- `scripts/build_payload.py` — Bundles `engine/core.js` + `themes/themes.json` into `dist/theme_payload.js`.
- `scripts/install-win.ps1` / `scripts/install-unix.sh` — Cross-platform installer & autostart setup.
- `scripts/verify_cdp.js` — Automated CDP health & performance verifier.

---

## Author

**Lakindu Vidanaarachchi (LAKIDEV)**  
*BICT Honours, University of Ruhuna · 4x Oracle Certified Professional (Architect · Generative AI · Data Science · DevOps)*  
*AI Integration · Creative UI/UX · Cloud Engineering*

- **Portfolio:** [lakidev.me](https://lakidev.me)
- **GitHub:** [github.com/lakipop](https://github.com/lakipop)
- **LinkedIn:** [linkedin.com/in/lakipop](https://linkedin.com/in/lakipop)
- **Email:** [lakindu.once@gmail.com](mailto:lakindu.once@gmail.com)

### More from the LAKIDEV Creative & WebGL Ecosystem
- **[ArtStudio](https://artstudio.lakidev.me)** — Interactive WebGL & custom GLSL shader digital art lab
- **[MotionStudio](https://motionstudio.lakidev.me)** — 60fps cinematic UI motion & scroll engine showroom
- **[Interactive Classroom](https://classroom.lakidev.me)** — Bilingual (EN/SI) GPU-accelerated STEM simulation labs

---

## License

MIT License — see [LICENSE](LICENSE).
