export interface Review {
  id: string;
  author: string;
  roleOrContext: string;
  serviceUsed: string;
  quote: string;
  dateLabel?: string;
  isSample?: boolean;
}

// Keep empty until real, verified client testimonials are provided.
// Never fabricate names, quotes, or ratings.
export const reviews: Review[] = [];

// Shown ONLY when VITE_SHOW_SAMPLE_REVIEWS=true in development for visual layout QA.
export const sampleReviews: Review[] = [
  {
    id: 'sample-1',
    author: 'Sample Property Manager',
    roleOrContext: 'Commercial Facility (Sample Preview)',
    serviceUsed: 'Commercial Biohazard Cleaning',
    quote:
      'SAMPLE PREVIEW ONLY: Replace with verified client feedback before launch. Demonstrates card spacing, typography, and carousel controls.',
    dateLabel: 'Sample Layout',
    isSample: true,
  },
  {
    id: 'sample-2',
    author: 'Sample Family Contact',
    roleOrContext: 'Residential Client (Sample Preview)',
    serviceUsed: 'Biohazard Cleanup',
    quote:
      'SAMPLE PREVIEW ONLY: Replace with verified client feedback before launch. Demonstrates calm multi-card responsiveness on desktop and mobile.',
    dateLabel: 'Sample Layout',
    isSample: true,
  },
  {
    id: 'sample-3',
    author: 'Sample Operations Director',
    roleOrContext: 'Multi-Unit Housing (Sample Preview)',
    serviceUsed: 'Odor Control & Remediation',
    quote:
      'SAMPLE PREVIEW ONLY: Replace with verified client feedback before launch. No AggregateRating schema is emitted without real reviews.',
    dateLabel: 'Sample Layout',
    isSample: true,
  },
];

export function getDisplayReviews(): { items: Review[]; isSamplePreview: boolean } {
  if (reviews.length > 0) {
    return { items: reviews, isSamplePreview: false };
  }
  const showSample =
    typeof import.meta !== 'undefined' && import.meta.env?.VITE_SHOW_SAMPLE_REVIEWS === 'true';
  if (showSample) {
    return { items: sampleReviews, isSamplePreview: true };
  }
  return { items: [], isSamplePreview: false };
}
