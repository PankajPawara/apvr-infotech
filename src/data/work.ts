export interface CaseStudyRecord {
  slug: string;
  title: string;
  category: string;
  challenge: string;
  role: string;
  context: string;
  approach: string;
  solution: string;
  techStack: string[];
  securityAndQuality: string;
  outcome: string;
  lessons: string;
  image?: string;
  imageAlt: string;
  externalUrl?: string;
  isConceptDemo?: boolean;
  /** Flagged for written client permission verification prior to production launch */
  needsConsent: boolean;
}

/**
 * NOTE FOR RELEASE QA (Decision D5 / CR-04):
 * Existing portfolio entries stay visible locally for preview (`needsConsent: true`).
 * Verify written client permission, exact outcomes, and approved visuals — or strip before production.
 */
export const caseStudies: CaseStudyRecord[] = [
  {
    slug: 'executive-kpi-knowledge-copilot',
    title: 'Executive KPI & Knowledge Copilot',
    category: 'Data & AI Architecture',
    challenge:
      'Demonstrating how multi-source ERP/CRM records unify into executive dashboards alongside grounded internal document Q&A.',
    role: 'Reference Architecture — Pipeline Design, BI Modelling & RAG Guardrails',
    context:
      'Created as an internal architectural blueprint illustrating how APVR connects data engineering, analytics, and bounded Generative AI into one coherent system.',
    approach:
      'Separate raw operational ingestion from curated analytical models, enforce access controls at the retrieval layer, and pair KPI definitions with inline documentation.',
    solution:
      'End-to-end reference design combining incremental ETL ingestion, SQL KPI views, and citation-backed LLM retrieval with human review.',
    techStack: ['Python', 'SQL', 'Cloud Warehouse', 'RAG + Evals'],
    securityAndQuality:
      'Schema validation checks, least-privilege read access, inline citations, and offline prompt evaluation before exposing outputs.',
    outcome:
      'Concept demonstration only — no live client performance claims implied.',
    lessons:
      'Clean metric definitions and document permissions solve more real-world friction than swapping foundation models.',
    image: '/images/work/concept-kpi-copilot.jpg',
    imageAlt: 'Concept demonstration showing a KPI analytics dashboard connected to a citation-backed Q&A assistant panel',
    isConceptDemo: true,
    needsConsent: false,
  },
  {
    slug: 'oxford-school',
    title: 'Oxford School of English',
    category: 'Web Development',
    challenge:
      'Needed a clear, responsive digital presence to present language courses and simplify student enquiries across mobile and desktop.',
    role: 'Website Architecture, UI Implementation & Responsive Optimization',
    context: 'Educational institution seeking an accessible, mobile-first course overview and enquiry experience.',
    approach: 'Structured clear course pathways with responsive typography and streamlined enquiry touchpoints.',
    solution:
      'Built a structured institutional website prioritizing course readability and mobile enquiry access.',
    techStack: ['HTML5 / CSS3', 'Responsive UI', 'SEO Structure'],
    securityAndQuality: 'Responsive viewport QA, accessible contrast checks, and clean semantic HTML.',
    outcome: 'Preview entry — verify written permission and recorded outcomes before production.',
    lessons: 'Straightforward course hierarchy reduces friction for first-time mobile visitors.',
    image: '/images/work/oxford-school.png',
    imageAlt: 'Oxford School of English website screenshot (preview)',
    externalUrl: 'https://www.oxfordschoolofenglish.in/',
    needsConsent: true,
  },
  {
    slug: 'max-healthcare',
    title: 'Max Healthcare',
    category: 'Web Design',
    challenge:
      'Healthcare visitors needed intuitive access to medical service lines, practitioner clarity, and appointment-ready navigation.',
    role: 'CMS Layout Design & Responsive Web Experience',
    context: 'Preview portfolio reference illustrating clear medical portal navigation and readability.',
    approach: 'Prioritized legible typography, structured service groupings, and calm healthcare aesthetics.',
    solution:
      'Designed and structured a clean medical portal layout emphasizing clarity and service lookup.',
    techStack: ['WordPress', 'Responsive Layout', 'Accessibility'],
    securityAndQuality: 'Mobile layout verification and clean navigation hierarchy.',
    outcome: 'Preview entry — verify written client relationship & publication permission before production.',
    lessons: 'Healthcare visitors value calm layout clarity over visual noise.',
    image: '/images/work/max-healthcare.png',
    imageAlt: 'Max Healthcare web layout screenshot (preview)',
    needsConsent: true,
  },
];

export const getCaseStudyBySlug = (slug: string) =>
  caseStudies.find((item) => item.slug === slug);

/**
 * Honest, clearly badged internal reference architectures & concept blueprints
 * powering inner `/services/[slug]` pages without modifying the homepage 3-card showcase.
 * Zero fabricated client names, testimonials, or unverified metrics.
 */
export const referenceBlueprints: CaseStudyRecord[] = [
  {
    slug: 'medallion-lakehouse-blueprint',
    title: 'Medallion Warehouse & Data Contract Blueprint',
    category: 'Data Engineering',
    challenge:
      'Preventing silent schema drift, runaway warehouse compute, and brittle SQL sprawl across growing multi-source operational systems.',
    role: 'Reference Architecture — Ingestion, Medallion Modelling & Observability',
    context:
      'Internal blueprint showing how APVR structures Bronze (raw), Silver (cleaned), and Gold (analytics-ready) layers with automated freshness and contract tests.',
    approach:
      'Separate raw append-only ingestion from incremental dbt staging/intermediate/mart layers, enforce upstream data contracts, and isolate compute pools by workload.',
    solution:
      'Modular ELT pipeline architecture using Airflow/scheduled orchestration, incremental dbt models, row-count/freshness checks, and column-level lineage docs.',
    techStack: ['Python', 'SQL', 'dbt', 'Apache Airflow', 'Iceberg / Cloud Warehouse'],
    securityAndQuality:
      'Schema contract gates in CI, role-based least-privilege warehouse grants, and automated volume/freshness alerting.',
    outcome:
      'Concept demonstration only — architectural reference with zero client metric claims.',
    lessons:
      'Data contracts and isolated compute pools cut surprises far more reliably than reactive dashboard fixes.',
    imageAlt: 'Medallion warehouse reference architecture blueprint',
    isConceptDemo: true,
    needsConsent: false,
  },
  {
    slug: 'semantic-bi-metric-layer',
    title: 'Governed Semantic Layer & Executive BI Blueprint',
    category: 'Data Analytics & BI',
    challenge:
      'Eliminating conflicting revenue, churn, and active-user definitions across spreadsheets, Sales, Finance, and leadership views.',
    role: 'Reference Architecture — KPI Governance & Semantic Modelling',
    context:
      'Internal blueprint illustrating a single governed SQL metric layer feeding role-based executive and departmental dashboards.',
    approach:
      'Standardize KPI logic once upstream instead of rebuilding calculations inside every `.pbix` or ad-hoc question, backed by hub-and-spoke workspace certification.',
    solution:
      'Certified semantic model with Row-Level Security (RLS), clear metric ownership, drill-down views, and grounded-answer readiness for natural-language queries.',
    techStack: ['SQL Modelling', 'dbt Semantic Layer', 'Power BI / Looker / Metabase'],
    securityAndQuality:
      'Reconciliation checks against source transactions, RLS boundaries per team, and lifecycle archiving of unused views.',
    outcome:
      'Concept demonstration only — no live client performance claims implied.',
    lessons:
      'Agreed KPI ownership matters more than chart count when building executive trust in BI.',
    imageAlt: 'Governed semantic BI layer blueprint',
    isConceptDemo: true,
    needsConsent: false,
  },
  {
    slug: 'churn-forecasting-ml-pipeline',
    title: 'Baseline-First Predictive Scoring & Drift Monitor',
    category: 'AI & Machine Learning',
    challenge:
      'Avoiding overfit notebook models that suffer silent data leakage, training-serving skew, and concept drift after launch.',
    role: 'Reference Architecture — Feature Pipelines, Evaluation & MLOps',
    context:
      'Internal blueprint demonstrating disciplined predictive modelling from heuristic baseline comparison through drift-aware serving.',
    approach:
      'Use point-in-time correct splits, Scikit-Learn preprocessing pipelines fit strictly inside training folds, and compare ML lift against a simple rule baseline.',
    solution:
      'Versioned feature pipeline, held-out segment error analysis, API inference with instant rollback, and PSI/KS statistical drift monitoring.',
    techStack: ['Python', 'Scikit-Learn', 'SQL', 'Docker', 'Drift Checks'],
    securityAndQuality:
      'Input schema validation, versioned model artifacts, fallback rule path, and scheduled shadow evaluation.',
    outcome:
      'Concept demonstration only — no fixed accuracy percentage implied.',
    lessons:
      'Preventing target leakage and tracking post-launch drift determines real value more than chasing complex architectures.',
    imageAlt: 'Baseline-first ML scoring and drift monitoring blueprint',
    isConceptDemo: true,
    needsConsent: false,
  },
  {
    slug: 'offline-field-ops-mobile',
    title: 'Offline-First Field Operations Mobile Blueprint',
    category: 'Mobile App Development',
    challenge:
      'Keeping mobile capture reliable under intermittent connectivity without silent data loss or last-write-wins overwrites.',
    role: 'Reference Architecture — Local-First Storage & Sync Worker',
    context:
      'Internal blueprint illustrating React Native / Flutter mobile architecture built around spotty cellular environments and mid-range Android devices.',
    approach:
      'Persist writes locally in SQLite with a transactional outbox table, idempotent mutation UUIDs, explicit conflict rules, and separate pre-signed media uploads.',
    solution:
      'Cross-platform mobile core with optimistic UI feedback, retry backoff, accessible 44px touch targets, and store privacy manifest readiness.',
    techStack: ['React Native / Flutter', 'SQLite Outbox', 'REST API', 'Pre-Signed Media'],
    securityAndQuality:
      'Hardware-backed token storage, TLS pinning where appropriate, low-memory Android profiling, and in-app account deletion flows.',
    outcome:
      'Concept demonstration only — architectural reference blueprint.',
    lessons:
      'Separating JSON state sync from binary media uploads removes the most common offline failure mode.',
    imageAlt: 'Offline-first mobile outbox sync blueprint',
    isConceptDemo: true,
    needsConsent: false,
  },
  {
    slug: 'multi-tenant-saas-starter',
    title: 'Modular Monolith Multi-Tenant SaaS Blueprint',
    category: 'Custom Software & SaaS',
    challenge:
      'Scaling SaaS apps safely across customer tenants without premature microservices complexity or cross-tenant data leakage.',
    role: 'Reference Architecture — Multi-Tenancy, Auth & Background Jobs',
    context:
      'Internal blueprint for B2B SaaS products emphasizing clean domain boundaries, enforceable tenancy, and webhook reliability.',
    approach:
      'Start as a modular monolith with strictly separated domains, enforce tenant isolation at the database level via PostgreSQL RLS, and offload heavy work to async queues.',
    solution:
      'Role-based access control, idempotent Stripe/Razorpay webhook handlers, Zod runtime contracts, automated Playwright E2E checks, and clean IaC deployment.',
    techStack: ['TypeScript', 'Next.js / Node.js', 'PostgreSQL RLS', 'Queues', 'Playwright'],
    securityAndQuality:
      'Server-side RBAC enforcement, rate limiting, audit trails, isolated secrets, and regression-tested migrations.',
    outcome:
      'Concept demonstration only — architectural reference blueprint.',
    lessons:
      'A well-bounded modular monolith ships cleaner and faster to maintain than an early distributed microservice maze.',
    imageAlt: 'Multi-tenant SaaS modular monolith blueprint',
    isConceptDemo: true,
    needsConsent: false,
  },
  {
    slug: 'saas-design-system-kit',
    title: 'WCAG 2.2 AA SaaS Design System & Edge-State Kit',
    category: 'UI/UX Design',
    challenge:
      'Eliminating inconsistent screens, inaccessible focus states, and missing empty/error flows before engineering handoff.',
    role: 'Reference Blueprint — Token Architecture, Flows & Accessibility QA',
    context:
      'Internal design-system blueprint illustrating Figma variable tokens mapped directly to CSS custom properties and interactive component states.',
    approach:
      'Audit Jobs-to-be-Done tasks first, build low-to-mid fidelity flows covering edge states, and embed WCAG 2.2 AA contrast, focus, and target size rules into base components.',
    solution:
      'Semantic color/type/spacing tokens, full interactive state matrices (default, hover, focus-visible, loading, empty, error), and annotated handoff specs.',
    techStack: ['Figma Variables', 'Design Tokens', 'WCAG 2.2 AA', 'Interactive Prototypes'],
    securityAndQuality:
      'Manual keyboard focus traversal checks, 24×24px minimum / 44×44px target guidelines, and non-obscured sticky-header focus testing.',
    outcome:
      'Concept demonstration only — design system reference blueprint.',
    lessons:
      'Designing loading, empty, overflow, and recovery states upfront saves significant rework during engineering.',
    imageAlt: 'WCAG 2.2 AA SaaS design system reference blueprint',
    isConceptDemo: true,
    needsConsent: false,
  },
];

export const allShowcaseEntries: CaseStudyRecord[] = [...caseStudies, ...referenceBlueprints];
