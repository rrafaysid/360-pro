import { z } from 'zod';

const phoneRegex = /^[+]?[\d\s().-]{7,22}$/;

const baseFields = {
  honeypot: z.string().max(0, 'Spam detection triggered').optional().default(''),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Please acknowledge the privacy and non-medical information notice.',
  }),
};

export const callbackFormSchema = z.object({
  ...baseFields,
  name: z.string().trim().min(2, 'Please enter your name (at least 2 characters).').max(120),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(25)
    .regex(phoneRegex, 'Please enter a valid phone number.'),
  bestTime: z.enum(['Immediately (24/7)', 'Morning (8am–12pm)', 'Afternoon (12pm–5pm)', 'Evening (5pm–9pm)']),
  note: z.string().trim().max(1000, 'Please keep your note under 1,000 characters.').optional().default(''),
});

export type CallbackFormValues = z.infer<typeof callbackFormSchema>;

export const quoteFormSchema = z.object({
  ...baseFields,
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(25)
    .regex(phoneRegex, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  service: z.string().trim().min(1, 'Please select a service.'),
  urgency: z.enum(['Emergency now', 'Within 24 hours', 'This week', 'Planning ahead']),
  location: z.string().trim().min(2, 'Please enter the city, state, or country.').max(180),
  propertyType: z.enum([
    'Single-family residence',
    'Apartment / multi-family',
    'Commercial / office',
    'Industrial / facility',
    'Healthcare / institutional',
    'Vehicle / other',
  ]),
  details: z
    .string()
    .trim()
    .min(10, 'Please share a brief description of the situation (at least 10 characters).')
    .max(2000, 'Please keep details under 2,000 characters.'),
});

export type QuoteFormValues = z.infer<typeof quoteFormSchema>;

export const contactFormSchema = z.object({
  ...baseFields,
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(25)
    .regex(phoneRegex, 'Please enter a valid phone number.'),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  topic: z.enum([
    'General inquiry',
    'Service availability',
    'Property management / commercial',
    'Documentation / insurance questions',
    'Other',
  ]),
  message: z
    .string()
    .trim()
    .min(10, 'Please enter a message (at least 10 characters).')
    .max(2000, 'Please keep your message under 2,000 characters.'),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const emergencyFormSchema = z.object({
  ...baseFields,
  name: z.string().trim().min(2, 'Please enter your name.').max(120),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number.')
    .max(25)
    .regex(phoneRegex, 'Please enter a valid phone number.'),
  location: z.string().trim().min(2, 'Please enter the city and state or address area.').max(180),
  description: z
    .string()
    .trim()
    .min(6, 'Please share a brief overview so dispatch can prepare.')
    .max(1500, 'Please keep your description under 1,500 characters.'),
});

export type EmergencyFormValues = z.infer<typeof emergencyFormSchema>;
