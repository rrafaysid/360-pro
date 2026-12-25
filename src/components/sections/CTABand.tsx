import { ArrowRight, PhoneCall } from 'lucide-react';
import { getPrimaryPhone } from '@/config/site';
import { ParticlesBackground } from '@/components/fx/ParticlesBackground';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { Button } from '@/components/ui/Button';
import { RingMotif } from '@/components/ui/RingMotif';

interface CTABandProps {
  eyebrow?: string;
  headline?: string;
  italicAccent?: string;
  description?: string;
  particlesId?: string;
  secondaryTo?: string;
  secondaryLabel?: string;
}

export function CTABand({
  eyebrow = '24/7 Emergency Response',
  headline = 'Need help right now?',
  italicAccent = 'We answer 24/7.',
  description = 'Speak calmly with dispatch anytime—day, night, weekends, or holidays—for immediate guidance or to request a quote.',
  particlesId = 'cta-band-particles',
  secondaryTo = '/request-callback',
  secondaryLabel = 'Request a Callback',
}: CTABandProps) {
  const primaryPhone = getPrimaryPhone();

  return (
    <SpotlightSection className="py-16 sm:py-20">
      <ParticlesBackground id={particlesId} density="band" />
      <RingMotif
        size={360}
        variant="dark"
        className="absolute -left-24 top-1/2 -translate-y-1/2 opacity-55"
      />
      <RingMotif
        size={260}
        variant="subtle"
        className="absolute -bottom-24 -right-12 opacity-60"
      />

      <div className="mx-auto max-w-[1280px] px-4 text-center sm:px-6">
        <p className="eyebrow text-white/75">{eyebrow}</p>
        <h2 className="fluid-h2 mx-auto mt-3 max-w-3xl font-serif font-normal text-white">
          {headline} <span className="italic text-red-soft-glow">{italicAccent}</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
          {description}
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Button href={`tel:${primaryPhone.e164}`} variant="primary-red" size="lg">
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            <span>Call {primaryPhone.display}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Button>
          <Button to={secondaryTo} variant="outline-light" size="lg">
            <span>{secondaryLabel}</span>
          </Button>
        </div>
      </div>
    </SpotlightSection>
  );
}
