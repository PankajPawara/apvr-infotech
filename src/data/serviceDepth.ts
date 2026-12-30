import type { ServiceFaq } from './services';

export interface SubServiceItem {
  title: string;
  description: string;
  bestFor: string;
}

export interface TechAdvantageItem {
  name: string;
  category: string;
  advantage: string;
}

export interface PhaseDeliverableItem {
  stage: string;
  title: string;
  deliverable: string;
}

export interface ChallengeBestPracticeItem {
  challenge: string;
  bestPractice: string;
}

export interface ServiceDepthRecord {
  subServicesTitle: string;
  subServicesIntro: string;
  subServices: SubServiceItem[];
  techWithAdvantages: TechAdvantageItem[];
  initialRequirements: string[];
  phaseDeliverables: PhaseDeliverableItem[];
  challengesAndBestPractices: ChallengeBestPracticeItem[];
  extraFaqs: ServiceFaq[];
}

export const serviceDepthBySlug: Record<string, ServiceDepthRecord> = {
  'data-engineering': {
    subServicesTitle: 'Types of Data Engineering engagements',
    subServicesIntro:
      'From first centralized warehouses to governed lakehouses, each capability solves a distinct reliability or scale bottleneck.',
    subServices: [
      {
        title: 'API & Database Ingestion',
        description:
          'Automated extraction from CRMs, ERPs, billing tools, and operational databases using incremental cursors and retries.',
        bestFor: 'Teams replacing manual CSV exports',
      },
      {
        title: 'ETL / ELT Transformation Pipelines',
        description:
          'Modular Bronze, Silver, and Gold SQL/Python models separating raw history from clean business-ready marts.',
        bestFor: 'Growing analytics and finance reporting',
      },
      {
        title: 'Cloud Warehouses & Open Lakehouses',
        description:
          'Schema design, partitioning, clustering, and open table formats (Parquet / Iceberg) aligned to workload isolation.',
        bestFor: 'Scaling storage without vendor lock-in',
      },
      {
        title: 'Orchestration & Data Observability',
        description:
          'Scheduled DAGs, freshness SLAs, row-count checks, schema validation, and alerting before stakeholders notice gaps.',
        bestFor: 'Eliminating silent pipeline failures',
      },
      {
        title: 'Data Contracts & Access Governance',
        description:
          'Clear upstream schema agreements, column-level lineage, PII masking boundaries, and role-based warehouse grants.',
        bestFor: 'Multi-team products preparing for AI',
      },
      {
        title: 'Warehouse Performance & Cost Hygiene',
        description:
          'Incremental model tuning, warehouse pool separation, query timeouts, and budget alerts to curb unnecessary compute.',
        bestFor: 'Teams seeing rising cloud warehouse bills',
      },
    ],
    techWithAdvantages: [
      {
        name: 'Python',
        category: 'Ingestion & Scripting',
        advantage:
          'Broad API connector ecosystem, readable validation logic, and seamless handoff to analytics or ML pipelines.',
      },
      {
        name: 'SQL + dbt',
        category: 'Transformation',
        advantage:
          'Version-controlled modular models (`stg_`, `int_`, `fct_`), built-in tests, documentation, and dependency lineage.',
      },
      {
        name: 'Apache Airflow',
        category: 'Orchestration',
        advantage:
          'Explicit DAG scheduling, retries, backfills, and clear operational visibility across dependent tasks.',
      },
      {
        name: 'Snowflake / BigQuery / PostgreSQL',
        category: 'Data Storage',
        advantage:
          'Right-sized analytical storage with strong SQL ergonomics, role-based access, and workload isolation.',
      },
      {
        name: 'Parquet / Apache Iceberg',
        category: 'Open Formats',
        advantage:
          'Columnar compression, ACID snapshots, and time-travel queries without locking raw history inside one vendor.',
      },
    ],
    initialRequirements: [
      'List of source systems (databases, SaaS tools, spreadsheets, APIs) and approximate row volumes',
      'Core business questions or downstream consumers (BI dashboards, finance close, ML, or RAG)',
      'Expected refresh cadence (daily, hourly, near-real-time) and acceptable delay boundaries',
      'Target cloud account ownership, security constraints, and any PII or residency rules',
      'Known pain points such as conflicting numbers, late jobs, or unexpected compute bills',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'Source inventory, grain map & readiness brief' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'Medallion layer spec, data contracts & IAM plan' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Versioned ingestion connectors & incremental dbt models' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'Staged row-count reconciliations & decision log' },
      { stage: '05', title: 'Quality Assurance', deliverable: 'Schema, null, uniqueness, freshness & CI dry-run checks' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Production DAGs, budget alerts & operational runbooks' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Freshness monitoring, incident fixes & partition tuning' },
      { stage: '08', title: 'Project Review', deliverable: 'Compute usage baseline & next-phase pipeline roadmap' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Unoptimized full-table refreshes and ad-hoc BI scans driving runaway cloud compute bills',
        bestPractice:
          'Use incremental partitions, isolate transformation vs BI compute pools, and set automated budget/timeout alerts.',
      },
      {
        challenge: 'dbt and SQL sprawl creating circular dependencies and unowned orphan models',
        bestPractice:
          'Enforce layered naming (`stg_` → `int_` → `fct_`/`dim_`), code linting in CI, and explicit model ownership.',
      },
      {
        challenge: 'Silent upstream schema changes corrupting dashboards or downstream AI knowledge indexes',
        bestPractice:
          'Introduce explicit data contracts between app teams and pipelines so breaking column changes fail loudly before marts update.',
      },
      {
        challenge: 'Mixing raw operational data directly with business logic in a single fragile query',
        bestPractice:
          'Adopt a clean Medallion separation: immutable Bronze raw layer, typed Silver layer, and curated Gold marts.',
      },
    ],
    extraFaqs: [
      {
        question: 'How do you keep warehouse costs predictable after launch?',
        answer:
          'We design incremental models for large event tables, separate compute pools for heavy transforms vs dashboards, apply partitioning/clustering, and configure query timeouts with cost alerts.',
      },
      {
        question: 'What is a data contract and when should we add one?',
        answer:
          'A data contract is a versioned schema and freshness agreement between upstream application teams and data pipelines. It prevents silent column drops or type changes from breaking downstream reporting and AI feeds.',
      },
    ],
  },

  'data-analytics-bi': {
    subServicesTitle: 'Types of Analytics & BI solutions',
    subServicesIntro:
      'Effective BI matches the decision cadence — from board-level KPI views to self-service departmental exploration.',
    subServices: [
      {
        title: 'Executive KPI Dashboards',
        description:
          'Concise revenue, margin, retention, and operational health views built around leadership decisions rather than chart clutter.',
        bestFor: 'Founders and leadership teams',
      },
      {
        title: 'Semantic Layer & Metric Governance',
        description:
          'Centralized SQL definitions so Finance, Sales, and Product pull identical numbers for shared metrics.',
        bestFor: 'Ending conflicting spreadsheet totals',
      },
      {
        title: 'Departmental & Operational BI',
        description:
          'Drill-down reporting for sales pipelines, inventory turns, support queues, and SLA adherence.',
        bestFor: 'Ops, finance, and growth managers',
      },
      {
        title: 'Product & Funnel Telemetry (GA4)',
        description:
          'Clean event taxonomies linking acquisition, onboarding, feature adoption, and cohort retention.',
        bestFor: 'SaaS and e-commerce product teams',
      },
      {
        title: 'Automated Recurring Reporting',
        description:
          'Scheduled executive snapshots and exception alerts replacing manual weekly slide and CSV assembly.',
        bestFor: 'Eliminating repetitive Monday reporting',
      },
      {
        title: 'Legacy Dashboard Audit & Cleanup',
        description:
          'Consolidating duplicate workbooks, archiving report graveyards, and reconciling logic against source systems.',
        bestFor: 'Teams burdened by dozens of stale reports',
      },
    ],
    techWithAdvantages: [
      {
        name: 'SQL Semantic Modelling',
        category: 'Metric Layer',
        advantage:
          'Defines each KPI once in version-controlled code so BI tools and future AI assistants read identical calculations.',
      },
      {
        name: 'Power BI',
        category: 'Enterprise BI',
        advantage:
          'Strong Microsoft ecosystem fit, Row-Level Security, calculation groups, and certified shared semantic models.',
      },
      {
        name: 'Looker Studio',
        category: 'Cloud Reporting',
        advantage:
          'Smooth native pairing with BigQuery and GA4 for shareable marketing, funnel, and web KPI dashboards.',
      },
      {
        name: 'Metabase',
        category: 'Self-Service BI',
        advantage:
          'Accessible open-source option enabling teams to answer day-to-day operational questions over clean SQL views.',
      },
      {
        name: 'GA4 Event Telemetry',
        category: 'Product Analytics',
        advantage:
          'Consistent behavioral tracking when paired with explicit event specs and server-safe, zero-PII hygiene.',
      },
    ],
    initialRequirements: [
      'Top 5–10 business decisions each dashboard needs to inform (and who owns each decision)',
      'Existing KPI formulas, spreadsheets, or conflicting reports currently used across teams',
      'Access to source warehouse/database views and role-based viewing boundaries (who sees what)',
      'Preferred BI platform (existing Power BI, Google Workspace, Metabase, or custom web portal)',
      'Reconciliation benchmarks (e.g., last closed month invoice totals) to validate accuracy',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'Stakeholder decision map & metric conflict audit' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'KPI dictionary, RLS matrix & wireframe layouts' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Certified SQL/semantic views & interactive dashboards' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'Metric walkthroughs & source reconciliation sign-offs' },
      { stage: '05', title: 'Quality Assurance', deliverable: 'Cross-system total checks, filter & RLS edge tests' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Published workspaces, refresh schedules & user guide' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Adoption tuning, metric additions & refresh checks' },
      { stage: '08', title: 'Project Review', deliverable: 'Usage audit & archival of redundant report views' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Metric sprawl where Sales, Finance, and Marketing each calculate "Revenue" or "Active User" differently',
        bestPractice:
          'Govern core KPIs once in a centralized semantic layer with written definitions, named owners, and CI-backed checks.',
      },
      {
        challenge: 'Dashboard sprawl and "report graveyards" that users open once and stop trusting',
        bestPractice:
          'Follow hub-and-spoke governance: certified core models paired with periodic usage audits to archive stale views.',
      },
      {
        challenge: 'The "double semantic layer" trap causing mismatches between upstream models and BI measures',
        bestPractice:
          'Choose one authoritative source for calculation logic and keep downstream visuals focused strictly on presentation.',
      },
      {
        challenge: 'Cluttered, "data-spew" dashboards that hide what actually requires action',
        bestPractice:
          'Lead with 4–6 clear KPIs, context comparisons, and progressive drill-downs tailored to a single audience role.',
      },
    ],
    extraFaqs: [
      {
        question: 'Can BI dashboards be paired safely with natural-language AI querying?',
        answer:
          'Yes, but only after your semantic layer passes a grounded-answer check: consistent metric definitions, enforced Row-Level Security, and clear lineage back to reconciled source tables.',
      },
      {
        question: 'How do you handle conflicting numbers across departments?',
        answer:
          'We run a short KPI definition workshop with stakeholders, document exact inclusions and exclusions (tax, refunds, test accounts), and implement one shared SQL definition everyone queries.',
      },
    ],
  },

  'generative-ai': {
    subServicesTitle: 'Types of Generative AI applications',
    subServicesIntro:
      'We focus on bounded, grounded LLM systems built around verified business content — never hype-driven black-box demos.',
    subServices: [
      {
        title: 'Enterprise RAG Knowledge Assistants',
        description:
          'Natural-language Q&A over SOPs, policies, manuals, and internal docs with inline source citations and refusals when unsure.',
        bestFor: 'Support, HR, ops, and engineering teams',
      },
      {
        title: 'Document Intelligence & Extraction',
        description:
          'Parsing PDFs, invoices, contracts, and intake forms into validated structured JSON schemas with human review queues.',
        bestFor: 'High-volume manual document triage',
      },
      {
        title: 'Permission-Aware Internal Copilots',
        description:
          'Assistants embedded inside existing portals or CRMs that honor each user’s document-level access rights at query time.',
        bestFor: 'Multi-department or multi-tenant SaaS products',
      },
      {
        title: 'Structured Summarization & Drafting',
        description:
          'Guided summaries of tickets, calls, or research notes with tone rules, schema checks, and reviewer approval.',
        bestFor: 'Reducing repetitive drafting time safely',
      },
      {
        title: 'Evaluation & Guardrail Harnesses',
        description:
          'Golden Q&A benchmark suites, groundedness scoring, latency tracking, and prompt regression gates inside CI/CD.',
        bestFor: 'Teams moving prototypes toward production',
      },
      {
        title: 'API & Tool-Calling Workflows',
        description:
          'Bounded multi-step lookups with strict schema allowlists, rate caps, and human-in-the-loop confirmation for write actions.',
        bestFor: 'Controlled operational automation',
      },
    ],
    techWithAdvantages: [
      {
        name: 'Hybrid Search (Vector + BM25)',
        category: 'Retrieval',
        advantage:
          'Combines semantic meaning with exact keyword matching for product codes, acronyms, and policy numbers.',
      },
      {
        name: 'Cross-Encoder Reranking',
        category: 'Relevance',
        advantage:
          'Narrows top candidate pools down to the most pertinent context chunks, reducing prompt noise and token spend.',
      },
      {
        name: 'Structured Outputs & Zod/Pydantic',
        category: 'Reliability',
        advantage:
          'Enforces predictable JSON shapes downstream so application UIs and databases never choke on malformed text.',
      },
      {
        name: 'OpenAI / Gemini APIs',
        category: 'Foundation Models',
        advantage:
          'Provider-abstracted API integration with explicit privacy/retention boundaries and easy model upgrades.',
      },
      {
        name: 'Automated Eval Suites',
        category: 'Quality Assurance',
        advantage:
          'Measures context relevance, groundedness, and refusal behavior on every chunking, embedding, or prompt change.',
      },
    ],
    initialRequirements: [
      'A narrowly scoped workflow with clear examples of "good" vs "unacceptable" answers',
      'Sample representative source documents (sanitized/non-sensitive initially) showing tables, scans, or formatting quirks',
      'Access control rules (who is permitted to retrieve which documents or tenant records)',
      'Acceptable latency expectations, human review checkpoints, and fallback behavior when confidence is low',
      'Data privacy, retention, and regulatory requirements for model provider API usage',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'Use-case boundary, data hygiene & risk brief' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'Chunking, ACL retrieval, citation & refusal spec' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Hybrid RAG pipeline, structured prompts & app UI' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'Sandbox review cycles with domain subject experts' },
      { stage: '05', title: 'Quality Assurance', deliverable: 'Golden-set eval report, prompt-injection & ACL tests' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Rate-limited production API, logging & cost caps' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Re-indexing hygiene, feedback review & eval updates' },
      { stage: '08', title: 'Project Review', deliverable: 'Token spend, refusal accuracy & expansion assessment' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Weak retrieval causing hallucinations even when using frontier language models',
        bestPractice:
          'Invest in semantic/structural chunking preserving headers and tables, hybrid BM25 + vector search, and reranking.',
      },
      {
        challenge: 'Indirect prompt injection arriving inside untrusted PDFs, tickets, or shared wiki pages',
        bestPractice:
          'Treat retrieved content strictly as untrusted data, strip malicious markup on ingestion, and require human confirmation for sensitive actions.',
      },
      {
        challenge: 'Cross-user or cross-tenant data leakage inside shared vector stores',
        bestPractice:
          'Enforce document-level and tenant-level ACL metadata filters at query time before passing chunks into the prompt.',
      },
      {
        challenge: 'Silent regressions and token-cost spikes after document or prompt updates',
        bestPractice:
          'Keep a version-controlled golden evaluation dataset run in CI/CD plus automated stale-document invalidation.',
      },
    ],
    extraFaqs: [
      {
        question: 'How do you handle updated or deleted source documents?',
        answer:
          'We design automated ingestion syncs that hash, re-chunk, and invalidate deleted or revised records so the assistant does not cite outdated policies or retired prices.',
      },
      {
        question: 'When should we avoid Generative AI entirely?',
        answer:
          'When deterministic rules, SQL lookups, or simple search solve the task cleanly with zero ambiguity, we recommend those over an LLM to keep latency, risk, and operating costs lower.',
      },
    ],
  },

  'ai-machine-learning': {
    subServicesTitle: 'Types of AI & Machine Learning solutions',
    subServicesIntro:
      'Predictive systems deliver value only when historical data quality, leakage discipline, and business thresholds align.',
    subServices: [
      {
        title: 'Data Readiness & ML Feasibility Audits',
        description:
          'Inspecting target coverage, label consistency, missingness, and baseline lift before committing to model engineering.',
        bestFor: 'Teams validating whether ML fits their data',
      },
      {
        title: 'Demand & Operational Forecasting',
        description:
          'Time-series baselines and statistical/ML models supporting inventory, staffing, or capacity planning.',
        bestFor: 'Supply chain, retail, and service teams',
      },
      {
        title: 'Classification & Risk/Lead Scoring',
        description:
          'Interpretable tabular models prioritizing follow-ups, churn checks, anomaly triage, or ticket routing.',
        bestFor: 'CRM, SaaS retention, and ops teams',
      },
      {
        title: 'Anomaly Detection',
        description:
          'Flagging unusual transaction patterns, usage drops, or sensor deviations for human review.',
        bestFor: 'Operations and financial monitoring',
      },
      {
        title: 'Evaluation & Error Analysis Pipelines',
        description:
          'Segment-level error inspection, calibration curves, and business threshold tuning beyond single headline scores.',
        bestFor: 'Replacing notebook demos with rigor',
      },
      {
        title: 'Model Serving & Drift Monitoring',
        description:
          'Containerized batch or API inference paired with data/concept drift checks and instant rollback paths.',
        bestFor: 'Keeping live models reliable over time',
      },
    ],
    techWithAdvantages: [
      {
        name: 'Python & Scikit-Learn',
        category: 'Modelling & Pipelines',
        advantage:
          'Encapsulated preprocessing pipelines that block accidental leakage and produce interpretable baseline models quickly.',
      },
      {
        name: 'SQL + Time-Aware Splits',
        category: 'Feature Prep',
        advantage:
          'Point-in-time correct historical joins mirroring real serving conditions rather than leaking future information.',
      },
      {
        name: 'Docker & Versioned APIs',
        category: 'Serving',
        advantage:
          'Reproducible environments ensuring training and production dependencies match identically with clean rollback.',
      },
      {
        name: 'Statistical Drift Tests (PSI / KS)',
        category: 'Monitoring',
        advantage:
          'Detects shifting input distributions early before silent prediction decay erodes business decisions.',
      },
      {
        name: 'MLflow / Artifact Versioning',
        category: 'Governance',
        advantage:
          'Tracks code, dataset snapshots, parameters, and evaluation runs together so any model state can be reproduced.',
      },
    ],
    initialRequirements: [
      'A clearly defined decision that a prediction will change (and cost of false positives vs false negatives)',
      'Access to historical records spanning realistic seasonal or behavioral cycles (with target labels if supervised)',
      'Definition of the current manual or rule-based baseline to measure real improvement against',
      'Serving mode needed (scheduled batch scoring table vs low-latency API endpoint)',
      'Domain constraints around explainability, bias checks, or regulatory review',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'Data coverage audit & ML vs rules verdict' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'Point-in-time feature spec & validation plan' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Reproducible pipeline, baseline & candidate models' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'Segment error review & threshold trade-off sessions' },
      { stage: '05', title: 'Quality Assurance', deliverable: 'Leakage checks, held-out calibration & API load tests' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Versioned serving artifact, rollback & drift alerts' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Distribution monitoring & drift-triggered retraining' },
      { stage: '08', title: 'Project Review', deliverable: 'Real-world outcome check vs initial heuristic baseline' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Data leakage inflating offline notebook scores while failing completely in live usage',
        bestPractice:
          'Fit all scalers and encoders strictly inside training folds and enforce point-in-time correct historical joins.',
      },
      {
        challenge: 'Training-serving skew when offline SQL features differ from online API logic',
        bestPractice:
          'Share feature transformation code and validate incoming inference schemas identically against training expectations.',
      },
      {
        challenge: 'Silent degradation from data drift and concept drift without throwing 500 errors',
        bestPractice:
          'Monitor input distributions (PSI/KS) and output class ratios continuously, retraining on drift rather than arbitrary dates.',
      },
      {
        challenge: 'Over-engineering complex models before establishing a simple deterministic baseline',
        bestPractice:
          'Benchmark heuristics and interpretable tabular models first; justify complexity only with verified held-out lift.',
      },
    ],
    extraFaqs: [
      {
        question: 'Do we need a feature store for our first ML model?',
        answer:
          'Rarely. For a couple of batch-scored models, clean versioned SQL tables and reproducible training pipelines are far simpler to maintain. Feature stores earn their overhead once multiple real-time models reuse shared features.',
      },
      {
        question: 'How is concept drift different from data drift?',
        answer:
          'Data drift means incoming feature distributions changed (for example, younger buyers visiting). Concept drift means the underlying relationship changed (what used to predict churn no longer does). We monitor both signals.',
      },
    ],
  },

  'website-development': {
    subServicesTitle: 'Types of websites we design & build',
    subServicesIntro:
      'Every website type carries different rendering, SEO, content editing, and conversion requirements — we match architecture to the job.',
    subServices: [
      {
        title: 'Corporate & B2B Marketing Websites',
        description:
          'Brand-credible multi-page sites built for clear positioning, organic search visibility, and qualified enquiries.',
        bestFor: 'Service firms, consultancies, and B2B teams',
      },
      {
        title: 'E-Commerce Storefronts',
        description:
          'Structured catalogs, clean product pages, resilient checkout integrations (Shopify / WooCommerce / custom headless), and mobile ergonomics.',
        bestFor: 'Retail brands selling directly online',
      },
      {
        title: 'SaaS Marketing, Pricing & Docs Sites',
        description:
          'Lightning-light landing systems, feature comparisons, changelogs, and search-ready documentation built separately from app logic.',
        bestFor: 'Software and product companies',
      },
      {
        title: 'Headless CMS & Multi-Channel Sites',
        description:
          'Decoupled content repositories feeding web and mobile experiences via APIs without monolithic plugin bottlenecks.',
        bestFor: 'Content-heavy marketing teams',
      },
      {
        title: 'Conversion Landing Pages & Microsites',
        description:
          'Focused single-journey campaign pages with accessible enquiry forms, Turnstile spam protection, and clean zero-PII event tracking.',
        bestFor: 'Product launches and lead campaigns',
      },
      {
        title: 'Website Redesigns & Core Web Vitals Tuning',
        description:
          'Replacing brittle templates and bloated JavaScript with accessible responsive systems targeting LCP ≤ 2.5s, INP ≤ 200ms, and CLS ≤ 0.1.',
        bestFor: 'Slow or outdated existing websites',
      },
    ],
    techWithAdvantages: [
      {
        name: 'Astro',
        category: 'Content & Marketing',
        advantage:
          'Ships zero client JavaScript by default with Islands Architecture — strong Lighthouse scores, crisp SEO, and minimal hosting cost.',
      },
      {
        name: 'React & Next.js',
        category: 'Interactive & Dynamic',
        advantage:
          'Mature component model and flexible SSR/SSG/ISR rendering when pages need real-time personalization or authenticated flows.',
      },
      {
        name: 'TypeScript + Tailwind CSS',
        category: 'Reliability & Styling',
        advantage:
          'Strict compile-time safety alongside semantic design-token variables keeping UI consistent across breakpoints.',
      },
      {
        name: 'Headless CMS / Typed Content',
        category: 'Publishing',
        advantage:
          'Separates copy and media cleanly from layout code so marketing updates never break spacing or responsiveness.',
      },
      {
        name: 'Cloudflare / Firebase Hosting',
        category: 'Edge Delivery',
        advantage:
          'Global CDN delivery, automated HTTPS, security headers, and serverless contact endpoints with spam rate limits.',
      },
    ],
    initialRequirements: [
      'Primary business goal (qualified enquiries, catalog sales, investor credibility, or product sign-ups)',
      'Existing website URL (if redesigning), brand guidelines/logo files, and approximate page list or sitemap',
      'Who will edit text/pages after launch (engineering team via Git vs non-technical editors via CMS)',
      'Required integrations (CRM, enquiry emails, payment gateways, booking links, or privacy-safe analytics)',
      'Target markets, languages, compliance notes, and approved photography or visual assets',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'Sitemap, positioning brief & conversion journeys' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'Token system, responsive layouts & CMS/stack plan' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Static-first pages, forms, Turnstile, SEO & JSON-LD' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'Preview deploy links & copy/visual refinements' },
      { stage: '05', title: 'Quality Assurance', deliverable: '360–1440px Playwright checks, axe-core & CWV audit' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Live HTTPS domain, sitemap, robots & handover docs' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Form/uptime monitoring, dependency & SEO hygiene' },
      { stage: '08', title: 'Project Review', deliverable: 'Search/CWV baseline check & content expansion plan' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Heavy client-side JavaScript bundles degrading INP responsiveness on mobile networks',
        bestPractice:
          'Adopt static/server-first rendering (Astro Islands or RSC), hydrate only interactive controls, and defer third-party scripts.',
      },
      {
        challenge: 'Unexpected layout shifts (CLS) from unsized images, widgets, or late webfont swaps',
        bestPractice:
          'Reserve explicit `width`/`height` or CSS `aspect-ratio` on every image/frame and self-host WOFF2 fonts.',
      },
      {
        challenge: 'Thin or duplicate pages, missing canonicals, and broken spam-flooded enquiry forms',
        bestPractice:
          'Author unique metadata, Breadcrumb/Service JSON-LD, XML sitemaps, shared Zod validation, Turnstile, and daily email rate limits.',
      },
      {
        challenge: 'Coupled legacy CMS templates slowing pages and accumulating vulnerable plugins',
        bestPractice:
          'Keep plugins minimal or decouple content via a headless CMS / typed content layer backed by CDN-cached static output.',
      },
    ],
    extraFaqs: [
      {
        question: 'When should we choose Astro vs Next.js for a website?',
        answer:
          'Astro is ideal for corporate sites, portfolios, marketing hubs, and docs where static speed and SEO matter most. Next.js fits best when the site shares heavy logged-in state, dynamic dashboards, or complex server actions.',
      },
      {
        question: 'How do you protect contact forms from spam and surprise email bills?',
        answer:
          'We combine honeypot fields, shared client/server Zod validation, Cloudflare Turnstile verification, per-IP/email rate limiting, and a persistent global daily email cap on our serverless endpoint.',
      },
    ],
  },

  'ui-ux-design': {
    subServicesTitle: 'Types of UI/UX Design engagements',
    subServicesIntro:
      'Good product design aligns user tasks, visual hierarchy, accessibility, and engineering handoff before a line of UI code ships.',
    subServices: [
      {
        title: 'UX Research & Product Discovery',
        description:
          'Stakeholder interviews, Jobs-to-be-Done mapping, persona clarity, and competitive gap audits anchoring design in real tasks.',
        bestFor: 'New products and major redesigns',
      },
      {
        title: 'Information Architecture & User Flows',
        description:
          'Sitemaps, multi-role navigation trees, onboarding sequences, and critical task flows removing dead ends.',
        bestFor: 'Complex B2B SaaS and web portals',
      },
      {
        title: 'Wireframing & Interactive Prototypes',
        description:
          'Low-to-mid fidelity layouts and clickable Figma prototypes validating hierarchy and ergonomics before visual polish.',
        bestFor: 'Testing concepts with stakeholders early',
      },
      {
        title: 'Design Systems & Component Libraries',
        description:
          'Tokenized color, typography, spacing, and reusable Figma component kits mapped 1:1 to CSS/React variables.',
        bestFor: 'Growing products needing visual consistency',
      },
      {
        title: 'Data Dashboard & SaaS Interface Design',
        description:
          'Clear KPI hierarchy, scannable tables, progressive filters, and calm layouts that turn dense metrics into action.',
        bestFor: 'BI tools, admin panels, and SaaS apps',
      },
      {
        title: 'WCAG 2.2 AA Accessibility Audits',
        description:
          'Contrast reviews, non-obscured focus rings, target-size spacing, accessible auth checks, and edge-state completeness.',
        bestFor: 'Reducing legal/UX barriers across audiences',
      },
    ],
    techWithAdvantages: [
      {
        name: 'Figma Variables & Auto Layout',
        category: 'Design Tooling',
        advantage:
          'Creates responsive components and semantic light/dark tokens that mirror real CSS flexbox, grid, and custom properties.',
      },
      {
        name: 'Semantic Design Tokens',
        category: 'Consistency',
        advantage:
          'Updates brand accents, surfaces, or future themes cleanly across screens without hunting down hardcoded hex values.',
      },
      {
        name: 'WCAG 2.2 AA Standards',
        category: 'Accessibility',
        advantage:
          'Bakes focus visibility, 24×24px minimum / 44×44px target guidelines, and readable contrast directly into every component.',
      },
      {
        name: 'Interactive Clickable Prototypes',
        category: 'Validation',
        advantage:
          'Catches confusing steps and missing edge states while changes take minutes in design instead of days in code.',
      },
      {
        name: 'Playwright & axe-core Parity',
        category: 'Design-to-Code QA',
        advantage:
          'Verifies the built interface matches approved spacing, states, contrast, and keyboard behavior across 360–1440px.',
      },
    ],
    initialRequirements: [
      'Core business goals, target user roles (e.g., admin, staff, buyer), and top 3 tasks users perform most often',
      'Existing product screens, analytics drop-offs, support complaints, or legacy brand assets/logos',
      'Technical platform constraints (web marketing, SaaS dashboard, iOS/Android native patterns, or existing component library)',
      'Any accessibility compliance mandates (WCAG 2.2 AA, keyboard-heavy power users, multi-language expansion)',
      'Key stakeholders responsible for reviewing wireframes and signing off on final design handoff',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'JTBD synthesis, UX heuristic audit & persona notes' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'IA sitemap, task flows & low/mid-fi wireframes' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Hi-fi screens, design tokens & Figma component kit' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'Clickable prototype reviews & decision changelog' },
      { stage: '05', title: 'Quality Assurance', deliverable: 'WCAG 2.2 AA contrast, focus & edge-state checklist' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Annotated dev handoff specs (360–1440px) & assets' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Design QA during engineering & minor state tuning' },
      { stage: '08', title: 'Project Review', deliverable: 'Live usability review & design-system backlog' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Designing only the "happy path" while skipping empty, loading, error, and long-text overflow states',
        bestPractice:
          'Require complete state matrices on every core component (default, hover, focus-visible, disabled, loading, empty, error).',
      },
      {
        challenge: 'Treating accessibility as an audit patch at the end of engineering',
        bestPractice:
          'Build WCAG 2.2 AA contrast, visible non-obscured focus rings, single-pointer drag alternatives, and target sizing into the design system day one.',
      },
      {
        challenge: 'Over-complicated onboarding burying the product’s first useful moment',
        bestPractice:
          'Strip non-essential setup fields early, show clear progress feedback, and guide users straight to one meaningful task.',
      },
      {
        challenge: 'Bespoke one-off layouts per screen bloating codebases and confusing returning users',
        bestPractice:
          'Standardize on reusable component patterns and semantic tokens agreed early with engineering.',
      },
    ],
    extraFaqs: [
      {
        question: 'Can you design UI/UX standalone if our own engineers are building the code?',
        answer:
          'Yes. We deliver organized Figma files, semantic tokens, responsive breakpoint specs, full interactive state matrices, and accessible handoff annotations your developers can implement cleanly.',
      },
      {
        question: 'Do automated accessibility scanners replace manual UX review?',
        answer:
          'No. Automated tools catch roughly 30–50% of issues. Logical tab order, obscured sticky-header focus indicators, meaningful alt text, and plain-language error recovery always require human verification.',
      },
      {
        question: 'Why does WCAG 2.2 specifically matter for SaaS products?',
        answer:
          'WCAG 2.2 introduces criteria directly affecting modern apps — including minimum target sizes (24×24px), non-obscured keyboard focus, alternatives to drag-and-drop gestures, and accessible authentication that never blocks password managers.',
      },
    ],
  },

  'mobile-app-development': {
    subServicesTitle: 'Types of mobile applications we build',
    subServicesIntro:
      'We design mobile experiences around real on-the-go tasks, intermittent connectivity, and smooth App Store / Play Store compliance.',
    subServices: [
      {
        title: 'Cross-Platform Apps (React Native / Flutter)',
        description:
          'Shared iOS and Android codebases delivering native-grade responsiveness with streamlined long-term maintenance.',
        bestFor: 'Startups and multi-platform business products',
      },
      {
        title: 'Customer Companion & Loyalty Apps',
        description:
          'Mobile booking, order tracking, notifications, and account workflows extending an existing web platform.',
        bestFor: 'E-commerce, education, health, and service brands',
      },
      {
        title: 'Offline-First Field Operations Apps',
        description:
          'Local SQLite persistence, transactional outbox queues, and background sync built for unreliable field networks.',
        bestFor: 'Logistics, inspection, and site teams',
      },
      {
        title: 'SaaS Companion Mobile Apps',
        description:
          'Focused approvals, alerts, and quick capture flows sharing your primary backend API instead of cloning desktop clutter.',
        bestFor: 'B2B SaaS extending to mobile users',
      },
      {
        title: 'App Modernization & Stability Audits',
        description:
          'Upgrading legacy plugins, resolving New Architecture/Impeller compatibility, memory leaks, and flaky auth flows.',
        bestFor: 'Existing apps suffering crashes or rejections',
      },
    ],
    techWithAdvantages: [
      {
        name: 'React Native (New Architecture)',
        category: 'Cross-Platform',
        advantage:
          'Direct native UI via Fabric/TurboModules/JSI and Hermes — ideal for teams sharing TypeScript logic with React web apps.',
      },
      {
        name: 'Flutter (Impeller Engine)',
        category: 'Cross-Platform',
        advantage:
          'Compiles Dart to ARM machine code with pixel-consistent custom UI across fragmented Android and iOS screen sizes.',
      },
      {
        name: 'SQLite / Drift / MMKV',
        category: 'Local Storage',
        advantage:
          'Reliable offline persistence and instant cold-start reads without fragile unstructured key-value bloat.',
      },
      {
        name: 'REST API + Pre-Signed Uploads',
        category: 'Sync & Media',
        advantage:
          'Keeps JSON state sync lean while uploading camera photos/videos directly to cloud storage in the background.',
      },
      {
        name: 'Automated CI & Store Tooling',
        category: 'Release Engineering',
        advantage:
          'Consistent signing, up-to-date target SDKs, and privacy manifest hygiene reducing avoidable review rejections.',
      },
    ],
    initialRequirements: [
      'Core mobile-only workflows (what users must do on a phone vs desktop web)',
      'Target platforms (iOS, Android, or both) and lowest Android hardware tier expected in the field',
      'Offline requirements (read-only cache vs full offline form creation and photo uploads)',
      'Existing backend APIs, auth provider, push notification needs, and payment/subscription rules',
      'Apple Developer & Google Play account ownership plus any privacy/account-deletion obligations',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'MVP mobile scope, offline profile & OS matrix' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'Framework choice, sync strategy & mobile UX flows' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Cross-platform app, secure APIs & local storage' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'TestFlight / internal APK previews per milestone' },
      { stage: '05', title: 'Quality Assurance', deliverable: 'Low-RAM Android tests, offline/retry & UX QA' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Privacy manifests, store metadata & live release' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Crash triage, SDK bumps & store compliance updates' },
      { stage: '08', title: 'Project Review', deliverable: 'Device telemetry review & v2 feature prioritization' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Cramming desktop dashboards into mobile screens, creating cluttered, frustrating UX',
        bestPractice:
          'Focus mobile scope on high-frequency field, alert, and approval workflows sharing one clean backend API.',
      },
      {
        challenge: 'Silent data loss or overwrites when users edit offline with naive "Last-Write-Wins" sync',
        bestPractice:
          'Use a SQLite transactional outbox with client mutation UUIDs, explicit field-level conflict rules, and separate binary media uploads.',
      },
      {
        challenge: 'Testing solely on flagship phones while crashing on 4GB RAM mid-range Android hardware',
        bestPractice:
          'Profile memory, list virtualization, and cold-start timing on constrained Android devices before release.',
      },
      {
        challenge: 'App Store rejections over missing privacy manifests, account deletion, or demo login credentials',
        bestPractice:
          'Ship `PrivacyInfo.xcprivacy`, nutrition labels, in-app account deletion, target SDK parity, and sandbox reviewer accounts.',
      },
    ],
    extraFaqs: [
      {
        question: 'React Native or Flutter — how do you pick?',
        answer:
          'We recommend React Native when sharing TypeScript/business logic with an existing React web team or favoring native OS controls. We recommend Flutter when custom, animation-rich, pixel-identical branding across every Android/iOS device is the priority.',
      },
      {
        question: 'Can we push hotfixes over-the-air without app store review?',
        answer:
          'For minor JS/asset fixes in compatible stacks, yes. However, native SDK or permission changes must always go through full App Store / Play Store builds to avoid automated compliance rejection.',
      },
    ],
  },

  'custom-software-saas': {
    subServicesTitle: 'Types of Custom Software & SaaS systems',
    subServicesIntro:
      'We architect bespoke platforms built around how your business actually operates — maintainable today and ready to scale responsibly.',
    subServices: [
      {
        title: 'Multi-Tenant B2B SaaS Platforms',
        description:
          'Subscription products featuring tenant isolation, RBAC permissions, billing webhooks, audit trails, and clean onboarding.',
        bestFor: 'Founders launching or re-platforming SaaS',
      },
      {
        title: 'Internal Operations & Workflow Portals',
        description:
          'Custom admin dashboards, approval workflows, and reporting portals replacing brittle interconnected spreadsheets.',
        bestFor: 'Operations-heavy growing businesses',
      },
      {
        title: 'Customer & Vendor B2B Portals',
        description:
          'Self-service hubs for orders, invoices, tickets, documents, and account preferences secured by role-based access.',
        bestFor: 'Reducing manual support & email back-and-forth',
      },
      {
        title: 'API, Webhook & ERP/CRM Integrations',
        description:
          'Idempotent bridges syncing Stripe, Razorpay, Shopify, CRMs, accounting software, and internal data warehouses.',
        bestFor: 'Connecting fragmented software tools',
      },
      {
        title: 'Incremental Legacy Modernization',
        description:
          'Wrapping fragile legacy modules with automated regression tests and strangler-fig boundaries instead of risky big-bang rewrites.',
        bestFor: 'Teams stuck on aging business-critical apps',
      },
      {
        title: 'Automation & Background Job Systems',
        description:
          'Async queues handling imports, PDFs, notifications, and AI enrichment reliably without blocking user screens.',
        bestFor: 'Heavy or bursty operational workloads',
      },
    ],
    techWithAdvantages: [
      {
        name: 'Modular Monolith Architecture',
        category: 'System Design',
        advantage:
          'Keeps domain boundaries strict without early microservice network lag, distributed debugging, or deployment bloat.',
      },
      {
        name: 'TypeScript + Node.js / Next.js',
        category: 'Full-Stack Core',
        advantage:
          'End-to-end typed contracts from database through API to UI, catching shape mismatches before runtime.',
      },
      {
        name: 'PostgreSQL with RLS',
        category: 'Data & Tenancy',
        advantage:
          'ACID transactional safety plus database-level Row-Level Security protecting against accidental cross-tenant data leaks.',
      },
      {
        name: 'Background Queues & Workers',
        category: 'Reliability',
        advantage:
          'Moves slow tasks (emails, bulk imports, PDFs, AI calls) off request threads with retries and idempotency keys.',
      },
      {
        name: 'IaC, CI/CD & Playwright',
        category: 'Delivery Quality',
        advantage:
          'Repeatable environments and automated end-to-end tests keeping incremental releases safe for live customers.',
      },
    ],
    initialRequirements: [
      'Current workflows, spreadsheets, or legacy apps being replaced — plus every user role and permission level',
      'Key third-party integrations (payments, auth/SSO, CRM, ERP, email, webhooks) and ownership of accounts',
      'Data isolation/tenancy model (single internal org vs multi-tenant external customer accounts)',
      'Security, backup, audit-log, and data-residency expectations',
      'MVP scope vs Phase 2 nice-to-haves so v1 ships cleanly without bloated unused features',
    ],
    phaseDeliverables: [
      { stage: '01', title: 'Discovery & Analysis', deliverable: 'Workflow map, RBAC matrix & v1 boundary brief' },
      { stage: '02', title: 'Architecture & Design', deliverable: 'Domain schema, RLS isolation, API & UI specs' },
      { stage: '03', title: 'Build & Integration', deliverable: 'Vertical slices, auth, webhooks & async workers' },
      { stage: '04', title: 'Continuous Collaboration', deliverable: 'Staging environment demos & decision logs' },
      { stage: '05', title: 'Quality Assurance', deliverable: 'Unit, tenancy, webhook idempotency & E2E suites' },
      { stage: '06', title: 'Deployment & Delivery', deliverable: 'Production IaC, secrets, backups & runbook pack' },
      { stage: '07', title: 'Post-Launch Support', deliverable: 'Error alerting, dependency hygiene & tuning' },
      { stage: '08', title: 'Project Review', deliverable: 'Performance/scaling review & roadmap milestones' },
    ],
    challengesAndBestPractices: [
      {
        challenge: 'Premature microservices turning an early SaaS product into a fragile "distributed monolith"',
        bestPractice:
          'Start with a strictly bounded modular monolith; extract independent services only when genuine scale or team ownership warrants it.',
      },
      {
        challenge: 'Relying solely on `WHERE tenant_id = ?` in application queries, risking cross-tenant leaks',
        bestPractice:
          'Enforce tenant isolation inside the database (PostgreSQL Row-Level Security or isolated schemas) backed by automated tenancy tests.',
      },
      {
        challenge: 'Duplicate charges or corrupted states from retried third-party webhooks',
        bestPractice:
          'Verify webhook signatures, persist event IDs for idempotent processing, and handle bursts through retryable background queues.',
      },
      {
        challenge: 'Risky big-bang rewrites halting feature delivery on aging software',
        bestPractice:
          'Add regression tests around core flows first and replace modules incrementally behind clean API boundaries.',
      },
    ],
    extraFaqs: [
      {
        question: 'When does a SaaS app actually outgrow a modular monolith?',
        answer:
          'Only when independent teams need separate deploy cadences or a specific heavy workload (like video transcoding or ML inference) demands isolated scaling. Until then, modular monoliths stay far simpler and more reliable.',
      },
      {
        question: 'How do you handle multi-tenant security and access control?',
        answer:
          'Every permission check runs strictly server-side — never trusted from client UI state — paired with database-level tenant boundaries (such as PostgreSQL RLS) and automated negative tests verifying cross-tenant denial.',
      },
    ],
  },
};
