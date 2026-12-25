import { useState } from 'react';
import { m } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { processStages } from '@/content/company';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SiteImage } from '@/components/ui/SiteImage';
import { cn } from '@/lib/cn';

export function ProcessStepper() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const reducedMotion = useReducedMotion();
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

  const hoverProgress = activeIndex !== null ? (activeIndex + 1) / processStages.length : 1;

  return (
    <section ref={ref} className="bg-paper py-16 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <SectionHeading
          eyebrow="How It Works"
          title="A calm, documented process from"
          italicAccent="first call to final sign-off."
          subtitle="You do not have to figure out the next step alone. Here is how our team handles every assignment."
          align="center"
        />

        {/* Desktop horizontal line draw */}
        <div className="relative mt-14">
          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%] top-7 hidden h-0.5 bg-ink-navy/10 lg:block"
          >
            <m.div
              className="h-full origin-left bg-gradient-to-r from-teal-deep via-teal to-blue-subtle"
              initial={{ scaleX: reducedMotion ? 1 : 0 }}
              animate={{
                scaleX: reducedMotion || inView ? hoverProgress : 0,
              }}
              transition={{ duration: reducedMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-6">
            {processStages.map((stage, idx) => {
              const isHighlighted = activeIndex !== null && idx <= activeIndex;
              return (
                <div
                  key={stage.step}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onMouseLeave={() => setActiveIndex(null)}
                  className="group relative flex gap-4 lg:flex-col lg:gap-0"
                >
                  {/* Mobile vertical connecting line */}
                  {idx < processStages.length - 1 && (
                    <div
                      aria-hidden="true"
                      className="absolute bottom-0 left-7 top-14 w-0.5 bg-teal/25 lg:hidden"
                    />
                  )}

                  {/* Stepper Node */}
                  <div className="relative z-10 flex shrink-0 items-center lg:mb-6 lg:justify-center">
                    <div
                      className={cn(
                        'relative flex h-14 w-14 items-center justify-center rounded-full border-2 bg-white font-serif text-lg font-bold transition-all duration-300',
                        isHighlighted || activeIndex === idx
                          ? 'border-teal bg-teal text-white shadow-teal-glow scale-105'
                          : 'border-teal-deep/40 text-ink-navy group-hover:border-teal',
                      )}
                    >
                      {activeIndex === idx && !reducedMotion && (
                        <span
                          aria-hidden="true"
                          className="animate-pulse-ring absolute inset-0 rounded-full border-2 border-teal"
                        />
                      )}
                      <span>{stage.step}</span>
                    </div>
                  </div>

                  {/* Card content */}
                  <div className="flex-1 rounded-card border border-ink-navy/10 bg-white p-5 shadow-soft transition-all duration-300 group-hover:-translate-y-1 group-hover:border-teal/40 group-hover:shadow-elevated">
                    <div className="mb-4 overflow-hidden rounded-xl">
                      <SiteImage
                        imageKey={stage.imageKey}
                        alt={`${stage.title} — ${stage.summary}`}
                        sizes="(max-width: 1024px) 100vw, 280px"
                        overlay="navy-teal"
                        className="h-36 w-full"
                        imgClassName="transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <p
                      aria-hidden="true"
                      className="font-serif text-3xl font-bold leading-none text-blue-subtle/80"
                    >
                      {stage.step}
                    </p>
                    <h3 className="mt-2 font-serif text-lg text-ink-navy">{stage.title}</h3>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-teal-deep">
                      {stage.summary}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-charcoal">{stage.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
