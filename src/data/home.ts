export interface ProofMetric {
  value: string;
  label: string;
  detail: string;
  icon: 'briefcase' | 'calendar' | 'award' | 'users';
  /** Flagged for client verification prior to production launch */
  needsConsent: boolean;
}

export interface ServiceCardItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  ctaLabel: string;
  href: string;
  icon: 'database' | 'bar-chart' | 'sparkles' | 'cpu' | 'globe' | 'layers';
  badge: string;
  capabilities: string[];
}

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
  solutionLabel: string;
  href: string;
  icon: 'unplug' | 'line-chart' | 'workflow' | 'search-code' | 'layout-grid';
}

export interface WhyApvrItem {
  title: string;
  description: string;
  icon: 'compass' | 'user-check' | 'network' | 'message-square' | 'shield-check' | 'trending-up';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  challenge: string;
  role: string;
  solution: string;
  techStack: string[];
  image?: string;
  externalUrl?: string;
  isConceptDemo?: boolean;
  /** Flagged for client permission review prior to production launch */
  needsConsent: boolean;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
  deliverable: string;
  icon: 'target' | 'drafting-compass' | 'code-2' | 'rocket';
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  quote: string;
  avatar?: string;
  rating?: number;
  /** Flagged for client consent verification prior to production launch */
  needsConsent: boolean;
}

export interface InsightItem {
  title: string;
  category: string;
  summary: string;
  publishDate: string;
  readTime: string;
  href: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const heroData = {
  eyebrow: 'DATA, AI & DIGITAL ENGINEERING',
  headlineLead: 'Turn Data Into Decisions. Build Products for ',
  headlineAccent: "What's Next",
  body: 'Reliable data platforms, practical AI, and scalable web & mobile products — engineered around real business outcomes.',
  primaryCta: { label: 'Discuss Your Project', href: '/#contact' },
  secondaryCta: { label: 'Explore Capabilities', href: '#services' },
};

/**
 * NOTE FOR RELEASE QA:
 * Metrics below are retained temporarily for local UI preview per project owner instruction.
 * Verify or replace any unconfirmed metrics before production launch.
 */
export const proofMetrics: ProofMetric[] = [
  {
    value: '300+',
    label: 'Projects Completed',
    detail: 'Preview metric — verify before production',
    icon: 'briefcase',
    needsConsent: true,
  },
  {
    value: '7+',
    label: 'Years Experience',
    detail: 'Preview metric — verify before production',
    icon: 'calendar',
    needsConsent: true,
  },
  {
    value: '10+',
    label: 'Skilled Professionals',
    detail: 'Preview metric — verify before production',
    icon: 'award',
    needsConsent: true,
  },
  {
    value: '150+',
    label: 'Happy Clients',
    detail: 'Preview metric — verify before production',
    icon: 'users',
    needsConsent: true,
  },
];

export const proofCommitments = [
  'Founder-Led Engineering & Architecture',
  'Data + AI + Product Under One Delivery Model',
  'Built for Global Businesses (US • UK • EU • UAE • APAC)',
];

export const aboutPreviewData = {
  eyebrow: 'ABOUT APVR INFOTECH',
  heading: 'Engineering the Foundations Behind Better Business Decisions',
  body: 'APVR Infotech is a founder-led technology partner helping businesses build, scale and evolve digital products. We bring application engineering together with data and AI capabilities to solve practical business challenges.',
  highlights: [
    'We build websites designed to convert enquiries and support business growth.',
    'We engineer mobile applications focused on customer engagement and retention.',
    'We connect application engineering with reliable data pipelines and practical AI.',
  ],
  cta: { label: 'Read More', href: '/about' },
};

export const servicesData = {
  eyebrow: 'OUR SERVICES',
  heading: 'From Data Foundations to Intelligent Digital Products',
  supportingCopy:
    'We connect data engineering, analytics, AI and application development to help businesses move from fragmented systems to useful digital capabilities.',
  cards: [
    {
      id: 'data-engineering',
      slug: 'data-engineering',
      title: 'Data Engineering',
      badge: 'Priority 01',
      description:
        'Build reliable pipelines and platforms that make business data accessible, trusted and ready for analytics and AI.',
      ctaLabel: 'Explore Data Engineering',
      href: '/services/data-engineering',
      icon: 'database',
      capabilities: ['ETL / ELT Pipelines', 'Cloud Warehouses', 'Lakehouse & Governance'],
    },
    {
      id: 'data-analytics',
      slug: 'data-analytics-bi',
      title: 'Data Analytics & BI',
      badge: 'Priority 02',
      description:
        'Turn business data into clear dashboards, meaningful KPIs and actionable insights.',
      ctaLabel: 'Explore Data Analytics',
      href: '/services/data-analytics-bi',
      icon: 'bar-chart',
      capabilities: ['SQL Data Modelling', 'Executive KPI Dashboards', 'Product & Revenue BI'],
    },
    {
      id: 'generative-ai',
      slug: 'generative-ai',
      title: 'Generative AI',
      badge: 'Priority 03',
      description:
        'Create useful assistants, knowledge tools and LLM-powered workflows grounded in business information.',
      ctaLabel: 'Explore Generative AI',
      href: '/services/generative-ai',
      icon: 'sparkles',
      capabilities: ['RAG Knowledge Search', 'Document Intelligence', 'Workflow Copilots'],
    },
    {
      id: 'ai-ml',
      slug: 'ai-machine-learning',
      title: 'AI & Machine Learning',
      badge: 'Priority 04',
      description:
        'Apply predictive models and machine learning to suitable business problems and measurable outcomes.',
      ctaLabel: 'Explore AI & ML',
      href: '/services/ai-machine-learning',
      icon: 'cpu',
      capabilities: ['Forecasting & Scoring', 'Model Evaluation', 'MLOps Monitoring'],
    },
    {
      id: 'website-mobile',
      slug: 'website-mobile-development',
      title: 'Website & Mobile Development',
      badge: 'Priority 05',
      description:
        'Build responsive websites and customer-focused applications that connect people with your business.',
      ctaLabel: 'Explore Digital Products',
      href: '/services/website-development',
      icon: 'globe',
      capabilities: ['Conversion Websites', 'Android & iOS Apps', 'UI/UX & E-Commerce'],
    },
    {
      id: 'custom-software',
      slug: 'custom-software-saas',
      title: 'Custom Software & SaaS',
      badge: 'Priority 05',
      description:
        'Develop business platforms, SaaS products and integrations shaped around your workflows.',
      ctaLabel: 'Explore Custom Software',
      href: '/services/custom-software-saas',
      icon: 'layers',
      capabilities: ['Multi-Tenant SaaS', 'API & ERP Integrations', 'Legacy Modernization'],
    },
  ] satisfies ServiceCardItem[],
};

export const problemsData = {
  eyebrow: 'CHALLENGES WE SOLVE',
  heading: 'Business Problems We Solve',
  supportingCopy:
    'Technology only creates value when it removes operational bottlenecks. We start from the business problem first.',
  items: [
    {
      id: 'disconnected-data',
      title: 'Disconnected Data',
      description: 'Bring data from different systems into a reliable, usable foundation.',
      solutionLabel: 'Data Engineering & Integration',
      href: '/services/data-engineering',
      icon: 'unplug',
    },
    {
      id: 'unclear-performance',
      title: 'Unclear Performance',
      description: 'Create dashboards and KPIs that help teams understand what is happening.',
      solutionLabel: 'Data Analytics & BI',
      href: '/services/data-analytics-bi',
      icon: 'line-chart',
    },
    {
      id: 'manual-workflows',
      title: 'Manual Workflows',
      description: 'Connect systems and automate repetitive processes where it makes business sense.',
      solutionLabel: 'Custom Software & Automation',
      href: '/services/custom-software-saas',
      icon: 'workflow',
    },
    {
      id: 'hard-to-find-knowledge',
      title: 'Hard-to-Find Knowledge',
      description: 'Help teams search trusted internal information through secure AI-enabled experiences.',
      solutionLabel: 'Generative AI & RAG',
      href: '/services/generative-ai',
      icon: 'search-code',
    },
    {
      id: 'digital-product-limitations',
      title: 'Digital Product Limitations',
      description: 'Build or improve websites, apps and platforms around real user and business needs.',
      solutionLabel: 'Website, Mobile & SaaS Engineering',
      href: '/services/website-development',
      icon: 'layout-grid',
    },
  ] satisfies ProblemItem[],
};

export const whyApvrData = {
  eyebrow: 'WHY APVR INFOTECH',
  heading: 'One Technology Partner. Connected Capabilities',
  supportingCopy:
    'We look beyond individual tools to understand how applications, data and workflows fit together.',
  items: [
    {
      title: 'Business-First Discovery & Planning',
      description:
        'We clarify commercial objectives, operational constraints, and measurable outcomes before writing production code.',
      icon: 'compass',
    },
    {
      title: 'Founder-Level Involvement',
      description:
        'Direct senior architectural oversight and clear accountability from discovery through delivery.',
      icon: 'user-check',
    },
    {
      title: 'Unified Application, Data & AI Delivery',
      description:
        'Your web/mobile interfaces, APIs, data pipelines, and AI workflows are designed to work as one cohesive system.',
      icon: 'network',
    },
    {
      title: 'Clear Communication & Documented Decisions',
      description:
        'Transparent milestones, written architecture trade-offs, and predictable progress updates without technical guesswork.',
      icon: 'message-square',
    },
    {
      title: 'Reliability, Security & Maintainability',
      description:
        'Clean codebases, strict validation, automated testing, and handover-ready engineering standards.',
      icon: 'shield-check',
    },
    {
      title: 'Long-Term Product Thinking',
      description:
        'Built to scale cleanly into your next phase of growth rather than creating throwaway prototypes.',
      icon: 'trending-up',
    },
  ] satisfies WhyApvrItem[],
};

/**
 * NOTE FOR RELEASE QA:
 * Selected work entries include existing company portfolio references for local UI evaluation.
 * Verify written client permissions & exact outcomes before production launch.
 */
export const selectedWorkData = {
  eyebrow: 'SELECTED WORK',
  heading: 'Work That Connects Technology to Business Needs',
  supportingCopy:
    "Explore selected projects across digital products, data, analytics and automation. Each project explains the challenge, APVR's role and the solution delivered.",
  ctaLabel: 'View Case Study',
  projects: [
    {
      id: 'oxford-school',
      title: 'Oxford School of English',
      category: 'Web Development',
      challenge:
        'Needed a clear, responsive digital presence to present language courses and simplify student enquiries across mobile and desktop.',
      role: 'End-to-End Website Architecture, UI Implementation & Responsive Optimization',
      solution:
        'Built a structured, fast-loading institutional website with streamlined course navigation and enquiry pathways.',
      techStack: ['HTML5 / CSS3', 'Responsive UI', 'SEO Structure'],
      image: '/images/work/oxford-school.png',
      externalUrl: 'https://www.oxfordschoolofenglish.in/',
      needsConsent: true,
    },
    {
      id: 'yashvi-jewelers',
      title: 'Yashvi Jewelers',
      category: 'UI/UX Design',
      challenge:
        'Required an elevated digital showcase tailored to luxury jewellery browsing, product discovery, and customer trust.',
      role: 'Product UI/UX Design, Information Architecture & Visual System',
      solution:
        'Crafted a clean, mobile-friendly visual storefront layout designed to highlight collections and encourage direct showroom/online enquiries.',
      techStack: ['Figma UI/UX', 'Design System', 'Conversion Flow'],
      externalUrl:
        'https://www.figma.com/design/9EsydyeY0VmXec5x1GCVYS/Yahwi-Jewlers-?node-id=0-1',
      needsConsent: true,
    },
    {
      id: 'max-healthcare',
      title: 'Max Healthcare',
      category: 'WordPress Design',
      challenge:
        'Healthcare visitors needed intuitive access to medical service lines, practitioner clarity, and appointment-ready navigation.',
      role: 'CMS Layout Design & Responsive Healthcare Web Experience',
      solution:
        'Designed and structured a clean medical portal experience prioritizing readability, accessibility, and fast service lookup.',
      techStack: ['WordPress', 'Responsive Layout', 'Accessibility'],
      image: '/images/work/max-healthcare.png',
      needsConsent: true,
    },
    {
      id: 'solaric-innovators',
      title: 'Solaric Innovators',
      category: 'Web Development',
      challenge:
        'Clean-energy business needed a modern corporate website to explain solar offerings clearly and capture qualified B2B/residential leads.',
      role: 'Frontend Engineering & Conversion-Focused Landing Architecture',
      solution:
        'Delivered a crisp, performance-oriented web experience highlighting solutions, impact clarity, and inquiry capture.',
      techStack: ['Modern Web', 'Responsive Grid', 'Lead Capture'],
      externalUrl: 'https://enchanting-blini-070b41.netlify.app/',
      needsConsent: true,
    },
    {
      id: 'analytics-rag-demo',
      title: 'Executive KPI & Knowledge Copilot',
      category: 'Data & AI Architecture',
      challenge:
        'Demonstrating how multi-source ERP/CRM records unify into executive dashboards alongside grounded internal document Q&A.',
      role: 'Reference Architecture — Pipeline Design, BI Modelling & RAG Guardrails',
      solution:
        'End-to-end blueprint combining incremental ingestion, SQL KPI views, and citation-backed LLM retrieval.',
      techStack: ['Python / SQL', 'Cloud Warehouse', 'RAG + Evals'],
      isConceptDemo: true,
      needsConsent: false,
    },
  ] satisfies ProjectItem[],
};

export const deliveryProcessData = {
  eyebrow: 'HOW WE WORK',
  heading: 'Our Delivery Process',
  supportingCopy:
    'A transparent eight-stage delivery lifecycle built for clarity, collaboration, quality assurance, and maintainable handover.',
  steps: [
    {
      step: '01',
      title: 'Discovery & Analysis',
      description: 'Understanding your goals, users, data, and systems to build a clear project roadmap.',
      deliverable: 'Discovery & Roadmap Brief',
      icon: 'target',
    },
    {
      step: '02',
      title: 'Architecture & Design',
      description: 'Shaping intuitive user experiences, system architecture, and clear technical priorities.',
      deliverable: 'Architecture & UX Specification',
      icon: 'drafting-compass',
    },
    {
      step: '03',
      title: 'Build & Integration',
      description: 'Developing web, mobile, data, and AI modules securely with clean, maintainable code.',
      deliverable: 'Integrated Working Build',
      icon: 'code-2',
    },
    {
      step: '04',
      title: 'Continuous Collaboration',
      description: 'Keeping your team aligned with milestone previews, documented decisions, and feedback.',
      deliverable: 'Milestone Previews & Decision Log',
      icon: 'rocket',
    },
    {
      step: '05',
      title: 'Quality Assurance',
      description: 'Validating performance, accessibility, security checks, and responsive behaviour.',
      deliverable: 'QA & Accessibility Sign-Off',
      icon: 'target',
    },
    {
      step: '06',
      title: 'Deployment & Delivery',
      description: 'Launching cleanly into your target environment with handover docs and monitoring ready.',
      deliverable: 'Production Release & Handover Pack',
      icon: 'rocket',
    },
    {
      step: '07',
      title: 'Post-Launch Support',
      description: 'Supporting reliability, issue resolution, and tuning according to your engagement.',
      deliverable: 'Stability & Maintenance Support',
      icon: 'drafting-compass',
    },
    {
      step: '08',
      title: 'Project Review',
      description: 'Reviewing real-world outcomes and identifying practical enhancements for what comes next.',
      deliverable: 'Outcome Review & Next-Phase Roadmap',
      icon: 'code-2',
    },
  ] satisfies ProcessStep[],
};

/**
 * NOTE FOR RELEASE QA:
 * Testimonials below are retained temporarily for local UI layout preview only.
 * Written client authorization & exact verified attribution are required prior to production launch.
 */
export const testimonialsData = {
  eyebrow: 'CLIENT FEEDBACK',
  heading: 'Trusted by Growing Teams',
  items: [
    {
      name: 'Pooja Vanam',
      role: 'Product Manager',
      company: 'Tech Company (Preview)',
      quote:
        'APVR Infotech delivered beyond our expectations. Their team is highly professional, responsive, and skilled. Our website performance and user engagement improved significantly.',
      avatar: '/images/testimonials/pooja-vanam.png',
      rating: 5,
      needsConsent: true,
    },
    {
      name: 'Vikram Reddy',
      role: 'CEO',
      company: 'Digital Solutions Firm (Preview)',
      quote:
        'Working with APVR Infotech was a great experience. Their team is knowledgeable, supportive, and detail-oriented. Our product quality and user experience improved a lot.',
      avatar: '/images/testimonials/vikram-reddy.png',
      rating: 5,
      needsConsent: true,
    },
    {
      name: 'Sample Client 3 (Preview)',
      role: 'Operations Lead',
      company: 'Replace with Verified Client',
      quote:
        'Placeholder testimonial slot for carousel layout preview. Replace with an approved client quote and written permission before production release.',
      needsConsent: true,
    },
    {
      name: 'Sample Client 4 (Preview)',
      role: 'Head of Engineering',
      company: 'Replace with Verified Client',
      quote:
        'Placeholder testimonial slot for carousel layout preview. Replace with an approved client quote and written permission before production release.',
      needsConsent: true,
    },
    {
      name: 'Sample Client 5 (Preview)',
      role: 'Founder',
      company: 'Replace with Verified Client',
      quote:
        'Placeholder testimonial slot for carousel layout preview. Replace with an approved client quote and written permission before production release.',
      needsConsent: true,
    },
  ] satisfies TestimonialItem[],
};

export const insightsData = {
  eyebrow: 'INSIGHTS',
  heading: 'Perspectives on Data, AI and Digital Engineering',
  supportingCopy:
    'Practical engineering notes on building reliable data foundations, grounded AI systems, and conversion-focused digital products.',
  articles: [
    {
      title: 'Building a Reliable Data Foundation Before Deploying AI',
      category: 'Data Engineering',
      summary:
        'Why clean ingestion, schema validation, and source-of-truth modelling matter more than rushing into LLM prototypes.',
      publishDate: 'Dec 2026',
      readTime: '5 min read',
      href: '/contact?topic=Data+Engineering',
    },
    {
      title: 'Practical Generative AI: Grounding Copilots in Internal Knowledge',
      category: 'Generative AI',
      summary:
        'How RAG architectures, access controls, and evaluation criteria keep business assistants accurate and auditable.',
      publishDate: 'Dec 2026',
      readTime: '6 min read',
      href: '/contact?topic=Generative+AI',
    },
    {
      title: 'Designing High-Speed Websites That Convert Business Enquiries',
      category: 'Digital Products',
      summary:
        'Connecting sub-second Core Web Vitals, clear messaging hierarchy, and frictionless enquiry flows for measurable growth.',
      publishDate: 'Dec 2026',
      readTime: '4 min read',
      href: '/contact?topic=Website+%26+Mobile+Development',
    },
    {
      title: 'Executive KPI Dashboards: Moving From Spreadsheets to BI',
      category: 'Data Analytics & BI',
      summary:
        'How unified SQL metric layers eliminate conflicting department numbers and speed up weekly leadership decisions.',
      publishDate: 'Dec 2026',
      readTime: '5 min read',
      href: '/contact?topic=Data+Analytics+%26+Business+Intelligence',
    },
    {
      title: 'Modernizing Legacy Applications Without Disrupting Operations',
      category: 'Custom Software',
      summary:
        'Incremental strangler-pattern upgrades, API boundaries, and automated E2E QA for growing product teams.',
      publishDate: 'Dec 2026',
      readTime: '6 min read',
      href: '/contact?topic=Custom+Software+%26+SaaS',
    },
  ] satisfies InsightItem[],
};

export const faqData = {
  eyebrow: 'FREQUENTLY ASKED QUESTIONS',
  heading: 'Clear Answers on Data, AI & Product Delivery',
  supportingCopy:
    'Key questions founders, CTOs, and product leaders ask before starting an engagement with APVR Infotech.',
  items: [
    {
      question: 'What Data Engineering services does APVR provide?',
      answer:
        'We design and build data ingestion workflows, ETL/ELT pipelines, orchestration, data quality validation, and structured cloud data warehouses or lakehouses so your business data is reliable and ready for analytics and AI.',
    },
    {
      question: 'Can APVR build analytics dashboards?',
      answer:
        'Yes. We handle SQL analytics, clean data modelling, KPI definitions, and interactive BI dashboards tailored to leadership, operations, and product teams—starting with discovery so metrics reflect real business decisions.',
    },
    {
      question: 'How can businesses use Generative AI?',
      answer:
        'Practical use cases include internal knowledge search (RAG), document extraction and summarization, customer/team assistants, and workflow copilots—implemented with grounded sources, evaluation checks, and clear guardrails.',
    },
    {
      question: 'Can APVR integrate AI into existing systems?',
      answer:
        'Yes, feasibility depends on your existing application architecture, data access, security boundaries, and the specific workflow. We assess integration points during discovery before committing to implementation.',
    },
    {
      question: 'Do you develop web and mobile applications?',
      answer:
        'Yes. Digital Product & Application Engineering remains a core strength—covering high-performance corporate websites, e-commerce storefronts, Android/iOS mobile apps, SaaS platforms, custom software, and API integrations.',
    },
    {
      question: 'How do you approach security and data privacy?',
      answer:
        'We follow secure-by-design practices including least-privilege access controls, server-side input validation, encrypted transport, environment-isolated secrets, and compliance with project-specific data governance requirements.',
    },
    {
      question: 'What does your delivery process look like?',
      answer:
        'We follow eight clear stages: (1) Discovery & Analysis, (2) Architecture & Design, (3) Build & Integration, (4) Continuous Collaboration, (5) Quality Assurance, (6) Deployment & Delivery, (7) Post-Launch Support, and (8) Project Review — keeping decisions, quality checks, and handover transparent from start to finish.',
    },
  ] satisfies FaqItem[],
};

export const finalCtaData = {
  heading: 'Have a Data, AI or Digital Product Challenge?',
  body: "Tell us what you're trying to achieve. We'll help you explore a practical technology approach.",
  ctaLabel: 'Discuss Your Project',
  ctaHref: '/#contact',
};
