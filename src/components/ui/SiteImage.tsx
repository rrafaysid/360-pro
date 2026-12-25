import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { cn } from '@/lib/cn';

export interface SiteImageProps {
  imageKey: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  sizes?: string;
  overlay?: 'none' | 'navy-teal' | 'subtle';
}

const IMAGE_KEYS = new Set([
  'hero-main',
  'about-team',
  'emergency-dispatch',
  'process-triage',
  'process-assessment',
  'process-remediation',
  'process-verification',
  'svc-crime-trauma',
  'svc-blood-fluid',
  'svc-biohazard',
  'svc-unattended-death',
  'svc-hoarding',
  'svc-hazardous-waste',
  'svc-sewage',
  'svc-infectious-disease',
  'svc-commercial',
  'svc-drywall',
]);

export function SiteImage({
  imageKey,
  alt,
  className,
  imgClassName,
  priority = false,
  sizes = '(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 800px',
  overlay = 'navy-teal',
}: SiteImageProps) {
  const [failed, setFailed] = useState(false);
  const hasAsset = IMAGE_KEYS.has(imageKey) && !failed;

  const avifSrcSet = `/images/${imageKey}-480.avif 480w, /images/${imageKey}-768.avif 768w, /images/${imageKey}-1280.avif 1280w, /images/${imageKey}-1920.avif 1920w`;
  const webpSrcSet = `/images/${imageKey}-480.webp 480w, /images/${imageKey}-768.webp 768w, /images/${imageKey}-1280.webp 1280w, /images/${imageKey}-1920.webp 1920w`;

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-gradient-to-br from-ink-navy via-ink-navy-2 to-teal-deep',
        className,
      )}
    >
      {hasAsset ? (
        <picture>
          <source type="image/avif" srcSet={avifSrcSet} sizes={sizes} />
          <source type="image/webp" srcSet={webpSrcSet} sizes={sizes} />
          <img
            src={`/images/${imageKey}-1280.webp`}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            {...(priority ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
            onError={() => setFailed(true)}
            className={cn('h-full w-full object-cover', imgClassName)}
          />
        </picture>
      ) : (
        <div
          aria-label={alt}
          role="img"
          className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-ink-navy via-ink-navy-2 to-[#0b4b55] p-6 text-white/80"
        >
          <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full border border-teal-glow/30 bg-teal/15 text-teal-glow">
            <ShieldCheck className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="text-center text-xs font-medium uppercase tracking-widest text-white/70">
            360 Pro Certified Care
          </span>
        </div>
      )}

      {overlay === 'navy-teal' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-ink-navy/75 via-ink-navy-2/35 to-teal/25"
        />
      )}
      {overlay === 'subtle' && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/55 via-transparent to-transparent"
        />
      )}
    </div>
  );
}
