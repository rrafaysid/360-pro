import { describe, expect, it } from 'vitest';
import { formatAddress, getActiveSocials, getPrimaryPhone, site } from '../src/config/site';
import { additionalCredentials, iicrcAreas } from '../src/content/credentials';
import { faqs } from '../src/content/faqs';
import { getDisplayReviews, reviews } from '../src/content/reviews';
import { getServiceBySlug, services, visibleServices } from '../src/content/services';

describe('Site config & content integrity', () => {
  it('exposes primary phone in phones array and formats empty placeholders cleanly', () => {
    const primary = getPrimaryPhone(site);
    expect(primary.e164).toBe('+18883048808');
    expect(primary.display).toBe('(888) 304-8808');
    expect(site.email).toBe('360pro27@gmail.com');
    expect(site.bank.name).toBe('PNC Bank');
    expect(site.bank.accountName).toBe('360 BROKER LLC');
    expect(site.bank.routing).toBe('021052053');
    expect(site.bank.accountNumber).toBe('30422898');
    expect(formatAddress(null)).toBeNull();
    expect(
      formatAddress({ street: '100 Main St', city: 'Miami', state: 'FL', zip: '33131' }),
    ).toBe('100 Main St, Miami, FL 33131');
    expect(getActiveSocials(site)).toEqual([
      {
        key: 'instagram',
        url: 'https://www.instagram.com/360pro27?avpt=MXJxNTdmcTU2cWQyYQ==',
      },
    ]);
  });

  it('keeps exactly 10 visible services and hides medical-waste-transportation', () => {
    expect(visibleServices).toHaveLength(10);
    const hidden = services.find((s) => s.slug === 'medical-waste-transportation');
    expect(hidden).toBeDefined();
    expect(hidden?.visible).toBe(false);
    expect(getServiceBySlug('medical-waste-transportation')).toBeUndefined();
    expect(getServiceBySlug('suicide-cleanup')).toBeUndefined();
  });

  it('includes 8 IICRC areas, OSHA & EPA credentials, and 20+ FAQs', () => {
    expect(iicrcAreas).toHaveLength(8);
    expect(additionalCredentials.some((c) => c.id === 'osha-certified')).toBe(true);
    expect(additionalCredentials.some((c) => c.id === 'epa-lead-safe')).toBe(true);
    expect(faqs.length).toBeGreaterThanOrEqual(20);
  });

  it('keeps reviews empty in production config without fabricated entries', () => {
    expect(reviews).toHaveLength(0);
    const display = getDisplayReviews();
    expect(display.items).toHaveLength(0);
    expect(display.isSamplePreview).toBe(false);
  });
});
