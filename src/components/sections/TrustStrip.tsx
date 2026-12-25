import { Award, Clock, FileCheck2, HeartHandshake } from 'lucide-react';
import { MotionReveal } from '@/components/fx/MotionReveal';

const trustItems = [
  {
    icon: Clock,
    title: '24/7/365 Response',
    detail: 'Answered live day, night, weekends, and holidays.',
  },
  {
    icon: Award,
    title: 'IICRC Certified (8 Areas)',
    detail: 'Certified in good standing across eight core disciplines.',
  },
  {
    icon: HeartHandshake,
    title: 'Discreet & Compassionate',
    detail: 'Calm, respectful crews protecting family and business privacy.',
  },
  {
    icon: FileCheck2,
    title: 'Documented Process',
    detail: 'Clear scope records and completion logs for owners and insurers.',
  },
];

export function TrustStrip() {
  return (
    <section aria-label="Core trust assurances" className="py-12 sm:py-16">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {trustItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <MotionReveal key={item.title} delay={idx * 0.06}>
                <div className="group flex h-full items-start gap-4 rounded-card border border-ink-navy/10 bg-paper p-5 transition-all duration-300 hover:-translate-y-1 hover:border-teal/40 hover:bg-white hover:shadow-soft">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-mist text-teal-deep shadow-sm transition-all duration-300 group-hover:rotate-3 group-hover:scale-105 group-hover:bg-teal group-hover:text-white group-hover:shadow-teal-glow">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="font-sans text-base font-semibold text-ink-navy">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal">{item.detail}</p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
