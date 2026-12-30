export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceRecord {
  slug: string;
  group: 'Data & Intelligence' | 'AI Applications' | 'Digital Products';
  title: string;
  eyebrow: string;
  heroTagline: string;
  heroLine: string;
  h1: string;
  intro: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  /** Flagged if asset is temporary preview art requiring replacement before production */
  needsAssetReplacement?: boolean;
  capabilities: string[];
  approach: { step: string; title: string; description: string }[];
  whoThisIsFor: string[];
  relatedWorkSlugs: string[];
  faqs: ServiceFaq[];
  relatedServiceSlugs: string[];
  seoTitle: string;
  seoDescription: string;
}

export interface HomepageServiceGroup {
  groupLabel: 'DATA & INTELLIGENCE' | 'AI APPLICATIONS' | 'DIGITAL PRODUCTS';
  emphasized?: boolean;
  cards: {
    title: string;
    description: string;
    ctaLabel: string;
    href: string;
    secondaryLinks?: { label: string; href: string }[];
    icon: 'database' | 'bar-chart' | 'sparkles' | 'cpu' | 'globe' | 'layers';
    image: string;
    imageAlt: string;
    imageFit?: 'contain' | 'cover';
    needsAssetReplacement?: boolean;
  }[];
}

export const homepageServiceGroups: HomepageServiceGroup[] = [
  {
    groupLabel: 'DATA & INTELLIGENCE',
    emphasized: true,
    cards: [
      {
        title: 'Data Engineering',
        description:
          'Build reliable pipelines and platforms that make business data accessible, trusted and ready for analytics and AI.',
        ctaLabel: 'Explore Data Engineering',
        href: '/services/data-engineering',
        icon: 'database',
        image: '/images/editorial/service-data-eng-u.webp',
        imageAlt: 'Server racks and structured data pipeline infrastructure visual',
        imageFit: 'cover',
      },
      {
        title: 'Data Analytics & BI',
        description:
          'Turn business data into clear dashboards, meaningful KPIs and actionable insights.',
        ctaLabel: 'Explore Data Analytics',
        href: '/services/data-analytics-bi',
        icon: 'bar-chart',
        image: '/images/editorial/service-analytics-u.webp',
        imageAlt: 'Illustrative analytics dashboard displaying sample traffic and performance charts',
        imageFit: 'cover',
      },
    ],
  },
  {
    groupLabel: 'AI APPLICATIONS',
    cards: [
      {
        title: 'Generative AI',
        description:
          'Create useful assistants, knowledge tools and LLM-powered workflows grounded in business information.',
        ctaLabel: 'Explore Generative AI',
        href: '/services/generative-ai',
        icon: 'sparkles',
        image: '/images/editorial/service-genai-u.webp',
        imageAlt: 'Close-up of modern generative AI assistant applications on a smartphone screen (illustrative reference)',
        imageFit: 'cover',
      },
      {
        title: 'AI & Machine Learning',
        description:
          'Apply predictive models and machine learning to suitable business problems and measurable outcomes.',
        ctaLabel: 'Explore AI & ML',
        href: '/services/ai-machine-learning',
        icon: 'cpu',
        image: '/images/editorial/service-ai-ml-u.webp',
        imageAlt: 'Blue-lit data corridor illustrating artificial intelligence and machine learning systems',
        imageFit: 'cover',
      },
    ],
  },
  {
    groupLabel: 'DIGITAL PRODUCTS',
    cards: [
      {
        title: 'Website & Mobile Development',
        description:
          'Build responsive websites, thoughtful UI/UX systems and customer-focused apps that connect people with your business.',
        ctaLabel: 'Explore Digital Products',
        href: '/services/website-development',
        secondaryLinks: [
          { label: 'UI/UX Design', href: '/services/ui-ux-design' },
          { label: 'Mobile Apps', href: '/services/mobile-app-development' },
        ],
        icon: 'globe',
        image: '/images/editorial/service-web-mobile-u.webp',
        imageAlt: 'Developer workspace showing responsive website code across desktop, tablet, and smartphone screens',
        imageFit: 'cover',
      },
      {
        title: 'Custom Software & SaaS',
        description:
          'Develop business platforms, SaaS products and integrations shaped around your workflows.',
        ctaLabel: 'Explore Custom Software',
        href: '/services/custom-software-saas',
        icon: 'layers',
        image: '/images/editorial/service-custom-saas-u.webp',
        imageAlt: 'Person interacting with a laptop illustrating custom SaaS software and workflow modules',
        imageFit: 'cover',
      },
    ],
  },
];

export const serviceDetails: ServiceRecord[] = [
  {
    slug: 'data-engineering',
    group: 'Data & Intelligence',
    title: 'Data Engineering',
    eyebrow: 'DATA & INTELLIGENCE',
    heroTagline: 'Reliable Data Foundations',
    heroLine: 'Pipelines and warehouses built for trusted analytics and AI.',
    h1: 'Make Your Business Data Reliable, Connected and Ready to Use',
    intro:
      'We design ingestion workflows, ETL/ELT pipelines, orchestration, data quality checks, and structured warehouses or lakehouses so teams trust the data powering BI and AI.',
    ctaLabel: 'Discuss Your Data Platform',
    image: '/images/editorial/service-data-eng-u.webp',
    imageAlt: 'Server racks and structured data pipeline infrastructure visual',
    capabilities: [
      'Data ingestion from operational databases, CRMs, ERPs, and third-party APIs',
      'Batch and incremental ETL / ELT pipelines with clear transformation layers',
      'Workflow orchestration, retries, alerting, and schema validation',
      'Cloud data warehouse and lakehouse modelling (PostgreSQL, BigQuery, Snowflake)',
      'Data quality checks, lineage documentation, and role-based access governance',
    ],
    approach: [
      { step: '01', title: 'Audit Sources', description: 'Map existing databases, SaaS tools, refresh needs, and pain points.' },
      { step: '02', title: 'Model Architecture', description: 'Define raw, staged, and analytics-ready layers with clear ownership.' },
      { step: '03', title: 'Build & Test Pipelines', description: 'Implement automated transformations, tests, and failure alerts.' },
      { step: '04', title: 'Enable & Hand Over', description: 'Document schemas, SLAs, and runbooks for analytics and AI teams.' },
    ],
    whoThisIsFor: [
      'Teams pulling weekly reports manually across disconnected spreadsheets and apps',
      'Product companies preparing reliable data foundations before launching AI workflows',
      'Leaders seeing conflicting numbers across sales, finance, and operations',
    ],
    relatedWorkSlugs: ['executive-kpi-knowledge-copilot', 'medallion-lakehouse-blueprint'],
    faqs: [
      { question: 'Can you work with our existing database or cloud account?', answer: 'Yes. We assess your current setup during discovery and build inside your approved cloud boundaries using least-privilege access.' },
      { question: 'Do we need a full data lakehouse from day one?', answer: 'Not always. We recommend right-sized architecture—often a clean relational warehouse and tested ELT pipelines solve immediate reporting needs.' },
      { question: 'How do you prevent silent pipeline failures?', answer: 'We include schema checks, row-count/freshness tests, structured error logging, and alerting tied to agreed operational thresholds.' },
      { question: 'Will our team be able to maintain the pipelines?', answer: 'Yes. Every engagement includes clear code structure, version control, environment documentation, and architecture handover notes.' },
    ],
    relatedServiceSlugs: ['data-analytics-bi', 'generative-ai', 'custom-software-saas'],
    seoTitle: 'Data Engineering Services | APVR Infotech',
    seoDescription:
      'Build reliable ETL/ELT pipelines, orchestration, data quality checks, and cloud data warehouses ready for analytics and AI with APVR Infotech.',
  },
  {
    slug: 'data-analytics-bi',
    group: 'Data & Intelligence',
    title: 'Data Analytics & BI',
    eyebrow: 'DATA & INTELLIGENCE',
    heroTagline: 'Clear Insights, Better Decisions',
    heroLine: 'Clean KPI layers and dashboards built for action.',
    h1: 'See What Matters. Make Better Business Decisions',
    intro:
      'We transform raw operational records into clean SQL metric layers, executive KPI dashboards, and practical reporting built around decisions your teams actually make.',
    ctaLabel: 'Discuss Your Analytics Needs',
    image: '/images/editorial/service-analytics-u.webp',
    imageAlt: 'Illustrative analytics dashboard displaying sample traffic and performance charts',
    capabilities: [
      'KPI definition workshops aligned to revenue, retention, and operations',
      'SQL analytics and reusable semantic data modelling',
      'Executive and departmental dashboards (Power BI, Looker Studio, Metabase)',
      'Product and funnel telemetry integration (including GA4 event models)',
      'Automated recurring reporting replacing manual spreadsheet assembly',
    ],
    approach: [
      { step: '01', title: 'Clarify Decisions', description: 'Align stakeholders on the exact questions each dashboard must answer.' },
      { step: '02', title: 'Standardize Metrics', description: 'Document single-source SQL definitions to eliminate conflicting KPIs.' },
      { step: '03', title: 'Design Visuals', description: 'Build clear, scannable views with drill-downs rather than cluttered charts.' },
      { step: '04', title: 'Validate & Adopt', description: 'Reconcile numbers against source systems and train key users.' },
    ],
    whoThisIsFor: [
      'Founders and leadership teams needing trustworthy weekly performance visibility',
      'Operations leaders spending hours combining CSV exports every month',
      'SaaS and e-commerce teams tracking funnel conversion and cohort trends',
    ],
    relatedWorkSlugs: ['executive-kpi-knowledge-copilot', 'semantic-bi-metric-layer'],
    faqs: [
      { question: 'Which BI tools do you support?', answer: 'We work with Power BI, Looker Studio, Metabase, and custom web dashboards backed by clean SQL views depending on your stack.' },
      { question: 'Can you clean up messy existing dashboards?', answer: 'Yes. We start by auditing underlying queries and KPI definitions, consolidating duplicate views before redesigning layouts.' },
      { question: 'Do you guarantee business ROI from dashboards?', answer: 'No. Dashboards give accurate visibility for better decisions; actual commercial outcomes depend on how teams act on those insights.' },
      { question: 'What if our underlying data is still fragmented?', answer: 'We pair BI discovery with lightweight data engineering so dashboards sit on dependable pipelines rather than fragile exports.' },
    ],
    relatedServiceSlugs: ['data-engineering', 'ai-machine-learning', 'generative-ai'],
    seoTitle: 'Data Analytics & BI Services | APVR Infotech',
    seoDescription:
      'Turn business data into clear KPI dashboards, clean SQL modelling, and trustworthy executive reporting with APVR Infotech.',
  },
  {
    slug: 'generative-ai',
    group: 'AI Applications',
    title: 'Generative AI',
    eyebrow: 'AI APPLICATIONS',
    heroTagline: 'Practical, Grounded Generative AI',
    heroLine: 'LLM assistants and workflows anchored in your business data.',
    h1: 'Put Generative AI to Work on Real Business Problems',
    intro:
      'We design bounded, grounded LLM workflows—knowledge search, document intelligence, and internal copilots—complete with citations, permission boundaries, and evaluation checks.',
    ctaLabel: 'Explore a GenAI Use Case',
    image: '/images/editorial/service-genai-u.webp',
    imageAlt: 'Close-up of modern generative AI assistant applications on a smartphone screen (illustrative reference)',
    capabilities: [
      'Retrieval-Augmented Generation (RAG) assistants grounded in internal docs',
      'Permission-aware enterprise knowledge search with source citations',
      'Document extraction, summarization, and structured JSON workflows',
      'Internal team copilots integrated cleanly with existing apps and APIs',
      'Prompt evaluation sets, human-in-the-loop review, and guardrail checks',
    ],
    approach: [
      { step: '01', title: 'Scope Bounded Use Case', description: 'Confirm data readiness, access rules, risk limits, and success criteria.' },
      { step: '02', title: 'Ground & Retrieve', description: 'Structure document chunking, metadata filters, and citation traceability.' },
      { step: '03', title: 'Evaluate & Guardrail', description: 'Test against realistic queries to measure accuracy and refusal behavior.' },
      { step: '04', title: 'Integrate & Monitor', description: 'Deploy inside your workflow with feedback capture and human review.' },
    ],
    whoThisIsFor: [
      'Teams losing time searching across policies, SOPs, tickets, and scattered PDFs',
      'Product owners wanting grounded AI features without unverified chatbot hype',
      'Operations groups automating repeatable drafting, tagging, or document triage',
    ],
    relatedWorkSlugs: ['executive-kpi-knowledge-copilot'],
    faqs: [
      { question: 'How do you reduce hallucinations?', answer: 'We ground responses with retrieval (RAG), require inline source citations, apply strict system constraints, and test outputs against curated evaluation sets.' },
      { question: 'Does our internal data remain private?', answer: 'Yes. Architecture uses explicit API boundaries, zero unnecessary retention settings where supported by the model provider, and project-specific access controls.' },
      { question: 'Do we need to train our own model?', answer: 'Rarely. Most business workflows perform better and stay easier to maintain using strong foundation models with clean retrieval and structured outputs.' },
      { question: 'Can AI integrate into our existing product?', answer: 'Yes, feasibility depends on your current API architecture, authentication model, latency budget, and data quality.' },
    ],
    relatedServiceSlugs: ['data-engineering', 'ai-machine-learning', 'custom-software-saas'],
    seoTitle: 'Generative AI & RAG Applications | APVR Infotech',
    seoDescription:
      'Build grounded Generative AI assistants, RAG knowledge search, document intelligence, and workflow copilots with safeguards and evaluation.',
  },
  {
    slug: 'ai-machine-learning',
    group: 'AI Applications',
    title: 'AI & Machine Learning',
    eyebrow: 'AI APPLICATIONS',
    heroTagline: 'Data-Backed Predictive Systems',
    heroLine: 'Forecasting and scoring models guided by disciplined evaluation.',
    h1: 'Turn Historical Data into Useful Predictions',
    intro:
      'Where historical data quality and business value align, we apply practical machine learning—forecasting, classification, and scoring—with disciplined baseline evaluation.',
    ctaLabel: 'Assess ML Feasibility',
    image: '/images/editorial/service-ai-ml-u.webp',
    imageAlt: 'Blue-lit data corridor illustrating artificial intelligence and machine learning systems',
    capabilities: [
      'Feasibility assessment of historical data coverage and label quality',
      'Demand/trend forecasting, classification, and lead/risk scoring models',
      'Simple, interpretable baseline models before complex architectures',
      'Offline validation, error analysis, and business threshold tuning',
      'API model serving, drift monitoring, and reproducible retraining pipelines',
    ],
    approach: [
      { step: '01', title: 'Evaluate Data Fit', description: 'Verify whether historical volume and quality justify predictive modelling.' },
      { step: '02', title: 'Establish Baseline', description: 'Compare simple heuristic and statistical baselines against business KPIs.' },
      { step: '03', title: 'Train & Validate', description: 'Build repeatable feature pipelines and inspect real failure segments.' },
      { step: '04', title: 'Deploy & Monitor', description: 'Serve via versioned APIs with monitoring for data drift and decay.' },
    ],
    whoThisIsFor: [
      'Businesses with clean historical records seeking practical forecasting or prioritization',
      'Product teams evaluating whether ML beats deterministic rules for a specific workflow',
      'Organizations needing structured evaluation before promoting models to production',
    ],
    relatedWorkSlugs: ['executive-kpi-knowledge-copilot', 'churn-forecasting-ml-pipeline'],
    faqs: [
      { question: 'How do we know if we have enough data for ML?', answer: 'We run a focused data audit first. If records are sparse or inconsistent, we recommend data collection or rule-based automation before ML.' },
      { question: 'Do you promise a fixed accuracy percentage?', answer: 'No. Honest model performance can only be measured after inspecting your actual historical data and testing against held-out samples.' },
      { question: 'Can simple rules replace ML sometimes?', answer: 'Often yes—and we will tell you honestly during discovery if deterministic logic is more reliable and maintainable than a model.' },
      { question: 'What happens after deployment?', answer: 'We configure basic performance checks, input validation, and retraining guidance according to your agreed engagement scope.' },
    ],
    relatedServiceSlugs: ['data-engineering', 'data-analytics-bi', 'generative-ai'],
    seoTitle: 'AI & Machine Learning Services | APVR Infotech',
    seoDescription:
      'Apply forecasting, classification, and predictive modelling to suitable business problems with disciplined evaluation and monitoring.',
  },
  {
    slug: 'website-development',
    group: 'Digital Products',
    title: 'Website Design & Development',
    eyebrow: 'DIGITAL PRODUCTS',
    heroTagline: 'Websites Built for Trust',
    heroLine: 'Responsive, accessible web experiences designed for qualified enquiries.',
    h1: 'Your Website Should Build Trust and Move Customers Forward',
    intro:
      'We build responsive, accessible, search-ready corporate websites, landing pages, and e-commerce storefronts engineered for clarity, speed, and qualified enquiries.',
    ctaLabel: 'Discuss Your Website',
    image: '/images/editorial/service-web-mobile-u.webp',
    imageAlt: 'Developer workspace showing responsive website code across desktop, tablet, and smartphone screens',
    capabilities: [
      'Corporate websites and B2B marketing platforms (Astro, React, Next.js)',
      'E-commerce storefronts and conversion-focused landing experiences',
      'Website redesigns with clean design systems and responsive precision',
      'Technical SEO, semantic HTML, structured data, and Core Web Vitals tuning',
      'Enquiry forms, CMS/headless integrations, and consent-safe analytics',
    ],
    approach: [
      { step: '01', title: 'Clarify Positioning', description: 'Align sitemap, messaging hierarchy, and key visitor journeys.' },
      { step: '02', title: 'Design System', description: 'Establish typography, color contrast, and responsive layouts across widths.' },
      { step: '03', title: 'Engineer & Test', description: 'Build static-first, accessible pages verified with Playwright and axe-core.' },
      { step: '04', title: 'Launch & Measure', description: 'Verify HTTPS, metadata, sitemaps, forms, and live performance metrics.' },
    ],
    whoThisIsFor: [
      'Founders replacing outdated template sites with credible brand positioning',
      'Growing companies struggling with slow mobile speeds or unclear enquiry flows',
      'Marketing teams needing maintainable, SEO-friendly page templates',
    ],
    relatedWorkSlugs: ['oxford-school', 'max-healthcare', 'saas-design-system-kit'],
    faqs: [
      { question: 'Will my website work cleanly on phones and tablets?', answer: 'Yes. Every layout is tested across 360px, 390px, 430px, 768px, 1024px, 1280px, and 1440px viewports with zero horizontal overflow.' },
      { question: 'Can you integrate contact forms with spam protection?', answer: 'Yes. We build shared client/server Zod validation, Cloudflare Turnstile checks, rate limiting, and server-side email delivery.' },
      { question: 'Do you support SEO and structured data?', answer: 'Yes. Semantic headings, unique titles/descriptions, canonicals, sitemaps, robots rules, and accurate JSON-LD are standard.' },
      { question: 'Can we update content later without breaking layouts?', answer: 'Yes. Structured typed data/content collections separate business copy cleanly from layout components.' },
    ],
    relatedServiceSlugs: ['ui-ux-design', 'mobile-app-development', 'custom-software-saas'],
    seoTitle: 'Website Design & Development | APVR Infotech',
    seoDescription:
      'Responsive, accessible, high-performance corporate websites, landing pages, and e-commerce builds engineered for trust and enquiries.',
  },
  {
    slug: 'mobile-app-development',
    group: 'Digital Products',
    title: 'Mobile App Development',
    eyebrow: 'DIGITAL PRODUCTS',
    heroTagline: 'Connected Mobile Experiences',
    heroLine: 'Reliable Android, iOS, and cross-platform apps users enjoy.',
    h1: 'Mobile Apps That Keep Customers Connected',
    intro:
      'We design and engineer reliable Android, iOS, and cross-platform mobile applications with thoughtful onboarding, crisp UX, and dependable API integrations.',
    ctaLabel: 'Discuss Your Mobile App',
    image: '/images/editorial/service-web-mobile-u.webp',
    imageAlt: 'Developer workspace showing responsive website code across desktop, tablet, and smartphone screens',
    capabilities: [
      'Cross-platform Android and iOS apps (React Native / Flutter where appropriate)',
      'Intuitive onboarding, navigation, account management, and workflow UX',
      'REST API, payment gateway, authentication, and push notification integration',
      'Offline-tolerant state handling and clear error recovery',
      'Release readiness, automated testing, and post-launch iteration support',
    ],
    approach: [
      { step: '01', title: 'Define Core Flows', description: 'Focus MVP scope on the essential tasks users perform most often.' },
      { step: '02', title: 'Design App UX', description: 'Craft thumb-friendly controls, accessible contrast, and clear feedback states.' },
      { step: '03', title: 'Build & Integrate', description: 'Connect front-end screens to tested backend APIs, auth, and payments.' },
      { step: '04', title: 'Test & Release', description: 'Validate across device sizes, network states, and store submission checklists.' },
    ],
    whoThisIsFor: [
      'Businesses extending an existing web platform into mobile customer engagement',
      'Startups launching a focused v1 product with room to scale',
      'Operations teams equipping field staff with dependable mobile workflows',
    ],
    relatedWorkSlugs: ['oxford-school', 'max-healthcare', 'offline-field-ops-mobile'],
    faqs: [
      { question: 'Should we build native or cross-platform?', answer: 'For most business products, React Native or Flutter offers strong shared velocity across iOS and Android; we advise based on device-API needs.' },
      { question: 'Do you handle backend APIs as well?', answer: 'Yes. We design and integrate secure backend services, authentication, and webhooks alongside the mobile UI.' },
      { question: 'Can you improve an existing mobile app?', answer: 'Yes, after auditing the codebase, dependencies, crash logs, and user flows to agree on safe incremental milestones.' },
      { question: 'Will the app handle flaky mobile networks?', answer: 'We design explicit loading, timeout, retry, and empty states so users never encounter silent failures.' },
    ],
    relatedServiceSlugs: ['ui-ux-design', 'website-development', 'custom-software-saas'],
    seoTitle: 'Mobile App Development Services | APVR Infotech',
    seoDescription:
      'Android, iOS, and cross-platform mobile applications engineered for smooth UX, reliable APIs, and lasting customer engagement.',
  },
  {
    slug: 'custom-software-saas',
    group: 'Digital Products',
    title: 'Custom Software & SaaS',
    eyebrow: 'DIGITAL PRODUCTS',
    heroTagline: 'Software Built Around You',
    heroLine: 'Custom web platforms, SaaS products, and clean integrations.',
    h1: 'Software Built Around the Way Your Business Works',
    intro:
      'We build custom web applications, multi-tenant SaaS products, internal portals, and API integrations engineered for maintainability, security, and clear workflows.',
    ctaLabel: 'Discuss Your Software Build',
    image: '/images/editorial/service-custom-saas-u.webp',
    imageAlt: 'Person interacting with a laptop illustrating custom SaaS software and workflow modules',
    capabilities: [
      'Custom web applications, customer portals, and internal operations tools',
      'Multi-tenant SaaS MVP architecture, billing, and role-based access control',
      'API development, webhooks, ERP/CRM sync, and payment gateway integrations',
      'Incremental modernization of brittle legacy systems without halting operations',
      'Automated testing, CI/CD pipelines, and handover-ready documentation',
    ],
    approach: [
      { step: '01', title: 'Map Workflows', description: 'Capture roles, permissions, edge cases, and integration dependencies.' },
      { step: '02', title: 'Design Architecture', description: 'Specify clean data models, API boundaries, and security controls.' },
      { step: '03', title: 'Build Incrementally', description: 'Ship testable vertical slices with regular reviews and documented decisions.' },
      { step: '04', title: 'Launch & Evolve', description: 'Monitor production reliability and plan sustainable follow-on milestones.' },
    ],
    whoThisIsFor: [
      'Businesses outgrowing fragile spreadsheets or rigid off-the-shelf tools',
      'Founders taking a SaaS concept from validation into a maintainable product',
      'Teams needing clean API bridges across CRM, payments, inventory, and BI',
    ],
    relatedWorkSlugs: ['executive-kpi-knowledge-copilot', 'multi-tenant-saas-starter'],
    faqs: [
      { question: 'Can you integrate with Stripe, Razorpay, Shopify, or internal ERPs?', answer: 'Yes. We design clean integration layers with strict schema validation, idempotency, and webhook error handling.' },
      { question: 'Do we retain full ownership of the code?', answer: 'Yes. Clean Git repositories, documentation, and deployment instructions are handed over per the agreed contract.' },
      { question: 'Can you modernize an existing app without a full rewrite?', answer: 'Often yes. We favor incremental boundaries and automated regression tests over risky big-bang rewrites.' },
      { question: 'How do you handle security?', answer: 'We apply strict input validation, least-privilege access, encrypted transport, isolated secrets, and dependency hygiene.' },
    ],
    relatedServiceSlugs: ['ui-ux-design', 'data-engineering', 'website-development'],
    seoTitle: 'Custom Software & SaaS Development | APVR Infotech',
    seoDescription:
      'Custom web applications, SaaS platforms, internal portals, and API integrations shaped around your business workflows.',
  },
  {
    slug: 'ui-ux-design',
    group: 'Digital Products',
    title: 'UI/UX Design',
    eyebrow: 'DIGITAL PRODUCTS',
    heroTagline: 'Clear Interfaces, Better Journeys',
    heroLine: 'Research-backed UX, design systems, and WCAG 2.2 AA product interfaces.',
    h1: 'Design Clear, Accessible Interfaces People Enjoy Using',
    intro:
      'We combine UX research, information architecture, wireframes, interactive prototypes, and tokenized Figma design systems so web, mobile, and SaaS products feel intuitive and hand off cleanly to engineering.',
    ctaLabel: 'Discuss Your UI/UX Project',
    image: '/images/editorial/service-ui-ux-u.webp',
    imageAlt: 'Product designers reviewing mobile wireframes, sketches, and interface layouts across laptop and phone screens',
    capabilities: [
      'UX discovery, Jobs-to-be-Done mapping, and competitive usability audits',
      'Information architecture, sitemaps, onboarding flows, and multi-role navigation',
      'Low-to-mid fidelity wireframes and clickable Figma validation prototypes',
      'Tokenized design systems (light/dark ready) with reusable component libraries',
      'Complete component state matrices (hover, focus, loading, empty, error) and WCAG 2.2 AA specs',
    ],
    approach: [
      { step: '01', title: 'Understand Tasks', description: 'Map stakeholder goals, target user roles, and high-friction product journeys.' },
      { step: '02', title: 'Structure Flows', description: 'Draft clear information architecture, edge states, and structural wireframes.' },
      { step: '03', title: 'Build Design System', description: 'Define accessible color, type, spacing tokens, and interactive Figma components.' },
      { step: '04', title: 'Hand Off & Verify', description: 'Deliver annotated specs (360–1440px) and verify visual/a11y parity in code.' },
    ],
    whoThisIsFor: [
      'Founders shaping a new SaaS, web, or mobile product before investing in full build engineering',
      'Product teams noticing drop-offs in onboarding, checkout, or cluttered analytics views',
      'Organizations scaling multiple screens that lack a consistent, accessible design system',
    ],
    relatedWorkSlugs: ['saas-design-system-kit', 'max-healthcare', 'oxford-school'],
    faqs: [
      { question: 'How does UI/UX design connect with APVR engineering?', answer: 'Design tokens, spacing rhythm, responsive breakpoints, and WCAG 2.2 AA states are structured to map directly into React, Next.js, Astro, Flutter, or React Native components — minimizing handoff drift.' },
      { question: 'Will our team own the Figma files and design system?', answer: 'Yes. All organized Figma frames, variable tokens, reusable component libraries, and exported icons/assets are handed over under the signed engagement agreement.' },
      { question: 'Can you redesign part of an existing product rather than starting over?', answer: 'Yes. We frequently audit a high-impact flow (such as onboarding, navigation, or executive dashboards) first so teams ship measurable clarity improvements incrementally.' },
    ],
    relatedServiceSlugs: ['website-development', 'mobile-app-development', 'custom-software-saas'],
    seoTitle: 'UI/UX Design & Design Systems | APVR Infotech',
    seoDescription:
      'UX research, information architecture, wireframes, interactive prototypes, Figma design systems, and WCAG 2.2 AA interfaces with APVR Infotech.',
  },
];

export const getServiceBySlug = (slug: string) =>
  serviceDetails.find((service) => service.slug === slug);
