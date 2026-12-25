import { Head } from 'vite-react-ssg';
import { site } from '@/config/site';
import { buildCanonicalUrl } from '@/lib/seo';

interface SEOProps {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
  ogType?: 'website' | 'article';
  schemas?: Array<Record<string, unknown>>;
}

export function SEO({
  title,
  description,
  path,
  noindex = false,
  ogType = 'website',
  schemas = [],
}: SEOProps) {
  const canonical = buildCanonicalUrl(path);
  const ogImage = `${site.siteUrl}/brand/og-image.png`;

  return (
    <Head>
      <html lang="en" />
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={canonical} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:site_name" content={`${site.name} | ${site.parent}`} />
      <meta property="og:type" content={ogType} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:image" content={ogImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* JSON-LD Structured Data */}
      {schemas.map((schema, index) => (
        <script key={index} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Head>
  );
}
