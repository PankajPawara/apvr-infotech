export interface NavChildItem {
  label: string;
  description: string;
  href: string;
}

export interface NavGroupItem {
  groupLabel: string;
  items: NavChildItem[];
}

export interface NavLinkItem {
  label: string;
  href: string;
  children?: NavChildItem[];
  groups?: NavGroupItem[];
}

export const WHATSAPP_URL =
  'https://wa.me/918866848430?text=Hi%20APVR%20Infotech%2C%20I%27d%20like%20to%20discuss%20a%20project.';

export const siteConfig = {
  name: 'APVR Infotech',
  tagline: 'Data. Intelligence. Digital Products.',
  brandPlatform: 'BUILD. SCALE. EVOLVE.',
  positioning:
    'APVR Infotech helps businesses turn data into decisions, AI into useful solutions, and ideas into scalable digital products.',
  url: 'https://www.apvrinfotech.com',
  /** Temporary .webp assets — swap to official transparent SVG when supplied by APVR */
  logo: '/images/apvr-logo-blue.webp',
  logoLight: '/images/apvr-logo-white.webp',
  contact: {
    address: 'J-162, Japan Market, Near Delhi Gate, Surat, Gujarat - 395003, India',
    shortAddress: 'J-162, Japan Market, Near Delhi Gate, Surat, Gujarat - 395003',
    phoneDisplay: '+91 8866848430',
    phoneHref: 'tel:+918866848430',
    email: 'info@apvrinfotech.com',
    emailHref: 'mailto:info@apvrinfotech.com',
    whatsappHref: WHATSAPP_URL,
    whatsappQr: '/images/whatsapp-qr.svg',
    whatsappQrAlt: 'Scan QR code to start a WhatsApp chat with APVR Infotech',
  },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/apvrinfotech', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/Apvr_infotech', icon: 'twitter' },
    { label: 'Facebook', href: 'https://www.facebook.com/Apvrinfotech', icon: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/apvr_infotech/', icon: 'instagram' },
  ] as const,
  headerCta: {
    label: 'Discuss Your Project',
    href: '/#contact',
  },
};

/**
 * Phase 1 routes point to live landing-page sections & /services anchors (zero 404s).
 * Phase 2 flips these to /services/[slug], /about, /work, and /insights.
 */
export const serviceDropdownGroups: NavGroupItem[] = [
  {
    groupLabel: 'Data & Intelligence',
    items: [
      {
        label: 'Data Engineering',
        description: 'Pipelines, ETL/ELT, cloud warehouses & governance',
        href: '/services/data-engineering',
      },
      {
        label: 'Data Analytics & BI',
        description: 'KPI dashboards, SQL modelling & executive reporting',
        href: '/services/data-analytics-bi',
      },
    ],
  },
  {
    groupLabel: 'AI Applications',
    items: [
      {
        label: 'Generative AI',
        description: 'RAG knowledge assistants, copilots & LLM workflows',
        href: '/services/generative-ai',
      },
      {
        label: 'AI & Machine Learning',
        description: 'Forecasting, predictive models & MLOps deployment',
        href: '/services/ai-machine-learning',
      },
    ],
  },
  {
    groupLabel: 'Digital Products',
    items: [
      {
        label: 'Website Development',
        description: 'Responsive websites built for trust and conversion',
        href: '/services/website-development',
      },
      {
        label: 'UI/UX Design',
        description: 'Research, wireframes, design systems & WCAG 2.2 UX',
        href: '/services/ui-ux-design',
      },
      {
        label: 'Mobile Apps',
        description: 'Customer-focused Android & iOS applications',
        href: '/services/mobile-app-development',
      },
      {
        label: 'Custom Software & SaaS',
        description: 'Scalable platforms, portals & API integrations',
        href: '/services/custom-software-saas',
      },
    ],
  },
];

export const primaryNavigation: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  {
    label: 'Services',
    href: '/services',
    groups: serviceDropdownGroups,
    children: serviceDropdownGroups.flatMap((group) => group.items),
  },
  { label: 'Challenges', href: '/#problems' },
  { label: 'Our Work', href: '/#work' },
  { label: 'Insights', href: '/#insights' },
  { label: 'Contact', href: '/#contact' },
];

export const footerCompanyLinks = [
  { label: 'Home', href: '/' },
  { label: 'About APVR', href: '/about' },
  { label: 'Our Process', href: '/process' },
  { label: 'Our Work', href: '/#work' },
  { label: 'Insights', href: '/#insights' },
  { label: 'Contact Us', href: '/contact' },
];

export const footerServiceLinks = [
  { label: 'Data Engineering', href: '/services/data-engineering' },
  { label: 'Data Analytics & BI', href: '/services/data-analytics-bi' },
  { label: 'Generative AI', href: '/services/generative-ai' },
  { label: 'AI & Machine Learning', href: '/services/ai-machine-learning' },
  { label: 'Website Development', href: '/services/website-development' },
  { label: 'UI/UX Design', href: '/services/ui-ux-design' },
  { label: 'Mobile App Development', href: '/services/mobile-app-development' },
  { label: 'Custom Software & SaaS', href: '/services/custom-software-saas' },
];
