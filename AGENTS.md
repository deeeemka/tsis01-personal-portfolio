# AGENTS.md — Repository Governance & Vibe-Coding Rules (TSIS #01)

## 1. Project Scope & Architecture
- **Project:** Trilingual Personal Portfolio Website (`Kazakh`, `Russian`, `English`) for Dinmukhamed (B.Sc. Information Systems, KBTU).
- **Stack:** Pure static frontend (`index.html`, `styles.css`, `translations.js`, `app.js`, `assets/profile.jpg`) using Tailwind CSS Play CDN (`MIT`) and inline Lucide SVG icons (`ISC`).
- **Hosting Target:** InfinityFree static `htdocs` root over `HTTPS`. Do NOT introduce Node build bundlers, PHP backends, databases, or external paid APIs.

## 2. Separation of Concerns & Coding Conventions
- Keep all Kazakh (`kk`), Russian (`ru`), and English (`en`) copy inside `translations.js` using identical nested key structures.
- Bind translatable DOM nodes in `index.html` with `data-i18n`, `data-i18n-placeholder`, and `data-i18n-alt`.
- Render all dynamic text and form validation messages via `textContent` or `setAttribute` (never `innerHTML`) to prevent DOM XSS.
- Declare `<meta charset="UTF-8">` and dynamically update `document.documentElement.lang` (`kk`, `ru`, `en`).

## 3. Content Truthfulness & Privacy Guardrails (Strict)
- **Education:** Present only Kazakh-British Technical University (KBTU, Information Systems) and Nazarbayev Intellectual School of Natural Sciences and Mathematics in Taraz.
- **Portfolio Focus:** Focus strictly on completed KBTU coursework (Software Engineering, Machine Learning, Systems Analysis, Cybersecurity, Spanish A1) and public GitHub projects (`TengeTracker`, `online-store`). Do NOT invent certificates, awards, or job titles.
- **External Links:** Use `https://github.com/deeeemka` as the sole external profile link (`target="_blank" rel="noopener noreferrer"`). Do NOT add LinkedIn, Instagram, Telegram, or X links.
- **Zero PII:** Never include home addresses, personal phone numbers, personal email addresses, GPA/grades, or ID numbers. Do NOT build a fake login page.

## 4. Acceptance Criteria Invariants (AC-01 to AC-06)
- **AC-01:** Switching between `KZ`, `RU`, and `EN` updates all text, metadata, `alt` tags, and `<html lang>` without page reload or losing scroll position.
- **AC-02:** Education, KBTU coursework, and `github.com/deeeemka` projects render accurately in all three languages with zero placeholders.
- **AC-03:** `https://github.com/deeeemka` opens safely in a new tab (`rel="noopener noreferrer"`).
- **AC-04:** At `375x812` mobile viewport, Kazakh (`Ә, І, Ң, Ғ, Ү, Ұ, Қ, Ө, Һ`) and Cyrillic characters render cleanly with zero horizontal overflow (`scrollWidth <= innerWidth`).
- **AC-05:** Contact form validates empty name, invalid email format, and empty message in the active language without injecting raw HTML.
- **AC-06:** Hobbies/extracurriculars, future plans, and a trilingual zero-tracking privacy notice appear clearly.