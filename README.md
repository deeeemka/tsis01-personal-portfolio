# Dinmukhamed — Trilingual Personal Portfolio (TSIS #01)

A responsive, three-language (**Kazakh**, **Russian**, **English**) personal portfolio website built for **Software Engineering (TSIS #01)** at **Kazakh-British Technical University (KBTU)** and deployed over HTTPS on InfinityFree.

- **Live HTTPS URL:** https://24b031677.freedev.app/
- **Author:** Dinmukhamed (https://github.com/deeeemka)
- **Release:** `v1.0.0` (Launched December 6, 2026)

## Key Features
- **Trilingual Experience (`KZ / RU / EN`):** Instant client-side switching (`kk`, `ru`, `en`) updating `<html lang>`, page metadata, image `alt` text, and active form validation messages without reloading or losing scroll position.
- **UTF-8 Typography:** Full support for Latin, Cyrillic, and extended Kazakh characters (`Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`).
- **Privacy & Security by Design:** Zero server-side database, zero tracking cookies, EXIF-stripped portrait photography, `textContent`-only DOM rendering (preventing XSS), and `rel="noopener noreferrer"` on the external GitHub link.
- **Responsive Layout:** Adapts cleanly across mobile (`375px`), tablet (`768px`), and desktop (`1280px+`) viewports.

## Repository Structure
- `index.html` — Semantic HTML5 structure, ARIA landmarks, and `data-i18n` bindings
- `styles.css` — Custom CSS transitions, smooth scrolling, and WCAG AA keyboard focus styles
- `translations.js` — Complete `kk` (Kazakh), `ru` (Russian), and `en` (English) dictionaries
- `app.js` — Client-side i18n switcher, mobile navigation controller, and contact form validator
- `assets/profile.jpg` — EXIF-stripped personal portrait photograph
- `diagrams/` — Editable Mermaid UML source files (`interaction-sequence.mmd`, `component-architecture.mmd`)
- `AGENTS.md` — Repository scope, coding conventions, privacy guardrails, and acceptance criteria
- `README.md` — Project documentation, live deployment link, and license attributions

## Local Preview
No build step or package installation is required. Open `index.html` directly in any browser or start a local static server from the project root:

```bash
python3 -m http.server 8080