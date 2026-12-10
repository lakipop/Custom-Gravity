---
name: custom-gravity
description: Install, configure, or customize Custom-Gravity — a zero-patch CDP live theme & zero-copy WebGL wallpaper studio for Google Antigravity Desktop.
---

# Custom-Gravity Skill

Use this skill to build, install, customize, or troubleshoot **Custom-Gravity** for Antigravity Desktop.

## Quick Commands
1. Build payload:
   `python scripts/build_payload.py`
2. Verify syntax:
   `node --check dist/theme_payload.js`
   `node --check daemon/theme_daemon.js`
3. Install & start daemon (Windows):
   `powershell -ExecutionPolicy Bypass -File scripts/install-win.ps1`
4. Verify live injection:
   `node scripts/verify_cdp.js`
5. Uninstall:
   `node scripts/uninstall.js`
