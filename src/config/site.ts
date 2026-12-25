export interface SitePhone {
  label: string;
  display: string;
  e164: string;
  primary?: boolean;
}

export interface SiteAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
}

export interface SiteSocial {
  facebook: string;
  instagram: string;
  linkedin: string;
  x: string;
  youtube: string;
  tiktok: string;
}

export interface SiteBank {
  name: string;
  accountName: string;
  routing: string;
  accountNumber: string;
  method: string;
}

export interface SiteConfig {
  name: string;
  descriptor: string;
  parent: string;
  tagline: string;
  phones: SitePhone[];
  email: string;
  address: SiteAddress | null;
  mapQuery: string | null;
  localAreas: string[];
  social: SiteSocial;
  hours: string;
  sisterSite: {
    name: string;
    url: string;
  };
  bank: SiteBank;
  siteUrl: string;
}

const rawEnvUrl =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_SITE_URL
    ? String(import.meta.env.VITE_SITE_URL).replace(/\/+$/, '')
    : '';

export const site: SiteConfig = {
  // Working brand name — update here to rename globally
  name: '360 Pro',
  descriptor: 'Biohazard & Restoration',
  parent: '360 Brokers LLC',
  // TODO (pending client approval): working tagline
  tagline: 'Certified Biohazard Cleanup. Answered 24/7.',
  // Add a second phone object here and it renders automatically across header, footer, mobile bar & schemas
  phones: [
    {
      label: '24/7 Emergency',
      display: '(888) 304-8808',
      e164: '+18883048808',
      primary: true,
    },
    // Optional alternate/local line (uncomment if client wants a secondary line displayed):
    // {
    //   label: 'Local Line',
    //   display: '754-224-0742',
    //   e164: '+17542240742',
    //   primary: false,
    // },
  ],
  email: '360pro27@gmail.com',
  // TODO (pending client confirmation): set { street, city, state, zip } when ready to publish
  address: null,
  // TODO (pending client confirmation): e.g. "Fort Lauderdale, FL" or full street address for map embed
  mapQuery: null,
  // TODO (pending client confirmation): populate local cities/counties to display chips on Service Areas
  localAreas: [],
  social: {
    facebook: '',
    instagram: 'https://www.instagram.com/360pro27?avpt=MXJxNTdmcTU2cWQyYQ==',
    linkedin: '',
    x: '',
    youtube: '',
    tiktok: '',
  },
  hours: 'Emergency response 24/7',
  sisterSite: {
    name: '360 Brokers',
    url: '',
  },
  bank: {
    name: 'PNC Bank',
    accountName: '360 BROKER LLC',
    routing: '021052053',
    accountNumber: '30422898',
    method: 'ACH',
  },
  siteUrl: rawEnvUrl || 'https://360pro.example.com',
};

export function getPrimaryPhone(config: SiteConfig = site): SitePhone {
  return config.phones.find((p) => p.primary) ?? config.phones[0];
}

export function getActiveSocials(config: SiteConfig = site): Array<{ key: keyof SiteSocial; url: string }> {
  return (Object.entries(config.social) as Array<[keyof SiteSocial, string]>)
    .filter(([, url]) => Boolean(url && url.trim()))
    .map(([key, url]) => ({ key, url: url.trim() }));
}

export function formatAddress(address: SiteAddress | null): string | null {
  if (!address) return null;
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
}
