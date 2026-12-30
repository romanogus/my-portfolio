# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Primary — Recruiters & Engineering Leaders:** Evaluating Gustavo Romano for senior software engineering roles spanning frontend architecture, end-to-end delivery, DevOps/cloud automation, and AI-assisted engineering workflows. They want a fast, high-signal read of career progression, technical breadth and depth, and direct contact links.
- **Primary — Engineering Peers & Players:** Discovering Gustavo's personal software and game development projects (such as Billy and his indie game), reading build notes/case studies, and exploring live demos or source repositories.

## Product Purpose

Serve as Gustavo Romano's personal engineering home and showcase on the web: presenting verified enterprise frontend experience alongside an extensible catalog for personal apps, experiments, and game dev work. Success means a visitor can understand Gustavo's background in under a minute, explore his personal projects effortlessly, and reach out via LinkedIn or GitHub without friction.

## Positioning

A **T-shaped Software Engineer** blending **deep enterprise frontend architecture** (6+ years shipping TypeScript/Angular microfrontends, Nx monorepos, AWS deployments, CI/CD & DevOps automation, SRE tooling, and custom AI agents/PR review workflows) with **end-to-end indie building** (shipping full-stack apps like Billy and a 3D mobile game, Castle Stand).

## Operating Context

- Accessed across desktop (recruiters reviewing resumes/links during hiring workflows) and mobile (LinkedIn/GitHub profile click-throughs).
- Statically prerendered SvelteKit 3 / Svelte 5 site deployed on Cloudflare Workers static assets (`@sveltejs/adapter-cloudflare`).
- Content is authored in typed TypeScript data modules (`src/lib/data/`) so adding new projects, roles, or case studies requires minimal friction.

## Capabilities and Constraints

- **Confirmed capabilities:** Single-page overview (`About`, `Experience`, `Personal Projects`, `Skills & Tooling`, `Contact`) with section scrollspy, direct GitHub and LinkedIn links, a filterable `/projects/` archive (`All`, `Apps`, `Game Dev`, `Web`), and dedicated statically prerendered `/projects/[slug]/` case-study pages.
- **Privacy & security invariant:** Consent-gated Google Analytics 4 via Google Tag Manager (Google Consent Mode v2 denied by default, zero ad trackers, zero external runtime font/asset requests, no exposed plaintext email / `mailto:` links). All fonts and media are self-hosted; strict hash-based CSP and Cloudflare security headers (`_headers`) are enforced.
- **Internationalization requirement (planned):** Architecture and copy structure must remain clean for future bilingual **English + Portuguese** support (exact routing/switcher strategy undecided).
- **Undecided facts:** Public release URLs and devlog cadence for Billy and Castle Stand once ready for external launch.

## Brand Commitments

- **Identity:** Gustavo Romano (`Gustavo Eugênio Sella Romano`), Software Engineer based in Porto, Portugal.
- **Voice:** Direct, honest, grounded in real shipped work—no inflated buzzwords, invented metrics, or placeholder claims. Upcoming personal projects are labeled candidly as `In Development`.
- **Assets:** Personal portrait (`src/lib/assets/images/profile.png`) with right-click/drag copy prevention preserved.

## Evidence on Hand

- Verified resume data in `src/lib/data/profile.ts`, `src/lib/data/experience.ts`, and `src/lib/data/skills.ts` (KWAN / Critical TechWorks, Itaú Unibanco, John Deere, UNICAMP, Google Tag Manager Certificate, AWS Cloud Practitioner in progress).
- Verified personal project write-ups and first-party assets in `src/lib/data/projects.ts` and `src/lib/assets/images/projects/`:
  - **Billy** (Flutter + Firebase household hub with EN/PT-BR/PT-PT localization, dev/prod isolation, QR invites, App Check, Firestore rules) + app icon (`billy-icon.png`).
  - **Castle Stand** (Godot 4.7.2 Android portrait 3D castle defense with floating joystick, 7 towers, 5 procedural biomes, custom GLSL shaders, Blender animation pipeline) + icon, key art, and 2 gameplay captures.
- Portrait photo at `src/lib/assets/images/profile.png`.
- Public GitHub repository at `https://github.com/romanogus/my-portfolio` and verified profiles (`github.com/romanogus`, `linkedin.com/in/gustavoesromano`).
- **Absences not to fabricate:** Live store/web links, release dates, and Billy UI screenshots are not yet supplied—keep Billy and Castle Stand labeled `In Development` until released.

## Product Principles

1. **Substance over spectacle:** Every section earns its place through real career impact, honest project status, or immediate utility.
2. **Privacy-first & self-contained:** Keep analytics strictly consent-gated via Google Consent Mode v2 (no ad trackers), keep fonts self-hosted, and preserve hash-based CSP without `'unsafe-inline'`.
3. **Built to grow with the builder:** Keep projects, experience, and future bilingual content cleanly separated from UI presentation so publishing new work stays effortless.
4. **Accessible & fast everywhere:** Maintain keyboard navigability, WCAG AA+ contrast, 44px touch targets, and static-speed delivery across desktop and mobile.

## Accessibility & Inclusion

- WCAG 2.1 AA minimum contrast (4.5:1 body text, 3:1 large text and interactive controls).
- Semantic landmarks, single `<h1>` per page, skip-to-content link, `:focus-visible` indicators, `prefers-reduced-motion` compliance, and 44px minimum touch targets.
