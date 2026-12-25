import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const publicDir = path.join(root, 'public');
const brandDir = path.join(publicDir, 'brand');

const logoSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
  <circle cx="256" cy="256" r="242" fill="#FFFFFF"/>
  <!-- Outer broken ring: black & charcoal gray arcs with intentional gaps -->
  <g fill="none" stroke-width="26" stroke-linecap="round">
    <path d="M 256 44 A 212 212 0 0 1 446 164" stroke="#111111"/>
    <path d="M 464 224 A 212 212 0 0 1 364 438" stroke="#4A4A4A"/>
    <path d="M 294 464 A 212 212 0 0 1 86 382" stroke="#111111"/>
    <path d="M 52 316 A 212 212 0 0 1 182 58" stroke="#4A4A4A"/>
  </g>
  <!-- Inner subtle hairline arc -->
  <circle cx="256" cy="256" r="174" fill="none" stroke="#E8EFF6" stroke-width="4"/>
  <!-- Teal "360" wordmark -->
  <text
    x="256"
    y="286"
    text-anchor="middle"
    font-family="Inter, Arial, Helvetica, sans-serif"
    font-weight="800"
    font-size="138"
    letter-spacing="-4"
    fill="#00A8B5"
  >360</text>
</svg>
`;

const iicrcSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="960" height="680" viewBox="0 0 960 680">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#FFFFFF"/>
      <stop offset="100%" stop-color="#F5F8FA"/>
    </linearGradient>
  </defs>
  <rect width="960" height="680" rx="24" fill="url(#bg)"/>
  <rect x="24" y="24" width="912" height="632" rx="18" fill="#FFFFFF" stroke="#12263A" stroke-opacity="0.14" stroke-width="2"/>
  <rect x="24" y="24" width="912" height="12" rx="6" fill="#00A8B5"/>

  <text x="68" y="96" font-family="Inter, Arial, sans-serif" font-size="16" font-weight="700" letter-spacing="3" fill="#007C87">CREDENTIAL EXCERPT · WORKING PLACEHOLDER</text>
  <text x="68" y="148" font-family="Georgia, serif" font-size="36" fill="#0B1620">IICRC-Certified in Good Standing</text>
  <text x="68" y="188" font-family="Inter, Arial, sans-serif" font-size="19" fill="#4A4A4A">Certified across the following eight restoration and remediation disciplines:</text>

  <line x1="68" y1="220" x2="892" y2="220" stroke="#E8EFF6" stroke-width="2"/>

  <g font-family="Inter, Arial, sans-serif" font-size="22" font-weight="600" fill="#12263A">
    <circle cx="84" cy="272" r="7" fill="#00A8B5"/>
    <text x="108" y="280">Water Damage Restoration</text>

    <circle cx="84" cy="340" r="7" fill="#00A8B5"/>
    <text x="108" y="348">Fire &amp; Smoke Damage Restoration</text>

    <circle cx="84" cy="408" r="7" fill="#00A8B5"/>
    <text x="108" y="416">Trauma &amp; Crime Scene</text>

    <circle cx="84" cy="476" r="7" fill="#00A8B5"/>
    <text x="108" y="484">Odor Control</text>

    <circle cx="514" cy="272" r="7" fill="#00A8B5"/>
    <text x="538" y="280">Applied Microbial Remediation</text>

    <circle cx="514" cy="340" r="7" fill="#00A8B5"/>
    <text x="538" y="348">Commercial Drying</text>

    <circle cx="514" cy="408" r="7" fill="#00A8B5"/>
    <text x="538" y="416">Applied Structural Drying</text>

    <circle cx="514" cy="476" r="7" fill="#00A8B5"/>
    <text x="538" y="484">Carpet Cleaning</text>
  </g>

  <rect x="68" y="544" width="824" height="72" rx="12" fill="#F5F8FA" stroke="#007C87" stroke-opacity="0.22"/>
  <text x="92" y="576" font-family="Inter, Arial, sans-serif" font-size="15" font-weight="600" fill="#0B1620">360 Pro · 360 Brokers LLC</text>
  <text x="92" y="600" font-family="Inter, Arial, sans-serif" font-size="14" fill="#4A4A4A">Placeholder credential excerpt — swap with client-supplied iicrc-certification.jpg prior to launch.</text>
</svg>
`;

const ogSvg = `
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <linearGradient id="ogBg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1620"/>
      <stop offset="60%" stop-color="#12263A"/>
      <stop offset="100%" stop-color="#0A3944"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#ogBg)"/>
  <circle cx="980" cy="315" r="240" fill="none" stroke="#35D6E0" stroke-opacity="0.18" stroke-width="5" stroke-dasharray="180 48 120 45"/>
  <circle cx="980" cy="315" r="185" fill="none" stroke="#FFFFFF" stroke-opacity="0.12" stroke-width="3" stroke-dasharray="90 36 140 50"/>

  <text x="90" y="165" font-family="Inter, Arial, sans-serif" font-size="22" font-weight="700" letter-spacing="4" fill="#35D6E0">IICRC CERTIFIED · 24/7/365 DISPATCH</text>
  <text x="90" y="255" font-family="Georgia, serif" font-size="68" fill="#FFFFFF">360 Pro</text>
  <text x="90" y="325" font-family="Georgia, serif" font-style="italic" font-size="44" fill="#35D6E0">Biohazard Remediation &amp; Restoration</text>
  <text x="90" y="405" font-family="Inter, Arial, sans-serif" font-size="28" fill="#E8EFF6">Discreet, compassionate cleanup answered 24/7 by 360 Brokers LLC.</text>

  <rect x="90" y="470" width="330" height="66" rx="33" fill="#C8423F"/>
  <text x="255" y="512" text-anchor="middle" font-family="Inter, Arial, sans-serif" font-size="26" font-weight="700" fill="#FFFFFF">Call (888) 304-8808</text>
</svg>
`;

async function main() {
  await fs.mkdir(brandDir, { recursive: true });

  const logoBuf = Buffer.from(logoSvg);
  await sharp(logoBuf).resize(512, 512).png().toFile(path.join(brandDir, 'logo-360.png'));
  await sharp(logoBuf).resize(192, 192).png().toFile(path.join(brandDir, 'icon-192.png'));
  await sharp(logoBuf).resize(512, 512).png().toFile(path.join(brandDir, 'icon-512.png'));
  await sharp(logoBuf).resize(180, 180).png().toFile(path.join(publicDir, 'apple-touch-icon.png'));
  await sharp(logoBuf).resize(32, 32).png().toFile(path.join(publicDir, 'favicon-32x32.png'));
  await sharp(logoBuf).resize(16, 16).png().toFile(path.join(publicDir, 'favicon-16x16.png'));

  await sharp(Buffer.from(iicrcSvg))
    .jpeg({ quality: 90, mozjpeg: true })
    .toFile(path.join(brandDir, 'iicrc-certification.jpg'));

  await sharp(Buffer.from(ogSvg))
    .png()
    .toFile(path.join(brandDir, 'og-image.png'));

  console.log('Generated brand assets in public/brand/ and favicons in public/.');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
