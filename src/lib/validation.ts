import { z } from 'zod';

export const serviceInterestOptions = [
  'Data Engineering',
  'Analytics',
  'Generative AI',
  'AI/ML',
  'Website',
  'UI/UX Design',
  'Mobile',
  'Custom Software',
  'Other',
] as const;

export const budgetRangeOptions = [
  'Prefer to discuss',
  'Under $10k',
  '$10k – $25k',
  '$25k – $50k',
  '$50k+',
] as const;

export const timelineOptions = [
  'Exploring options',
  'Within 1–2 months',
  'Within 3–6 months',
  'Long-term roadmap',
] as const;

export const CONTACT_SUCCESS_MESSAGE =
  'Thank you for reaching out. Your enquiry has been submitted.';

export const CONTACT_ERROR_MESSAGE =
  "We couldn't submit your enquiry. Please review the highlighted fields and try again.";

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid work email address.')
    .max(254, 'Email must be 254 characters or fewer.'),
  company: z
    .string()
    .trim()
    .max(120, 'Company name must be 120 characters or fewer.')
    .optional()
    .default(''),
  serviceInterest: z.enum(serviceInterestOptions, {
    error: 'Please select an area of interest.',
  }),
  message: z
    .string()
    .trim()
    .min(20, 'Please share a brief overview of your project challenge (at least 20 characters).')
    .max(5000, 'Message must be 5000 characters or fewer.'),
  budgetRange: z.enum(budgetRangeOptions).optional(),
  timeline: z.enum(timelineOptions).optional(),
  consent: z.literal(true, {
    error: 'Please confirm the privacy acknowledgement before submitting.',
  }),
  websiteHoneypot: z.string().max(0).optional().default(''),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
