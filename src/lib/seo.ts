import { siteConfig } from '../data/site';
import type { FaqItem } from '../data/home';

export interface SeoMetadata {
  title: string;
  description: string;
  canonicalPath?: string;
  ogType?: 'website' | 'article';
  noindex?: boolean;
}

export function buildCanonicalUrl(path = '/'): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return new URL(normalized, siteConfig.url).toString();
}

export function buildOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.name,
    url: siteConfig.url,
    logo: buildCanonicalUrl(siteConfig.logo),
    description: siteConfig.positioning,
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phoneDisplay,
    address: {
      '@type': 'PostalAddress',
      streetAddress: 'J-162, Japan Market, Near Delhi Gate',
      addressLocality: 'Surat',
      addressRegion: 'Gujarat',
      postalCode: '395003',
      addressCountry: 'IN',
    },
    sameAs: siteConfig.social.map((item) => item.href),
  };
}

export function buildWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.positioning,
  };
}

export function buildFaqSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}
