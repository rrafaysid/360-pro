import { Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import {
  additionalCredentials,
  certificationsStrip,
  iicrcAreas,
  iicrcCredential,
} from '@/content/credentials';
import { MotionReveal } from '@/components/fx/MotionReveal';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { SectionHeading } from '@/components/ui/SectionHeading';

export function CredentialsGrid() {
  return (
    <SpotlightSection className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Elevated, gently tilted certification excerpt */}
          <MotionReveal className="lg:col-span-5">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-teal/25 to-blue-subtle/25 blur-xl"
              />
              <div className="relative overflow-hidden rounded-panel border border-white/15 bg-white p-3 shadow-elevated transition-transform duration-300 lg:-rotate-1 lg:hover:rotate-0">
                <img
                  src={iicrcCredential.assetPath}
                  alt={iicrcCredential.assetAlt}
                  loading="lazy"
                  className="h-auto w-full rounded-xl object-cover"
                />
                <div className="mt-3 flex items-center justify-between gap-3 rounded-xl bg-paper px-4 py-2.5 text-xs text-charcoal">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-ink-navy">
                    <ShieldCheck className="h-4 w-4 text-teal-deep" aria-hidden="true" />
                    IICRC Certified in Good Standing
                  </span>
                  <span className="text-[0.7rem] text-charcoal/80">8 Specialty Areas</span>
                </div>
              </div>
            </div>
          </MotionReveal>

          {/* 8 live-text areas */}
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Verified Standards"
              title="IICRC-certified across"
              italicAccent="eight specialized disciplines."
              subtitle={iicrcCredential.statement}
              dark
            />

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {iicrcAreas.map((area, idx) => (
                <MotionReveal key={area.id} delay={idx * 0.05}>
                  <div className="group flex h-full items-start gap-3 rounded-card border border-white/10 bg-ink-navy-2/85 p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-glow/45 hover:shadow-teal-glow">
                    <CheckCircle2
                      className="mt-0.5 h-5 w-5 shrink-0 text-teal-glow transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="font-sans text-sm font-semibold text-white">{area.name}</h3>
                      <p className="mt-1 text-xs leading-relaxed text-white/70">
                        {area.shortDescription}
                      </p>
                    </div>
                  </div>
                </MotionReveal>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Certifications: OSHA & EPA Lead-Safe */}
        <MotionReveal className="mt-10">
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            {additionalCredentials.map((cred) => (
              <div
                key={cred.id}
                className="flex items-start gap-3.5 rounded-card border border-white/15 bg-ink-navy-2/90 p-5 lg:col-span-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-teal/15 text-teal-glow">
                  <Award className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-sans text-sm font-semibold text-white">{cred.title}</h3>
                  <p className="text-xs font-medium text-teal-glow">
                    {cred.subtitle}
                    {cred.maskedNumber ? ` · ${cred.maskedNumber}` : ''}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-white/70">
                    {cred.description}
                  </p>
                </div>
              </div>
            ))}

            <div className="flex flex-col items-center justify-center rounded-card border border-white/15 bg-white p-4 shadow-soft lg:col-span-4">
              <img
                src={certificationsStrip.assetPath}
                alt={certificationsStrip.assetAlt}
                width={480}
                height={160}
                loading="lazy"
                className="h-14 w-auto object-contain sm:h-16"
              />
            </div>
          </div>
        </MotionReveal>

        {/* Marquee strip of the 8 areas (pauses on hover, static under reduced motion) */}
        <div
          aria-label="Certified restoration disciplines"
          className="marquee-track mt-14 overflow-hidden rounded-full border border-white/10 bg-ink-navy-2/70 py-3"
        >
          <div className="marquee-content flex w-max animate-marquee items-center gap-6 whitespace-nowrap px-4 motion-reduce:w-full motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:whitespace-normal">
            {[...iicrcAreas, ...iicrcAreas].map((area, idx) => (
              <span
                key={`${area.id}-${idx}`}
                className="inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.14em] text-white/85"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-teal-glow" aria-hidden="true" />
                <span>{area.name}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </SpotlightSection>
  );
}
