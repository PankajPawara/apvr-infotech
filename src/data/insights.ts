export interface InsightSection {
  heading: string;
  body: string[];
  bullets?: string[];
}

export interface InsightArticle {
  slug: string;
  title: string;
  category: 'Data Engineering' | 'Analytics & BI' | 'Generative AI' | 'AI & ML' | 'Digital Products';
  summary: string;
  author: string;
  publishDate: string;
  readTime: string;
  image: string;
  imageAlt: string;
  relatedServiceSlugs: string[];
  /** Draft entries are visible in local preview only and excluded when PUBLISH_ONLY_VERIFIED=true */
  isDraft: boolean;
  sections: InsightSection[];
}

/**
 * NOTE FOR RELEASE QA (Decision D8 & Q2):
 * Draft articles below eliminate broken /contact?topic=... links for local preview.
 * Replace with real APVR-approved published articles (verified author, date, sources)
 * or leave PUBLISH_ONLY_VERIFIED=true to collapse Insights until ready.
 */
export const insightArticles: InsightArticle[] = [
  {
    slug: 'reliable-data-foundation-before-ai',
    title: 'Building a Reliable Data Foundation Before Deploying AI',
    category: 'Data Engineering',
    summary:
      'Why clean ingestion, schema validation, and source-of-truth modelling matter more than rushing into LLM prototypes.',
    author: 'APVR Engineering Team (Draft)',
    publishDate: 'Draft — Pending Publish Date',
    readTime: '5 min read',
    image: '/images/insights/insight-data-foundation.jpg',
    imageAlt: 'Isometric diagram of raw data sources flowing through pipelines into a structured data warehouse foundation',
    relatedServiceSlugs: ['data-engineering', 'generative-ai'],
    isDraft: true,
    sections: [
      {
        heading: 'Why AI Projects Stall Without Trusted Data',
        body: [
          'Most AI initiatives do not fail because the model is weak. They fail because underlying documents, transactions, and customer records live across incompatible tools with duplicate entries and missing ownership.',
          'Before connecting an LLM or predictive model to business operations, teams need dependable ingestion, clear schemas, and repeatable quality checks.',
        ],
      },
      {
        heading: 'Practical Foundations to Put in Place First',
        body: ['Focus on a right-sized data layer that serves BI and AI together:'],
        bullets: [
          'Document canonical source systems and refresh cadences.',
          'Automate ingestion with validation checks for schema drift and missing values.',
          'Separate raw landing data from business-ready analytical tables.',
          'Apply role-based access rules early before exposing data to assistants.',
        ],
      },
      {
        heading: 'Connecting Foundations to Real Decisions',
        body: [
          'Once a clean data layer exists, executive dashboards, automated alerts, and grounded AI assistants all read from the same trusted definitions—reducing maintenance overhead across the business.',
        ],
      },
    ],
  },
  {
    slug: 'practical-generative-ai-grounded-copilots',
    title: 'Practical Generative AI: Grounding Copilots in Internal Knowledge',
    category: 'Generative AI',
    summary:
      'How RAG architectures, access controls, and evaluation criteria keep business assistants accurate and auditable.',
    author: 'APVR Engineering Team (Draft)',
    publishDate: 'Draft — Pending Publish Date',
    readTime: '6 min read',
    image: '/images/insights/insight-genai-rag.jpg',
    imageAlt: 'Isometric illustration of indexed business documents passing through retrieval checks into a citation-backed assistant',
    relatedServiceSlugs: ['generative-ai', 'data-engineering'],
    isDraft: true,
    sections: [
      {
        heading: 'Start With a Bounded Workflow',
        body: [
          'Rather than launching an open-ended chatbot, start with a well-defined internal task—such as searching policy documents, summarizing support tickets, or drafting structured briefs from verified records.',
        ],
      },
      {
        heading: 'Design for Grounding and Verification',
        body: ['Trustworthy assistants combine retrieval with transparent safeguards:'],
        bullets: [
          'Require source citations linked back to approved internal documents.',
          'Enforce user-level permissions during retrieval—never after generation.',
          'Maintain a small evaluation set of real team questions and edge cases.',
          'Keep human review in place for external or high-impact decisions.',
        ],
      },
    ],
  },
  {
    slug: 'high-speed-websites-that-convert-enquiries',
    title: 'Designing High-Speed Websites That Convert Business Enquiries',
    category: 'Digital Products',
    summary:
      'Connecting fast Core Web Vitals, clear messaging hierarchy, and frictionless enquiry flows for measurable clarity.',
    author: 'APVR Engineering Team (Draft)',
    publishDate: 'Draft — Pending Publish Date',
    readTime: '4 min read',
    image: '/images/insights/insight-fast-websites.jpg',
    imageAlt: 'Isometric desktop, tablet, and mobile responsive website wireframes with speed arc motif',
    relatedServiceSlugs: ['website-development', 'custom-software-saas'],
    isDraft: true,
    sections: [
      {
        heading: 'Clarity Outperforms Visual Clutter',
        body: [
          'Decision-makers decide within seconds whether a partner understands their problem. Clear headlines, scannable capabilities, and direct navigation convert better than heavy effects or vague taglines.',
        ],
      },
      {
        heading: 'Performance and Accessibility as Trust Signals',
        body: ['Fast, accessible pages lower bounce rates and improve search discoverability:'],
        bullets: [
          'Deliver static-first HTML with minimal client JavaScript.',
          'Reserve explicit image dimensions to eliminate layout shift (CLS).',
          'Ensure mobile forms have visible labels, clear error states, and generous tap targets.',
        ],
      },
    ],
  },
];

export const getInsightBySlug = (slug: string) =>
  insightArticles.find((article) => article.slug === slug);
