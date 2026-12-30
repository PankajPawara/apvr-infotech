# APVR Infotech — Official Website Project Master Plan & Execution Specification

> **Document Type:** Consolidated Project Requirements (SRS), Locked Design System, Development Specification, Change Requests, Gap Audit & Step-by-Step Execution Plan  
> **Client / Brand:** APVR Infotech (`BUILD. SCALE. EVOLVE.`)  
> **Repository Root:** `D:\DKHUB PROJECTS\APVR-INFOTECH`  
> **Document Version:** `v2.3.0` *(All decisions, tech list, `motion` icons & `wa.me` QR confirmed 26 Dec 2026)*  
> **Updated Date:** 26 December 2026  
> **Current Phase:** **Chunk 1 — Foundation, Tokens, Schemas & WhatsApp QR (`feat/v2-redesign`)**

---

## 1. Document Control & Source-of-Truth Hierarchy

This plan consolidates the **three supplied handoff PDFs (68 pages total)** plus **APVR's explicit Change Requests (`CR-01` to `CR-05`)** signed off on 26 December 2026:

| Priority | Source Document | Date / Length | Role in Execution |
|---|---|---|---|
| **1** | **APVR Explicit Decisions & Change Requests (`CR-01`–`CR-05`)** | 26 Dec 2026 | Overrides conflicting baseline choices (Astro 7 + Firebase, `Poppins + Inter`, direct-from-specs build, local preview mode, moving `TechMarquee` at `#10`, `~56` flexible sitemap). |
| **2** | **Final Website Development & Coding Specification** *(Supplement pp. 1–20 of Dev Handoff PDF)* | 26 Dec 2026 (20 pp.) | Authoritative for implementation rules, section placement, form handling, SEO, security, QA, and release gates. |
| **3** | **Final Locked Homepage Design Handoff** *(11 pp.)* + **Homepage Development Handoff** *(16 pp.)* + **Master Strategy** *(referenced 38 pp.)* | 26 Dec 2026 | Authoritative for positioning, service hierarchy, locked homepage tokens, copy, section order, visual system, and factual approval rules. |
| **4** | **Homepage — Final UI Execution Specification v3.0** *(21 pp.)* | 25 Dec 2026 (21 pp.) | Reinforces keep/change/remove decisions, forbidden words, dark navy Hero/Why APVR/Footer polarity, responsive rules, and critical rejection conditions. |
| **5** | **Existing Screenshots / Old Live Website / Pre-v2 Snapshot (`e9f882a`)** | Reference only | **Not approved as final production content.** Unverified items remain flagged `needsConsent: true` for preview only. |

---

## 2. Executive Summary, Positioning & Governance

### 2.1 Approved Brand Positioning
- **Brand Platform:** `BUILD. SCALE. EVOLVE.`
- **Primary Positioning:** *"APVR Infotech is a founder-led Data, AI & Digital Engineering partner helping businesses turn data into decisions, AI into useful solutions, and ideas into scalable digital products."*
- **Target Audiences:** Founders / CEOs · CTOs / Engineering Leaders · Product Leaders · Growing Businesses.
- **Target Markets:** USA, UK, Canada, Europe, Australia, UAE *(do not imply an established client footprint in any market unless verified)*.

### 2.2 Brand Voice, Prohibited Words & Anti-Fabrication Gate
- **Voice:** Professional, clear, confident, business-first, technically credible, and honest.
- **Forbidden Copy (NEVER use):** `Affordable`, `Fast delivery`, `Cost-effective`, `Budget friendly`, `World's best`, `#1`, `Guaranteed ROI`, `Guaranteed sales`, `100% accuracy`, or unsupported superlatives.
- **Anti-Fabrication Rule:** *"Empty space is better than fabricated trust."*
  - **Local Preview Exception (APVR D5):** `ProofStrip`, `Testimonials`, `SelectedWork`, and `service-genai.webp` remain visible **in local preview only** (`needsConsent: true`).
  - **Auto-Collapse Rule:** All conditional sections (`ProofStrip`, `Testimonials`, `SelectedWork`, `InsightsPreview`) **must automatically hide and collapse spacing whenever their data list is empty** (or filtered by `PUBLISH_ONLY_VERIFIED=true`).
  - **Mandatory Pre-Production Reminder:** Remind APVR to remove or replace every unverified `needsConsent: true` item, draft Insight, and temporary asset before ANY production launch.

---

## 3. All Signed-Off Decisions & Change Requests (26 December 2026)

| ID | Area | APVR Final Decision | Change Request | Status |
|---|---|---|---|---|
| **D1** | **Tech Stack** | Stay on **Astro 7 + React 19 + Tailwind CSS v4** (TypeScript strict, Playwright + `@axe-core/playwright`). | **CR-01** | **LOCKED** |
| **D2** | **Typography** | Use **`Poppins` (headings/display) + `Inter` (body/UI/nav/buttons/forms/metadata)** self-hosted via `@fontsource`. | **CR-02** | **LOCKED** |
| **D3 / Q1** | **Theme Polarity & Hero** | **Deep Navy (`#0B1E3A` / `#07152B`) strictly on Homepage Hero and Footer only.** **No inner-page hero or in-between section may have a navy background** *(updated 30 Dec 2026)*. **Light-first (`#FFFFFF` / `#EAF2FC`)** for all inner-page heroes and remaining sections. Architect semantic CSS tokens for a **future Dark/Light mode toggle**. | — | **LOCKED** |
| **D4** | **Figma Sign-Off Gate** | **Authorized to build directly from written specs** (skip Figma redesign phase for now). | **CR-03** | **LOCKED** |
| **D5** | **Proof, Testimonials & Work** | Keep `ProofStrip`, `Testimonials`, and `SelectedWork` **for local preview only** (`needsConsent: true`). Auto-collapse any section with zero data. **Mandatory reminder before production** to remove unverified details/sections. | **CR-04** | **LOCKED** |
| **D6** | **Sitemap Scope** | **~56 flexible pages** (expand/reduce as needed), built in phases: **18 core locked routes first** (Phase 2A), then **~38 expanded SEO/AEO/GEO routes** (Phase 2B). | — | **LOCKED** |
| **D7** | **FAQ & Dropdown** | **7 FAQ questions** (concise, accurate answers) + **3-group Services dropdown containing all 7 service links**. | — | **LOCKED** |
| **D8 / Q2** | **Logo SVG & Insights Links** | Keep `.webp` logos until APVR supplies official **SVG logo**. Remove all `/contact?topic=...` links from Insights; **wire Insights cards to real local `/insights/[slug]` draft article routes (`isDraft: true`, excluded from production/sitemap when `PUBLISH_ONLY_VERIFIED=true`)**. | — | **LOCKED** |
| **D9** | **Git Snapshot** | Pre-v2 code + untracked files safely committed in **`e9f882a`** on `main`. | — | **DONE** |
| **Q3** | **Section Order & TechMarquee** | Move **`ProofStrip` → `#03`** (compact strip under Hero, auto-collapses when empty). Move **`TechMarquee` → `#10`**, **keeping the existing moving logo marquee (`LogoLoop`)** instead of rebuilding into a static 6-group grid. Proposed draft of 6 tech groups documented in Section 5.2 for APVR review. | **CR-05** | **LOCKED** |
| **Q4** | **Icons, Deps & Hosting** | Keep **`react-icons`** enhanced with **`motion`** hover/focus micro-animations (zero extra icon runtime bloat; respects `prefers-reduced-motion`). Target host: **Firebase Hosting + Cloud Functions** (for `/api/contact`). Approved additions in Chunks 1 & 7: **`vitest`**, **`react-hook-form`**, **`resend`**. | — | **LOCKED** |
| **Q5** | **`service-genai.webp` & Heavy Effects** | **Keep `service-genai.webp` as-is for local preview**; **add mandatory pre-production reminder** to replace the visual & its *"multimodal brain"* alt text. | — | **LOCKED** |
| **Q6** | **Final CTA & WhatsApp QR** | Remove the second `Chat on WhatsApp` button and extra dark pill strip from **`FinalCTA`** (**1 primary CTA: `Discuss Your Project`**). Place **WhatsApp direct link + scannable local vector SVG QR code** (`https://wa.me/918866848430` with pre-filled greeting) on **`/contact`** and in **`Footer`**. | — | **LOCKED** |

---

## 4. Locked Visual System & Design Rules

### 4.1 Color Palette & Future Dark/Light Theme Architecture
Use **semantic tokens** (`tokens.css`) so `:root` holds the locked Light-first + Dark-moment theme and a future `[data-theme="dark"]` block can flip surfaces/text cleanly without editing component classes:

| Semantic Token | CSS Variable | Hex Value | Usage |
|---|---|---|---|
| **Navy** | `--color-navy` | `#0B1E3A` | **Homepage Hero**, **Footer**, headings on light *(no inner-hero or in-between navy sections)* |
| **Blue** | `--color-primary` | `#3C72FC` | Primary CTA, links, active states, restrained emphasis |
| **Blue Hover** | `--color-primary-hover` | `#2B5CE0` | Accessible hover/active state (`>= 4.5:1` with white text) |
| **Pale Blue** | `--color-surface-soft` | `#EAF2FC` | Soft alternating section backgrounds & selected surfaces |
| **White** | `--color-bg` | `#FFFFFF` | Main background, cards, form surfaces |
| **Body Text** | `--color-text-body` | `#344256` | Paragraphs and descriptions (light mode) |
| **Muted Text** | `--color-text-muted` | `#64748B` | Secondary labels and metadata |
| **Border** | `--color-border` | `#DCE4EF` | Dividers, card outlines, form borders (`1px solid`, border before shadow) |

*(Future dark-mode prep: declare semantic aliases such as `--surface-page`, `--surface-card`, `--surface-subtle`, `--ink-heading`, `--ink-body`, `--ink-muted`, `--border-default` in `tokens.css` mapped to the locked hex values above, plus a commented/prepared `[data-theme="dark"]` preset — do **not** expose a theme switcher button in v2 until requested.)*

### 4.2 Typography Scale (`Poppins` Headings + `Inter` Body/UI — CR-02)
| Style | Font Family | Desktop | Mobile | Weight / Line Height |
|---|---|---|---|---|
| **Hero H1** | `Poppins` | `56px` | `38px` | `700` / `1.08` |
| **Section H2** | `Poppins` | `36px` | `30px` | `600–700` / `1.15` |
| **Card H3** | `Poppins` | `21px` | `19px` | `600` / `1.25` |
| **Lead** | `Inter` | `18px` | `17px` | `400` / `1.55` |
| **Body** | `Inter` | `16px` | `16px` | `400` / `1.6` (`55–75ch`) |
| **Label / Eyebrow** | `Inter` | `12px` | `12px` | `600` / `1.3` |
| **Metadata** | `Inter` | `13px` | `12px` | `400–500` / `1.4` |
| **Button** | `Inter` | `15px` | `15px` | `600` / `1.0` (`48px` tall) |

### 4.3 Layout, Spacing, Controls, Icons & Motion
- **Canvas & Grid:** `1440px` primary desktop, `1200px` max content width; gutters `~120px` (1440) / `40–48px` (1280) / `32px` (tablet) / `20px` (mobile); `12` cols desktop / `8` tablet / `4` mobile; gaps `20–24px` desktop / `16px` mobile.
- **Section Spacing (8px rhythm):** `96px` desktop / `72px` tablet / `56px` mobile.
- **Cards:** `28–32px` padding desktop / `20–24px` mobile; `12–16px` radius (one consistent family); `1px solid #DCE4EF`.
- **Controls:** Buttons `48px` height, `8px` radius, `20–24px` horizontal padding; Inputs `52px` height; Textarea min `140px`; touch targets `≥ 44×44px`.
- **Icons:** **`react-icons`** (keep current library; subtle hover/focus micro-animations only — no constant looping gimmicks; respect `prefers-reduced-motion`).
- **Motion:** Restrained, GPU-only (`transform`/`opacity`), zero delay on H1/CTAs, strict `prefers-reduced-motion` compliance.

---

## 5. Locked 15-Section Homepage Sequence & Proposed Tech Draft

### 5.1 Homepage Sequence (v2 Redesign Target)

| # / ID | Section | Surface | Locked Copy / Layout Requirements | Preview / Empty-Data Rule |
|---|---|---|---|---|
| **01 / SEC-01** | **Header / Navigation** | Adaptive (Dark over Hero → Light/Sticky on scroll) | `72px` desktop / `64px` mobile; logo left (`.webp` until SVG arrives); `Home`, `About`, `Services` (**3-group / 7-link dropdown**), `Our Work`, `Insights`, `Contact`; 1 CTA: `Discuss Your Project` (inside mobile menu). | All links route to real pages. |
| **02 / SEC-02** | **Hero** | **Deep Navy `#0B1E3A`** | Eyebrow: `DATA, AI & DIGITAL ENGINEERING PARTNER`; H1: `Turn Your Data Into Decisions. Build Digital Products for What's Next.`; approved body; Primary `Discuss Your Project` (`/contact`) + Secondary `Explore Our Capabilities` (`#services` or `/services`); **~600px height at `1440px`**; 2-col (`~48%/52%`); **custom 5-node connected sequence diagram** (`data sources → pipeline/platform → analytics → AI workflow → digital product`) — **NO AI orb**. Mobile: eyebrow → H1 → body → CTAs → visual. | Always rendered. |
| **03 / SEC-03** | **Proof Strip** *(Conditional)* | Light `#FFFFFF` / `#EAF2FC` | Compact verified proof strip immediately below Hero (no oversized "Achievements" billboard). | **Kept for preview (`needsConsent: true`); auto-collapses when empty.** |
| **04 / SEC-04** | **About Preview** | Light `#FFFFFF` | H2: `Engineering the Foundations Behind Better Business Decisions.` Concise founder-led copy (remove extra 3-bullet list). CTA: `About APVR` → `/about`. 2-col 5/7 split + connected product/data visual. | Always rendered. |
| **05 / SEC-05** | **Services / Capabilities** | Soft `#EAF2FC` | H2: `From Data Foundations to Intelligent Digital Products.` **3 labelled group panels × 2 entries each** (`Data & Intelligence` first & prominent; `AI Applications`; `Digital Products`). Mobile: 3 stacked groups, full-width rows. Replace horizontal `ServicesCarousel`. | `service-genai.webp` kept temporarily (**prod reminder!**). |
| **06 / SEC-06** | **Business Problems We Solve** | Light `#FFFFFF` | Exact 5 items: `Disconnected Data`, `Unclear Performance`, `Manual Workflows`, `Hard-to-Find Knowledge`, `Digital Product Limitations` + service link. Balanced `3+2` / 2-col desktop, 1-col mobile. | Clean `#DCE4EF` borders. |
| **07 / SEC-07** | **Why APVR** | Light `#EAF2FC/55` | H2: `One Technology Partner. Connected Capabilities` 6 approved principles in a light hairline-divided strip *(no navy background — updated 29 Dec 2026)*. | Always rendered. |
| **08 / SEC-08** | **Selected Work** | Light `#FFFFFF` | H2: `Work That Connects Technology to Business Needs.` Up to **3 cards desktop** (`16:10` image, category, title, challenge, role, case-study link), 1 card/row mobile. Concept demos visibly labeled **`Concept Demonstration`**. | **Kept for preview (`needsConsent: true`); auto-collapses when empty.** |
| **09 / SEC-09** | **Delivery Process** | Soft `#EAF2FC` | **Exact 8-stage delivery lifecycle** (`01 Discovery & Analysis` → `08 Project Review`) rendered with the interactive **`CometDial`** checkpoint visual on `/` and full breakdown at **`/process`**. | Single source of truth: `src/data/process.ts`. |
| **10 / SEC-10** | **Technology Expertise (`TechMarquee`)** | Light `#FFFFFF` | **Moving logo marquee (`LogoLoop`) retained per CR-05** — curated to APVR-verified technologies only (draft list in Section 5.2). Pause on hover/focus + respect `prefers-reduced-motion`. | Always rendered (trim unverified tools before prod). |
| **11 / SEC-11** | **Testimonials** *(Conditional)* | Soft `#EAF2FC` | Authorized quote, identity, role, company, photo permission only. No fake stars or placeholder portraits. | **Kept for preview (`needsConsent: true`); auto-collapses when empty.** |
| **12 / SEC-12** | **Insights** | Light `#FFFFFF` | H2: `Perspectives on Data, AI and Digital Engineering.` Up to 3 cards desktop, 1/row mobile. Links to local **`/insights/[slug]` draft articles** (`isDraft: true`, excluded from prod/sitemap when `PUBLISH_ONLY_VERIFIED=true`). | Auto-collapses when empty. |
| **13 / SEC-13** | **FAQ** | Soft `#EAF2FC` | **7 approved buyer questions** (D7); accessible accordion (`56–64px` min row, full-row trigger, `+/-`, `closed/open/focus`). Feeds `FAQPage` JSON-LD. | Always rendered. |
| **14 / SEC-14** | **Final CTA** | Light / Soft Highlight Band | H2: `Have a Data, AI or Digital Product Challenge?` Approved body. **1 primary CTA**: `Discuss Your Project` → `/contact`. **Remove WhatsApp button & extra dark pill strip.** | Always rendered. |
| **15 / SEC-15** | **Footer** | **Deep Navy `#0B1E3A`** | 4 clear link/contact groups desktop, stacked mobile; logo (`.webp` until SVG arrives), exact summary, real route links, verified contacts, **WhatsApp link + compact scannable local SVG QR code**, official socials, Privacy, Terms, copyright. | Always rendered. |

### 5.2 Confirmed 6 Technology Capability Groups *(Approved by APVR 26 Dec 2026)*
All 6 capability groups below were reviewed and confirmed by APVR for `TechMarquee` (`#10`), `/services/*`, and future `/technologies`:

| Capability Group | Confirmed Technologies | Status |
|---|---|---|
| **1. Data Engineering** | Python, SQL, PostgreSQL, Apache Airflow, dbt, Snowflake, BigQuery, Parquet / Iceberg | **CONFIRMED** |
| **2. Analytics & BI** | Power BI, Looker Studio, Metabase, SQL Modelling, GA4 Telemetry, KPI Governance | **CONFIRMED** |
| **3. AI & ML** | OpenAI / Gemini APIs, RAG Architectures, Vector Search, Structured Outputs, Prompt Evals, Scikit-Learn | **CONFIRMED** |
| **4. Cloud & DevOps** | Firebase, Cloudflare, AWS / GCP, Docker, GitHub Actions, Playwright QA | **CONFIRMED** |
| **5. Application Engineering** | Astro, React, Next.js, TypeScript, Tailwind CSS, Node.js, React Native / Flutter | **CONFIRMED** |
| **6. Integration & APIs** | REST APIs, Webhooks, Zod Validation, Resend / SMTP, Shopify / WooCommerce, Stripe / Razorpay | **CONFIRMED** |

> *(Once verified, `TechMarquee` will showcase the approved list cleanly in motion at position `#10`, and the same verified list feeds `/services/*` and the future `/technologies` page.)*

### 5.3 Official 8-Stage Delivery Process *(Confirmed — Single Source of Truth: `src/data/process.ts`)*
Every project follows this exact 8-stage lifecycle across `/`, `/process`, `/about`, and FAQ references:

| Stage | Title | Description | Key Deliverable |
|---|---|---|---|
| **01** | **Discovery & Analysis** | Understanding your goals, users, data, and systems to build a clear project roadmap. | Discovery & Roadmap Brief |
| **02** | **Architecture & Design** | Shaping intuitive user experiences, system architecture, and clear technical priorities. | Architecture & UX Specification |
| **03** | **Build & Integration** | Developing web, mobile, data, and AI modules securely with clean, maintainable code. | Integrated Working Build |
| **04** | **Continuous Collaboration** | Keeping your team aligned with milestone previews, documented decisions, and feedback. | Milestone Previews & Decision Log |
| **05** | **Quality Assurance** | Validating performance, accessibility, security checks, and responsive behaviour. | QA & Accessibility Sign-Off |
| **06** | **Deployment & Delivery** | Launching cleanly into your target environment with handover docs and monitoring ready. | Production Release & Handover Pack |
| **07** | **Post-Launch Support** | Supporting reliability, issue resolution, and tuning according to your engagement. | Stability & Maintenance Support |
| **08** | **Project Review** | Reviewing real-world outcomes and identifying practical enhancements for what comes next. | Outcome Review & Next-Phase Roadmap |

---

## 6. Phased Sitemap Strategy (19 Core Locked Routes → ~56 Flexible SEO Routes)

### Phase 2A — 19 Core Locked Routes (Priority Baseline)
`/` · `/about` · `/process` · `/services` · `/services/data-engineering` · `/services/data-analytics-bi` · `/services/generative-ai` · `/services/ai-machine-learning` · `/services/website-development` · `/services/mobile-app-development` · `/services/custom-software-saas` · `/work` · `/work/[slug]` · `/insights` · `/insights/[slug]` · `/contact` · `/privacy-policy` · `/terms` · `/404`.

> **Inner Service Template (9 Modules):** `01 Breadcrumb` → `02 Hero` (unique H1 + visual + `Discuss Your Project` / `View Related Work`) → `03 What we can help with` → `04 Our approach` → `05 Who this is for` → `06 Related work` *(omit if empty)* → `07 FAQ` (4–6 service-specific Qs) → `08 Related services` (2–3 links) → `09 Final CTA`.

### Phase 2B — Expanded Flexible SEO / AEO / GEO Routes (~38 Additional Routes, Adjustable)
Powered by **Astro Content Collections** (`src/content/`):
- **Corporate & Lead Magnet (~3 remaining):** `/technologies`, `/industries`, `/readiness-checklist` *(Note: `/process` promoted into Phase 2A Core Baseline)*
- **Data & AI Sub-Services (~11):** ETL/ELT pipelines, cloud data warehouses, data lakehouse, data quality & governance, KPI/BI dashboards, SQL data modelling, RAG enterprise search, AI workflow copilots, document intelligence, predictive forecasting/ML, MLOps monitoring
- **Digital Product Sub-Services (~5):** e-commerce solutions, UI/UX design, API integrations, application modernization, dedicated engineering teams
- **Industry Solutions (~6):** SaaS/technology, e-commerce/retail, healthcare, education, manufacturing/logistics, real estate/construction
- **Additional Case Studies & Insights (~12+):** Added as verified projects and real articles are approved.

---

## 7. Contact Form & WhatsApp QR Specification

- **Contact Form (Shared Client + Server `Zod` Schema):**
  - Fields: `Name` *(required, 2–100 chars)*, `Work email` *(required, valid email, max 254)*, `Company` *(optional, max 120)*, `Area of interest` *(required select: Data Engineering, Analytics, Generative AI, AI/ML, Website, Mobile, Custom Software, Other)*, `Project challenge` *(required textarea, 20–5000 chars)*, `Budget range` *(optional)*, `Timeline` *(optional)*, `Privacy acknowledgement` *(conditional — links to `/privacy-policy`)*.
  - Exact UI Messages:
    - Success: `Thank you for reaching out. Your enquiry has been submitted.`
    - Error: `We couldn't submit your enquiry. Please review the highlighted fields and try again.`
  - Backend: **Firebase Cloud Function** (`/api/contact`) using **Resend** (server-side only), **Cloudflare Turnstile** verification, **multi-layer email rate limiting** (per-IP burst: `3 / 15 min` & `10 / 24h`; per-email cooldown: `1 / 10 min`; **global daily send cap** `CONTACT_DAILY_EMAIL_CAP=100` using atomic Firestore counter so paid Resend quotas cannot be drained by spam), payload size cap (`16 KB`), HTML escaping, honeypot, duplicate-submit lock, zero PII in logs or analytics.
- **WhatsApp Direct Access & Scannable QR Code (Q6):**
  - Generate a **local, self-hosted crisp vector SVG QR code** (`public/images/whatsapp-qr.svg` — **never** depend on a third-party runtime QR API!).
  - Place on **`/contact`** (prominent desktop scan card + mobile direct tap button) and compactly in **`Footer`**.
  - Include clear accessible `alt` / `aria-label` (e.g., *"Scan to start a WhatsApp chat with APVR Infotech"*) + visible fallback button link.
  - **Confirmed URL:** Permanent direct official link **`https://wa.me/918866848430?text=Hi%20APVR%20Infotech%2C%20I%27d%20like%20to%20discuss%20a%20project.`** (no third-party shortlink dependency).

---

## 8. Updated Step-by-Step Chunked Execution Plan (Direct-to-Code)

| Chunk | Phase | Scope & Deliverables | Exit Gate |
|---|---|---|---|
| **Chunk 0** | **Planning & Snapshot** | All `D1–D9` + `Q1–Q6` resolved, `AGENTS.md` + `PROJECT_MASTER_PLAN.md v2.2.0` updated, pre-v2 snapshot committed (`e9f882a`). | **Explicit user signal to start Chunk 1** *(current step)*. |
| **Chunk 1** | **Foundation, Theme Tokens & Deps** | Create `feat/v2-redesign` branch; install **`vitest`**, **`react-hook-form`** (+ `resend` in Chunk 7); rewrite `tokens.css` & `global.css` with exact `#0B1E3A` / `#3C72FC` / `#EAF2FC` / `#FFFFFF` / `#344256` / `#64748B` / `#DCE4EF` + `Poppins + Inter` scale + **semantic future Dark/Light mode variables**; typed `src/data/` & `src/content/` schemas with `needsConsent`, `isDraft`, and `PUBLISH_ONLY_VERIFIED` toggle; generate local `public/images/whatsapp-qr.svg`. | Clean `npm run build`, strict `tsc` & Vitest baseline pass. |
| **Chunk 2** | **Shared Shell (`SEC-01` & `SEC-15`)** | Rebuild `Header` (`72px`/`64px`, `.webp` logo ready for SVG swap, 6 real nav routes, **3-group / 7-link Services dropdown**, accessible mobile drawer with Escape-to-close + CTA inside menu), skip link, `BaseLayout`, and **Deep Navy `#0B1E3A` 4-column `Footer`** with **WhatsApp link + compact scannable QR code**. *(Leave uncommitted for APVR review.)* | Keyboard, touch & mobile menu Playwright checks pass (`360–1440px`). |
| **Chunk 3** | **Hero, Proof & About (`SEC-02` to `SEC-04`)** | Rebuild **Deep Navy `#0B1E3A` `Hero`** (`~600px` at `1440px`, exact eyebrow/H1/body/2 CTAs, **custom 5-node connected sequence diagram — zero AI orb**, mobile vertical stack); move & restyle compact conditional **`ProofStrip` → `#03`** (auto-collapses when empty); streamline `AboutPreview` (`#04`, 5/7 split, no extra bullets, CTA → `/about`). | Desktop/mobile visual check + zero overflow + fast LCP. |
| **Chunk 4** | **Services, Problems & Why APVR (`SEC-05` to `SEC-07`)** | Rebuild `ServicesGrid` (**3 labelled group panels × 2 entries**, `Data & Intelligence` first, keep `service-genai.webp` for preview w/ reminder, real `/services/[slug]` links); refine `ProblemsSection` (5 exact items, `3+2` desktop / 1-col mobile); style `WhyAPVR` as a **light pale-blue (`#EAF2FC/55`) hairline-divided strip** (no in-between navy backgrounds). | All 6 services + 5 problems + 6 principles match specs. |
| **Chunk 5** | **Work, Process, TechMarquee, Testimonials, Insights, FAQ & CTA (`SEC-08` to `SEC-14`)** | Replace `SelectedWork` carousel (≤3 cards, `16:10`, Concept Demo badge, preview-flagged); align `DeliveryProcess` (**exact 8 stages** via interactive `CometDial`, synced with `/process`); move **`TechMarquee` (`LogoLoop`) → `#10`** (CR-05, hover/focus pause, reduced-motion safe); keep preview `Testimonials` (`#11`, auto-collapses when empty); update `InsightsPreview` (`#12`, link to local draft `/insights/[slug]` routes, zero `/contact` links); align **7-question `FAQ`** (`#13`, `56–64px`, `+/-`, ARIA); tighten **`FinalCTA`** (`#14`, **1 primary CTA only**, remove WhatsApp button & dark pill strip). | Full **15-section locked order** verified + zero console/hydration errors. |
| **Chunk 6** | **Core Inner Routes (17 Pages — Phase 2A)** | Build `/about`, `/services`, **reusable 9-module template + all 7 unique `/services/[slug]` pages**, `/work` + `/work/[slug]`, `/insights` + `/insights/[slug]` (`isDraft: true` flagged), `/privacy-policy`, `/terms`, `/404`. | All 18 routes build cleanly; every link & CTA resolves (zero 404s). |
| **Chunk 7** | **Contact Form, WhatsApp QR & Firebase API** | Build `/contact` UI (with **WhatsApp direct link + scannable local SVG QR code**), `react-hook-form` + shared `Zod` schema (exact fields & approved success/error copy), **Firebase Cloud Function** (`/api/contact`), **`resend`** email delivery, **Cloudflare Turnstile** verification, IP rate limit, payload limit, HTML escaping, honeypot & duplicate-submit lock. | Valid, invalid, spam, provider failure, network error & duplicate tests pass. |
| **Chunk 8** | **Expanded SEO / AEO / GEO Routes (~38 Pages — Phase 2B)** | Use Astro Content Collections to roll out sub-service, `/industries/*`, `/process`, `/technologies`, `/readiness-checklist`, and additional case study/insight pages incrementally as content is approved. | Zero thin/duplicate pages; clean cross-cluster internal linking. |
| **Chunk 9** | **SEO, Analytics, Security & Full QA Suite** | Unique `<title>`/`<meta>`/canonical/OG; XML sitemap + `robots.txt` (`noindex` preview/staging) + `llms.txt`; accurate `Organization`/`WebSite`/`Service`/`FAQPage`/`Article` JSON-LD (no fake ratings); consent-safe non-PII analytics; Firebase headers/CSP; **Vitest + Playwright (`360, 390, 430, 768, 1024, 1280, 1440`) + `axe-core` WCAG 2.2 AA + Lighthouse 90+**. | All release-gate checks pass with saved screenshot & test evidence. |
| **Chunk 10** | **Production Pre-Flight Verification & Firebase Release** | Clear every item in Section 9 (**Mandatory Pre-Production Reminders**); verify `PUBLISH_ONLY_VERIFIED=true` collapses empty sections cleanly; deploy Firebase preview → APVR sign-off → deploy prod → verify HTTPS/forms/robots/sitemap/QR → handover (`README.md`, `.env.example`, asset register, rollback notes). | Zero Critical Rejection Conditions; production verified. |

---

## 9. Mandatory Pre-Production Release Reminders (Do Not Forget!)

Before ANY production deploy to Firebase Hosting, we MUST review and clear every item below:
- [ ] **`ProofStrip` (`300+`, `7+`, `10+`, `150+`):** Verify with definition, date & source — **or remove entire section**.
- [ ] **`Testimonials` (`Pooja Vanam`, `Vikram Reddy`):** Obtain written quote/identity/photo permission — **or remove entire section**.
- [ ] **`SelectedWork` (`Oxford School`, `Yashvi Jewelers`, `Max Healthcare`, `Solaric Innovators`):** Confirm written client permission & real images — **or remove / keep only labeled `Concept Demonstration` cards**.
- [ ] **`service-genai.webp` (Q5):** **Replace temporary visual and its *"multimodal brain"* alt text** with a clean citation-backed knowledge-assistant UI visual.
- [ ] **`InsightsPreview` & `/insights/[slug]`:** Replace all `isDraft: true` entries with real published articles (real author, date, sources) — **or remove entire section**.
- [x] **TechMarquee 6-Group Technology List (Section 5.2):** Confirmed by APVR on 26 Dec 2026.
- [ ] **Official SVG Logo:** Swap `apvr-logo-blue.webp` / `apvr-logo-white.webp` once APVR supplies vector SVG assets.
- [ ] **WhatsApp QR Scan Test:** Test-scan local `public/images/whatsapp-qr.svg` (`https://wa.me/918866848430` + pre-filled greeting) on iOS & Android prior to production launch.
- [ ] **Legal & Contact:** Verify `Privacy Policy`, `Terms`, office address, phone, email, social URLs, canonical domain (`www` vs apex).
- [ ] **Firebase & Secrets:** Configure live `Resend` sender DNS, `Cloudflare Turnstile` keys, and Firebase Functions environment secrets.
- [ ] **Empty-Section Collapse Check:** Run build with `PUBLISH_ONLY_VERIFIED=true` and confirm zero blank whitespace when conditional sections are empty.
