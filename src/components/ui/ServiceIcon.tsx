import { cn } from '@/lib/cn';

interface ServiceIconProps {
  slug: string;
  className?: string;
}

/**
 * Custom 1.5px-stroke SVG icon set with teal accent for the biohazard services.
 */
export function ServiceIcon({ slug, className }: ServiceIconProps) {
  const baseClass = cn('h-7 w-7 shrink-0', className);

  switch (slug) {
    case 'crime-trauma-scene-cleanup':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M14 3.5 22.5 7v6.2c0 5.4-3.6 9.9-8.5 11.3-4.9-1.4-8.5-5.9-8.5-11.3V7L14 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 14h7M14 10.5v7"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'blood-bodily-fluid-cleanup':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M14 4.2c3.8 5 6.8 8.7 6.8 12.2A6.8 6.8 0 1 1 7.2 16.4c0-3.5 3-7.2 6.8-12.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M11.2 17.2a3.3 3.3 0 0 0 3.3 3.1"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'biohazard-cleanup':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="1.5" strokeDasharray="15 4" />
          <circle cx="14" cy="10.2" r="2.7" stroke="#00A8B5" strokeWidth="1.5" />
          <circle cx="10.7" cy="16" r="2.7" stroke="#00A8B5" strokeWidth="1.5" />
          <circle cx="17.3" cy="16" r="2.7" stroke="#00A8B5" strokeWidth="1.5" />
        </svg>
      );
    case 'unattended-death-cleanup':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M5 12.2 14 5l9 7.2V22a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 5 22v-9.8Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M10.5 16.5c1.1-1.2 2.2-1.2 3.5 0s2.4 1.2 3.5 0"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'hoarding-cleanup':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <rect x="4.5" y="6" width="19" height="4.5" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M6.5 10.5v11a1.5 1.5 0 0 0 1.5 1.5h12a1.5 1.5 0 0 0 1.5-1.5v-11"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M11 16.5l2 2 4-4"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'hazardous-waste-removal':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M8.5 6.5h11l1.2 3.5v11.5a1.5 1.5 0 0 1-1.5 1.5H8.8a1.5 1.5 0 0 1-1.5-1.5V10l1.2-3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M7.3 10.5h13.4" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14 13.5v5.2m-2.6-2.6h5.2"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'sewage-contamination-cleanup':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M4.5 11.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 7 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4.5 16.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 7 0"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M4.5 21.5c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 7 0"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'infectious-disease-decontamination':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <circle cx="14" cy="14" r="6.2" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14 4.5v3M14 20.5v3M4.5 14h3M20.5 14h3M7.3 7.3l2.1 2.1M18.6 18.6l2.1 2.1M20.7 7.3l-2.1 2.1M9.4 18.6l-2.1 2.1"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'commercial-biohazard-cleaning':
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <path
            d="M5.5 23V6.5A1.5 1.5 0 0 1 7 5h8a1.5 1.5 0 0 1 1.5 1.5V23M16.5 11H21a1.5 1.5 0 0 1 1.5 1.5V23M3.5 23h21"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 9.5h3M9.5 13.5h3M9.5 17.5h3"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'drywall-cleaning':
    default:
      return (
        <svg viewBox="0 0 28 28" fill="none" className={baseClass} aria-hidden="true">
          <rect x="4.5" y="5.5" width="19" height="17" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M4.5 11.5h19M12 11.5v11" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M15.8 16.5l1.6 1.6 3.2-3.2"
            stroke="#00A8B5"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
