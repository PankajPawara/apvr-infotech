export interface NavLinkItem {
  label: string;
  href: string;
  children?: {
    label: string;
    description: string;
    href: string;
  }[];
}

export const siteConfig = {
  name: 'APVR Infotech',
  tagline: 'Data. Intelligence. Digital Products.',
  brandPlatform: 'BUILD. SCALE. EVOLVE.',
  positioning:
    'APVR Infotech is a founder-led Data, AI & Digital Engineering partner helping businesses turn data into decisions, AI into useful solutions, and ideas into scalable digital products.',
  url: 'https://www.apvrinfotech.com',
  logo: '/images/apvr-logo-blue.webp',
  logoLight: '/images/apvr-logo-white.webp',
  contact: {
    address: 'J-162, Japan Market, Near Delhi Gate, Surat, Gujarat - 395003, India',
    shortAddress: 'J-162, Japan Market, Near Delhi Gate, Surat, Gujarat - 395003',
    phoneDisplay: '+91 8866848430',
    phoneHref: 'tel:+918866848430',
    email: 'info@apvrinfotech.com',
    emailHref: 'mailto:info@apvrinfotech.com',
    whatsappHref: 'https://wa.link/8841m1',
  },
  social: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/apvrinfotech', icon: 'linkedin' },
    { label: 'X', href: 'https://x.com/Apvr_infotech', icon: 'twitter' },
    { label: 'Facebook', href: 'https://www.facebook.com/Apvrinfotech', icon: 'facebook' },
    { label: 'Instagram', href: 'https://www.instagram.com/apvr_infotech/', icon: 'instagram' },
  ] as const,
  headerCta: {
    label: 'Discuss Your Project',
    href: '/contact',
  },
};

export const primaryNavigation: NavLinkItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/#about' },
  {
    label: 'Services',
    href: '/services',
    children: [
      {
        label: 'Data Engineering',
        description: 'Pipelines, ETL/ELT, cloud warehouses & governance',
        href: '/services#data-engineering',
      },
      {
        label: 'Data Analytics & BI',
        description: 'KPI dashboards, SQL modelling & executive reporting',
        href: '/services#data-analytics',
      },
      {
        label: 'Generative AI',
        description: 'RAG knowledge assistants, copilots & LLM workflows',
        href: '/services#generative-ai',
      },
      {
        label: 'AI & ML',
        description: 'Forecasting, predictive models & MLOps deployment',
        href: '/services#ai-ml',
      },
      {
        label: 'Website Development',
        description: 'High-speed websites built to drive enquiries & trust',
        href: '/services#website-mobile',
      },
      {
        label: 'Mobile Apps',
        description: 'Customer-focused Android & iOS applications',
        href: '/services#website-mobile',
      },
      {
        label: 'Custom Software',
        description: 'Scalable SaaS platforms, portals & API integrations',
        href: '/services#custom-software',
      },
    ],
  },
  { label: 'Our Work', href: '/#work' },
  { label: 'Insights', href: '/#insights' },
  { label: 'Contact', href: '/contact' },
];

export const footerCompanyLinks = [
  { label: 'Home', href: '/' },
  { label: 'About APVR', href: '/#about' },
  { label: 'Our Work', href: '/#work' },
  { label: 'Delivery Process', href: '/#process' },
  { label: 'Insights', href: '/#insights' },
  { label: 'Contact Us', href: '/contact' },
];

export const footerServiceLinks = [
  { label: 'Data Engineering', href: '/services#data-engineering' },
  { label: 'Data Analytics & BI', href: '/services#data-analytics' },
  { label: 'Generative AI', href: '/services#generative-ai' },
  { label: 'AI & Machine Learning', href: '/services#ai-ml' },
  { label: 'Website & Mobile Apps', href: '/services#website-mobile' },
  { label: 'Custom Software & SaaS', href: '/services#custom-software' },
];
