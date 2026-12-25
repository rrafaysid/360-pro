import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const rawDir = path.join(root, 'assets-raw');
const outDir = path.join(root, 'public', 'images');
const artifactDir = String.raw`C:\Users\Moizzz\.gemini\antigravity\brain\5d1e2da9-bb57-4386-9060-194d1f5c7b83`;

const widths = [480, 768, 1280, 1920];

const sources = [
  {
    key: 'hero-main',
    type: 'local',
    src: path.join(artifactDir, 'hero_main_1796922231580.jpg'),
    description: 'Spotless modern living space at twilight with navy and teal accents',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (hero_main)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'about-team',
    type: 'local',
    src: path.join(artifactDir, 'about_team_1796922252890.jpg'),
    description: 'Two remediation specialists in unbranded navy PPE and respirators inspecting a corridor',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (about_team)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'svc-blood-fluid',
    type: 'local',
    src: path.join(artifactDir, 'svc_blood_fluid_1796922243794.jpg'),
    description: 'Teal nitrile-gloved technician inspecting hardwood floor seams with digital moisture meter',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (svc_blood_fluid)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'svc-unattended-death',
    type: 'local',
    src: path.join(artifactDir, 'svc_unattended_death_1796922239060.jpg'),
    description: 'Commercial hydroxyl air purification unit in a spotless empty hardwood-floor living room',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (svc_unattended_death)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'svc-hazardous-waste',
    type: 'local',
    src: path.join(artifactDir, 'svc_hazardous_waste_1796922247996.jpg'),
    description: 'Clean sealed containment drums and rigid transport totes in an organized staging bay',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (svc_hazardous_waste)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'svc-sewage',
    type: 'local',
    src: path.join(artifactDir, 'svc_sewage_1796922226272.jpg'),
    description: 'Commercial teal dehumidifiers and axial air movers drying exposed structural framing',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (svc_sewage)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'svc-infectious-disease',
    type: 'local',
    src: path.join(artifactDir, 'svc_infectious_disease_1796922239808.jpg'),
    description: 'PPE-clad technician sanitizing a modern glass-and-oak commercial conference table',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (svc_infectious_disease)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'svc-crime-trauma',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1528908929486-dfaa209c6986?auto=format&fit=crop&w=1920&q=85',
    description: 'Calm, spotless white bedroom interior in soft morning daylight',
    photographer: 'Spencer',
    sourceUrl: 'https://unsplash.com/photos/powered-off-floor-lamp-beside-comforter-HHWwqWV6d5k',
    license: 'Unsplash License (free commercial use)',
  },
  {
    key: 'svc-biohazard',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1669101283561-642d16d924ba?auto=format&fit=crop&w=1920&q=85',
    description: 'Technicians in protective masks and nitrile gloves in a clean clinical environment',
    photographer: 'Toon Lambrechts',
    sourceUrl: 'https://unsplash.com/photos/a-couple-of-people-wearing-gloves-and-masks-and-gloves-RkG7wp75b48',
    license: 'Unsplash License (free commercial use)',
  },
  {
    key: 'svc-hoarding',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1682888813913-e13f18692019?auto=format&fit=crop&w=1920&q=85',
    description: 'Bright, freshly cleared and spotless kitchen with white cabinets and marble island',
    photographer: 'Zac Gudakov',
    sourceUrl: 'https://unsplash.com/photos/a-large-kitchen-with-a-marble-island-and-white-cabinets-o-uPDNNSsDA',
    license: 'Unsplash License (free commercial use)',
  },
  {
    key: 'svc-commercial',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1774953037913-af0cf688491a?auto=format&fit=crop&w=1920&q=85',
    description: 'Spotless modern commercial office lounge and architectural lobby interior',
    photographer: 'Aalo Lens',
    sourceUrl: 'https://unsplash.com/photos/modern-office-lounge-area-with-contemporary-furniture-QVVHV24DA_o',
    license: 'Unsplash License (free commercial use)',
  },
  {
    key: 'svc-drywall',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1599619585752-c3edb42a414c?auto=format&fit=crop&w=1920&q=85',
    description: 'Clean interior wall finishing and paint restoration preparation tools',
    photographer: 'Karl Solano',
    sourceUrl: 'https://unsplash.com/photos/paint-roller-in-white-paint-tray-eQ-8iUrb07g',
    license: 'Unsplash License (free commercial use)',
  },
  {
    key: 'emergency-dispatch',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1788894499164-2df2512adaed?auto=format&fit=crop&w=1920&q=85',
    description: 'Calm residential property exterior at dusk representing discreet 24/7 response arrival',
    photographer: 'Ashwini Chaudhary(Monty)',
    sourceUrl: 'https://unsplash.com/photos/stone-house-with-lights-at-dusk-DtaVz98_C2I',
    license: 'Unsplash License (free commercial use)',
  },
  // Process stage images (cleanly mapped to distinct verified visuals)
  {
    key: 'process-triage',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1512054502232-10a0a035d672?auto=format&fit=crop&w=1920&q=85',
    description: 'Minimalist phone and calm workspace representing 24/7 dispatch intake',
    photographer: 'Ben Kolde',
    sourceUrl: 'https://unsplash.com/photos/space-gray-iphone-x-near-green-succulent-xdLXPic3Wfk',
    license: 'Unsplash License (free commercial use)',
  },
  {
    key: 'process-assessment',
    type: 'local',
    src: path.join(artifactDir, 'svc_blood_fluid_1796922243794.jpg'),
    description: 'On-site structural moisture & pathway assessment with digital meter',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (shared with svc_blood_fluid)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'process-remediation',
    type: 'local',
    src: path.join(artifactDir, 'svc_infectious_disease_1796922239808.jpg'),
    description: 'Certified PPE containment and systematic decontamination',
    photographer: 'AI-Generated Original Asset (360 Pro)',
    sourceUrl: 'Generated in-workspace (shared with svc_infectious_disease)',
    license: 'Original project asset — pending client approval',
  },
  {
    key: 'process-verification',
    type: 'remote',
    url: 'https://images.unsplash.com/photo-1630699375895-fe5996d163ee?auto=format&fit=crop&w=1920&q=85',
    description: 'Clean, bright restored interior verified ready for occupancy',
    photographer: 'Point3D Commercial Imaging Ltd.',
    sourceUrl: 'https://unsplash.com/photos/white-wooden-door-on-white-painted-wall-6GruB-1L9kE',
    license: 'Unsplash License (free commercial use)',
  },
];

async function downloadToRaw(item) {
  const dest = path.join(rawDir, `${item.key}.jpg`);
  if (item.type === 'local') {
    await fs.copyFile(item.src, dest);
    return dest;
  }

  const res = await fetch(item.url);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${item.key} from ${item.url}: ${res.status}`);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(dest, buf);
  return dest;
}

async function main() {
  await fs.mkdir(rawDir, { recursive: true });
  await fs.mkdir(outDir, { recursive: true });

  const markdownRows = [];

  for (const item of sources) {
    console.log(`Processing ${item.key}...`);
    const rawPath = await downloadToRaw(item);
    const input = sharp(rawPath).rotate();

    for (const w of widths) {
      const h = Math.round((w * 10) / 16);
      const resized = input.clone().resize(w, h, { fit: 'cover', position: 'centre' });
      await resized
        .clone()
        .webp({ quality: 82 })
        .toFile(path.join(outDir, `${item.key}-${w}.webp`));
      await resized
        .clone()
        .avif({ quality: 62 })
        .toFile(path.join(outDir, `${item.key}-${w}.avif`));
    }

    markdownRows.push(
      `| \`${item.key}\` | ${item.description} | ${item.photographer} | ${item.sourceUrl} | ${item.license} | Pending client approval |`,
    );
  }

  const imagesMd = `# Image Inventory & Licensing Log — 360 Pro

All photography and generated visuals are stored locally in \`public/images/\` in responsive \`480\`, \`768\`, \`1280\`, and \`1920\` px \`.webp\` and \`.avif\` formats (no hotlinking). Every asset is non-graphic and dignified.

> **Action for Client:** Review each asset below before final launch. Replace \`public/brand/logo-360.png\` and \`public/brand/iicrc-certification.jpg\` with your exact supplied files.

## Brand Assets (\`public/brand/\`)

| File | Description | Source | Status |
|---|---|---|---|
| \`public/brand/logo-360.png\` | Circular "360" brand mark (teal "360" inside black/gray arc ring) | Generated working placeholder matching spec | **Replace with exact client-supplied PNG** |
| \`public/brand/iicrc-certification.jpg\` | IICRC good-standing excerpt listing 8 areas | Generated working placeholder matching spec | **Replace with client-supplied JPG & confirm IICRC usage rules** |
| \`public/brand/og-image.png\` | Open Graph social share banner (1200×630) | Generated from brand palette & spec | Pending client approval |

## Responsive Site Imagery (\`public/images/\`)

| Image Key | Visual Description | Creator / Photographer | Source URL / Origin | License | Approval Status |
|---|---|---|---|---|---|
${markdownRows.join('\n')}
`;

  await fs.writeFile(path.join(root, 'IMAGES.md'), imagesMd, 'utf8');
  console.log(`Processed ${sources.length} image sets into public/images/ and wrote IMAGES.md.`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
