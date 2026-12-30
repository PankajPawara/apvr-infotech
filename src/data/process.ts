import type { FaqItem } from './home';

export interface DeliveryStage {
  step: number;
  number: string;
  title: string;
  description: string;
  side: 'left' | 'right';
  activities: string[];
  deliverable: string;
  clientRole: string;
}

/**
 * Single source of truth for APVR Infotech's exact 8-stage delivery process.
 * Powers the interactive CometDial (`HowWeWorkDial`), `/process`, `/about`,
 * landing-page `DeliveryProcess`, and FAQ references.
 */
export const DELIVERY_STAGES: readonly DeliveryStage[] = [
  {
    step: 1,
    number: '01',
    title: 'Discovery & Analysis',
    description:
      'Understanding your goals, users, data, and systems to build a clear project roadmap.',
    side: 'right',
    activities: [
      'Clarify commercial objectives, users, and operational bottlenecks',
      'Audit existing applications, databases, APIs, and constraints',
      'Run an honest feasibility check on data readiness and AI suitability',
    ],
    deliverable: 'Discovery & Roadmap Brief',
    clientRole: 'Share business goals, workflows, and relevant system context',
  },
  {
    step: 2,
    number: '02',
    title: 'Architecture & Design',
    description:
      'Shaping intuitive user experiences, system architecture, and clear technical priorities.',
    side: 'right',
    activities: [
      'Define data models, API boundaries, security rules, and UI layouts',
      'Prioritize milestones, risk trade-offs, and explicit out-of-scope items',
      'Align on acceptance criteria and measurable success definitions',
    ],
    deliverable: 'Architecture & UX Specification',
    clientRole: 'Review trade-offs, layouts, and milestone priorities',
  },
  {
    step: 3,
    number: '03',
    title: 'Build & Integration',
    description:
      'Developing web, mobile, data, and AI modules securely with clean, maintainable code.',
    side: 'right',
    activities: [
      'Build modular, strictly typed frontend, backend, data, or AI components',
      'Connect third-party APIs, pipelines, warehouses, or retrieval layers securely',
      'Enforce server-side validation, isolated secrets, and version control hygiene',
    ],
    deliverable: 'Integrated Working Build',
    clientRole: 'Provide timely environment access or domain clarifications',
  },
  {
    step: 4,
    number: '04',
    title: 'Continuous Collaboration',
    description:
      'Keeping your team aligned with milestone previews, documented decisions, and feedback.',
    side: 'right',
    activities: [
      'Share staged milestone previews as features come together',
      'Document architectural decisions and any scope adjustments in writing',
      'Incorporate practical feedback early before final QA lock',
    ],
    deliverable: 'Milestone Previews & Decision Log',
    clientRole: 'Inspect progress demos and confirm workflow alignment',
  },
  {
    step: 5,
    number: '05',
    title: 'Quality Assurance',
    description:
      'Validating performance, accessibility, security checks, and responsive behaviour.',
    side: 'left',
    activities: [
      'Execute unit tests, end-to-end flows, and edge-case validation',
      'Audit responsive layouts (360px–1440px), WCAG 2.2 AA accessibility, and Core Web Vitals',
      'Check input validation, access controls, error states, and AI evaluation checks',
    ],
    deliverable: 'QA & Accessibility Sign-Off',
    clientRole: 'Validate key real-world scenarios and edge cases',
  },
  {
    step: 6,
    number: '06',
    title: 'Deployment & Delivery',
    description:
      'Launching cleanly into your target environment with handover docs and monitoring ready.',
    side: 'left',
    activities: [
      'Deploy to production hosting with HTTPS, headers, SEO metadata, and backups verified',
      'Confirm live forms, analytics without PII, logs, and error alerting',
      'Hand over clean Git repositories, environment checklists, and runbooks',
    ],
    deliverable: 'Production Release & Handover Pack',
    clientRole: 'Approve go-live readiness and confirm account ownership',
  },
  {
    step: 7,
    number: '07',
    title: 'Post-Launch Support',
    description:
      'Supporting reliability, issue resolution, and tuning according to your engagement.',
    side: 'left',
    activities: [
      'Monitor early live behaviour, latency, form/API reliability, and pipeline freshness',
      'Resolve post-launch issues and fine-tune edge cases cleanly',
      'Maintain dependency health and agreed operational support boundaries',
    ],
    deliverable: 'Stability & Maintenance Support',
    clientRole: 'Flag user observations and operational feedback',
  },
  {
    step: 8,
    number: '08',
    title: 'Project Review',
    description:
      'Reviewing real-world outcomes and identifying practical enhancements for what comes next.',
    side: 'left',
    activities: [
      'Compare actual usage and reliability against initial discovery goals',
      'Capture technical lessons, performance baselines, and open opportunities',
      'Prioritize practical next-phase enhancements with zero unnecessary bloat',
    ],
    deliverable: 'Outcome Review & Next-Phase Roadmap',
    clientRole: 'Align on business priorities for future evolution',
  },
] as const;

export const processPageData = {
  seoTitle: 'Our Delivery Process | 8-Stage Engineering Lifecycle — APVR Infotech',
  seoDescription:
    'See APVR Infotech’s exact 8-stage delivery process: Discovery & Analysis, Architecture & Design, Build & Integration, Continuous Collaboration, Quality Assurance, Deployment & Delivery, Post-Launch Support, and Project Review.',
  eyebrow: 'HOW WE WORK',
  heading: 'Our 8-Stage Delivery Process',
  intro:
    'From initial discovery to post-launch review, every APVR Infotech engagement follows eight transparent stages designed to keep architecture, quality, collaboration, and ownership clear.',
  faqs: [
    {
      question: 'Why does APVR use an 8-stage delivery process instead of jumping straight into code?',
      answer:
        'Breaking delivery into eight clear stages separates discovery, architecture, continuous feedback, QA, launch, and review — reducing rework, uncovering data or feasibility gaps early, and keeping handover predictable.',
    },
    {
      question: 'Can smaller projects move through all 8 stages cleanly?',
      answer:
        'Yes. The depth of each stage scales to your project scope, while still preserving clear discovery notes, quality verification, clean deployment, and documented handover.',
    },
    {
      question: 'How often do we see progress during Build & Integration?',
      answer:
        'Stage 04 (Continuous Collaboration) keeps milestone previews, written decision logs, and feedback loops active throughout development so there are no late surprises.',
    },
    {
      question: 'What should our team prepare before Stage 01 (Discovery & Analysis)?',
      answer:
        'A brief outline of the business bottleneck, target users, existing systems/URLs, sample sanitized data or brand assets if available, and key stakeholders who approve milestones.',
    },
    {
      question: 'How do deliverables differ between a Data/AI project, UI/UX design, and a Web/Mobile build?',
      answer:
        'Every engagement moves through the same eight stages, while tangible outputs adapt to the track — for example, Medallion specs and eval reports for Data/AI, Figma token systems and WCAG 2.2 checklists for UI/UX, or tested repositories and store builds for Web/Mobile.',
    },
  ] satisfies FaqItem[],
};

export const KICKOFF_CHECKLIST = [
  'Primary business goal, bottleneck, or decision the system needs to support',
  'Existing applications, databases, APIs, cloud accounts, or website URLs',
  'Target user roles, access boundaries, and any privacy or compliance rules',
  'Representative sample content, KPI formulas, brand assets, or sanitized data',
  'Designated stakeholders for milestone reviews, feedback, and final go-live sign-off',
] as const;

export interface DisciplineDeliverableRow {
  stage: string;
  stageTitle: string;
  dataAi: string;
  uiUx: string;
  webMobileSaas: string;
}

export const DISCIPLINE_DELIVERABLES: readonly DisciplineDeliverableRow[] = [
  {
    stage: '01',
    stageTitle: 'Discovery & Analysis',
    dataAi: 'Source inventory, data readiness & feasibility verdict',
    uiUx: 'JTBD synthesis, UX audit & persona clarity notes',
    webMobileSaas: 'Sitemap, RBAC/workflow map & MVP boundary brief',
  },
  {
    stage: '02',
    stageTitle: 'Architecture & Design',
    dataAi: 'Medallion schema, data contracts, KPI or RAG ACL spec',
    uiUx: 'IA trees, user flows & low/mid-fi wireframes',
    webMobileSaas: 'Domain schema, RLS isolation, API & UX specs',
  },
  {
    stage: '03',
    stageTitle: 'Build & Integration',
    dataAi: 'Incremental ELT/dbt, BI models or hybrid RAG pipeline',
    uiUx: 'Hi-fi screens, Figma tokens & component library',
    webMobileSaas: 'Typed frontend, APIs, webhooks & local storage',
  },
  {
    stage: '04',
    stageTitle: 'Continuous Collaboration',
    dataAi: 'Row-count checks, KPI walkthroughs & eval previews',
    uiUx: 'Clickable prototype sessions & design changelog',
    webMobileSaas: 'Preview deploys, TestFlight/APK & decision log',
  },
  {
    stage: '05',
    stageTitle: 'Quality Assurance',
    dataAi: 'Schema/freshness tests, golden evals & leakage checks',
    uiUx: 'WCAG 2.2 AA contrast, focus & edge-state review',
    webMobileSaas: 'Unit, tenancy, Playwright 360–1440px & axe-core',
  },
  {
    stage: '06',
    stageTitle: 'Deployment & Delivery',
    dataAi: 'Production DAGs, RLS workspaces, caps & runbooks',
    uiUx: 'Annotated handoff specs & exported asset library',
    webMobileSaas: 'HTTPS deploy, privacy manifests, IaC & repos',
  },
  {
    stage: '07',
    stageTitle: 'Post-Launch Support',
    dataAi: 'Freshness, drift & re-indexing maintenance',
    uiUx: 'Engineering design QA & minor state polish',
    webMobileSaas: 'Monitoring, SDK/dependency bumps & bug fixes',
  },
  {
    stage: '08',
    stageTitle: 'Project Review',
    dataAi: 'Compute/token usage review & next-phase roadmap',
    uiUx: 'Live usability review & design-system backlog',
    webMobileSaas: 'Performance/CWV baseline & v2 prioritization',
  },
] as const;
