# APVR Infotech — AI & Developer Rules

> **Updated:** 26 December 2026 (aligned with the Final Locked Homepage Design Handoff, Homepage Development Handoff, Final Website Development & Coding Specification, Homepage Final UI Execution Specification v3.0, and **all APVR Decisions `D1–D9` + `Q1–Q6` + Chunk 1 confirmations signed off**).  
> **Status:** Active Development — **`feat/v2-redesign` (Chunk 1: Foundation, Tokens, Schemas & WhatsApp QR)**.

---

## 1. Project Overview & Positioning

This repository contains the official website project for **APVR Infotech** (`BUILD. SCALE. EVOLVE.`).

- **Repository root:** `APVR-INFOTECH` (never create a nested application root or duplicate project structure).
- **Approved positioning:** *APVR Infotech is a founder-led Data, AI & Digital Engineering partner helping businesses turn data into decisions, AI into useful solutions, and ideas into scalable digital products.*
- **Never position APVR as** an AI-only agency or a generic website-only agency.
- **Service emphasis:** Lead with **Data Engineering** and **Data Analytics & BI**; present **Generative AI** through bounded, grounded use cases; present **AI & ML** only where delivery readiness and evidence support it; keep **Website & Mobile Development** and **Custom Software & SaaS** clearly visible as core capabilities.
- **Target audience & markets:** Founders, CEOs, CTOs, product/engineering leaders, and growing businesses (USA, UK, Canada, Europe, Australia, UAE — *do not imply an established client footprint in any market unless verified*).

---

## 2. Source-of-Truth Priority Order

When resolving any conflict, follow this exact priority order:

1. **Final Website Development & Coding Specification** (26 Dec 2026) — implementation rules, code structure, route/section placement, responsive behaviour, functionality, QA, and release gates.
2. **APVR Final Website Master Strategy, Design & Content Specification** (and Final Locked Homepage Design Handoff, 26 Dec 2026) — positioning, service hierarchy, approved copy, sitemap, visual tokens, asset rules, and factual approval rules.
3. **Latest APVR-approved Figma prototype** — exact pixel measurements, asset exports, layouts, typography, and motion *only where explicitly approved* (legacy Figma exports are **not** final approval).
4. **Existing homepage screenshots / old live website** — reference material only. Never copy old positioning, fake metrics, legacy service cards, or isolated AI-orb hero treatments.

> **Change Request Rule:** These handoffs are the single consolidated baseline. Any change to a locked decision requires explicit APVR approval and must be tracked as a change request.

---

## 3. Technology Stack Governance

> **✅ Approved Stack Adaptation (Change Request CR-01 — Decision D1 & Q4):**
> - **Locked project stack:** **Astro 7 (`^7.5.2`) + React 19 (`^19.3.1`) + TypeScript (`strict`) + Tailwind CSS v4 (`@tailwindcss/vite`)** with `@fontsource/poppins`, `@fontsource/inter`, `react-icons`, `motion`, `zod`, `@playwright/test`, and `@axe-core/playwright`.
> - **Approved additions (Chunks 1 & 7):** `vitest`, `react-hook-form`, `resend`.
> - **Target hosting:** **Firebase Hosting + Cloud Functions** (static SSG output + serverless `/api/contact` endpoint with Resend + Cloudflare Turnstile).
> - **Dec 26 Development Specification baseline (reference for patterns/QA):** originally listed Next.js App Router, `shadcn/ui`, `lucide-react`, React Hook Form + Zod, Resend, Cloudflare Turnstile, Vercel, Vitest, Playwright, and axe-core. Apply equivalent architecture, server-side validation, Turnstile/Resend security, Vitest/Playwright/axe-core QA, and release gates within Astro 7 + Firebase.

Rules:

- **Do not migrate frameworks or remove/add dependencies without explicit approval.**
- Inspect `package.json` before assuming a dependency is installed.
- Do not add a database or CMS for the homepage unless explicitly approved.
- Keep secrets strictly in server-side environment variables; commit only blank placeholders in `.env.example`.

---

## 4. Mandatory Anti-Fabrication & Copy Rules

### Never fabricate, invent, or publish without written APVR verification:
- Company metrics (`300+`, `7+`, `10+`, `150+`, `200+`, `20+`, `65%+`, `90%`, `92%`, or any percentage/count lacking definition, source, timeframe, and approver)
- Client names, client logos, or implied regional footprints
- Testimonials, star ratings, reviewer names, roles, companies, or placeholder portraits
- Case studies, client outcomes, or stock imagery presented as client work
- Certifications, awards, partnerships, or unconfirmed technology expertise
- Placeholder articles, fake authors, or fabricated publish dates in Insights
- Unverified phone numbers, emails, office addresses, social links, or invented legal policy wording

> **Omission & Local Preview Rule (Decision D5):** *"Empty space is better than fabricated trust."*
> - **Local Preview Exception:** Per APVR instruction (26 Dec 2026), existing `ProofStrip`, `Testimonials`, and `SelectedWork` entries remain visible **locally for UI preview only**, marked `needsConsent: true` in data modules.
> - **Auto-Collapse & Production Gate:** Build conditional sections (`ProofStrip`, `Testimonials`, `SelectedWork`, `InsightsPreview`) so **if a section's data array is empty (or filtered to verified-only), the entire section collapses with zero empty space.** Before ANY production deploy, **remind APVR** to verify or strip every `needsConsent: true` item and remove any empty section. Concept work must carry a visible **`Concept Demonstration`** (or `Concept Project`) label.
> - **Insights Links Rule (Decision D8 & Q2):** Never point Insights cards to `/contact?topic=...` or leave dead `#` links. Draft cards link to real local `/insights/[slug]` routes flagged `isDraft: true` (excluded from production build & sitemap when `PUBLISH_ONLY_VERIFIED=true`).
> - **Preview Asset Reminder (Q5):** `service-genai.webp` is kept temporarily for local preview only — **must replace image and its *"multimodal brain"* alt text before production deploy.**

### Strictly Prohibited Words & Claims:
- `Affordable`
- `Fast delivery`
- `Cost-effective`
- `Budget friendly`
- `World's best` / `#1`
- `Guaranteed ROI` / `Guaranteed sales` / `100% accuracy` / unsupported superlatives

---

## 5. Stop-and-Ask Rules (Do Not Guess)

Pause and ask APVR for a decision whenever:
1. Figma and the written specification disagree on content, section order, or service priority.
2. A statistic, client logo, testimonial, result, certification, or technology claim is unverified (omit & flag).
3. A CTA has no confirmed destination (never leave a dead `#` link or inert `"Read More"` button).
4. Contact details or legal text are missing (use clearly marked internal placeholder & block production release).
5. A design asset is missing (never substitute random stock imagery or remote URLs).
6. A service is not yet deliverable by APVR (never present it as an established capability).
7. A technical constraint requires deviating from the approved Figma design (document & get approval first).

---

## 6. Locked Website Design Rules (26 Dec 2026 Handoff)

### Color Tokens (Light-First Theme — Navy strictly on Homepage Hero & Footer)
| Token | Value | Usage |
|---|---|---|
| Navy | `#0B1E3A` | **Homepage Hero**, headings, navigation (on light), **Footer** |
| Blue | `#3C72FC` | Primary CTA, links, active states, restrained emphasis |
| Pale Blue | `#EAF2FC` | Soft section backgrounds, inner-page hero left surface, and selected surfaces |
| White | `#FFFFFF` | Main background, cards, and form surfaces |
| Body Text | `#344256` | Paragraphs and descriptions |
| Muted Text | `#64748B` | Secondary labels and metadata |
| Border | `#DCE4EF` | Dividers, card outlines, form borders (`1px solid`, prefer border before shadow) |

> **Theme Architecture & Navy Surface Rule (Q1 + 29–30 Dec 2026 rule):** Keep the site light-first. **NO inner-page hero or in-between page section may use a dark navy background** — Deep Navy (`#0B1E3A` / `#07152B`) is allowed **strictly** on the **Homepage Hero** and the **Footer**. Author all surface/text/border values through semantic CSS variables (`:root` + future `[data-theme="dark"]` mapping) so a full Dark/Light mode toggle can be enabled cleanly later without refactoring components.

### Typography & Layout Tokens
- **Font (Change Request CR-02 — Decision D2):** **`Poppins` (display/headings) + `Inter` (body, UI, navigation, forms, buttons, metadata)** self-hosted via `@fontsource`. Use sentence case; keep paragraphs ~55–75 characters per line where possible.
- **Scale (Desktop / Mobile / Weight / Line-Height):**
  - Hero H1: `56px` / `38px` · `700` / `1.08`
  - Section H2: `36px` / `30px` · `650–700` / `1.15`
  - Card H3: `21px` / `19px` · `600` / `1.25`
  - Lead: `18px` / `17px` · `400` / `1.55`
  - Body: `16px` / `16px` · `400` / `1.6`
  - Label: `12px` / `12px` · `600` / `1.3`
  - Metadata: `13px` / `12px` · `400–500` / `1.4`
  - Button: `15px` / `15px` · `600` / `1.0`
- **Canvas & Grid:** `1440px` primary desktop, `1200px` max content width centered; gutters `~120px` (1440) / `40–48px` (1280) / `32px` (tablet) / `20px` (mobile); `12` cols desktop / `8` tablet / `4` mobile; gaps `20–24px` desktop / `16px` mobile.
- **Spacing & Radii (8px rhythm):** Section spacing `96px` desktop / `72px` tablet / `56px` mobile; card padding `28–32px` desktop / `20–24px` mobile; card radius `12–16px` (one consistent family).
- **Controls:** Buttons `48px` height, `8px` radius, `20–24px` horizontal padding; Inputs `52px` height; Textarea min `140px`.
- **Icons:** One consistent line icon family (`20px`/`24px`, consistent stroke weight) via **`react-icons`**, enhanced with restrained **`motion` / CSS hover micro-animations** (respecting `prefers-reduced-motion`, zero constant looping).
- **Touch targets:** Aim for at least `44×44px`.

### Visual & Art Direction Restrictions
- **DO:** Original diagrams, genuine product UI fragments, one consistent illustration family, purposeful whitespace, subtle borders before shadows.
- **DO NOT:** Giant isolated AI orb as hero centerpiece, robot/brain clichés, random 3D blobs/decoration, fake KPI dashboards, excessive glassmorphism/shadows/gradients, stock imagery as proof, constant looping animations, or unrelated office stock photos.
- **Motion:** Restrained, optional, GPU-only; respect `prefers-reduced-motion`; never delay access to H1, CTAs, or content behind an animation.

### Locked 15-Section Homepage Sequence (with CR-05)
`01 Header / Navigation` → `02 Hero (Deep Navy #0B1E3A)` → `03 Proof Strip (compact, conditional)` → `04 About Preview` → `05 Services / Capabilities (6 cards in 3 groups)` → `06 Business Problems We Solve (5 exact items)` → `07 Why APVR (light pale-blue strip, 6 principles)` → `08 Selected Work` → `09 Delivery Process (8 stages — CometDial, synced with /process)` → `10 Technology Expertise (moving TechMarquee / LogoLoop — CR-05)` → `11 Testimonials (conditional)` → `12 Insights (draft /insights/[slug] locally)` → `13 FAQ (7 questions)` → `14 Final CTA (single primary CTA)` → `15 Footer (Deep Navy #0B1E3A + WhatsApp link/QR)`.

> Do not reorder sections. Proof Strip and Testimonials collapse completely when empty/unverified. WhatsApp button + local vector QR code live on `/contact` and `Footer` (never a second button in `FinalCTA`).

---

## 7. Mandatory Development & Architecture Rules

- **Inspect existing files before modifying them**; preserve working functionality unless a change is approved.
- **Modular separation:** Keep content data (`src/content/` or `src/data/`), layouts, reusable UI primitives, section components, validation, and SEO utilities cleanly separated. Never build the homepage in one oversized component.
- **Server-first rendering:** Prefer static/server-rendered components by default; hydrate client JS only for interactive UI (navigation menu/dropdown, FAQ accordion, contact form, filters).
- **Sitemap Strategy (Decision D6):**
  - **Core Locked Baseline (19 routes — build first):** `/`, `/about`, `/process`, `/services`, `/services/data-engineering`, `/services/data-analytics-bi`, `/services/generative-ai`, `/services/ai-machine-learning`, `/services/website-development`, `/services/mobile-app-development`, `/services/custom-software-saas`, `/work`, `/work/[slug]`, `/insights`, `/insights/[slug]`, `/contact`, `/privacy-policy`, `/terms`, `/404`.
  - **Expanded SEO/AEO/GEO Phase (`~56` routes total, flexible):** Expand with specialized sub-service pages, `/industries/*`, `/technologies`, and `/readiness-checklist` as approved content is ready.
- **No Figma Wait Override (Change Request CR-03 — Decision D4):** APVR authorized implementing directly from the consolidated written specifications without waiting for a revised Figma prototype. Document any visual ambiguity and confirm with APVR before coding.
- **No duplicate/thin service pages:** Each service route needs unique approved copy and service-specific visuals.
- **Contact Form & Email Rate Limiting:** Shared client+server `Zod` schema (server is authoritative), Cloudflare Turnstile server-side verification, **multi-layer rate limiting** (per-IP burst limit, per-email cooldown, and a **global daily email cap** `CONTACT_DAILY_EMAIL_CAP` backed by persistent atomic storage to prevent spam and protect paid Resend quotas), payload size cap, server-side email delivery (Resend), no secrets in client bundle, accessible loading/success/error states, duplicate-submit lock.
- **Assets:** Store approved assets locally (or approved CDN); prefer AVIF/WebP for raster and SVG for clean vector diagrams; explicit `width`/`height`/aspect ratio to prevent CLS; eager/high-priority hero media, lazy below-fold; maintain an asset register (`filename`, `section`, `variant`, `dimensions`, `format`, `alt`, `source/licence`, `approval`, `decorative`).
- **SEO & Analytics:** Unique `<title>`, `<meta name="description">`, canonical URL, Open Graph, XML sitemap, `robots.txt` (noindex preview/staging), accurate `Organization`/`WebSite`/`Article` JSON-LD (never fake `Review`/`AggregateRating`), consent-safe analytics with **zero PII** in event parameters.
- **No unused files, experimental code, or temporary debug statements.**

---

## 8. Accessibility, Performance & Security Standards

- **Accessibility:** Target **WCAG 2.2 AA**. One `<h1>` per page; logical `<h2>`/`<h3>` order; semantic `<button>` / `<a>` / landmarks; skip link; keyboard-accessible dropdowns/accordions/mobile menu with visible focus rings; persistent form labels + required/optional markers + accessible error announcements; meaningful `alt` (empty `alt=""` for decorative visuals); `prefers-reduced-motion` support.
- **Performance:** Target **Lighthouse 90+** across Performance, Accessibility, Best Practices, SEO; Core Web Vitals targets: **LCP ≤ 2.5s** (aspirational `< 1.0s`), **INP ≤ 200ms**, **CLS ≤ 0.1** (target `0`).
- **Security:** HTTPS in production, secure headers & tested CSP, server-only secrets, patched dependencies, no exposed client data/unpublished case studies/stack traces.

---

## 9. Responsive & QA Acceptance Rules

- **Mandatory test viewports:** `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px` (Figma sign-off requires real frames at `1440`, `1280`, `1024`, `768`, `390`, `360`).
- **Before marking any significant phase complete:**
  - Production build passes cleanly
  - Lint & TypeScript strict checks pass
  - Unit tests + Playwright E2E + `axe-core` accessibility checks pass
  - Zero console errors, hydration errors, broken images, dead links, or horizontal overflow
  - Evidence collected (screenshots, test results, asset register, open-items register)
- **Do not weaken or delete tests merely to make them pass.**
- **Critical Rejection Conditions (block release regardless of visual score):**
  - Any fabricated proof, metric, testimonial, rating, award, certification, or unsupported service claim
  - Missing service entries (6 homepage / 7 detail routes) or missing 5 problem statements
  - Giant standalone AI orb as dominant hero visual or stock imagery shown as client work
  - Missing mobile frames/layouts or visible overflow/clipping
  - Broken primary CTA, navigation, mobile menu, or contact submission
  - Any exposed secret, critical a11y/security issue, or failed production build

---

## 10. Git Safety, Approvals & Documentation

- Never commit `node_modules`, build output, `.env`/secrets, or generated test reports.
- **Never commit or push automatically.** After finishing a chunk or change, leave files uncommitted so APVR can inspect and test them first — **commit only after explicit user confirmation** (and never push to GitHub/remote without explicit approval).
- Keep `package-lock.json` synchronized with dependency changes; do not overwrite unrelated user changes.
- **Always work on `main` — do not create new branches or push to any other branch.** When explicitly approved to push, push directly to `main` using meaningful commit messages.
- **Never perform without explicit APVR approval:** deploying to production, publishing production changes, changing DNS/hosting/production services, purchasing paid services, or irreversible operations.
- Keep `README.md` updated when setup, scripts, dependencies, architecture, or workflows change.
- Official docs: [Astro](https://docs.astro.build/) · [Next.js](https://nextjs.org/docs) · [React](https://react.dev/) · [Playwright](https://playwright.dev/docs/)
