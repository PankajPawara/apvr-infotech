# APVR Infotech — Corporate Website

Official website repository for **APVR Infotech** — Data, AI & Digital Engineering partner (`BUILD. SCALE. EVOLVE.`).

## Technology Stack

| Layer | Technology | Notes |
|---|---|---|
| Framework | **Astro 7** | Static-first SSG for fast core web vitals & SEO/AEO/GEO |
| Interactive UI | **React 19** (`@astrojs/react`) | Selective hydration islands (`client:visible` / `client:idle`) |
| Styling | **Tailwind CSS v4** (`@tailwindcss/vite`) | Design tokens (`#0B1E3A`, `#3C72FC`, `#EAF2FC`) |
| Typography | `@fontsource/poppins` + `@fontsource/inter` | Self-hosted WOFF2 fonts |
| Icons & Motion | `react-icons` + `motion` | Consistent icons (`react-icons/lu`) & `prefers-reduced-motion` animations |
| Validation | `zod` | Client and server enquiry validation |
| Testing | **Playwright** + `@axe-core/playwright` | E2E, responsive, console & WCAG accessibility QA |

## Prerequisites

- **Node.js** `>= 22.23.4` (verified with `v22.23.5`)
- **npm** `>= 10.x`

## Local Development Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy environment template (optional for local UI preview)
cp .env.example .env

# 3. Start local dev server (http://localhost:4321)
npm run dev
```

## Available Scripts

| Command | Action |
|---|---|
| `npm run dev` | Start local development server at `http://localhost:4321` |
| `npm run build` | Build production output into `./dist/` |
| `npm run preview` | Preview the production build locally |
| `npm run test:e2e` | Run Playwright E2E and accessibility tests |
| `npm run test:e2e:ui` | Open Playwright interactive test runner UI |
| `npm run test:e2e:report` | Open the generated Playwright HTML report |
| `npm run astro ...` | Run Astro CLI utilities (e.g., `npx astro check`) |

## Project Structure

```text
APVR-INFOTECH/
├── AGENTS.md                 # AI & engineering rules
├── PROJECT_MASTER_PLAN.md    # Phase-by-phase requirements, design system & status tracker
├── public/                   # Static images, logos, robots.txt
├── src/
│   ├── components/
│   │   ├── home/             # 15 modular homepage sections
│   │   ├── layout/           # Header, MobileNavigation, Footer
│   │   └── ui/               # Reusable UI primitives & diagrams
│   ├── data/                 # Typed content modules (navigation, services, projects, faq)
│   ├── layouts/              # Shared Astro page layouts
│   ├── lib/                  # SEO JSON-LD, validation schemas, helpers
│   ├── pages/                # Route definitions (/, /services, /contact, etc.)
│   └── styles/               # Global CSS & design tokens
└── tests/                    # Playwright E2E, responsive & accessibility specs
```

## Governance & Deployment

- See [AGENTS.md](./AGENTS.md) and [PROJECT_MASTER_PLAN.md](./PROJECT_MASTER_PLAN.md) for content approval, anti-fabrication rules, and QA checklists.
- Preview data marked `needsConsent` in `src/data/` must be reviewed and verified by APVR Infotech management prior to production deployment.
- Production deployment (Firebase / hosting) requires explicit project-owner approval.
