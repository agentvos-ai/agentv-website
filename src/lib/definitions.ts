import { z } from 'zod';

export const NewsletterSchema = z.object({
  email: z.string().email('Please enter a valid work email address'),
  source: z.string().optional(),
});

export const LeadCaptureSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid work email address'),
  company: z.string().min(2, 'Organization name is required'),
  role: z.string().min(2, 'Professional role is required'),
  assetTitle: z.string(),
  assetType: z.string(),
});

export const BookDemoSchema = z.object({
  name: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid work email required'),
  company: z.string().min(2, 'Organization is required'),
  focus: z.enum(['Production Monitoring & Tracing', 'Automated Evals & Benchmarking', 'Security & Governance Policies', 'Custom Enterprise Integration']),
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
export type BookDemoData = z.infer<typeof BookDemoSchema>;
export type ContactData = z.infer<typeof ContactSchema>;
