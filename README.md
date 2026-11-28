# JALAL CPU — Version 2

A responsive, static personal project website built with plain HTML, CSS, and JavaScript. It is designed for GitHub Pages and does not require a server, framework, build step, or API key.

## Files

- `index.html` — page structure and content
- `style.css` — responsive layout, themes, colors, and settings-panel styles
- `script.js` — language switching, preferences, project filtering, and navigation interactions

## Publish on GitHub Pages

1. Open the `jalalcpu1234` repository.
2. Replace the existing `index.html` with this package's `index.html`.
3. Add `style.css` and `script.js` to the repository root (same level as `index.html`).
4. Commit the changes to the `main` branch.
5. GitHub Pages should redeploy automatically. Keep **Settings → Pages → Deploy from a branch → `main` → `/ (root)`**.

## Features

- Persian (RTL), English (LTR), and Azerbaijani (LTR)
- Dark, light, and system appearance modes
- Four accent colors
- Compact layout and reduced-motion preferences
- Settings saved locally in the visitor's browser
- Responsive mobile navigation
- Project category filters and live search
- Keyboard-friendly settings panel and focus states
- No third-party JavaScript dependencies

The Google Fonts import is optional; system fallbacks are included in the CSS. The site itself still works if the font service is unavailable.
