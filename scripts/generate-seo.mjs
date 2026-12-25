import fs from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const publicDir = path.join(root, 'public');

const siteUrl = (process.env.VITE_SITE_URL || 'https://360pro.example.com').replace(/\/+$/, '');

// Parse visible service slugs directly from src/content/services.ts so sitemap stays single-source-of-truth
async function getVisibleServiceSlugs() {
  const src = await fs.readFile(path.join(root, 'src', 'content', 'services.ts'), 'utf8');
  const blocks = src.split(/\{\s*\n\s*code:\s*'SVC \//);
  const slugs = [];
  for (const block of blocks.slice(1)) {
    const slugMatch = block.match(/slug:\s*'([^']+)'/);
    const visibleMatch = block.match(/visible:\s*(true|false)/);
    if (slugMatch && visibleMatch && visibleMatch[1] === 'true') {
      slugs.push(slugMatch[1]);
    }
  }
  return slugs;
}

async function main() {
  const serviceSlugs = await getVisibleServiceSlugs();
  const staticRoutes = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/emergency', priority: '0.95', changefreq: 'weekly' },
    { path: '/services', priority: '0.9', changefreq: 'weekly' },
    ...serviceSlugs.map((slug) => ({
      path: `/services/${slug}`,
      priority: '0.85',
      changefreq: 'monthly',
    })),
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/service-areas', priority: '0.8', changefreq: 'monthly' },
    { path: '/faq', priority: '0.8', changefreq: 'monthly' },
    { path: '/contact', priority: '0.8', changefreq: 'monthly' },
    { path: '/request-callback', priority: '0.75', changefreq: 'monthly' },
    { path: '/request-quote', priority: '0.75', changefreq: 'monthly' },
    { path: '/privacy', priority: '0.3', changefreq: 'yearly' },
    { path: '/terms', priority: '0.3', changefreq: 'yearly' },
  ];

  const today = new Date().toISOString().split('T')[0];

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${staticRoutes
  .map(
    (r) => `  <url>
    <loc>${siteUrl}${r.path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;

  const robotsTxt = `User-agent: *
Allow: /

Sitemap: ${siteUrl}/sitemap.xml
`;

  await fs.writeFile(path.join(publicDir, 'sitemap.xml'), sitemapXml, 'utf8');
  await fs.writeFile(path.join(publicDir, 'robots.txt'), robotsTxt, 'utf8');

  try {
    await fs.access(distDir);
    await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');
    await fs.writeFile(path.join(distDir, 'robots.txt'), robotsTxt, 'utf8');

    // Ensure dist/404.html exists from prerendered index or root fallback
    const fourOhFourNested = path.join(distDir, '404', 'index.html');
    const fourOhFourOut = path.join(distDir, '404.html');
    try {
      const html404 = await fs.readFile(fourOhFourNested, 'utf8');
      await fs.writeFile(fourOhFourOut, html404, 'utf8');
    } catch {
      const rootHtml = await fs.readFile(path.join(distDir, 'index.html'), 'utf8');
      await fs.writeFile(fourOhFourOut, rootHtml, 'utf8');
    }
  } catch {
    // dist does not exist yet
  }

  console.log(`Generated sitemap.xml (${staticRoutes.length} routes) and robots.txt.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
