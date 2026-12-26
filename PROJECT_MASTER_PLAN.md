# APVR Infotech — Official Website Project Master Plan & Execution Specification

> **Document Type:** Consolidated Project Requirements (SRS), Locked Design System, Development Specification, Change Requests, Gap Audit & Step-by-Step Execution Plan  
> **Client / Brand:** APVR Infotech (`BUILD. SCALE. EVOLVE.`)  
> **Repository Root:** `D:\DKHUB PROJECTS\APVR-INFOTECH`  
> **Document Version:** `v2.1.0` *(Incorporates APVR Decisions D1–D9 signed off 26 Dec 2026)*  
> **Updated Date:** 26 December 2026  
> **Current Phase:** **Phase 0 — Pre-Code Confirmation (Snapshot committed; awaiting final quick clarifications in Section 3.2 before writing v2 code)**

---

## 1. Document Control & Source-of-Truth Hierarchy

This plan consolidates the **three newly supplied handoff PDFs (68 pages total)** plus **APVR's explicit Change Requests (`CR-01` to `CR-04`)** signed off on 26 December 2026:

| Priority | Source Document | Date / Length | Role in Execution |
|---|---|---|---|
| **1** | **APVR Explicit Decisions & Change Requests (`CR-01`–`CR-04`)** | 26 Dec 2026 | Overrides conflicting baseline choices (Astro 7 stack, `Poppins + Inter`, direct-from-specs build, local preview mode, flexible `~56`-page phased sitemap). |
| **2** | **Final Website Development & Coding Specification** *(Supplement pp. 1–20 of Dev Handoff PDF)* | 26 Dec 2026 (20 pp.) | Authoritative for implementation rules, section placement, form handling, SEO, security, QA, and release gates. |
| **3** | **Final Locked Homepage Design Handoff** *(11 pp.)* + **Homepage Development Handoff** *(16 pp.)* + **Master Strategy** *(referenced 38 pp.)* | 26 Dec 2026 | Authoritative for positioning, service hierarchy, locked homepage tokens, copy, section order, visual system, and factual approval rules. |
| **4** | **Homepage — Final UI Execution Specification v3.0** *(21 pp.)* | 25 Dec 2026 (21 pp.) | Reinforces keep/change/remove decisions, forbidden words, responsive rules, and critical rejection conditions. |
| **5** | **Existing Screenshots / Old Live Website / Pre-v2 Snapshot** | Reference only | **Not approved as final production content.** Unverified items remain flagged `needsConsent: true` for preview only. |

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
  - **Local Preview Exception (APVR D5):** `ProofStrip`, `Testimonials`, and `SelectedWork` stay visible **in local preview only** (`needsConsent: true`).
  - **Auto-Collapse Rule:** All conditional sections (`ProofStrip`, `Testimonials`, `SelectedWork`, `InsightsPreview`) **must automatically hide and collapse spacing whenever their data list is empty** (or filtered to verified-only for production).
  - **Mandatory Pre-Production Reminder:** Remind APVR to remove or replace every unverified `needsConsent: true` item and any empty section before ANY production launch.

---

## 3. Signed-Off Decisions (`D1–D9`), Change Requests & Final Clarifications

### 3.1 Signed-Off Decisions (26 December 2026)

| ID | Area | APVR Final Decision | Tracked Change Request | Status |
|---|---|---|---|---|
| **D1** | **Tech Stack** | Stay on **Astro 7 + React 19 + Tailwind CSS v4** (TypeScript strict, Playwright + `@axe-core/playwright`). | **CR-01:** Adapts Dec 26 Dev Spec (Next.js App Router) to Astro 7 static-first SSG + React islands + equivalent QA/security. | **LOCKED** |
| **D2** | **Typography** | Use **`Poppins` (headings/display) + `Inter` (body/UI/nav/buttons/forms/metadata)** self-hosted via `@fontsource`. | **CR-02:** Overrides Dec 26 Design Handoff (`Inter only`). | **LOCKED** |
| **D3** | **Hero & Theme Polarity** | Use the **PDF-preferred layout & color theme** (`#0B1E3A`, `#3C72FC`, `#EAF2FC`, `#FFFFFF`, `#344256`, `#64748B`, `#DCE4EF`; `~600px` hero height at `1440px`; exact eyebrow; replace giant AI orb with 5-node connected sequence diagram). | — *(Confirm dark navy vs. light hero background in Section 3.2)* | **LOCKED (1 detail to confirm)** |
| **D4** | **Figma Sign-Off Gate** | **Authorized to build directly from written specs** (skip Figma redesign phase for now). | **CR-03:** Waives Figma-before-code gate; written specs govern implementation. | **LOCKED** |
| **D5** | **Proof, Testimonials & Work** | Keep `ProofStrip`, `Testimonials`, and `SelectedWork` **for local preview only** (`needsConsent: true`). Auto-collapse any section with zero data. **Mandatory reminder before production** to remove unverified details/sections. | **CR-04:** Allows local staging/preview rendering while preserving strict production release gate. | **LOCKED** |
| **D6** | **Sitemap Scope** | Build **~56 flexible pages** (expand/reduce as needed), delivered in two phases: **18 core locked routes first**, then **~38 expanded SEO/AEO/GEO routes**. | — | **LOCKED** |
| **D7** | **FAQ & Dropdown** | Use **7 FAQ questions** (with approved/draft-reviewed answers) + **3-group Services dropdown containing all 7 service links**. | — | **LOCKED** |
| **D8** | **Assets & Insights Links** | Keep `.webp` logos until APVR supplies official **SVG logo**; **remove Insights links pointing to `/contact?topic=...`**. | — *(Confirm Insights preview link behavior in Section 3.2)* | **LOCKED (1 detail to confirm)** |
| **D9** | **Git Snapshot** | Commit current code + untracked files before v2 redesign begins. | — | **IN PROGRESS / DONE** |

### 3.2 Quick Pre-Code Clarifications (Confirm Before Writing v2 Code)

| # | Question | Why It Matters | Options |
|---|---|---|---|
| **Q1** | **Hero background polarity:** Dark Navy `#0B1E3A` OR Light `#FFFFFF` / `#EAF2FC`? | Doc C (UI Spec v3.0, p. 5) explicitly lists *"navy for hero, Why APVR and footer"*, whereas Doc A (Locked Design Handoff, p. 3) leaves Hero light-or-navy open. | **(A) Deep Navy `#0B1E3A` Hero** (matches Doc C + strong brand anchor, minus the AI orb) · **(B) Light `#FFFFFF`/`#EAF2FC` Hero** (maximum editorial brightness). |
| **Q2** | **Insights cards behavior after removing `/contact?topic=...` links:** | `AGENTS.md` forbids dead `#` links and inert buttons. | **(A — Recommended)** Wire cards to real local `/insights/[slug]` draft article routes (`isDraft: true`, excluded from prod sitemap until real author/date/sources approved) · **(B)** Show cards without clickable links (`"Draft / Coming Soon"` badge) · **(C)** Hide/collapse `InsightsPreview` until real published articles are supplied. |
| **Q3** | **Section positions in preview:** | Current `index.astro` puts `ProofStrip` (`9b`) and `TechMarquee` (`9c`) *below* `DeliveryProcess`. Locked PDF order puts **`ProofStrip` at `#03`** (compact strip under Hero) and **`TechnologyExpertise` at `#10`** (6 grouped categories, no logo marquee). | Confirm moving **`ProofStrip` → `#03`** (redesigned compact strip) and **`TechMarquee` → `#10`** (rebuilt as 6 grouped categories, or confirm preferred tech list). |
| **Q4** | **Dependencies & Contact Backend:** | Dec 26 Dev Spec asks for `vitest`, `react-hook-form`, `resend`, `Cloudflare Turnstile`, and icon consistency (`react-icons/lu` is already installed — avoids adding `lucide-react`!). | Confirm: (a) keep `react-icons/lu` vs. install `lucide-react`; (b) approve adding `vitest` + `react-hook-form` + `resend` (later in Chunks 3 & 9); (c) confirm **hosting target** (Firebase Hosting + Functions vs. Vercel vs. Cloudflare Pages) for `/api/contact`. |
| **Q5** | **GenAI card visual (`service-genai.webp`) & Unused Effect Components:** | Current `service-genai.webp` alt text references a *"multimodal brain"* (prohibited cliché). Also, unused pre-v2 effects (`CrystalizedBall`, `Particles`, `Meteors`, `MagicBento` glows) conflict with the restrained editorial spec. | Confirm replacing `service-genai.webp` (use clean SVG/UI knowledge-assistant card with citations instead) and removing unused heavy WebGL2/particle components from the homepage once replaced (all remain preserved in git history!). |
| **Q6** | **Final CTA secondary button (`WhatsApp`):** | Current `FinalCTA.astro` has 2 buttons (`Discuss Your Project` + `Chat on WhatsApp`) + a dark pill strip beneath. All 3 PDFs specify **1 primary CTA** (`Discuss Your Project`). | Confirm keeping **1 primary CTA** in `FinalCTA` and placing WhatsApp cleanly on `/contact` (and/or `Footer`). |

---

## 4. Locked Visual System & Design Rules

### 4.1 Color Palette (PDF Exact Tokens)
| Token | CSS Variable | Hex | Required Usage |
|---|---|---|---|
| **Navy** | `--color-navy` | `#0B1E3A` | Headings, navigation, dark panels (`Why APVR` bento, Hero if Q1=A), footer |
| **Blue** | `--color-primary` | `#3C72FC` | Primary CTA, links, active states, restrained emphasis |
| **Blue Hover** | `--color-primary-hover` | `#2B5CE0` | Accessible hover/active state (`>= 4.5:1` with white text) |
| **Pale Blue** | `--color-surface-soft` | `#EAF2FC` | Soft section backgrounds & selected surfaces |
| **White** | `--color-bg` | `#FFFFFF` | Main background, cards, form surfaces |
| **Body Text** | `--color-text-body` | `#344256` | Paragraphs and descriptions |
| **Muted Text** | `--color-text-muted` | `#64748B` | Secondary labels and metadata |
| **Border** | `--color-border` | `#DCE4EF` | Dividers, card outlines, form borders (`1px solid`, border before shadow) |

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

### 4.3 Layout, Spacing, Controls & Motion Tokens
- **Canvas & Grid:** `1440px` primary desktop, `1200px` max content width; gutters `~120px` (1440) / `40–48px` (1280) / `32px` (tablet) / `20px` (mobile); `12` cols desktop / `8` tablet / `4` mobile; gaps `20–24px` desktop / `16px` mobile.
- **Section Spacing (8px rhythm):** `96px` desktop / `72px` tablet / `56px` mobile.
- **Cards:** `28–32px` padding desktop / `20–24px` mobile; `12–16px` radius (one consistent family); `1px solid #DCE4EF`.
- **Controls:** Buttons `48px` height, `8px` radius, `20–24px` horizontal padding; Inputs `52px` height; Textarea min `140px`; touch targets `≥ 44×44px`.
- **Motion:** Subtle, restrained, GPU-only (`transform`/`opacity`), zero constant looping gimmicks, strict `prefers-reduced-motion` support, never delay H1/CTAs behind an animation.

---

## 5. Locked 15-Section Homepage Sequence (v2 Redesign Target)

| # / ID | Section | Locked Copy / Layout Requirements | Preview / Empty-Data Rule |
|---|---|---|---|
| **01 / SEC-01** | **Header / Navigation** | `72px` desktop / `64px` mobile; logo left (`.webp` until SVG arrives); `Home`, `About`, `Services` (**3-group / 7-link dropdown**), `Our Work`, `Insights`, `Contact`; 1 CTA: `Discuss Your Project` (inside mobile menu). | All links route to real pages (no `#` placeholders). |
| **02 / SEC-02** | **Hero** | Eyebrow: `DATA, AI & DIGITAL ENGINEERING PARTNER`; H1: `Turn Your Data Into Decisions. Build Digital Products for What's Next.`; approved body; Primary `Discuss Your Project` (`/contact`) + Secondary `Explore Our Capabilities` (`#services` or `/services`); **~600px height at `1440px`**; 2-col (`~48%/52%`); **custom 5-node connected sequence diagram** (`data sources → pipeline/platform → analytics → AI workflow → digital product`) — **NO AI orb**. Mobile: eyebrow → H1 → body → CTAs → visual. | Background polarity confirmed via **Q1**. |
| **03 / SEC-03** | **Proof Strip** *(Conditional)* | Compact verified proof strip immediately below Hero (no oversized "Achievements" billboard box). | **Kept for local preview (`needsConsent: true`); auto-collapses if empty. MUST verify or remove before production.** |
| **04 / SEC-04** | **About Preview** | H2: `Engineering the Foundations Behind Better Business Decisions.` Approved concise founder-led copy (remove extra 3-bullet list). CTA: `About APVR` → `/about`. 2-col 5/7 split + connected product/data visual. | Always rendered. |
| **05 / SEC-05** | **Services / Capabilities** | H2: `From Data Foundations to Intelligent Digital Products.` **3 labelled group panels × 2 service entries each** (`Data & Intelligence` first & prominent; `AI Applications`; `Digital Products`). Mobile: 3 stacked groups, full-width rows. Replace horizontal `ServicesCarousel`! | Links to `/services/[slug]`. Replace GenAI brain visual per **Q5**. |
| **06 / SEC-06** | **Business Problems We Solve** | Exact 5 items: `Disconnected Data`, `Unclear Performance`, `Manual Workflows`, `Hard-to-Find Knowledge`, `Digital Product Limitations` + service link. Balanced `3+2` / 2-col desktop, 1-col mobile. | Clean `#DCE4EF` borders, zero distracting heavy grid effects. |
| **07 / SEC-07** | **Why APVR** | H2: `One Technology Partner. Connected Capabilities.` 6 approved principles. **Dark Navy (`#0B1E3A`) bento**: 1 large connected-capabilities anchor + 5 readable principle cards. Mobile: vertical stack. | Always rendered. |
| **08 / SEC-08** | **Selected Work** | H2: `Work That Connects Technology to Business Needs.` Up to **3 cards desktop** (`16:10` image, category, title, challenge, role, case-study link), 1 card/row mobile. Concept demos visibly labeled **`Concept Demonstration`**. | **Kept for local preview (`needsConsent: true`); auto-collapses if empty. Verify permissions before production.** |
| **09 / SEC-09** | **Delivery Process** | Exact 4 steps: `01 Understand the Business`, `02 Design the Approach`, `03 Build & Validate`, `04 Launch & Improve`. 4-step row desktop; vertical numbered timeline mobile. | Clean consistent visual style. |
| **10 / SEC-10** | **Technology Expertise** | **6 grouped categories:** `Data Engineering`, `Analytics & BI`, `AI & ML`, `Cloud & DevOps`, `Application Engineering`, `Integration & APIs`. Replace ungrouped scrolling `TechMarquee`! | Show only genuinely supported technologies; wrap cleanly on mobile. |
| **11 / SEC-11** | **Testimonials** *(Conditional)* | Authorized quote, identity, role, company, photo permission only. No fake stars or placeholder portraits. | **Kept for local preview (`needsConsent: true`); auto-collapses if empty. Verify written consent before production.** |
| **12 / SEC-12** | **Insights** | H2: `Perspectives on Data, AI and Digital Engineering.` Up to 3 cards desktop, 1/row mobile. **Remove `/contact?topic=...` links.** | Behavior per **Q2**; auto-collapses if empty. |
| **13 / SEC-13** | **FAQ** | **7 approved buyer questions** (Decision D7); accessible accordion (`56–64px` min row, full-row trigger, `+/-`, `closed/open/focus`). Intro/visual + accordion desktop; stacked mobile. | Feeds `FAQPage` JSON-LD (exact match to visible text). |
| **14 / SEC-14** | **Final CTA** | H2: `Have a Data, AI or Digital Product Challenge?` Approved body. **1 primary CTA**: `Discuss Your Project` → `/contact`. Calm high-contrast band + collaboration/product visual. | Confirm WhatsApp placement via **Q6**. |
| **15 / SEC-15** | **Footer** | Navy `#0B1E3A`, 4 clear link/contact groups desktop, stacked mobile; logo (`.webp` until SVG arrives), exact summary, real route links, verified contacts/socials, Privacy, Terms, copyright. | Always rendered. |

---

## 6. Phased Sitemap Strategy (18 Core Locked Routes → ~56 Flexible SEO Routes)

### Phase 2A — 18 Core Locked Routes (Priority Baseline)
`/` · `/about` · `/services` · `/services/data-engineering` · `/services/data-analytics-bi` · `/services/generative-ai` · `/services/ai-machine-learning` · `/services/website-development` · `/services/mobile-app-development` · `/services/custom-software-saas` · `/work` · `/work/[slug]` · `/insights` · `/insights/[slug]` · `/contact` · `/privacy-policy` · `/terms` · `/404`.

> **Inner Service Template (9 Modules):** `01 Breadcrumb` → `02 Hero` (unique H1 + visual + `Discuss Your Project` / `View Related Work`) → `03 What we can help with` → `04 Our approach` → `05 Who this is for` → `06 Related work` *(omit if empty)* → `07 FAQ` (4–6 service-specific Qs) → `08 Related services` (2–3 links) → `09 Final CTA`.

### Phase 2B — Expanded Flexible SEO / AEO / GEO Routes (~38 Additional Routes, Adjustable)
Powered by **Astro Content Collections** (`src/content/`):
- **Corporate & Lead Magnet (~4):** `/process`, `/technologies`, `/industries`, `/readiness-checklist`
- **Data & AI Sub-Services (~11):** ETL/ELT pipelines, cloud data warehouses, data lakehouse, data quality & governance, KPI/BI dashboards, SQL data modelling, RAG enterprise search, AI workflow copilots, document intelligence, predictive forecasting/ML, MLOps monitoring
- **Digital Product Sub-Services (~5):** e-commerce solutions, UI/UX design, API integrations, application modernization, dedicated engineering teams
- **Industry Solutions (~6):** SaaS/technology, e-commerce/retail, healthcare, education, manufacturing/logistics, real estate/construction
- **Additional Case Studies & Insights (~12+):** Expanded dynamically as verified projects and real published articles are approved.

---

## 7. Contact Form Specification (Shared Client + Server `Zod` Schema)

- **Fields:** `Name` *(required, 2–100 chars)*, `Work email` *(required, valid email, max 254)*, `Company` *(optional, max 120)*, `Area of interest` *(required select: Data Engineering, Analytics, Generative AI, AI/ML, Website, Mobile, Custom Software, Other)*, `Project challenge` *(required textarea, 20–5000 chars)*, `Budget range` *(optional)*, `Timeline` *(optional)*, `Privacy acknowledgement` *(conditional — links to `/privacy-policy`)*.
- **Exact UI Messages:**
  - Success: `Thank you for reaching out. Your enquiry has been submitted.`
  - Error: `We couldn't submit your enquiry. Please review the highlighted fields and try again.`
- **Backend & Security:** Server endpoint using **Resend** (server-side only), **Cloudflare Turnstile** verification, IP rate limiting, payload size cap, HTML escaping, honeypot, duplicate-submit lock, zero PII in logs or analytics.

---

## 8. Updated Step-by-Step Chunked Execution Plan (Direct-to-Code Workflow)

Since **D4 waives the Figma wait** (`CR-03`), Track A is complete once `Q1–Q6` are confirmed. We execute development in **small, testable, reviewable chunks**:

| Chunk | Phase | Scope & Deliverables | Exit Gate |
|---|---|---|---|
| **Chunk 0** | **Planning & Snapshot** | Reconcile PDFs, lock `D1–D9`, update `AGENTS.md` & `PROJECT_MASTER_PLAN.md v2.1.0`, commit pre-v2 snapshot. | **Q1–Q6 answered by APVR** *(current step)*. |
| **Chunk 1** | **Foundation & Design Tokens** | Create `feat/v2-redesign` branch; update `tokens.css` & `global.css` to exact `#0B1E3A` / `#3C72FC` / `#EAF2FC` / `#FFFFFF` / `#344256` / `#64748B` / `#DCE4EF` + `Poppins + Inter` exact scale; create typed `src/data/` & `src/content/` schemas with `needsConsent` & `isDraft` flags; add approved minimal deps (`vitest`, `react-hook-form`, etc.); add `PUBLISH_ONLY_VERIFIED` build toggle. | Clean `npm run build`, strict `tsc` & Vitest baseline pass. |
| **Chunk 2** | **Shared Shell (`SEC-01` & `SEC-15`)** | Rebuild `Header` (`72px`/`64px`, `.webp` logo ready for SVG swap, 6 real nav routes, **3-group / 7-link Services dropdown**, accessible mobile drawer with Escape-to-close + CTA inside menu), skip link, `BaseLayout` & 4-column navy `Footer`. | Keyboard, touch & mobile menu Playwright checks pass (`360–1440px`). |
| **Chunk 3** | **Hero, Proof & About (`SEC-02` to `SEC-04`)** | Rebuild `Hero` (`~600px` at `1440px`, exact eyebrow/H1/body/2 CTAs, **custom 5-node connected sequence SVG/UI visual — zero AI orb**, mobile vertical stack); move & restyle compact conditional `ProofStrip` (auto-collapses if empty); streamline `AboutPreview` (5/7 split, no extra bullets, CTA → `/about`). | Desktop/mobile visual review + zero overflow + fast LCP. |
| **Chunk 4** | **Services, Problems & Why APVR (`SEC-05` to `SEC-07`)** | Rebuild `ServicesGrid` (**3 labelled group panels × 2 entries**, `Data & Intelligence` first, replaced GenAI asset, real `/services/[slug]` links); refine `ProblemsSection` (5 exact items, `3+2` desktop / 1-col mobile); convert `WhyAPVR` to **dark navy `#0B1E3A` bento** (1 anchor + 5 principle cards, vertical mobile stack). | All 6 services + 5 problems + 6 principles match specs. |
| **Chunk 5** | **Work, Process, Tech, Testimonials, Insights, FAQ & CTA (`SEC-08` to `SEC-14`)** | Replace `SelectedWork` carousel (≤3 cards, `16:10`, Concept Demo badge, preview-flagged); align `DeliveryProcess` (4 steps, row → vertical timeline); replace `TechMarquee` with **6 grouped categories** (`TechnologyExpertise`); keep preview `Testimonials` (auto-collapses if empty); fix `InsightsPreview` (remove `/contact` links per **Q2**); align **7-question `FAQ`** (`56–64px`, `+/-`, ARIA); tighten `FinalCTA` (single primary CTA per **Q6**). | Full **15-section locked order** verified + zero console/hydration errors. |
| **Chunk 6** | **Core Inner Routes (17 Pages — Phase 2A)** | Build `/about`, `/services`, **reusable 9-module template + all 7 unique `/services/[slug]` pages**, `/work` + `/work/[slug]`, `/insights` + `/insights/[slug]`, `/privacy-policy`, `/terms`, `/404`. | All 18 routes build cleanly; every link & CTA resolves (zero 404s). |
| **Chunk 7** | **Contact Form & Server API** | Build `/contact` UI + shared `Zod` schema (exact fields & approved success/error messages) + Astro server endpoint + `Resend` + `Cloudflare Turnstile` + IP rate limit + payload limit + HTML escaping + honeypot + duplicate-submit lock. | Valid, invalid, spam, provider failure, network error & duplicate tests pass. |
| **Chunk 8** | **Expanded SEO / AEO / GEO Routes (~38 Pages — Phase 2B)** | Use Astro Content Collections to roll out sub-service, `/industries/*`, `/process`, `/technologies`, `/readiness-checklist`, and additional case study/insight pages incrementally as content is approved. | Zero thin/duplicate pages; clean cross-cluster internal linking. |
| **Chunk 9** | **SEO, Analytics, Security & Full QA Suite** | Unique `<title>`/`<meta>`/canonical/OG; XML sitemap + `robots.txt` (`noindex` preview/staging) + `llms.txt`; accurate `Organization`/`WebSite`/`Service`/`FAQPage`/`Article` JSON-LD (no fake ratings); consent-safe non-PII analytics; headers/CSP; **Vitest + Playwright (`360, 390, 430, 768, 1024, 1280, 1440`) + `axe-core` WCAG 2.2 AA + Lighthouse 90+**. | All release-gate checks pass with saved screenshot & test evidence. |
| **Chunk 10** | **Production Pre-Flight Verification & Release** | **MANDATORY REMINDER:** Audit & remove/replace ALL `needsConsent: true` items (`ProofStrip`, `Testimonials`, `SelectedWork`), draft `Insights`, `.webp`→`.svg` logo, legal text, verified contacts, Resend/Turnstile keys. Deploy preview → APVR sign-off → deploy prod → verify HTTPS/forms/robots/sitemap → handover (`README.md`, `.env.example`, asset register, rollback notes). | Zero Critical Rejection Conditions; production verified. |

---

## 9. Mandatory Pre-Production Release Reminders (Do Not Forget!)

Before moving from **local preview** to **production launch**, we MUST review and clear:
- [ ] **`ProofStrip` (`300+`, `7+`, `10+`, `150+`):** Verify with definition, date & source — **or remove entire section**.
- [ ] **`Testimonials` (`Pooja Vanam`, `Vikram Reddy`):** Obtain written quote/identity/photo permission — **or remove entire section**.
- [ ] **`SelectedWork` (`Oxford School`, `Yashvi Jewelers`, `Max Healthcare`, `Solaric Innovators`):** Confirm written client permission & real images — **or remove / keep only labeled `Concept Demonstration` cards**.
- [ ] **`InsightsPreview`:** Replace any draft entries with real published articles (real author, date, sources) — **or remove entire section**.
- [ ] **Official SVG Logo:** Swap `apvr-logo-blue.webp` / `apvr-logo-white.webp` once APVR supplies vector SVG assets.
- [ ] **Legal & Contact:** Verify `Privacy Policy`, `Terms`, office address, phone, email, social URLs, canonical domain.
- [ ] **Hosting & Env Secrets:** Configure live `Resend` sender DNS, `Cloudflare Turnstile` keys, and hosting env vars.
- [ ] **Empty-Section Collapse Check:** Confirm running build with `PUBLISH_ONLY_VERIFIED=true` cleanly collapses any empty conditional section with zero blank whitespace.
