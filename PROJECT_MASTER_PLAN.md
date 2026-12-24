# APVR Infotech — Official Website Project Master Plan & Technical Specification

> **Document Type:** Software Requirements Specification (SRS), Design System, Architecture Blueprint & Milestone Tracker  
> **Client / Brand:** APVR Infotech (`https://www.apvrinfotech.com/`)  
> **Repository Root:** `D:\DKHUB PROJECTS\APVR-INFOTECH`  
> **Document Version:** `v1.0.0` (Phase 0 — Planning & Alignment)  
> **Created Date:** December 22, 2026  
> **Project Status:** `Phase 1 — Local Build & QA Passed (Ready for Visual Review; Hold Production/Firebase Until Consent Sign-Off)`

---

## 1. Document Control & Reference Sources Audited

This specification consolidates and reconciles all raw project materials supplied for the APVR Infotech website transformation:

| # | Source Material | Location / Link | Audit Status | Key Takeaways |
|---|---|---|---|---|
| 1 | **Old Live Website** | `https://www.apvrinfotech.com/` | Audited via live browser | Infotek/Gramentheme template (`Kumbh Sans`, `#384BFF`, `#0F0D1D`). Live HTML has stripped/empty About content, Achievement, Why Choose Us, FAQ, CTA, Footer, and nav dropdowns; contains 6 services, 8 portfolio links, 5 testimonials, and verified Surat office/contact info. |
| 2 | **Homepage Developer Handoff PDF** | Client-supplied 16-page PDF (`APVR INFOTECH HOMEPAGE DEVELOPMENT HANDOFF`) | Fully audited | Authoritative positioning (`Data, AI & Digital Engineering partner`), 15-section exact homepage order, approved copy, design tokens (`#0B1E3A`, `#3C72FC`, `#EAF2FC`), stop-and-ask anti-fabrication rules, QA/security/SEO checklist. |
| 3 | **Figma Design File** | `APVR_Website_UIUX` (`fileKey: eqPwxr6RNGYnS7cOwW9bRz`, Desktop `84:133` & Mobile `66:24`) | Audited via Figma MCP & visual screenshots | Desktop frame has *partial* updates (new Hero, Services 1/2/5, 4-step Process, Final CTA), while Mobile frame and several Desktop sections (`Achievements 300+`, `90%/92%`, `Testimonials`, `Our Work`, `FAQ`, `Footer`) still retain unapproved/legacy content and are missing 3 required sections. |
| 4 | **ChatGPT Strategy Thread 1** | `APVR Complete plan` (`chatgpt.com/share/6b26627d-...`) | Audited | ICP definitions (`P1`/`P2`/`P3`), `BUILD. SCALE. EVOLVE.` framework, customer value proposition, LinkedIn/SEO/Outbound funnel, iterative UI/UX audits, and strategic pivot to Data, AI & Digital Engineering. |
| 5 | **ChatGPT Tech Setup Threads 2.1–2.3** | `Choosing a Tech Stack` (`6b2a141c...`, `6b2a1460...`, `6b2a1822...`) | Audited | Consolidation of `APVR-INFOTECH` root folder, Node `v22.23.5`, Astro `7.5.2` + React `19.3.1` + Playwright `1.66.1`, `AGENTS.md` governance rules, and handover readiness. |
| 6 | **Performance Benchmark** | Client-supplied GTmetrix screenshot (`dkhub.in`) | Audited | Target production benchmark: **GTmetrix Grade A** — **99% Performance**, **98% Structure**, **LCP: 857ms**, **TBT: 0ms**, **CLS: 0**. |
| 7 | **Repository State** | `D:\DKHUB PROJECTS\APVR-INFOTECH` | Audited | Clean root with `astro@^7.5.2`, `@astrojs/react@^7.1.10`, `react@^19.3.1`, `@playwright/test@^1.66.1`, `AGENTS.md`. Note: `README.md` and `tests/example.spec.ts` are still starter defaults, and Tailwind CSS is not yet installed. |

---

## 2. Executive Summary & Approved Business Positioning

### 2.1 Brand Identity & Positioning
- **Brand Platform:** `BUILD. SCALE. EVOLVE.`
- **Brand Tagline:** `Data. Intelligence. Digital Products.`
- **Primary Positioning Statement:**  
  > *"APVR Infotech is a founder-led Data, AI & Digital Engineering partner helping businesses turn data into decisions, AI into useful solutions, and ideas into scalable digital products."*
- **Core Digital Product Value Message:**  
  > *"We build websites that help grow your business sales and mobile apps that attract, engage and retain your customers."* *(Frame around conversion, enquiries, engagement, and retention — never promise guaranteed sales or guaranteed ROI.)*

### 2.2 Ideal Customer Profiles (ICPs) & Target Markets
- **Target Geographies:** USA, UK, Canada, Europe, Australia, UAE (global-facing; *do not imply an established local client footprint in any market unless verified*).
- **Priority Segments:**
  - **P1 — Growth-Stage Tech / Product Companies (10–200 employees):** Founders, CEOs, CTOs, VPs of Engineering, Heads of Product needing Data Platforms, BI, AI Workflows, or SaaS Engineering.
  - **P1 — Engineering Capacity Seekers:** Companies with an internal CTO/team requiring dedicated engineering capacity or specialized AI/Data delivery.
  - **P2 — Growing Traditional Businesses:** Jewellery, Healthcare, Education, Construction/Real Estate, Manufacturing, Retail/eCommerce, Logistics, and Professional Services modernizing operations and customer touchpoints.
  - **P3 (Deprioritized):** Low-budget commodity brochure sites.

### 2.3 Brand Voice & Strict Anti-Fabrication Policy
- **Voice:** Professional, clear, confident, business-first, technically credible, honest.
- **Strictly Prohibited Copy:** `"World's best"`, `"#1"`, `"Guaranteed ROI"`, `"Guaranteed sales"`, `"100% accuracy"`, or any unverified superlative.
- **Zero-Fabrication Rule (`AGENTS.md` + Handoff PDF Section 33):** Never invent or copy unverified figures (`300+ projects`, `7+ years`, `10+ professionals`, `150+ clients`, `90%`, `92%`), unverified testimonials (`Pooja Vanam`, `Vikram Reddy`, `Rahul Sharma`, `Sneha Patel`, `Arjun Verma`), unverified case studies (`Max Healthcare` if unauthorized), or unheld security certifications.

---

## 3. Critical Audit Findings & Decisions Required Before Phase 1 Coding

Before writing application code, the following **5 strategic discrepancies** discovered during the Phase 0 audit must be confirmed by the client / project owner:

| # | Area | Conflict / Gap Found | Recommended Resolution | Decision Needed |
|---|---|---|---|---|
| **D1** | **Primary Framework** | Current repo (`package.json`, `AGENTS.md`, Chats 2.1–2.3) is set up on **Astro 7 + React 19 + TypeScript + Playwright**. However, the 16-page Handoff PDF (Section 20) lists **Next.js App Router + Tailwind + shadcn/ui + Resend + Vercel**. | **Keep Astro 7 + React 19 Islands** (+ Tailwind CSS v4 + Motion + Zod + Playwright). Astro produces near-zero JS static HTML by default for all ~50 SEO/AEO/GEO pages—directly achieving the **857ms LCP / 0ms TBT / 99% GTmetrix** target—while using React islands for interactive UI and Firebase-compatible static/serverless deployment later. | **APPROVED:** Astro 7 + React 19 + TypeScript. |
| **D2** | **Figma vs. Handoff PDF Alignment** | Figma Desktop (`84:133`) has new Hero/Process/CTA, 3 Service cards (with duplicate button label on card 3), and **retains old unverified stats (`300+`, `90%/92%`), old Testimonials, old FAQ, old Footer**, and **omits 3 sections** (Proof Strip, Business Problems We Solve, Technology Expertise, Insights). Figma Mobile (`66:24`) is completely outdated. | Build the production homepage strictly to the **15-Section Handoff PDF Specification** using the unified Design System tokens, treating Figma purely as a structural/layout overview reference. | **APPROVED:** Use Figma for layout overview only; build 15 approved sections. |
| **D3** | **Color & Font Token Reconciliation** | Figma uses `#031A47`, `#0051FF`, `#315EF4`, `#0084FF`, `Poppins` + `Inter`. Handoff PDF specifies `#0B1E3A`, `#3C72FC`, `#EAF2FC`, `#344256`, `#64748B`, `#DCE4EF`. Old site used `#384BFF` + `Kumbh Sans`. | Adopt **Handoff PDF Semantic Tokens** (`#0B1E3A` Navy, `#3C72FC` Primary Blue, `#EAF2FC` Light Blue, `#344256` Body, `#64748B` Muted, `#DCE4EF` Border) with `#0084FF` reserved for subtle headline highlights/data-flow accents, and **`Poppins` (Headings) + `Inter` (Body/UI)** self-hosted via `@fontsource`. | **APPROVED:** `#0B1E3A` / `#3C72FC` / `#EAF2FC` + `Poppins` & `Inter`. |
| **D4** | **Tailwind CSS Approval** | `AGENTS.md` states Tailwind CSS is not installed and requires compatibility check + approval. | Install `@tailwindcss/vite` + `tailwindcss` (v4), `react-icons`, `motion`, `zod`, `@fontsource/poppins`, and `@fontsource/inter`. | **APPROVED:** Install Tailwind CSS v4 + UI/validation/font packages. |
| **D5** | **Proof, Portfolio, Testimonials & Hosting** | Old stats (`300+`, `150+`, `7+`, `10+`), testimonials (`Pooja Vanam`, `Vikram Reddy`, etc.), and portfolio projects (`Yashvi Jewelers`, `Max Healthcare`, etc.) need client consent before production; Firebase hosting planned later. | **Staging Review Mode:** Render existing Proof metrics, Portfolio items, and Testimonials locally with `needsConsent: true` metadata flags so UI/UX can be reviewed visually; strip/replace any unconsented items before production deploy. Hold Firebase setup until local QA passes. | **APPROVED:** Keep for local UI review; hold Firebase until post-local QA. |

---

## 4. Approved Service Hierarchy & ~50-Page Website Architecture

### 4.1 Strategic Service Priority (Mandatory Order)
1. **Priority 1 — Data Engineering & Modern Data Platforms:** Data ingestion, ETL/ELT, pipelines, orchestration, data quality, warehouses, lakehouses, cloud data platforms, API/DB integration, governance.
2. **Priority 2 — Data Analytics & Business Intelligence:** SQL analytics, data modelling, KPI dashboards, executive reporting, BI, product analytics, decision-support.
3. **Priority 3 — Generative AI & AI Applications:** LLM integration, RAG, enterprise knowledge assistants, document intelligence, AI chatbots, workflow copilots, evals & guardrails.
4. **Priority 4 — AI & Machine Learning:** Forecasting, classification, recommendations, model evaluation, deployment, monitoring, MLOps.
5. **Priority 5 — Digital Product & Application Engineering:** Websites, e-commerce, mobile apps, SaaS, custom software, UI/UX design, APIs & integrations, application modernization.

> **Capability Honesty Rule:** Where a Data/AI sub-capability is still scaling in delivery capacity, frame copy accurately (architecture/consulting/implementation readiness) without overclaiming unverified enterprise case outcomes.

### 4.2 Complete Sitemap (~50 Pages Across Phase 1 & Phase 2)

#### Phase 1 Scope (Target: Live Deployment by Dec 26, 2026)
- `/` — **Homepage** (all 15 approved sections, fully responsive, interactive navigation/dropdown, FAQ accordion, contact/enquiry route or modal/section, SEO baseline).
- `/contact` — **Contact & Project Discovery Page** (React Hook Form + Zod validation + Cloudflare Turnstile + Resend server-side delivery + WhatsApp/direct verified contact details).
- `/services` — **Services Overview** (so all Hero & Card CTAs resolve to real working pages on Day 1, or clean anchor + dedicated overview).
- `/privacy-policy` & `/terms` — **Legal Pages** (clearly marked draft until business/legal owner approves final text).

#### Phase 2 Scope (Target: Dec 26 – Dec 31, 2026 — ~50 Total Pages)
Powered by **Astro Content Collections** (`src/content/services/`, `src/content/industries/`, `src/content/work/`, `src/content/insights/`) + strongly typed templates to ensure high-depth, non-thin, fast-building pages:

| Group | Route Pattern | Planned Pages | Count |
|---|---|---|---|
| **Core Corporate** | `/`, `/about`, `/process`, `/technologies`, `/contact`, `/readiness-checklist` (Lead Magnet), `/privacy-policy`, `/terms` | Core company, methodology, stack, enquiry, lead magnet & legal | **8** |
| **Services — Pillars** | `/services`, `/services/data-engineering`, `/services/data-analytics-bi`, `/services/generative-ai`, `/services/ai-machine-learning`, `/services/digital-product-engineering` | Main overview + 5 core strategic pillars | **6** |
| **Services — Data & AI Sub-Pages** | `/services/etl-elt-pipelines`, `/services/cloud-data-warehouses`, `/services/data-lakehouse-architecture`, `/services/data-quality-governance`, `/services/kpi-bi-dashboards`, `/services/sql-data-modelling`, `/services/rag-enterprise-search`, `/services/ai-workflow-copilots`, `/services/document-intelligence`, `/services/predictive-forecasting-ml`, `/services/mlops-model-monitoring` | High-intent B2B SEO/AEO landing pages for Data & AI buyers | **11** |
| **Services — Digital Product Sub-Pages** | `/services/website-development`, `/services/mobile-app-development`, `/services/custom-software-saas`, `/services/ecommerce-solutions`, `/services/ui-ux-design`, `/services/api-integrations`, `/services/application-modernization`, `/services/dedicated-engineering-teams` | Core revenue-generating application engineering & team pages | **8** |
| **Industries / Solutions** | `/industries`, `/industries/saas-technology`, `/industries/ecommerce-retail`, `/industries/healthcare`, `/industries/education`, `/industries/manufacturing-logistics`, `/industries/real-estate-construction` | Vertical-specific problem/solution pages aligned with ICP #1 & #2 | **7** |
| **Our Work / Case Studies** | `/work`, plus individual case study pages (`/work/yashvi-jewelers`, `/work/oxford-school-of-english`, `/work/solaric-innovators`, `/work/dmit`, `/work/tailor-it`, `/work/grandspire-university`, `/work/archline-construction`, `/work/virexdigital`, plus Concept Demonstrations for Data/BI/RAG) | Authorized client projects + clearly labeled `"Concept Demonstration"` Data/AI showcases | **9–11** |
| **Insights / Knowledge Hub** | `/insights`, plus pillar & cluster articles (`/insights/modern-data-pipeline-architecture`, `/insights/rag-vs-fine-tuning-for-businesses`, `/insights/bi-kpi-dashboard-framework`, `/insights/mvp-to-scalable-saas-architecture`, `/insights/legacy-application-modernization-guide`, `/insights/ai-readiness-for-growing-businesses`) | Authoritative articles targeting SEO, AEO & GEO citations | **7+** |
| **Total Planned Surface** | | | **~56 Pages** |

---

## 5. Homepage Information Architecture & Working Flows

### 5.1 Exact 15-Section Homepage Order (Handoff PDF Specification)

| # | Section | Approved Heading / Content Requirements | Functional & Visual Rules |
|---|---|---|---|
| **1** | **Header & Navigation** | Logo (left); Links: `Home`, `About`, `Services` (dropdown: *Data Engineering, Data Analytics & BI, Generative AI, AI & ML, Website Development, Mobile Apps, Custom Software*), `Our Work`, `Insights`, `Contact`; CTA: `Discuss Your Project` | Keyboard, pointer & touch accessible dropdown; visible focus ring; mobile drawer with Escape-to-close; active route indicator; `scroll-margin-top` so sticky header never hides anchored headings. |
| **2** | **Hero** | Eyebrow: `DATA, AI & DIGITAL ENGINEERING PARTNER`<br>H1: `Turn Your Data Into Decisions. Build Digital Products for What's Next.`<br>Body: `APVR Infotech helps businesses build reliable data platforms, gain actionable insights, apply AI to real workflows and create scalable digital products — from modern data engineering to web and mobile applications.`<br>Primary CTA: `Discuss Your Project`<br>Secondary CTA: `Explore Our Capabilities` | HTML text only (never baked into image). Visual must depict connected flow: *Data Sources → Data Engineering Pipeline → Analytics Dashboard → AI Assistant → Web/Mobile App* (no generic robot cartoons). Primary CTA routes to `/contact`; Secondary CTA scrolls smoothly to `#services` or links to `/services`. |
| **3** | **Trust / Proof Strip** | Verified company evidence only (e.g., *Founder-Led Engineering*, *Global Delivery Readiness (US / UK / EU / UAE / APAC)*, *Data + AI + Product Under One Roof*, or verified client logos/metrics with source & date). | **DO NOT** copy `300+`, `7+`, `10+`, `150+` unless independently verified by management. |
| **4** | **About Preview** | Eyebrow: `ABOUT APVR INFOTECH`<br>H2: `Engineering the Foundations Behind Better Business Decisions.`<br>Copy: `APVR Infotech is a founder-led technology partner helping businesses build, scale and evolve digital products. We bring application engineering together with data and AI capabilities to solve practical business challenges.`<br>CTA: `About APVR` | Links to `/about`. Visual connects product engineering, data, and AI (no generic office stock photos without permission). |
| **5** | **Services Grid** | H2: `From Data Foundations to Intelligent Digital Products.`<br>Subcopy: `We connect data engineering, analytics, AI and application development to help businesses move from fragmented systems to useful digital capabilities.`<br>6 Cards (3×2 Desktop, 2-col Tablet, 1-col Mobile):<br>1. `Data Engineering` (`Explore Data Engineering`)<br>2. `Data Analytics & BI` (`Explore Data Analytics`)<br>3. `Generative AI` (`Explore Generative AI`)<br>4. `AI & Machine Learning` (`Explore AI & ML`)<br>5. `Website & Mobile Development` (`Explore Digital Products`)<br>6. `Custom Software & SaaS` (`Explore Custom Software`) | **Important:** Replace the 3-card horizontal carousel in the draft Figma with a clean **6-card 3×2 grid** so all 6 services are immediately scannable without hiding AI/GenAI behind carousel arrows. Equal card heights, full-card clickable area + explicit CTA link. |
| **6** | **Business Problems We Solve** | Start from customer pain points (do not repeat service copy):<br>1. `Disconnected Data` — Bring data from different systems into a reliable, usable foundation.<br>2. `Unclear Performance` — Create dashboards and KPIs that help teams understand what is happening.<br>3. `Manual Workflows` — Connect systems and automate repetitive processes where it makes business sense.<br>4. `Hard-to-Find Knowledge` — Help teams search trusted internal information through secure AI-enabled experiences.<br>5. `Digital Product Limitations` — Build or improve websites, apps and platforms around real user and business needs. | Interactive bento/tabbed or 5-card problem-to-solution grid linking each problem directly to the relevant Service page. |
| **7** | **Why APVR** | H2: `One Technology Partner. Connected Capabilities.`<br>Subcopy: `We look beyond individual tools to understand how applications, data and workflows fit together.`<br>6 Differentiators:<br>• Business-first discovery and solution planning.<br>• Founder-level involvement, accurately described.<br>• Application, data and AI capabilities under one delivery approach.<br>• Clear communication and documented decisions.<br>• Focus on reliability, security and maintainability.<br>• Long-term product thinking where the engagement requires it. | **Remove** `90%` and `92%` circular rings from Figma. Use 6 consistent structured cards/treatments with Lucide icons. |
| **8** | **Selected Work / Portfolio** | H2: `Work That Connects Technology to Business Needs.`<br>Subcopy: `Explore selected projects across digital products, data, analytics and automation. Each project explains the challenge, APVR's role and the solution delivered.`<br>CTA: `View Case Study` | Show only authorized real projects (`Yashvi Jewelers`, `Oxford School of English`, etc.) with real screenshots, category, challenge, APVR's role, tech stack, and verified outcome. Label any Data/AI showcase as **`Concept Demonstration`**. |
| **9** | **Delivery Process** | 4-Step Engagement Model:<br>`01 Understand the Business` — Clarify objectives, users, data, systems and constraints.<br>`02 Design the Approach` — Agree scope, architecture, priorities and success measures.<br>`03 Build & Validate` — Develop, integrate, test and validate the solution.<br>`04 Launch & Improve` — Deploy, monitor and improve according to the agreed engagement. | Retain Figma's clean 4-step horizontal progression (desktop) / vertical stepper (mobile) with consistent vector/diagram icons instead of mismatched sticker styles. |
| **10** | **Technology Expertise** | Grouped genuinely by capability:<br>• `Data Engineering` • `Analytics & BI` • `AI & ML` • `Cloud & DevOps` • `Application Engineering` • `Integration & APIs` | Interactive category tabs or clean grouped matrix. Only list technologies APVR technical leadership confirms it supports today. |
| **11** | **Testimonials** | Genuine, authorized client feedback only (verified quote, name, role, company, source, permission). | **Omit or replace with verified engineering/delivery commitments if client permission is pending.** Never show duplicate/template quotes or fake 5-star ratings. |
| **12** | **Insights Preview** | H2: `Perspectives on Data, AI and Digital Engineering.` | Show only real published articles (title, category, short summary, publish date, working route `/insights/...`). |
| **13** | **FAQ** | Accessible accordion answering 7 approved topics:<br>1. What Data Engineering services does APVR provide?<br>2. Can APVR build analytics dashboards?<br>3. How can businesses use Generative AI?<br>4. Can APVR integrate AI into existing systems?<br>5. Do you develop web and mobile applications?<br>6. How do you approach security and data privacy?<br>7. What does your delivery process look like? | Proper `<button aria-expanded>` + `aria-controls` + smooth CSS grid/Motion collapse without layout overflow; feeds `FAQPage` JSON-LD for AEO. |
| **14** | **Final CTA** | H2: `Have a Data, AI or Digital Product Challenge?`<br>Body: `Tell us what you're trying to achieve. We'll help you explore a practical technology approach.`<br>CTA: `Discuss Your Project` | High-contrast banner routing to `/contact` (plus optional quick-launch enquiry drawer or WhatsApp secondary option). |
| **15** | **Footer** | APVR logo + Data/AI/Digital Engineering company summary; Navigation (`About`, `Our Work`, `Insights`, `Contact`); Approved Services links; Verified Contact (`J-162, Japan Market, Near Delhi Gate, Surat, Gujarat - 395003`, `+91 8866848430`, `info@apvrinfotech.com`); Social profiles (LinkedIn, X, Facebook, Instagram); `Privacy Policy`, `Terms`, Copyright `© 2026 APVR Infotech`. | Fix duplicate `"Quick Links"` headings from Figma; fix broken `https:// info@...` link; ensure single-tap `tel:` and `mailto:` on mobile. |

### 5.2 Core User & System Working Flows

#### A. Visitor-to-Qualified-Lead Conversion Flow
```mermaid
flowchart LR
    A["Visitor Lands (Organic / Ads / LinkedIn)"] --> B["Hero: Value Prop + Architecture Visual"]
    B -->|High Intent| C["Primary CTA: Discuss Your Project (/contact)"]
    B -->|Exploring| D["Secondary CTA: Explore Capabilities (#services)"]
    D --> E["6 Services Grid / Business Problems"]
    E --> F["Service Pillar Page (/services/...) or Case Study (/work/...)"]
    F --> C
    F -->|Early Research| G["Lead Magnet: Digital Product Readiness Checklist"]
    C --> H["Contact Form (Zod + Turnstile)"]
    H -->|Valid| I["Server Endpoint -> Resend Email + Lead Log + GA4/Meta Conversion Event"]
    H -->|Invalid / Bot| J["Accessible Inline Error / Retry State"]
```

#### B. Contact Form Submission & Security Pipeline
1. **Fields:** Name *(required, 2–100 chars)*, Business Email *(required, RFC email)*, Company *(optional)*, Project / Service Interest *(required select matching the 5 pillars + General Enquiry)*, Brief Project Description *(required, 20–2000 chars)*, Privacy Consent checkbox *(required)*.
2. **Client-Side (React Island):** `React Hook Form` + `Zod` schema validation, disabled submit button with accessible loading spinner during flight, duplicate-submission lock, `aria-live="polite"` status region, UTM query params captured silently into hidden metadata (`utm_source`, `utm_medium`, `utm_campaign`).
3. **Spam & Abuse Protection:** Cloudflare Turnstile widget + hidden honeypot field + server-side IP rate limiting.
4. **Server-Side Processing:** Astro Server Route (`/api/contact`) validates payload with shared `Zod` schema -> verifies Turnstile token via Cloudflare `siteverify` -> sanitizes inputs -> sends structured notification email via **Resend** (using server-only env vars) -> returns clean `200` / `400` / `429` / `500` JSON state.

---

## 6. Visual Design System, Colors, Typography & Style Scope

### 6.1 Unified Color Palette (Reconciling Handoff PDF + Figma)

| Semantic Token | CSS Variable | Hex Value | Usage Scope |
|---|---|---|---|
| **Deep Navy** | `--color-navy` | `#0B1E3A` | Primary headings (H1–H3), strong contrast labels, dark footer/accent bands *(replaces legacy `#031A47` / `#0F0D1D` for WCAG AAA contrast)* |
| **Primary Blue** | `--color-primary` | `#3C72FC` | Primary CTA buttons, active nav links, key interactive borders & focus rings *(harmonizes Figma `#315EF4`/`#0051FF` with Handoff PDF `#3C72FC`)* |
| **Primary Blue Hover** | `--color-primary-hover` | `#2456D8` | Hover/active state for primary CTAs (`>= 4.5:1` contrast with white text) |
| **Electric Accent** | `--color-accent` | `#0084FF` | Restrained headline keyword emphasis (e.g., *"What's Next."*) and data-flow diagram connectors |
| **Light Blue Surface** | `--color-surface-soft` | `#EAF2FC` | Soft alternating section backgrounds, hero/about container tints, badge pills, selected FAQ rows |
| **Subtle Cool Surface** | `--color-surface-subtle` | `#F5F8FD` | Secondary alternating section bands (`Services`, `Tech Stack`) |
| **Pure White** | `--color-bg` | `#FFFFFF` | Page canvas and elevated cards |
| **Body Text** | `--color-text-body` | `#344256` | Paragraphs, descriptions, list items |
| **Muted Text** | `--color-text-muted` | `#64748B` | Eyebrow metadata, publish dates, captions, form helper text |
| **Border / Divider** | `--color-border` | `#DCE4EF` | Card outlines (`1px solid`), section dividers, input borders |
| **Semantic Status** | `--color-success` / `--color-error` | `#16A34A` / `#DC2626` | Form validation, submission confirmation, and error banners |

### 6.2 Typography Scale & Font Strategy
- **Display / Headings Font:** `Poppins` (`600 SemiBold`, `700 Bold`) — preserves the geometric confidence of the Figma design.
- **Body / UI / Navigation Font:** `Inter` (`400 Regular`, `500 Medium`, `600 SemiBold`) — maximizes readability for dense technical copy, BI labels, and mobile viewports.
- **Loading Strategy:** Self-hosted via `@fontsource/poppins` and `@fontsource/inter` (or preloaded WOFF2 in `public/fonts/`) with `font-display: swap` — eliminates external Google Fonts network roundtrips to protect the **< 900ms LCP** target.
- **Fluid Responsive Type Scale (`clamp()`):**
  - `H1 (Hero)`: `clamp(2rem, 3.2vw, 3rem)` (`32px–48px`), `line-height: 1.15`, `letter-spacing: -0.02em`, `font-weight: 700`
  - `H2 (Section)`: `clamp(1.625rem, 2.4vw, 2.25rem)` (`26px–36px`), `line-height: 1.22`, `letter-spacing: -0.015em`
  - `H3 (Card / Sub)`: `1.25rem` (`20px`), `line-height: 1.35`, `font-weight: 600`
  - `Eyebrow`: `0.75rem` (`12px`), `letter-spacing: 0.08em`, `uppercase`, `font-weight: 600`
  - `Body`: `1rem` (`16px`), `line-height: 1.65`, max measure `65ch`

### 6.3 Spacing, Layout Rhythm & Visual Discipline
- **Grid & Container:** Max content width `1200px` (`75rem`), horizontal page padding `20px` mobile / `32px` tablet / `48px` desktop.
- **8px Spacing Rhythm:** Section vertical padding `64px` (mobile) / `96px` (desktop); card padding `24px–32px`; grid gap `24px`.
- **Border Radius System:** Standardized (no random radii) — Buttons `8px`, Inputs `8px`, Cards `16px`, Section Banners `24px`, Badges `9999px`.
- **Shadows & Surface Polish:** Replace heavy Figma drop shadows (`-5px 5px 12px #00000038`) and `#D9D9D9` gray FAQ bars with crisp `1px solid #DCE4EF` borders + subtle elevation (`0 4px 20px -2px rgba(11, 30, 58, 0.06)`).
- **Responsive Test Matrix:** Mandatory visual & Playwright QA at `360px`, `390px`, `430px`, `768px`, `1024px`, `1280px`, `1440px`, and `1920px`.

---

## 7. Senior Engineer Recommendations: Elevating UX, Animations & Content Flow

To transform the Figma draft from a standard agency layout into a **premium, globally credible Data & AI Engineering brand** while keeping **Performance >= 98% and CLS = 0**:

### 7.1 Visual & Architectural Upgrades (Replacing Generic Stickers)
1. **Interactive Hero System Architecture Diagram (Instead of Cartoon Sticker):**
   - Replace the overlapping `Jukebox-Sticker` PNG in the Hero with a crisp, bespoke **Data-to-Product Architecture Visual**: 4–5 subtle connected glass/bordered UI nodes showing `Raw Sources (CRM / ERP / DB)` → `ETL Pipeline` → `BI KPI Card` → `AI Copilot` → `Web / Mobile App` with clean animated SVG data-pulse paths (CSS `stroke-dashoffset` — zero heavy JS!). Immediately proves technical credibility to CTOs and Founders in the first 3 seconds.
2. **Equal-Height 3×2 Bento Grid for Services & Problems:**
   - Ditch the horizontal 3-card service carousel on desktop (which hides Generative AI and AI/ML off-screen) in favor of a **6-card 3×2 grid** with subtle top-edge accent bars and clean `lucide-react` icons inside soft `#EAF2FC` badges.
3. **Interactive Capability Tabs for "Technology Expertise":**
   - Group tech stack chips under interactive tabs (`Data Engineering`, `Analytics & BI`, `AI & ML`, `Cloud & DevOps`, `Application Engineering`, `APIs & Integrations`) so the page stays compact, scannable, and clutter-free instead of a bloated logo wall.
4. **Device-Framed Real Portfolio Showcase:**
   - Frame authorized project screenshots (`Yashvi Jewelers`, `Oxford School of English`, etc.) inside clean browser/mobile bezels with structured metadata (`Client Challenge`, `APVR Role`, `Tech Stack`, `Outcome / Live Preview`) so every card tells a business story rather than looking like a raw screenshot collage.

### 7.2 Smooth, Eye-Catchy & Performance-Safe Animation System
All animations follow the **GPU-only + Zero-CLS rule** (only `transform` and `opacity`; never animate `width`, `height`, `top`, `left`, or hide above-the-fold H1/body text behind JS):
- **Above-the-Fold Hero (Instant LCP):** Hero text renders immediately at `opacity: 1` (zero initial-hide delay so LCP stays under `900ms`). Subtle CSS entrance on the architecture diagram SVG connectors only.
- **Scroll-Triggered Section Reveals (`Motion` / `IntersectionObserver`):** Gentle `translateY(16px) -> 0` + `opacity: 0.01 -> 1` over `450ms` (`cubic-bezier(0.22, 1, 0.36, 1)`) with `60ms` card stagger (`viewport={{ once: true, amount: 0.15 }}`).
- **Micro-Interactions (`150ms–250ms`):**
  - Primary/Secondary buttons: subtle `-1px` lift + directional arrow nudge (`translateX(3px)`).
  - Service & Problem cards: `1px` border color shift (`#DCE4EF -> #3C72FC`) + soft shadow expansion on hover.
  - Sticky Header: smooth `backdrop-filter: blur(12px)` + hairline bottom border appearing on scroll (`scrollY > 24px`).
  - FAQ Accordion: smooth `grid-template-rows: 0fr -> 1fr` CSS transition (`240ms`) + chevron rotation — **zero JS animation overhead**.
- **Accessibility Guarantee:** Global `@media (prefers-reduced-motion: reduce)` disables transforms/staggers/pulse animations and respects `<MotionConfig reducedMotion="user">`.

---

## 8. Target Technical Architecture & Repository Structure

### 8.1 Recommended Stack (Building on Existing `APVR-INFOTECH` Setup)
- **Core Framework:** `Astro ^7.5.2` (Static-first SSG for ~50 pages + Server Endpoints via Astro Adapter for Contact API).
- **Interactive Islands:** `React ^19.3.1` (`@astrojs/react ^7.1.10`) hydrated selectively (`client:load` only for header nav/dropdown if needed, `client:visible` for interactive tabs/contact form/motion sections).
- **Language:** `TypeScript` (`strict` mode enabled in `tsconfig.json`).
- **Styling:** `Tailwind CSS v4` (`@tailwindcss/vite` — *pending Phase 0 approval*) + centralized CSS custom properties in `src/styles/tokens.css`.
- **UI & Icons:** `react-icons` (`react-icons/lu` icon set), accessible custom primitives (`aria-*` compliant).
- **Animations:** `motion` (`motion/react`) + native CSS transitions.
- **Forms & Validation:** `react-hook-form` + `zod` + `@cloudflare/turnstile` + `resend` (server-side only).
- **Testing & QA:** `@playwright/test ^1.66.1` (E2E + responsive screenshots + console error checks) + `@axe-core/playwright` (WCAG 2.2 AA accessibility scans) + Lighthouse CI.

### 8.2 Target Folder Structure (Single Clean Root)
```text
D:\DKHUB PROJECTS\APVR-INFOTECH\
├── AGENTS.md                         # AI & developer engineering guardrails
├── README.md                         # Handover setup, scripts & deployment guide
├── PROJECT_MASTER_PLAN.md            # This master specification & live status tracker
├── .env.example                      # Required server env vars (RESEND_API_KEY, TURNSTILE_SECRET_KEY, etc.)
├── astro.config.mjs                  # Astro + React + Sitemap + Tailwind + Adapter config
├── playwright.config.ts              # Configured for http://127.0.0.1:4321 across desktop & mobile viewports
├── public/
│   ├── robots.txt                    # Production crawl rules + sitemap pointer
│   ├── llms.txt                      # GEO AI-crawler summary of APVR services & verified facts
│   ├── images/                       # Optimized AVIF/WebP local assets (no external temp URLs)
│   └── fonts/                        # Self-hosted WOFF2 (if not using @fontsource)
├── src/
│   ├── content/                      # Astro Content Collections (MDX/JSON for ~50 Phase 2 pages)
│   │   ├── services/                 # 5 Pillars + ~19 sub-service specs
│   │   ├── industries/               # Vertical solution pages
│   │   ├── work/                     # Authorized case studies & concept demos
│   │   └── insights/                 # Published technical & business articles
│   ├── data/                         # Typed static data (navigation.ts, home.ts, faq.ts, techStack.ts)
│   ├── layouts/
│   │   └── BaseLayout.astro          # Semantic shell, SEO/OG meta, JSON-LD, Header, Footer
│   ├── components/
│   │   ├── layout/                   # Header.astro, MobileNav.tsx, Footer.astro
│   │   ├── home/                     # 15 modular homepage sections (Hero, ProofStrip, ServicesGrid, etc.)
│   │   ├── forms/                    # ContactForm.tsx (RHF + Zod + Turnstile)
│   │   └── ui/                       # Button, Badge, SectionHeading, ArchitectureDiagram
│   ├── lib/
│   │   ├── seo.ts                    # Schema.org JSON-LD builders + canonical helpers
│   │   ├── validation.ts             # Shared client/server Zod schemas
│   │   └── analytics.ts              # Consent-safe GA4 & Meta Pixel event helpers
│   ├── pages/
│   │   ├── index.astro               # Phase 1 Homepage
│   │   ├── contact.astro             # Phase 1 Contact Page
│   │   ├── services/                 # Phase 1 Overview + Phase 2 Dynamic/Static routes
│   │   ├── work/                     # Phase 2 Portfolio & Case Studies
│   │   ├── industries/               # Phase 2 Industry Solutions
│   │   ├── insights/                 # Phase 2 Blog / Insights
│   │   └── api/contact.ts            # Server endpoint (Zod + Turnstile + Resend + Rate limit)
│   └── styles/
│       ├── tokens.css                # Design tokens
│       └── global.css                # Typography, focus styles, reduced-motion utilities
└── tests/
    ├── homepage.spec.ts              # Navigation, sections, FAQ, responsive overflow, console errors
    ├── contact-form.spec.ts          # Validation, mocked API success/error, spam check
    └── a11y-seo.spec.ts              # axe-core WCAG audit, heading hierarchy, meta/canonical checks
```

---

## 9. Phase 3 & Phase 4 Blueprint: SEO, AEO, GEO, Analytics & Paid Ads

### 9.1 Technical SEO, AEO (Answer Engine Optimization) & GEO (Generative Engine Optimization)
- **Technical SEO:** Unique `<title>` (50–60 chars) & `<meta name="description">` (140–160 chars) per route; self-referencing `<link rel="canonical">`; automated XML sitemap (`@astrojs/sitemap`) split by section; clean `robots.txt`; semantic single-`<h1>` + strict `<h2>`/`<h3>` hierarchy; internal topic-cluster linking across services ↔ problems ↔ case studies ↔ insights.
- **Structured Data (`application/ld+json`):**
  - Global: `Organization` (verified name, logo, Surat address, phone, email, social `sameAs`) + `WebSite`.
  - Service Pages: `Service` + `BreadcrumbList`.
  - Homepage & Service FAQs: `FAQPage` (strictly matching visible accordion Q&As).
  - Insights: `Article` (only on real published articles with verified publish dates and author).
  - *Prohibited:* Never emit fake `AggregateRating` or `Review` stars without verified third-party review provenance.
- **AEO & GEO Readiness:**
  - Concise 40–60 word direct-answer summary blocks at the top of service & insight sections so Google AI Overviews, ChatGPT Search, and Perplexity can cite APVR cleanly.
  - Deploy `/llms.txt` at site root summarizing APVR Infotech's verified positioning, 5 service pillars, engagement model, and canonical URLs for AI crawlers.
  - Ensure all core content renders in server/static HTML without requiring client JS execution (native to Astro!).

### 9.2 Analytics & Paid Acquisition (GA4 + Search Console + Meta Ads)
- **Google Analytics 4 (GA4) & GTM:** Defer third-party script loading (`partytown` or `requestIdleCallback` / post-interaction) so **TBT remains 0ms**; respect cookie consent banner where required by visitor region (EU/UK).
- **Custom Conversion Events Tracked:**
  - `cta_click` (location: `header`, `hero_primary`, `hero_secondary`, `final_cta`)
  - `service_card_click` (service_name)
  - `form_start`, `form_submit_success`, `form_submit_error`
  - `whatsapp_click`, `phone_click`, `email_click`
  - `lead_magnet_download` (`Digital Product Readiness Checklist`)
- **Meta Pixel & Conversions API (CAPI) Readiness:**
  - Fire client `PageView` + `ViewContent` (on service pages) + `Lead` (on confirmed form submission with shared `event_id` deduplication) + optional server-side CAPI webhook from `/api/contact` for ad-blocker-resilient attribution.
  - Capture `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `fbclid`, `gclid` into sessionStorage and attach to contact enquiries so APVR knows exact ROI per campaign.

---

## 10. Quality Assurance, Performance & Security Standards

### 10.1 Performance Targets (Aligned with `dkhub.in` Benchmark)
| Metric | Target | Enforcement Mechanism |
|---|---|---|
| **GTmetrix / Lighthouse Performance** | **95–100%** (Grade A) | Zero-JS Astro static HTML, selective React islands (`client:visible`), self-hosted WOFF2 fonts |
| **LCP (Largest Contentful Paint)** | **< 1.0s** (target `<= 860ms`) | Inline critical Hero SVG/CSS, no render-blocking scripts, preloaded primary font, eager Hero media |
| **TBT (Total Blocking Time)** | **0 ms** | No heavy GSAP/Three.js bundles on homepage; deferred analytics |
| **CLS (Cumulative Layout Shift)** | **0** | Explicit `width`/`height` / `aspect-ratio` on every image/icon/accordion |

### 10.2 Security & Privacy Checklist
- HTTPS enforced + security headers (`X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, tested CSP).
- All secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, `META_CAPI_TOKEN`) stored strictly in server environment variables; `.env.example` committed without secrets.
- Server-side Zod validation, HTML escaping, Turnstile token verification, and rate limiting on `/api/contact`.

---

## 11. Phased Execution Timeline & Live Project Status Tracker

> **Reference Date:** December 22, 2026

### Phase 0: Project Planning, Audit & Alignment — *Dec 22, 2026 (Today)*
- [x] Audit live website (`https://www.apvrinfotech.com/`)
- [x] Audit 16-page Homepage Handoff PDF & `dkhub.in` GTmetrix benchmark
- [x] Audit Figma `APVR_Website_UIUX` (Desktop `84:133` & Mobile `66:24`)
- [x] Audit all 4 ChatGPT strategy & technical setup threads (`2.1`, `2.2`, `2.3`, and `Complete plan`)
- [x] Inspect `APVR-INFOTECH` repository files, dependencies, and `AGENTS.md`
- [x] Produce official `PROJECT_MASTER_PLAN.md` documentation
- [x] **Client Sign-Off on Decisions D1–D5** *(Astro 7 + React 19 + Tailwind v4 + Poppins/Inter + `#0B1E3A/#3C72FC/#EAF2FC` approved; keep existing stats/portfolio/testimonials for local UI review before consent filtering; hold Firebase until post-local testing)*

### Phase 1: Foundation & Landing Page Live Deployment — *Dec 22 – Dec 26, 2026*
- [x] **1A. Repo & Tooling Setup:** Update `README.md`, configure `playwright.config.ts` (`baseURL: http://127.0.0.1:4322` against preview build), install approved styling/UI dependencies (Tailwind CSS v4, `react-icons`, `motion`, `zod`, `@fontsource/poppins`, `@fontsource/inter`, `@axe-core/playwright`), create `.env.example`.
- [x] **1B. Design System & Global Shell:** Implement `tokens.css`, `BaseLayout.astro`, accessible `Header` (with Services dropdown & Mobile drawer), and updated 4-column `Footer`.
- [x] **1C. Homepage Build (15 Sections):** Implement all 15 approved sections in exact order with custom Hero Data→AI→Product architecture visual, 6-card Services grid, Problems section, Why APVR, Selected Work (authorized/preview items), 4-step Process, Technology Expertise tabs, preview Testimonials, Insights preview, 7-question FAQ accordion, and Final CTA.
- [x] **1D. Contact Flow & Legal Routes:** Build `/contact` (Zod client validation + local preview mode until Firebase/Resend endpoint is connected), `/services` overview, `/privacy-policy`, `/terms`.
- [ ] **1E. QA & Staging/Production Release:** Local `npm run build` (5 static pages) and all 12 Playwright + `axe-core` WCAG 2.0/2.1 AA tests pass (`chromium` + `mobile-chrome`); pending final client review of `needsConsent` items, Lighthouse check, and Firebase deployment approval.

### Phase 2: ~50 Inner Pages Buildout — *Dec 26 – Dec 31, 2026*
- [ ] **2A. Content Collections & Reusable Templates:** Build Astro Content Collections schemas and shared templates for Services, Industries, Case Studies, and Insights.
- [ ] **2B. Service Pillar & Sub-Service Pages (~25 pages):** 5 pillars + 19 specialized Data Engineering, BI, GenAI, ML, Web/Mobile, SaaS, and Dedicated Teams pages.
- [ ] **2C. Industry Solutions (~7 pages):** SaaS & Tech, eCommerce/Retail, Healthcare, Education, Manufacturing/Logistics, Real Estate/Construction.
- [ ] **2D. Case Studies & Concept Demos (~9–11 pages):** Authorized client projects + labeled Data/AI concept demonstrations.
- [ ] **2E. About, Process, Tech Stack, Lead Magnet & Insights (~10 pages):** Full company story, interactive Readiness Checklist page, and initial published articles.
- [ ] **2F. Cross-Site Link Integrity & Build QA:** Zero 404s, full Playwright route crawl, production build verification.

### Phase 3: Analytics, SEO, AEO & GEO Optimization — *Dec 26, 2026 – Jan 8, 2027*
- [ ] Complete unique titles, meta descriptions, canonicals, and custom OG preview images across all ~50 pages.
- [ ] Deploy JSON-LD structured data (`Organization`, `WebSite`, `Service`, `FAQPage`, `Article`, `BreadcrumbList`).
- [ ] Publish `/sitemap-index.xml`, `/robots.txt`, and `/llms.txt` (GEO AI-search readiness).
- [ ] Add AEO direct-answer summary blocks across service & insight pages.
- [ ] Verify Google Search Console indexing, Core Web Vitals field/lab scores, and zero console/hydration errors.

### Phase 4: Paid Growth Tracking & Campaign Launch Readiness — *Jan 8 – Jan 10, 2027*
- [ ] Configure GA4 conversion events + UTM/GCLID/FBCLID hidden form attribution.
- [ ] Integrate consent-aware Meta Pixel + Conversions API (CAPI) deduplication on lead submissions.
- [ ] Build/verify high-converting ad-specific landing experiences (fast LCP, above-the-fold CTA, social proof).
- [ ] Final handover package: updated `README.md`, `.env.example`, Playwright test report, Lighthouse/GTmetrix audit evidence, and deployment runbook.

---

## 12. Immediate Client Action Checklist (Required to Start Phase 1)

Please confirm the following items so we can lock the Phase 1 sprint immediately:
1. **Tech Stack Confirmation (D1 & D4):** Confirm keeping **Astro 7 + React 19 + TypeScript + Playwright** (already initialized in this repo) and approve adding **Tailwind CSS v4**, `lucide-react`, `motion`, and `zod`.
2. **Homepage Scope Confirmation (D2 & D3):** Confirm building the **15-section Handoff PDF structure** with the unified `#0B1E3A` / `#3C72FC` / `#EAF2FC` design tokens and `Poppins` + `Inter` fonts (overriding the outdated/unverified parts of Figma).
3. **Authorized Proof & Portfolio List (D5):**
   - Confirm whether stats (`300+`, `7+`, `10+`, `150+`) should be omitted or replaced with verified figures.
   - Confirm which projects from the old site (`Yashvi Jewelers`, `Oxford School of English`, `Solaric Innovators`, `DMIT`, `Tailor It`, `Grandspire University`, `Archline Construction`, `Virexdigital`, `Max Healthcare`) have permission to appear on the homepage and in `/work/*`.
   - Confirm whether Testimonials should be omitted for Phase 1 until real written client approvals are collected.
4. **Hosting & Email Provider Details:** Confirm where Phase 1 will be hosted (e.g., **Vercel** or **Render** or existing host) and confirm **Resend** + **Cloudflare Turnstile** account setup for `info@apvrinfotech.com`.
5. **Verified Brand Assets:** Confirm official APVR logo SVG/PNG export and confirm social profile links (Facebook, X, LinkedIn, Instagram, WhatsApp `wa.link/8841m1`).
