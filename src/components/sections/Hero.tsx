import { useEffect, useState } from 'react';
import { ArrowRight, PhoneCall } from 'lucide-react';
import { getPrimaryPhone } from '@/config/site';
import { useIsFinePointer } from '@/hooks/useMediaQuery';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { ParticlesBackground } from '@/components/fx/ParticlesBackground';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';
import { SiteImage } from '@/components/ui/SiteImage';

export function Hero() {
  const primaryPhone = getPrimaryPhone();
  const reducedMotion = useReducedMotion();
  const finePointer = useIsFinePointer();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (reducedMotion || !finePointer || typeof window === 'undefined') return;
    let raf = 0;
    const onScroll = () => {
      if (!raf) {
        raf = window.requestAnimationFrame(() => {
          setScrollY(Math.min(180, window.scrollY * 0.16));
          raf = 0;
        });
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reducedMotion, finePointer]);

  return (
    <SpotlightSection className="relative flex min-h-[520px] items-start pb-14 pt-9 sm:min-h-[620px] sm:items-center sm:pb-24 sm:pt-16 lg:min-h-[86vh] lg:pb-28">
      {/* Background image with gentle desktop parallax + unified scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
        style={
          !reducedMotion && finePointer
            ? { transform: `translate3d(0, ${scrollY}px, 0) scale(1.06)` }
            : undefined
        }
      >
        <SiteImage
          imageKey="hero-main"
          alt="Spotless, restored modern interior representing calm biohazard remediation"
          priority
          sizes="100vw"
          overlay="none"
          className="h-full w-full opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-ink-navy/95 via-ink-navy/82 to-[#0b333d]/85" />
      </div>

      {/* Ambient lazy-loaded particles */}
      <ParticlesBackground id="hero-particles" density="hero" />

      {/* Decorative rotating 360 open-ring motifs */}
      <RingMotif
        size={480}
        variant="dark"
        className="absolute -right-28 top-1/2 hidden -translate-y-1/2 opacity-80 lg:block"
      />
      <RingMotif
        size={240}
        variant="subtle"
        className="absolute -left-24 -top-16 opacity-60"
      />

      <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-ink-navy-2/80 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-white/90">
            <span className="h-2 w-2 rounded-full bg-red-soft-glow" aria-hidden="true" />
            <span>IICRC Certified &middot; 24/7/365</span>
          </div>

          <h1 className="fluid-h1 mt-6 font-serif font-normal text-white">
            Biohazard remediation,
            <span className="mt-1 block italic text-red-soft-glow">
              handled with care and certainty.
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/85 sm:text-lg">
            When a sudden loss, trauma, or contamination leaves you unsure where to turn, 360 Pro
            responds day or night with discreet, IICRC-certified cleanup and thorough structural
            restoration.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <Button
              href={`tel:${primaryPhone.e164}`}
              variant="primary-red"
              size="lg"
              className="w-full sm:w-auto"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              <span>Call {primaryPhone.display}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Button>

            <Button
              to="/request-callback"
              variant="outline-light"
              size="lg"
              className="w-full sm:w-auto"
            >
              <span>Request a Callback</span>
            </Button>
          </div>
        </div>
      </div>
    </SpotlightSection>
  );
}
