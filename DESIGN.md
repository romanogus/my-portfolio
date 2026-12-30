---
name: Gustavo Romano Portfolio
description: Dark editorial engineering monograph pairing enterprise frontend rigor with an extensible personal project archive.
colors:
  atlantic-sky: '#38bdf8'
  atlantic-sky-soft: '#7dd3fc'
  midnight-canvas: '#0b1120'
  slate-surface: '#111a2e'
  slate-hairline: '#1e293b'
  chalk-ink: '#f1f5f9'
  mist-body: '#cbd5e1'
  pewter-muted: '#94a3b8'
typography:
  display:
    fontFamily: 'Poppins, ui-sans-serif, system-ui, -apple-system, sans-serif'
    fontSize: '2.25rem'
    fontWeight: 600
    lineHeight: 1.15
    letterSpacing: '-0.025em'
  section-heading:
    fontFamily: 'Poppins, ui-sans-serif, system-ui, -apple-system, sans-serif'
    fontSize: '1.5rem'
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: '-0.02em'
  subsection-heading:
    fontFamily: 'Poppins, ui-sans-serif, system-ui, -apple-system, sans-serif'
    fontSize: '1.125rem'
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: '-0.015em'
  role-title:
    fontFamily: 'Poppins, ui-sans-serif, system-ui, -apple-system, sans-serif'
    fontSize: '1rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0em'
  body:
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: '0em'
  body-compact:
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif'
    fontSize: '0.9375rem'
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: '0em'
  label:
    fontFamily: 'Inter, ui-sans-serif, system-ui, -apple-system, sans-serif'
    fontSize: '0.75rem'
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: '0.01em'
rounded:
  sm: '4px'
  md: '6px'
  lg: '8px'
  full: '9999px'
spacing:
  xs: '4px'
  sm: '8px'
  md: '16px'
  lg: '24px'
  xl: '48px'
  2xl: '80px'
  3xl: '96px'
components:
  button-primary:
    backgroundColor: '{colors.atlantic-sky}'
    textColor: '{colors.midnight-canvas}'
    rounded: '{rounded.lg}'
    padding: '10px 16px'
    height: '44px'
  button-primary-hover:
    backgroundColor: '{colors.atlantic-sky-soft}'
    textColor: '{colors.midnight-canvas}'
  button-secondary:
    backgroundColor: '{colors.slate-surface}'
    textColor: '{colors.chalk-ink}'
    rounded: '{rounded.lg}'
    padding: '10px 16px'
    height: '44px'
  chip-filter:
    backgroundColor: '{colors.slate-surface}'
    textColor: '{colors.pewter-muted}'
    rounded: '{rounded.lg}'
    padding: '8px 14px'
    height: '44px'
  chip-filter-active:
    backgroundColor: 'rgba(56, 189, 248, 0.1)'
    textColor: '{colors.atlantic-sky-soft}'
    rounded: '{rounded.lg}'
    padding: '8px 14px'
    height: '44px'
  chip-stack:
    backgroundColor: '{colors.slate-surface}'
    textColor: '{colors.pewter-muted}'
    rounded: '{rounded.md}'
    padding: '2px 8px'
  nav-desktop-link:
    textColor: '{colors.pewter-muted}'
    padding: '8px 0px'
    height: '44px'
  nav-desktop-link-active:
    textColor: '{colors.chalk-ink}'
    padding: '8px 0px'
    height: '44px'
---

# Design System: Gustavo Romano Portfolio

## Overview

**Creative North Star: "The Midnight Monograph"**

The portfolio is designed as a calm, authoritative dark editorial ledger where typography, vertical rhythm, and structural hairlines do the work that decorative boxes usually fake. A fixed left-hand identity rail anchors the visitor on desktop while the right-hand reading column unfolds career impact, personal projects, technical depth, and contact actions in a single, uncluttered editorial stream.

Every surface stays disciplined and low-noise so real engineering credentials and upcoming personal creations—such as Billy and original game development work—carry the spotlight. Generic SaaS-card boxes, neon glow gimmicks, and subjective dot-rating skill charts are explicitly rejected; on future dedicated project case-study pages (Billy, game devlogs), richer visual showcases and media frames are welcomed inside the same restrained midnight-slate editorial frame.

**Key Characteristics:**

- Deep midnight-slate canvas with flat tonal layering and crisp 1px structural hairlines instead of heavy shadows or card walls.
- Cool Atlantic sky accent reserved strictly for active navigation, current-role markers, primary CTAs, and interactive focus/hover feedback.
- Self-hosted Poppins display headings paired with Inter reading prose constrained to a comfortable 65–68 character measure.
- Asymmetric desktop split-screen (`340px` sticky identity sidebar + fluid reading stream) adapting smoothly into a stacked mobile flow with a sticky 5-section jump bar.

## Colors

A restrained midnight-navy palette built around high-contrast chalk and mist inks with a single cool sky accent harmonized to the portrait photography.

### Primary

- **Atlantic Sky** (`#38bdf8` / `--color-accent`): Primary interactive accent used for the active scrollspy bar, current-role timeline dot, primary contact CTA fill, active mobile section tab, location pin icon, and `:focus-visible` outlines.
- **Atlantic Sky Soft** (`#7dd3fc` / `--color-accent-soft`): Hover state for primary buttons and links, active filter chip text, and live-status badge text on dark tinted pills.

### Neutral

- **Midnight Canvas** (`#0b1120` / `--color-canvas`): Primary page background with a subtle single radial atmospheric glow (`rgb(56 189 248 / 0.06)` at `15% 0%`) and text fill inside primary sky buttons.
- **Slate Surface** (`#111a2e` / `--color-surface`): Quiet tonal elevation for secondary buttons, inactive filter chips, status pills, and technology stack tags.
- **Slate Hairline** (`#1e293b` / `--color-hairline`): 1px structural borders, section dividers, vertical career timeline rails, and subtle chip outlines.
- **Chalk Ink** (`#f1f5f9` / `--color-ink`): Headings (`h1`–`h4`), active navigation labels, primary emphasis spans, and secondary button text (~16.6:1 contrast on Midnight Canvas).
- **Mist Body** (`#cbd5e1` / `--color-ink-body`): Primary reading prose, career highlights, and project summaries (~12.1:1 contrast on Midnight Canvas).
- **Pewter Muted** (`#94a3b8` / `--color-ink-muted`): Dates, locations, company client qualifiers, inactive navigation links, stack tags, and footer copy (~6.8:1 contrast on Midnight Canvas, comfortably above WCAG AA).

### Named Rules

**The Single-Accent Discipline Rule.** Atlantic Sky (`#38bdf8`) appears only to signify active state, current status, focus, or primary action—never as decorative fills behind prose blocks or multi-color tag rainbows.

**The Flat Tonal Contrast Rule.** Distinguish content groups using 1px Slate Hairline (`#1e293b`) dividers, generous vertical spacing, and a single step up to Slate Surface (`#111a2e`) rather than wrapping every item in heavy cards.

## Typography

**Display Font:** Self-hosted `Poppins` (`@fontsource/poppins`, weights `500`, `600`, `700`) with system sans fallback. Geometric clarity gives headings quiet architectural weight without ornamental flair.

**Body Font:** Self-hosted `Inter` (`@fontsource/inter`, weights `400`, `500`, `600`) with system sans fallback. High x-height and open counters preserve readability on dark surfaces across long-form bios and bulleted career achievements.

### Hierarchy

- **Display** (`Poppins`, `600`, `24px` → `30px` → `36px` / `2.25rem`, line-height `1.15`, tracking `-0.025em`, `text-wrap: balance`): Used exclusively for the single page `<h1>` (`Gustavo Romano` on home; `Projects` on `/projects/`).
- **Section Heading** (`Poppins`, `600`, `20px` → `24px` / `1.5rem`, line-height `1.25`, tracking `-0.02em`): Primary `<h2>` landmarks (`About`, `Experience`, `Personal Projects`, `Skills & Tooling`, `Get in touch`).
- **Subsection Heading** (`Poppins`, `600`, `18px` / `1.125rem`, line-height `1.35`, tracking `-0.015em`): Company names (`KWAN`, `Itaú Unibanco`, `John Deere`), project titles, and background subheadings (`Education`, `Certifications`).
- **Role Title** (`Poppins`, `500`, `16px` / `1rem`, line-height `1.4`): Individual role headings inside a company's career timeline (`<h4>`).
- **Body** (`Inter`, `400`, `16px` / `1rem`, line-height `1.75`, max measure `65ch`): Editorial bio copy and intro paragraphs.
- **Body Compact** (`Inter`, `400`, `14px` → `15px`, line-height `1.6`, max measure `65ch`–`68ch`): Experience impact bullets and project descriptions.
- **Label & Metadata** (`Inter`, `500`, `12px` / `0.75rem`, line-height `1.4`, `tabular-nums`): Date ranges, locations, status badges, tech stack tags, and footer text.

### Named Rules

**The Tabular Chronology Rule.** Every date range, year, and timeline period uses `font-variant-numeric: tabular-nums` so career timelines and project years align cleanly along the right edge.

## Layout

- **Outer Container:** Centered `max-w-6xl` (`1152px`) on the homepage and `max-w-4xl` (`896px`) on `/projects/`, with responsive horizontal padding (`24px` mobile, `40px` tablet `sm`, `48px` desktop `lg`).
- **Desktop Split Grid (`>= 1024px` / `lg`):** Two-column CSS Grid (`grid-template-columns: minmax(270px, 340px) minmax(0, 1fr)`) with `64px` (`lg`) to `96px` (`xl`) column gap. The left `<header>` stays sticky at `top: 0` with `height: 100dvh` and `80px` vertical padding (`justify-between` anchoring identity + nav at top and social links at bottom). The right column uses `min-width: 0` to guarantee zero horizontal overflow.
- **Mobile & Tablet Stack (`< 1024px`):** Single-column vertical flow. The identity header renders a horizontal avatar + name/role/location block with direct GitHub/LinkedIn links, followed by a full-bleed sticky `<nav>` (`top: 0`, `z-20`) keeping all five sections reachable at any scroll depth.
- **Vertical Rhythm:** `80px` (`space-y-20`) to `96px` (`space-y-24`) between major homepage sections; `48px` (`space-y-12`) between company blocks; `36px` (`space-y-9`) between roles inside a company; `24px` (`py-6`) per hairline-separated project row.
- **Anchor Offsets:** All section targets carry `scroll-margin-top: 96px` (`scroll-mt-24`) so anchor jumps never sit tucked behind the sticky mobile bar or tight against the top viewport edge.

## Elevation & Depth

The system is intentionally **flat with tonal layering**—no drop shadows are used on containers, buttons, or chips. Depth is communicated exclusively through:

1. Subtle surface step from Midnight Canvas (`#0b1120`) to Slate Surface (`#111a2e`).
2. 1px Slate Hairline (`#1e293b`) structural dividers and borders.
3. A single ambient radial gradient in the upper-left canvas (`radial-gradient(60rem 40rem at 15% 0%, rgb(56 189 248 / 0.06), transparent 70%)`).
4. Functional translucency (`bg-canvas/90` with `backdrop-filter: blur(12px)`) reserved solely for the sticky mobile section bar when scrolling over text.

### Shadow Vocabulary

- **No box-shadows (`none`):** Elevation is flat across all core portfolio primitives. Future media showcases on dedicated project case-study pages (Billy, game screenshots) may introduce a restrained frame border or single soft offset shadow only when framing full-bleed artwork or gameplay captures.

## Shapes

- **Interactive Controls (Buttons & Filter Chips):** Gently curved edges (`8px` / `rounded-lg`) paired with `min-height: 44px` to meet touch-target accessibility without pill bloat.
- **Metadata Stack Tags:** Tight structural corners (`6px` / `rounded-md`) with `1px` Slate Hairline borders.
- **Focus Outlines:** Crisp `2px` solid Atlantic Sky ring with `3px` offset and `4px` radius (`:focus-visible` only).
- **Avatar & Status Dots:** Circular (`9999px` / `rounded-full`). The portrait frames cleanly with a `1px` slate ring separated by a `4px` Midnight Canvas offset ring (`ring-offset-4`). Timeline nodes use `12px` dots with a `2px` Midnight Canvas cutout border over the `1px` vertical rail.

## Components

### Primary Button (`Connect on LinkedIn`)

High-contrast primary action reserved for the single main conversion CTA per section.

- **Shape & Size:** `8px` radius, `min-height: 44px`, `10px 16px` padding, `8px` icon-label gap.
- **Colors:** Atlantic Sky (`#38bdf8`) fill with Midnight Canvas (`#0b1120`) semibold text (`14px`).
- **States:** Hover shifts smoothly to Atlantic Sky Soft (`#7dd3fc`); `:focus-visible` adds a `2px` Atlantic Sky ring with `3px` offset.

### Secondary Surface Button (`View GitHub`)

Quiet secondary action paired alongside primary links or case-study source CTAs.

- **Shape & Size:** `8px` radius, `min-height: 44px`, `10px 16px` padding, `1px` Slate Hairline border.
- **Colors:** Slate Surface (`#111a2e`) fill with Chalk Ink (`#f1f5f9`) medium text (`14px`) and Pewter Muted icon.
- **States:** Hover brightens border to `#475569`; `:focus-visible` adds a `2px` Atlantic Sky ring with `3px` offset.

### Filter Chip (`/projects/` category filter)

Toggle button controlling client-side category filtering (`All`, `Apps`, `Game Dev`, `Web`).

- **Shape & Size:** `8px` radius, `min-height: 44px`, `8px 14px` padding, `1px` border.
- **States:** Default uses Slate Surface fill, Slate Hairline border, Pewter Muted text; hover lifts border to `#475569` and text to Chalk Ink; active (`aria-pressed="true"`) uses `10%` Atlantic Sky tint, Atlantic Sky border, and Atlantic Sky Soft text.

### Stack Metadata Pill

Compact non-interactive label listing technologies on roles, projects, and skill domains.

- **Shape & Size:** `6px` radius, `2px 8px` (or `2px 10px` in Skills) padding, `1px` Slate Hairline border.
- **Colors:** Slate Surface fill with Pewter Muted (`#94a3b8`) or Mist Body (`#cbd5e1`) `12px` medium text.

### Desktop & Mobile Section Navigation

Scrollspy navigation linking sidebar/top bar directly to homepage landmarks.

- **Desktop:** Vertical stack inside sticky sidebar; each link (`min-height: 44px`) leads with a `1px` horizontal rule that extends from `24px` (`#475569`) to `40px` on hover and `48px` in Atlantic Sky (`#38bdf8`) when active (`aria-current="location"`), shifting label from Pewter Muted to Chalk Ink.
- **Mobile:** Sticky full-bleed translucent bar (`#0b1120` at `90%` + `12px` blur) with `1px` top/bottom Slate Hairlines and 5 evenly distributed `44px`-tall links (`13px` medium, active state in Atlantic Sky).

### Signature Component: Career Timeline & Editorial Project Row

Structural narrative primitives replacing generic card grids.

- **Career Timeline (`ExperienceItem`):** Company header row (`<h3>` + optional client + right-aligned tabular tenure and city over a `1px` bottom hairline) above a `1px` left vertical rail connecting nested roles (`<ol>`). Current role carries a crisp Atlantic Sky node (`12px` dot with `2px` canvas cutout); past roles carry `#475569` nodes. Each role presents concise bullet points (`68ch` max) and stack tags.
- **Editorial Project Row (`ProjectItem`):** Two-column row (`1fr auto`) separated by `1px` bottom hairlines (`24px` vertical padding). Left column holds title, category, status pill (`Live` in subtle sky tint vs `In Development` in neutral Slate Surface), summary, and stack tags; right column anchors tabular year and external `Visit`/`Source` links.

## Do's and Don'ts

### Do:

- **Do** keep typography self-hosted (`@fontsource/poppins`, `@fontsource/inter`) and all runtime assets first-party under strict hash-based CSP.
- **Do** separate content blocks with `1px` Slate Hairline (`#1e293b`) dividers, generous spacing (`48px`–`96px`), and clean typographic hierarchy.
- **Do** constrain reading prose to `65ch`–`68ch`, apply `tabular-nums` to all dates/years, and keep every interactive target at `>= 44px` height.
- **Do** welcome richer visual showcases, screenshots, and media frames on future dedicated project case-study pages (Billy, game devlogs) while keeping the Midnight Canvas palette and typographic voice intact.
- **Do** label unreleased personal projects honestly as `In Development` until real builds or screenshots are provided.

### Don't:

- **Don't** wrap every role, skill, or project in identical shadowed SaaS cards or nested bordered boxes.
- **Don't** add neon glows, zero-offset colored halo rings, gradient display text, or eyebrow kickers above headings.
- **Don't** reintroduce subjective skill rating bars or dot-rating charts (use grouped capability lists instead).
- **Don't** introduce third-party fonts, analytics trackers, or `'unsafe-inline'` production CSP exceptions.
- **Don't** allow horizontal overflow on narrow mobile viewports (`360px`–`390px`); always keep grid columns constrained with `min-width: 0`.
