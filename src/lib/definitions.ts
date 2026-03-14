import { z } from 'zod';

export const NewsletterSchema = z.object({
  email: z.string().email('Invalid work email address'),
  source: z.string().optional(),
});

export const LeadCaptureSchema = z.object({
  name: z.string().min(2, 'Name is required'),
  email: z.string().email('Invalid work email address'),
  company: z.string().min(2, 'Organization is required'),
  role: z.string().min(2, 'Role is required'),
  assetTitle: z.string(),
  assetType: z.string(),
});

export const ContactSchema = z.object({
  firstName: z.string().min(2, 'First name is required'),
  lastName: z.string().min(2, 'Last name is required'),
  email: z.string().email('Invalid work email address'),
  phone: z.string().optional(),
  company: z.string().optional(),
  title: z.string().optional(),
  industry: z.preprocess((val) => val === '' ? undefined : val, z.enum(['finance', 'healthcare', 'manufacturing', 'telecom', 'government', 'other']).optional()),
  subject: z.string().min(2, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

export type NewsletterData = z.infer<typeof NewsletterSchema>;
export type LeadCaptureData = z.infer<typeof LeadCaptureSchema>;
export type ContactData = z.infer<typeof ContactSchema>;
