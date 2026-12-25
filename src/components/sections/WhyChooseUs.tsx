import { Check, ShieldCheck } from 'lucide-react';
import { whyChoosePoints } from '@/content/company';
import { MotionReveal } from '@/components/fx/MotionReveal';
import { Button } from '@/components/ui/Button';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SiteImage } from '@/components/ui/SiteImage';

export function WhyChooseUs() {
  return (
    <section className="py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <MotionReveal className="lg:col-span-6">
            <SectionHeading
              eyebrow="Why 360 Pro"
              title="Clinical standards paired with"
              italicAccent="human steadiness."
              subtitle="Families, property managers, and institutions trust 360 Pro because we combine IICRC-certified rigor with calm, respectful communication."
            />

            <ul className="mt-8 space-y-3.5">
              {whyChoosePoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-teal/15 text-teal-deep">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="text-base leading-relaxed text-ink">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Button to="/about" variant="outline-dark" size="md">
                About 360 Pro
              </Button>
              <Button to="/request-quote" variant="teal" size="md">
                Request a Quote
              </Button>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.1} className="lg:col-span-6">
            <div className="relative pb-6 sm:pr-6">
              <div className="overflow-hidden rounded-panel shadow-elevated">
                <SiteImage
                  imageKey="about-team"
                  alt="360 Pro remediation technicians in protective gear inspecting a restored space"
                  sizes="(max-width: 1024px) 100vw, 600px"
                  overlay="navy-teal"
                  className="aspect-[16/11] w-full"
                />
              </div>

              {/* Overlapping credential card */}
              <div className="mt-4 rounded-card border border-ink-navy/10 bg-white p-5 shadow-elevated sm:absolute sm:bottom-0 sm:right-0 sm:mt-0 sm:max-w-xs">
                <div className="flex items-start gap-3">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink-navy text-teal-glow">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-serif text-base font-bold text-ink-navy">
                      360 Brokers LLC Family
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-charcoal">
                      Company-led accountability with 24/7 dispatch, documented scopes, and zero
                      outsourced call centers.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
