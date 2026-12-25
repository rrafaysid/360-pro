import { expect, test } from '@playwright/test';

const allRoutes = [
  '/',
  '/about',
  '/services',
  '/services/crime-trauma-scene-cleanup',
  '/services/blood-bodily-fluid-cleanup',
  '/services/biohazard-cleanup',
  '/services/unattended-death-cleanup',
  '/services/hoarding-cleanup',
  '/services/hazardous-waste-removal',
  '/services/sewage-contamination-cleanup',
  '/services/infectious-disease-decontamination',
  '/services/commercial-biohazard-cleaning',
  '/services/drywall-cleaning',
  '/emergency',
  '/service-areas',
  '/faq',
  '/contact',
  '/request-callback',
  '/request-quote',
  '/privacy',
  '/terms',
];

test.describe('360 Pro smoke & responsive QA', () => {
  test('every route loads without console/page errors or horizontal overflow', async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(`console.error: ${msg.text()}`);
      }
    });

    await page.setViewportSize({ width: 1440, height: 900 });
    for (const route of allRoutes) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const h1 = page.locator('h1').first();
      await expect(h1).toBeVisible();

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Horizontal overflow on ${route} at 1440px`).toBe(false);
    }

    // Check hidden medical-waste-transportation renders 404
    await page.goto('/services/medical-waste-transportation', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('h1')).toContainText("couldn't find");

    expect(errors).toEqual([]);
  });

  test('request-quote preselects ?service= and contact ACH details toggle works', async ({
    page,
  }) => {
    await page.goto('/request-quote?service=hoarding-cleanup', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('#qf-service')).toHaveValue('hoarding-cleanup');

    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    await expect(page.getByText('Pay by Bank Transfer (ACH)')).toBeVisible();
    await expect(page.getByText('021052053')).toHaveCount(0);
    await page.getByRole('button', { name: 'Show bank details' }).click();
    await expect(page.getByText('021052053')).toBeVisible();
    await expect(page.getByText('30422898')).toBeVisible();
  });

  test('quote form validates and sends expected EmailJS template params', async ({ page }) => {
    let capturedBody = '';
    // Intercept any EmailJS network calls so no real email is sent during tests
    await page.route('https://api.emailjs.com/**', async (route) => {
      capturedBody = route.request().postData() ?? '';
      await route.fulfill({
        status: 200,
        contentType: 'text/plain',
        body: 'OK',
      });
    });

    await page.goto('/request-callback', { waitUntil: 'networkidle' });
    await page.fill('#cb-name', 'Test Contact');
    await page.fill('#cb-phone', '(888) 304-8808');
    await page.fill('#cb-note', 'Smoke test callback check');
    await page.check('#cb-consent');
    await page.click('button[type="submit"]');

    const banner = page.locator('[role="status"]');
    await expect(banner).toBeVisible();
    await expect(banner).toContainText('Your request has been sent');
    expect(capturedBody).toContain('service_llmpyoa');
    expect(capturedBody).toContain('template_ek3i9x4');
    expect(capturedBody).toContain('from_name');
    expect(capturedBody).toContain('site_name');
    expect(capturedBody).toContain('sent_at');
  });

  test('mobile viewports have no horizontal scroll and above-the-fold call CTA', async ({
    page,
  }) => {
    for (const width of [360, 390, 768, 1024]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(overflow, `Horizontal overflow at ${width}px`).toBe(false);
    }

    await page.setViewportSize({ width: 360, height: 640 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    const heroCall = page.locator('main a[href^="tel:"]').first();
    await expect(heroCall).toBeVisible();
    const box = await heroCall.boundingBox();
    expect(box).not.toBeNull();
    if (box) {
      expect(box.y + box.height).toBeLessThanOrEqual(640);
    }
  });
});
