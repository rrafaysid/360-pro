import { site } from '@/config/site';

export type FormKind = 'callback' | 'quote' | 'contact' | 'emergency';

const DEFAULT_SERVICE_ID = 'service_llmpyoa';
const DEFAULT_TEMPLATE_ID = 'template_ek3i9x4';
const DEFAULT_PUBLIC_KEY = 'bxvMrV-G0MQx21sCc';

function getEmailJsConfig(kind: FormKind) {
  const env = import.meta.env;
  const serviceId = env.VITE_EMAILJS_SERVICE_ID || DEFAULT_SERVICE_ID;
  const publicKey = env.VITE_EMAILJS_PUBLIC_KEY || DEFAULT_PUBLIC_KEY;
  const kindTemplate: Record<FormKind, string | undefined> = {
    callback: env.VITE_EMAILJS_TEMPLATE_CALLBACK,
    quote: env.VITE_EMAILJS_TEMPLATE_QUOTE,
    contact: env.VITE_EMAILJS_TEMPLATE_CONTACT,
    emergency: env.VITE_EMAILJS_TEMPLATE_EMERGENCY,
  };
  const templateId = kindTemplate[kind] || env.VITE_EMAILJS_TEMPLATE_ID || DEFAULT_TEMPLATE_ID;
  return { serviceId, templateId, publicKey };
}

/**
 * Map every site form into the unified EmailJS template variables:
 * {{site_name}}, {{from_name}}, {{from_email}}, {{phone}}, {{subject}}, {{message}}, {{sent_at}}
 */
export function buildTemplateParams(
  kind: FormKind,
  payload: Record<string, string>,
): Record<string, string> {
  const sentAt = new Date().toLocaleString('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  if (kind === 'callback') {
    return {
      site_name: site.name,
      from_name: payload.name || 'Not provided',
      from_email: payload.email || 'Not provided (callback request)',
      phone: payload.phone || 'Not provided',
      subject: 'Callback Request',
      message: [
        `Form: Callback Request`,
        `Best time to call: ${payload.best_time || 'Anytime'}`,
        `Note: ${payload.note || 'None provided'}`,
      ].join('\n'),
      sent_at: sentAt,
    };
  }

  if (kind === 'quote') {
    return {
      site_name: site.name,
      from_name: payload.name || 'Not provided',
      from_email: payload.email || 'Not provided',
      phone: payload.phone || 'Not provided',
      subject: `Quote Request — ${payload.service || 'General Service'}`,
      message: [
        `Form: Quote Request`,
        `Service: ${payload.service || 'Not specified'}`,
        `Urgency: ${payload.urgency || 'Not specified'}`,
        `Location: ${payload.location || 'Not specified'}`,
        `Property type: ${payload.property_type || 'Not specified'}`,
        '',
        `Details:`,
        payload.details || 'None provided',
      ].join('\n'),
      sent_at: sentAt,
    };
  }

  if (kind === 'emergency') {
    return {
      site_name: site.name,
      from_name: payload.name || 'Not provided',
      from_email: payload.email || 'Not provided (urgent dispatch)',
      phone: payload.phone || 'Not provided',
      subject: 'URGENT: 24/7 Emergency Dispatch',
      message: [
        `Form: URGENT Emergency Dispatch`,
        `Location: ${payload.location || 'Not specified'}`,
        '',
        `Description:`,
        payload.description || 'None provided',
      ].join('\n'),
      sent_at: sentAt,
    };
  }

  return {
    site_name: site.name,
    from_name: payload.name || 'Not provided',
    from_email: payload.email || 'Not provided',
    phone: payload.phone || 'Not provided',
    subject: payload.topic ? `General Inquiry — ${payload.topic}` : 'General Inquiry',
    message: payload.message || 'None provided',
    sent_at: sentAt,
  };
}

export interface EmailSendResult {
  ok: boolean;
  reason: 'sent' | 'not_configured' | 'cooldown' | 'error';
  message: string;
}

const COOLDOWN_MS = 20_000;
const lastSubmitMap = new Map<FormKind, number>();

export function isEmailJsConfigured(kind: FormKind): boolean {
  const { serviceId, templateId, publicKey } = getEmailJsConfig(kind);
  return Boolean(serviceId && publicKey && templateId);
}

export function resetEmailCooldownForTests(): void {
  lastSubmitMap.clear();
}

export async function sendFormEmail(
  kind: FormKind,
  payload: Record<string, string>,
): Promise<EmailSendResult> {
  const now = Date.now();
  const last = lastSubmitMap.get(kind);
  if (last && now - last < COOLDOWN_MS) {
    const remaining = Math.ceil((COOLDOWN_MS - (now - last)) / 1000);
    return {
      ok: false,
      reason: 'cooldown',
      message: `Please wait ${remaining} seconds before submitting another request, or call us directly 24/7.`,
    };
  }

  const { serviceId, templateId, publicKey } = getEmailJsConfig(kind);

  if (!serviceId || !publicKey || !templateId) {
    return {
      ok: false,
      reason: 'not_configured',
      message:
        'Online form delivery is not yet configured on this preview. Please call our 24/7 line directly so dispatch can assist you immediately.',
    };
  }

  try {
    const { default: emailjs } = await import('@emailjs/browser');
    const templateParams = buildTemplateParams(kind, payload);
    await emailjs.send(serviceId, templateId, templateParams, { publicKey });
    lastSubmitMap.set(kind, now);
    return {
      ok: true,
      reason: 'sent',
      message:
        kind === 'emergency'
          ? 'Your urgent dispatch notice has been sent. For immediate assistance, please also call our 24/7 phone line.'
          : 'Thank you. Your request has been sent to our dispatch team and we will follow up promptly.',
    };
  } catch {
    return {
      ok: false,
      reason: 'error',
      message:
        'We could not deliver your form automatically right now. Please call our 24/7 number directly so we can help immediately.',
    };
  }
}
