import { legalReviewNotice, privacySections } from '@/content/legal';
import { buildBreadcrumbSchema } from '@/lib/seo';
import { SpotlightSection } from '@/components/fx/SpotlightSection';
import { Breadcrumbs } from '@/components/ui/Breadcrumbs';
import { SEO } from '@/components/ui/SEO';

export function PrivacyPage() {
  const breadcrumbs = [
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy' },
  ];

  return (
    <>
      <SEO
        title="Privacy Policy | 360 Pro (360 Brokers LLC)"
        description="Privacy Policy draft for 360 Pro, the biohazard remediation and property restoration service of 360 Brokers LLC."
        path="/privacy"
        schemas={[buildBreadcrumbSchema(breadcrumbs)]}
      />

      <SpotlightSection className="pb-12 pt-10 sm:pb-14 sm:pt-14">
        <div className="mx-auto max-w-[1280px] px-4 sm:px-6">
          <Breadcrumbs items={breadcrumbs} dark />
          <h1 className="fluid-h1 mt-5 font-serif font-normal text-white">Privacy Policy</h1>
          <p className="mt-3 max-w-2xl text-sm text-white/75">{legalReviewNotice}</p>
        </div>
      </SpotlightSection>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-3xl space-y-8 px-4 sm:px-6">
          {privacySections.map((sec) => (
            <div key={sec.heading}>
              <h2 className="font-serif text-xl text-ink-navy">{sec.heading}</h2>
              <p className="mt-2.5 text-base leading-relaxed text-charcoal">{sec.body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
