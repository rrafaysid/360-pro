import { useState } from 'react';
import { faqCategories, faqs, type FAQCategory } from '@/content/faqs';
import { buildBreadcrumbSchema, buildFAQPageSchema } from '@/lib/seo';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { CTABand } from '@/components/sections/CTABand';
import { FAQAccordion } from '@/components/sections/FAQAccordion';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { RingMotif } from '@/components/ui/RingMotif';
import { SEO } from '@/components/ui/SEO';
import { cn } from '@/lib/cn';

export function FAQPage() {
  const [selectedCategory, setSelectedCategory] = useState<FAQCategory | 'All'>('All');
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'FAQ', path: '/faq' },
  ];

  const visibleFaqs =
    selectedCategory === 'All'
      ? faqs
      : faqs.filter((item) => item.category === selectedCategory);

  return (
    <>
      <SEO
        title="Frequently Asked Questions | Biohazard Cleanup | 360 Pro"
        description="Answers to 21 common questions about 24/7 response times, discretion, insurance documentation, safety, and biohazard remediation procedures."
        path="/faq"
        schemas={[buildFAQPageSchema(faqs), buildBreadcrumbSchema(breadcrumbs)]}
      />

      <SpotlightSection className="pb-16 pt-10 sm:pb-20 sm:pt-14">
        <RingMotif size={320} variant="subtle" className="absolute -right-24 -top-12 opacity-60" />
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <div className="mt-6 max-w-3xl">
            <p className="eyebrow text-white/75">Questions &amp; Answers</p>
            <h1 className="fluid-h1 mt-3 font-serif font-normal text-white">
              Clear, honest answers
              <span className="mt-1 block italic text-red-soft-glow">when you need them most.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-white/85 sm:text-lg">
              Browse questions grouped by topic—from 3am dispatch availability and neighbor
              discretion to safety steps and insurance documentation.
            </p>
          </div>
        </div>
      </SpotlightSection>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          {/* Category filter pills */}
          <div role="tablist" aria-label="FAQ Categories" className="flex flex-wrap gap-2.5">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'All'}
              onClick={() => setSelectedCategory('All')}
              className={cn(
                'min-h-[44px] rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                selectedCategory === 'All'
                  ? 'bg-ink-navy text-white'
                  : 'border border-ink-navy/15 bg-paper text-ink-navy hover:border-teal',
              )}
            >
              All ({faqs.length})
            </button>
            {faqCategories.map((cat) => {
              const count = faqs.filter((f) => f.category === cat).length;
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={cn(
                    'min-h-[44px] rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                    active
                      ? 'bg-ink-navy text-white'
                      : 'border border-ink-navy/15 bg-paper text-ink-navy hover:border-teal',
                  )}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="mt-10 max-w-4xl">
            <FAQAccordion items={visibleFaqs} defaultOpenIndex={0} />
          </div>
        </div>
      </section>

      <CTABand particlesId="faq-cta-particles" />
    </>
  );
}
