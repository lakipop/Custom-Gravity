# Custom-Gravity — Repository Architecture & Agent Guide

## Overview
**Custom-Gravity** is a zero-dependency Node.js (>= 22) + Python 3 CDP runtime theme and wallpaper studio for Google Antigravity Desktop.

## Directory Map
| Path | Purpose |
| :--- | :--- |
| `engine/core.js` | Client-side injected theme engine, WebGL1 Pixel Dissolve shader, pre-baked 1:1 sidebar/header glass, modal UI, top-bar wallpaper controls |
| `daemon/theme_daemon.js` | Background CDP daemon (Node 22 built-in `WebSocket`), zero-copy local folder API (`agyThemeAction`), `theme_config.json` persistence, hot-reload watcher |
| `themes/themes.json` | Base theme token definitions (pure CSS default, zero private assets) |
| `scripts/build_payload.py` | Bundles `engine/core.js` + `themes/themes.json` -> `dist/theme_payload.js` |
| `scripts/install-win.ps1` | Windows installer (patches CDP flag on shortcuts, creates Startup `.lnk`, launches daemon) |
| `scripts/install-unix.sh` | macOS / Linux installer |
| `scripts/verify_cdp.js` | Live CDP health & zero-live-blur verification script |
| `scripts/uninstall.js` | Clean uninstaller |
| `SKILL.md` | Antigravity skill instructions for AI-assisted install/customization |

## Core Commands
- **Build payload:** `python scripts/build_payload.py`
- **Syntax check:** `node --check dist/theme_payload.js` and `node --check daemon/theme_daemon.js`
- **Verify live CDP:** `node scripts/verify_cdp.js`
- **Install (Windows):** `powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1`

## Guardrails
- Never modify Antigravity's `app.asar` — stay strictly on runtime CDP injection.
- Never commit `dist/`, `theme_config.json`, `daemon.log`, `daemon.pid`, or personal/private wallpaper images.
- Keep `liveBlurScrollerCount === 0` (`verify_cdp.js` must pass).
