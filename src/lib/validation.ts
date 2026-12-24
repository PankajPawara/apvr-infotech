import { z } from 'zod';

export const serviceInterestOptions = [
  'Data Engineering & Modern Data Platforms',
  'Data Analytics & Business Intelligence',
  'Generative AI & AI Applications',
  'AI & Machine Learning',
  'Website & Mobile Development',
  'Custom Software & SaaS',
  'General Technology Consultation',
] as const;

export const contactFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(100, 'Name must be 100 characters or fewer.'),
  email: z
    .string()
    .trim()
    .email('Please enter a valid business email address.')
    .max(150, 'Email must be 150 characters or fewer.'),
  company: z
    .string()
    .trim()
    .max(120, 'Company name must be 120 characters or fewer.')
    .optional()
    .default(''),
  serviceInterest: z.enum(serviceInterestOptions, {
    error: 'Please select a project or service interest.',
  }),
  message: z
    .string()
    .trim()
    .min(20, 'Please share a brief overview of your goals (at least 20 characters).')
    .max(2000, 'Message must be 2000 characters or fewer.'),
  consent: z.literal(true, {
    error: 'Please confirm the privacy acknowledgement before submitting.',
  }),
  websiteHoneypot: z.string().max(0).optional().default(''),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
