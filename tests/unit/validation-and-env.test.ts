import { describe, expect, it } from 'vitest';
import {
  contactFormSchema,
  CONTACT_SUCCESS_MESSAGE,
  CONTACT_ERROR_MESSAGE,
  serviceInterestOptions,
} from '../../src/lib/validation';
import { filterPublished, filterVerified } from '../../src/lib/env';
import { siteConfig, serviceDropdownGroups } from '../../src/data/site';
import { serviceDetails, homepageServiceGroups } from '../../src/data/services';

describe('contactFormSchema', () => {
  const validPayload = {
    name: 'Aarav Patel',
    email: 'aarav@example.com',
    company: 'Acme Analytics',
    serviceInterest: 'Data Engineering' as const,
    message: 'We need reliable ETL pipelines connecting our CRM and ERP into a warehouse.',
    budgetRange: '$10k – $25k' as const,
    timeline: 'Within 1–2 months' as const,
    consent: true as const,
    websiteHoneypot: '',
  };

  it('accepts a valid enquiry payload', () => {
    const result = contactFormSchema.safeParse(validPayload);
    expect(result.success).toBe(true);
  });

  it('rejects names shorter than 2 characters', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, name: 'A' });
    expect(result.success).toBe(false);
  });

  it('rejects invalid email addresses', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, email: 'not-an-email' });
    expect(result.success).toBe(false);
  });

  it('rejects messages shorter than 20 characters', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, message: 'Too short.' });
    expect(result.success).toBe(false);
  });

  it('rejects non-empty honeypot submissions', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, websiteHoneypot: 'spam.bot' });
    expect(result.success).toBe(false);
  });

  it('rejects unchecked privacy consent', () => {
    const result = contactFormSchema.safeParse({ ...validPayload, consent: false });
    expect(result.success).toBe(false);
  });

  it('exposes locked UI messages and exact service interest options', () => {
    expect(CONTACT_SUCCESS_MESSAGE).toBe(
      'Thank you for reaching out. Your enquiry has been submitted.'
    );
    expect(CONTACT_ERROR_MESSAGE).toBe(
      "We couldn't submit your enquiry. Please review the highlighted fields and try again."
    );
    expect(serviceInterestOptions).toHaveLength(8);
  });
});

describe('publication safety filters', () => {
  it('keeps preview items when onlyVerified is false', () => {
    const items = [
      { id: 1, needsConsent: true },
      { id: 2, needsConsent: false },
    ];
    expect(filterVerified(items, false)).toHaveLength(2);
  });

  it('strips needsConsent items when onlyVerified is true', () => {
    const items = [
      { id: 1, needsConsent: true },
      { id: 2, needsConsent: false },
    ];
    expect(filterVerified(items, true)).toEqual([{ id: 2, needsConsent: false }]);
  });

  it('strips draft insight entries when onlyVerified is true', () => {
    const articles = [
      { slug: 'draft', isDraft: true },
      { slug: 'live', isDraft: false },
    ];
    expect(filterPublished(articles, true)).toEqual([{ slug: 'live', isDraft: false }]);
    expect(filterPublished(articles, false)).toHaveLength(2);
  });
});

describe('locked site architecture data', () => {
  it('uses the permanent direct wa.me WhatsApp URL and local SVG QR asset', () => {
    expect(siteConfig.contact.whatsappHref).toContain('https://wa.me/918866848430');
    expect(siteConfig.contact.whatsappQr).toBe('/images/whatsapp-qr.svg');
  });

  it('defines 3 Services dropdown groups covering all 7 service routes', () => {
    expect(serviceDropdownGroups).toHaveLength(3);
    const totalLinks = serviceDropdownGroups.flatMap((g) => g.items);
    expect(totalLinks).toHaveLength(7);
  });

  it('defines 6 homepage service cards across 3 groups and 7 detail pages', () => {
    expect(homepageServiceGroups).toHaveLength(3);
    expect(homepageServiceGroups.flatMap((g) => g.cards)).toHaveLength(6);
    expect(serviceDetails).toHaveLength(7);
  });
});
