export interface CertificationArea {
  id: string;
  name: string;
  shortDescription: string;
  quoteSlug: string;
}

export interface AdditionalRestorationCard {
  slug: string;
  title: string;
  summary: string;
  areaName: string;
}

export const iicrcCredential = {
  title: 'IICRC-Certified Firm in Good Standing',
  // Factual wording only — no implied endorsement, no invented cert numbers or dates
  statement:
    '360 Pro operates as an IICRC-certified restoration and remediation service in good standing across all eight specialty areas listed below.',
  assetPath: '/brand/iicrc-certification.jpg',
  assetAlt:
    'Excerpt of IICRC certification in good standing listing eight certified restoration and remediation areas',
  // TODO (pending client confirmation): replace placeholder excerpt with full official certificate and verify IICRC trademark/logo display rules
  pendingNotice:
    'Certification excerpt shown for verification; full certificate details pending client upload.',
};

export const certificationsStrip = {
  assetPath: '/brand/certifications-strip.jpg',
  assetAlt: 'IICRC Certified, EPA Lead-Safe Certified Firm, and OSHA Outreach Instructor On Staff badges',
  caption: 'IICRC Certified · EPA Lead-Safe Certified Firm (XXX10-1) · OSHA Outreach Instructor On Staff',
};

export const additionalCredentials = [
  {
    id: 'osha-certified',
    title: 'OSHA Certified',
    subtitle: 'Outreach Instructor On Staff',
    description:
      'Safety-focused remediation practices supported by an OSHA Outreach Instructor on staff across listed departments.',
    // TODO (pending client confirmation): no separate OSHA number was found in the 360broker LLC chat; confirm if an ID should be displayed
    maskedNumber: null as string | null,
  },
  {
    id: 'epa-lead-safe',
    title: 'EPA Lead-Safe Certified Firm',
    subtitle: 'Certified Firm',
    description:
      'EPA Lead-Safe Certified Firm designation displayed on our certification strip alongside IICRC and OSHA credentials.',
    // Masked pending explicit client confirmation to publish the full number in text
    maskedNumber: 'XXX10-1',
  },
];

export const iicrcAreas: CertificationArea[] = [
  {
    id: 'water-damage-restoration',
    name: 'Water Damage Restoration',
    shortDescription:
      'Extraction, moisture mapping, containment, and structural restoration following water intrusion.',
    quoteSlug: 'water-damage-restoration',
  },
  {
    id: 'fire-smoke-damage-restoration',
    name: 'Fire & Smoke Damage Restoration',
    shortDescription:
      'Soot removal, surface cleaning, and smoke odor remediation for fire-affected interiors.',
    quoteSlug: 'fire-smoke-damage-restoration',
  },
  {
    id: 'trauma-crime-scene',
    name: 'Trauma & Crime Scene',
    shortDescription:
      'Compassionate, discreet biological remediation and safe structural restoration.',
    quoteSlug: 'crime-trauma-scene-cleanup',
  },
  {
    id: 'odor-control',
    name: 'Odor Control',
    shortDescription:
      'Source-level odor neutralization targeting persistent biological, smoke, and microbial odors.',
    quoteSlug: 'odor-control',
  },
  {
    id: 'applied-microbial-remediation',
    name: 'Applied Microbial Remediation',
    shortDescription:
      'Controlled containment, removal, and surface treatment for microbial and mold growth.',
    quoteSlug: 'sewage-contamination-cleanup',
  },
  {
    id: 'commercial-drying',
    name: 'Commercial Drying',
    shortDescription:
      'Large-scale dehumidification and airflow management for commercial and institutional spaces.',
    quoteSlug: 'commercial-drying',
  },
  {
    id: 'applied-structural-drying',
    name: 'Applied Structural Drying',
    shortDescription:
      'Psychrometric monitoring and targeted drying of framing, subfloors, and wall cavities.',
    quoteSlug: 'structural-drying',
  },
  {
    id: 'carpet-cleaning',
    name: 'Carpet Cleaning',
    shortDescription:
      'Deep extraction and restorative textile cleaning where soft flooring can be safely preserved.',
    quoteSlug: 'carpet-cleaning',
  },
];

export const additionalRestorationServices: AdditionalRestorationCard[] = [
  {
    slug: 'water-damage-restoration',
    title: 'Water Damage Restoration',
    summary:
      'Rapid water extraction, moisture detection, and structural stabilization to protect framing and finishes.',
    areaName: 'Water Damage Restoration',
  },
  {
    slug: 'fire-smoke-damage-restoration',
    title: 'Fire & Smoke Damage Restoration',
    summary:
      'Careful soot and residue cleaning, air scrubbing, and restoration of smoke-impacted rooms.',
    areaName: 'Fire & Smoke Damage Restoration',
  },
  {
    slug: 'odor-control',
    title: 'Odor Control',
    summary:
      'Targeted source neutralization and air treatment rather than temporary masking fragrances.',
    areaName: 'Odor Control',
  },
  {
    slug: 'structural-commercial-drying',
    title: 'Structural & Commercial Drying',
    summary:
      'Engineered drying programs with daily moisture logs for residential and commercial buildings.',
    areaName: 'Commercial & Applied Structural Drying',
  },
  {
    slug: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    summary:
      'Restorative deep cleaning and sanitation for salvageable carpets and commercial floor coverings.',
    areaName: 'Carpet Cleaning',
  },
];
