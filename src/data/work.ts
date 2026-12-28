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
