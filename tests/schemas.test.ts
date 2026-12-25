import { describe, expect, it } from 'vitest';
import {
  callbackFormSchema,
  contactFormSchema,
  emergencyFormSchema,
  quoteFormSchema,
} from '../shared/schemas/forms';

describe('Form validation schemas', () => {
  it('validates a valid callback submission', () => {
    const res = callbackFormSchema.safeParse({
      name: 'Jordan Rivera',
      phone: '(888) 304-8808',
      bestTime: 'Immediately (24/7)',
      note: 'Need discreet assistance in hallway.',
      honeypot: '',
      consent: true,
    });
    expect(res.success).toBe(true);
  });

  it('rejects callback submission when honeypot is filled or consent missing', () => {
    const spam = callbackFormSchema.safeParse({
      name: 'Jordan Rivera',
      phone: '(888) 304-8808',
      bestTime: 'Immediately (24/7)',
      honeypot: 'http://spam.example',
      consent: true,
    });
    expect(spam.success).toBe(false);

    const noConsent = callbackFormSchema.safeParse({
      name: 'Jordan Rivera',
      phone: '(888) 304-8808',
      bestTime: 'Immediately (24/7)',
      honeypot: '',
      consent: false,
    });
    expect(noConsent.success).toBe(false);
  });

  it('validates quote form with preselected service slug', () => {
    const res = quoteFormSchema.safeParse({
      name: 'Alex Morgan',
      phone: '+1 754-555-0199',
      email: 'alex@example.com',
      service: 'biohazard-cleanup',
      urgency: 'Within 24 hours',
      location: 'Fort Lauderdale, FL',
      propertyType: 'Commercial / office',
      details: 'Conference wing requires biological decontamination after an incident.',
      honeypot: '',
      consent: true,
    });
    expect(res.success).toBe(true);
  });

  it('validates contact and emergency forms', () => {
    const contact = contactFormSchema.safeParse({
      name: 'Pat Taylor',
      phone: '754-555-0144',
      email: 'pat@example.com',
      topic: 'General inquiry',
      message: 'Question regarding multi-unit property documentation.',
      honeypot: '',
      consent: true,
    });
    expect(contact.success).toBe(true);

    const emergency = emergencyFormSchema.safeParse({
      name: 'Casey Quinn',
      phone: '754-555-0188',
      location: 'Miami, FL',
      description: 'Sewage backup in ground-floor utility corridor.',
      honeypot: '',
      consent: true,
    });
    expect(emergency.success).toBe(true);
  });
});
