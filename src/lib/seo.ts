import { site, formatAddress } from '@/config/site';
import { iicrcAreas, iicrcCredential } from '@/content/credentials';
import type { FAQItem } from '@/content/faqs';
import type { ServiceItem } from '@/content/services';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildCanonicalUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${site.siteUrl}${cleanPath === '/' ? '/' : cleanPath}`;
}

export function buildLocalBusinessSchema() {
  const formattedAddress = formatAddress(site.address);
  return {
    '@context': 'https://schema.org',
    '@type': ['LocalBusiness', 'EmergencyService'],
    name: site.name,
    legalName: site.parent,
    description:
      'IICRC-certified biohazard remediation, trauma and crime scene cleanup, and property restoration answered 24/7.',
    url: site.siteUrl,
    telephone: site.phones.map((p) => p.e164),
    email: site.email,
    image: `${site.siteUrl}/brand/og-image.png`,
    logo: `${site.siteUrl}/brand/logo-360.png`,
    ...(formattedAddress && site.address
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: site.address.street,
            addressLocality: site.address.city,
            addressRegion: site.address.state,
            postalCode: site.address.zip,
          },
        }
      : {}),
    areaServed: [
      ...(site.localAreas.length > 0
        ? site.localAreas.map((area) => ({ '@type': 'Place', name: area }))
        : []),
      { '@type': 'Country', name: 'United States' },
      { '@type': 'Place', name: 'International (by request)' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday',
        ],
        opens: '00:00',
        closes: '23:59',
      },
    ],
    hasCredential: {
      '@type': 'EducationalOccupationalCredential',
      credentialCategory: 'Industry Certification',
      name: iicrcCredential.title,
      description: `${iicrcCredential.statement} Certified areas: ${iicrcAreas
        .map((a) => a.name)
        .join(', ')}.`,
    },
    // No founder, no AggregateRating without real verified reviews
  };
}

export function buildServiceSchema(service: ServiceItem) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    description: service.seoDescription,
    url: buildCanonicalUrl(`/services/${service.slug}`),
    provider: {
      '@type': 'LocalBusiness',
      name: site.name,
      telephone: site.phones[0]?.e164,
      email: site.email,
    },
    areaServed: [
      ...(site.localAreas.length > 0 ? site.localAreas : []),
      'United States',
      'International (by request)',
    ],
    availableChannel: {
      '@type': 'ServiceChannel',
      servicePhone: {
        '@type': 'ContactPoint',
        telephone: site.phones[0]?.e164,
        contactType: '24/7 Emergency Dispatch',
        availableLanguage: ['English'],
      },
    },
  };
}

export function buildFAQPageSchema(items: Pick<FAQItem, 'question' | 'answer'>[]) {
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

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}
