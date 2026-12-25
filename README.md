# 360 Pro — Biohazard Remediation & Property Restoration

Static multi-page web application for **360 Pro** (a service of **360 Brokers LLC**), built with React 18, TypeScript, Vite, Tailwind CSS, React Router v6, and `vite-react-ssg` for full static HTML prerendering on GoDaddy cPanel or any static web host.

There is **no backend** and **no payment processing**. All inquiry, callback, quote, and emergency dispatch forms submit directly from the browser via EmailJS (or degrade gracefully with click-to-call prompts when EmailJS keys are omitted).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Optional: configure EmailJS & site URL
cp .env.example .env

# 3. Start local dev server
npm run dev

# 4. Run unit tests (schemas & config)
npm test

# 5. Build static prerendered output into dist/
npm run build

# 6. Preview static build locally
npm run preview
```

---

## Environment Variables (`.env`)

Copy `.env.example` to `.env`:

- `VITE_SITE_URL` — Canonical production domain without trailing slash (e.g. `https://360pro.com`), used for `<link rel="canonical">`, Open Graph tags, `sitemap.xml`, and `robots.txt`.
- `VITE_EMAILJS_SERVICE_ID` — EmailJS service ID.
- `VITE_EMAILJS_PUBLIC_KEY` — EmailJS public key.
- `VITE_EMAILJS_TEMPLATE_CALLBACK` — Template ID for Callback Request forms.
- `VITE_EMAILJS_TEMPLATE_QUOTE` — Template ID for Quote Request forms.
- `VITE_EMAILJS_TEMPLATE_CONTACT` — Template ID for General Contact forms.
- `VITE_EMAILJS_TEMPLATE_EMERGENCY` — Template ID for Urgent Emergency forms.
- `VITE_GOOGLE_MAPS_EMBED_URL` — Optional Google Maps embed URL override.
- `VITE_SHOW_SAMPLE_REVIEWS` — Dev-only flag (`false` in production) to preview testimonial carousel layout.

### EmailJS Setup

1. Create an account at [EmailJS](https://www.emailjs.com/) and connect an email service sending to `360pro27@gmail.com`.
2. Create four templates (`callback`, `quote`, `contact`, `emergency`) referencing variables:
   - Common: `{{name}}`, `{{phone}}`, `{{form_kind}}`, `{{subject_prefix}}`, `{{submitted_at}}`
   - Callback: `{{best_time}}`, `{{note}}`
   - Quote: `{{email}}`, `{{service}}`, `{{urgency}}`, `{{location}}`, `{{property_type}}`, `{{details}}`
   - Contact: `{{email}}`, `{{topic}}`, `{{message}}`
   - Emergency: `{{location}}`, `{{description}}`
3. Add the IDs to `.env` before running `npm run build`.

---

## How to Edit Site Content & Configuration

- **Brand name, phones, email, address, areas, socials, sister site:** Edit [`src/config/site.ts`](src/config/site.ts). Adding a second phone object to `site.phones[]` automatically updates the top utility bar, header, mobile action sheet, footer, contact page, emergency page, and JSON-LD schemas.
- **Services:** Edit [`src/content/services.ts`](src/content/services.ts). Set `visible: true` on `medical-waste-transportation` only after required state/federal permits are confirmed.
- **FAQs:** Edit [`src/content/faqs.ts`](src/content/faqs.ts).
- **Reviews:** Add verified client reviews to `reviews` in [`src/content/reviews.ts`](src/content/reviews.ts).
- **Brand Assets:** Replace the placeholder files in `public/brand/logo-360.png` and `public/brand/iicrc-certification.jpg` with the exact supplied client files before launch. Run `node scripts/process-images.mjs` if adding/updating photos in `assets-raw/`.

---

## Deploying to GoDaddy cPanel (`public_html`)

1. Set production values in `.env` (especially `VITE_SITE_URL`).
2. Run `npm run build`. This prerenders every route into `dist/` (e.g. `dist/index.html`, `dist/about/index.html`, `dist/services/*/index.html`), copies `public/.htaccess`, and generates `dist/sitemap.xml`, `dist/robots.txt`, and `dist/404.html`.
3. Open **GoDaddy cPanel → File Manager → `public_html`**.
4. Upload all **contents inside `dist/`** (including hidden dotfile `.htaccess`) directly into `public_html/`.
5. Once your SSL certificate is active, you may add an HTTPS redirect rule to `.htaccess`.
