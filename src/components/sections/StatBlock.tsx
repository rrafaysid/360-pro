import { useInView } from 'react-intersection-observer';
import { visibleServices } from '@/content/services';
import { useCountUp } from '@/hooks/useCountUp';
import { MotionReveal } from '@/components/fx/MotionReveal';

export function StatBlock() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.25 });
  const iicrcCount = useCountUp(8, inView, 800);
  const serviceCount = useCountUp(visibleServices.length, inView, 900);

  const stats = [
    {
      value: '24/7',
      label: 'Emergency Dispatch',
      note: 'Live answer day, night & holidays',
    },
    {
      value: `${iicrcCount}`,
      label: 'IICRC Certification Areas',
      note: 'In good standing across core trades',
    },
    {
      value: `${serviceCount}`,
      label: 'Specialized Services',
      note: 'Trauma, biohazard & decontamination',
    },
    {
      value: "U.S. + Int'l",
      label: 'Mobilization Reach',
      note: 'Local response plus request dispatch',
    },
  ];

  return (
    <section ref={ref} aria-label="Verified capability highlights" className="bg-paper py-14 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, idx) => (
            <MotionReveal key={stat.label} delay={idx * 0.06}>
              <div className="flex h-full flex-col justify-between rounded-card border border-ink-navy/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:shadow-elevated">
                <div>
                  <p className="font-serif text-4xl font-bold tracking-tight text-teal-deep sm:text-5xl">
                    {stat.value}
                  </p>
                  <p className="mt-2 font-sans text-base font-semibold text-ink-navy">
                    {stat.label}
                  </p>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-charcoal">{stat.note}</p>
              </div>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
