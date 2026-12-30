import type { FaqItem } from './home';
import { DELIVERY_STAGES } from './process';

export interface GoalItem {
  number: string;
  title: string;
  description: string;
  focus: string;
}

export interface CoreValueItem {
  title: string;
  description: string;
  icon: 'compass' | 'scale' | 'user' | 'shield' | 'layers';
}

export interface DetailedProcessStage {
  step: string;
  title: string;
  summary: string;
  activities: string[];
  deliverable: string;
  clientRole: string;
}

export interface StandardGroup {
  category: string;
  icon: 'code' | 'lock' | 'check';
  items: string[];
}

export interface DifferentiatorItem {
  principle: string;
  apvrApproach: string;
  typicalGap: string;
}

export interface TechFoundationLink {
  title: string;
  items: string;
  href: string;
}

export const aboutPageData = {
  seoTitle: 'About APVR Infotech | Vision, Goals, Standards & Engineering Approach',
  seoDescription:
    'Discover APVR Infotech’s vision, goals, core values, eight-stage delivery process, quality and security standards, and founder-led approach across Data, AI, and Digital Engineering.',
  companyOverview: {
    eyebrow: 'WHO WE ARE',
    heading: 'One founder-led partner uniting data, AI, and digital products',
    paragraphs: [
      'APVR Infotech is a founder-led Data, AI & Digital Engineering partner built around a straightforward belief: technology creates lasting business value only when applications, data pipelines, and intelligent workflows are engineered to work together.',
      'We are neither an AI-only consultancy chasing trends nor a generic website-only shop. We lead with dependable Data Engineering and Data Analytics & BI, apply Generative AI and Machine Learning strictly where real data readiness supports them, and engineer scalable websites, mobile apps, and custom SaaS platforms as core capabilities.',
      'From our base in Surat, Gujarat, India, we collaborate with founders, CEOs, CTOs, product leaders, and growing businesses across global time zones — including the USA, UK, Canada, Europe, Australia, and UAE — with written clarity and disciplined engineering standards.',
    ],
  },
  visionMission: {
    eyebrow: 'VISION & MISSION',
    heading: 'Where we are headed and how we show up every day',
    vision: {
      label: 'Our Vision',
      title: 'Make practical, trustworthy engineering accessible to ambitious businesses',
      body: 'To be a trusted long-term technology partner recognized for turning fragmented systems and complex data into calm, reliable digital capabilities that businesses can actually understand, own, and scale without hype or lock-in.',
    },
    mission: {
      label: 'Our Mission',
      title: 'Turn data into decisions, AI into useful workflows, and ideas into durable products',
      body: 'To combine business-first discovery, clean software architecture, dependable data foundations, and bounded AI implementation under accountable senior oversight — so every build solves an operational problem cleanly and stays maintainable after launch.',
    },
  },
  goals: {
    eyebrow: 'OUR GOALS',
    heading: 'Four outcomes guiding every engagement and internal standard',
    supportingCopy:
      'Every architecture review, sprint milestone, and handover document works toward these four practical goals.',
    items: [
      {
        number: '01',
        title: 'Build dependable data foundations',
        description:
          'Replace brittle spreadsheet exports and siloed databases with structured ingestion, validated schemas, and single-source-of-truth KPI definitions that teams can rely on.',
        focus: 'Data Engineering & BI',
      },
      {
        number: '02',
        title: 'Deploy grounded, auditable AI',
        description:
          'Help businesses adopt Generative AI and Machine Learning responsibly — pairing internal knowledge retrieval, source citations, evaluation checks, and human review rather than fragile demos.',
        focus: 'Practical AI Applications',
      },
      {
        number: '03',
        title: 'Ship maintainable digital products',
        description:
          'Engineer fast, accessible websites, mobile applications, and custom SaaS platforms built with clean component systems, automated testing, and predictable performance across devices.',
        focus: 'Web, Mobile & SaaS',
      },
      {
        number: '04',
        title: 'Leave every client with clear ownership',
        description:
          'Document architecture trade-offs, operational runbooks, and version-controlled repositories so internal teams or future engineers can extend the system confidently.',
        focus: 'Zero Black-Box Lock-In',
      },
    ] satisfies GoalItem[],
  },
  values: {
    eyebrow: 'WHAT MATTERS MOST',
    heading: 'Core values behind our engineering decisions',
    supportingCopy:
      'These principles decide what we recommend, what we push back on, and how we measure a job well done.',
    items: [
      {
        title: 'Clarity over complexity',
        description:
          'We favor straightforward architectures, plain-language scope notes, and readable code over unnecessary tooling or abstract jargon.',
        icon: 'compass',
      },
      {
        title: 'Evidence over hype',
        description:
          'If a business problem is better solved with deterministic rules, SQL modelling, or clean workflow UX than an LLM or ML model, we say so up front.',
        icon: 'scale',
      },
      {
        title: 'Direct accountability',
        description:
          'Projects stay close to senior technical judgment from discovery through launch — decisions are written down, trade-offs are visible, and nothing vanishes behind layers of handoffs.',
        icon: 'user',
      },
      {
        title: 'Security & privacy by default',
        description:
          'Data boundaries, input validation, least-privilege access, and isolated secrets are designed into the foundation rather than patched at the end.',
        icon: 'shield',
      },
      {
        title: 'Built for the next phase',
        description:
          'We optimize for what works cleanly six months and two years after launch — balancing immediate goals with maintainability and predictable handover.',
        icon: 'layers',
      },
    ] satisfies CoreValueItem[],
  },
  process: {
    eyebrow: 'HOW WE WORK',
    heading: 'Our eight-stage delivery process',
    supportingCopy:
      'Every project follows this exact eight-stage lifecycle so scope, collaboration, quality checks, launch, and handover remain transparent.',
    stages: DELIVERY_STAGES.map((stage) => ({
      step: stage.number,
      title: stage.title,
      summary: stage.description,
      activities: stage.activities,
      deliverable: stage.deliverable,
      clientRole: stage.clientRole,
    })) satisfies DetailedProcessStage[],
  },
  standards: {
    eyebrow: 'OUR STANDARDS',
    heading: 'Non-negotiable engineering, security, and quality practices',
    supportingCopy:
      'Quality is not an afterthought — these are the concrete bars every codebase, pipeline, and interface is held against.',
    groups: [
      {
        category: 'Architecture & Code Quality',
        icon: 'code',
        items: [
          'Modular separation of content/data, UI primitives, business logic, and validation schemas',
          'Strict TypeScript contracts and explicit schema validation at every boundary',
          'Clean Git history, reviewable changes, and zero unused or dead experimental code',
          'Right-sized stack selection aligned to what your team can maintain long term',
        ],
      },
      {
        category: 'Security & Data Governance',
        icon: 'lock',
        items: [
          'Least-privilege access controls across cloud services, databases, and RAG retrieval layers',
          'Server-side input validation, rate limiting, payload caps, and spam protection on public endpoints',
          'Environment-isolated secrets — zero keys or credentials ever exposed in client bundles',
          'Grounded AI design with inline citations, refusal guardrails, and human-in-the-loop review',
        ],
      },
      {
        category: 'Performance, Accessibility & QA',
        icon: 'check',
        items: [
          'Core Web Vitals targets: LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 across mobile and desktop',
          'WCAG 2.2 AA accessibility mindset: semantic HTML, keyboard navigation, contrast, and reduced motion',
          'Cross-viewport testing from 360px mobile to 1440px desktop with zero overflow',
          'Automated Vitest unit tests, Playwright E2E checks, and axe-core audits before release',
        ],
      },
    ] satisfies StandardGroup[],
  },
  differentiators: {
    eyebrow: 'WHAT SETS APVR APART',
    heading: 'Why growing businesses choose to build with us',
    supportingCopy:
      'We do not rely on exaggerated promises or vague superlatives. Our advantage comes from disciplined execution, direct accountability, and keeping data, AI, and products connected.',
    items: [
      {
        principle: 'Founder-led technical involvement',
        apvrApproach: 'Direct senior architectural oversight and clear accountability from discovery through delivery.',
        typicalGap: 'Senior sales pitch followed by unsupervised handoff to rotating junior contributors.',
      },
      {
        principle: 'Data, AI & product engineered together',
        apvrApproach: 'Web/mobile apps, APIs, warehouses, BI, and AI workflows designed as one cohesive architecture.',
        typicalGap: 'Fragmented vendors building isolated pieces that break at integration points.',
      },
      {
        principle: 'Honest feasibility before building',
        apvrApproach: 'We flag sparse data, hidden risks, or simpler deterministic options before you invest heavily.',
        typicalGap: 'Saying yes to premature AI features or brittle workarounds to close scope quickly.',
      },
      {
        principle: 'Grounded & evaluated AI systems',
        apvrApproach: 'RAG citations, permission-aware retrieval, offline evaluation sets, and human review gates.',
        typicalGap: 'Prompt-only demos that look impressive once but hallucinate in daily operations.',
      },
      {
        principle: 'Full transparency & ownership',
        apvrApproach: 'Clean repositories, documented decisions, runbooks, and no hidden lock-in dependencies.',
        typicalGap: 'Black-box deliverables and undocumented setups that trap teams after launch.',
      },
      {
        principle: 'Evidence-first communication',
        apvrApproach: 'Clear milestones, plain-language trade-offs, and honest limits — never fabricated claims or buzzwords.',
        typicalGap: 'Inflated promises, vague status updates, and surprise scope overruns.',
      },
    ] satisfies DifferentiatorItem[],
  },
  techFoundations: [
    {
      title: 'Data Engineering',
      items: 'Python, SQL, PostgreSQL, Apache Airflow, dbt, Snowflake, BigQuery, Parquet / Iceberg',
      href: '/services/data-engineering',
    },
    {
      title: 'Analytics & BI',
      items: 'Power BI, Looker Studio, Metabase, SQL Modelling, GA4 Telemetry, KPI Governance',
      href: '/services/data-analytics-bi',
    },
    {
      title: 'AI & ML',
      items: 'OpenAI / Gemini APIs, RAG Architectures, Vector Search, Structured Outputs, Prompt Evals, Scikit-Learn',
      href: '/services/ai-machine-learning',
    },
    {
      title: 'Cloud & DevOps',
      items: 'Firebase, Cloudflare, AWS / GCP, Docker, GitHub Actions, Playwright QA',
      href: '/services/custom-software-saas',
    },
    {
      title: 'Application Engineering',
      items: 'Astro, React, Next.js, TypeScript, Tailwind CSS, Node.js, React Native / Flutter',
      href: '/services/website-development',
    },
    {
      title: 'Integration & APIs',
      items: 'REST APIs, Webhooks, Zod Validation, Resend / SMTP, Shopify / WooCommerce, Stripe / Razorpay',
      href: '/services/custom-software-saas',
    },
    {
      title: 'UI/UX Design & Design Systems',
      items: 'Figma Variables, Auto Layout, Interactive Prototypes, Information Architecture, Semantic Design Tokens, WCAG 2.2 AA Audits',
      href: '/services/ui-ux-design',
    },
  ] satisfies TechFoundationLink[],
  faqs: [
    {
      question: 'Who does APVR Infotech typically work with?',
      answer:
        'We partner with founders, CEOs, CTOs, product and engineering leaders, and growing businesses looking to build reliable data foundations, practical AI workflows, or scalable web, mobile, and SaaS products.',
    },
    {
      question: 'Do you take on standalone web or mobile projects as well as data and AI work?',
      answer:
        'Yes. Website development, mobile app engineering, and custom software/SaaS platforms remain core capabilities alongside Data Engineering, Data Analytics & BI, Generative AI, and Machine Learning.',
    },
    {
      question: 'How do you decide whether AI is actually right for our problem?',
      answer:
        'During discovery we inspect data quality, access boundaries, failure tolerance, and operational workflow needs. If deterministic logic, SQL modelling, or process automation is more reliable than AI, we recommend that transparently.',
    },
    {
      question: 'Who owns the source code, architecture docs, and deliverables?',
      answer:
        'Deliverable ownership, repositories, schemas, and operational documentation are transferred clearly according to the signed engagement agreement — built so your internal team or future engineers can maintain everything without lock-in.',
    },
    {
      question: 'Can APVR handle standalone UI/UX design if our own engineers write the code?',
      answer:
        'Yes. Our UI/UX Design practice delivers research synthesis, information architecture, clickable prototypes, semantic Figma token libraries, complete edge-state specs, and WCAG 2.2 AA handoff notes built for clean developer implementation.',
    },
  ] satisfies FaqItem[],
};
