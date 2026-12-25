export interface ProcessStage {
  step: string;
  title: string;
  summary: string;
  detail: string;
  imageKey: string;
}

export interface CompanyValue {
  title: string;
  description: string;
  iconName: 'HeartHandshake' | 'EyeOff' | 'ShieldCheck' | 'FileCheck2';
}

export const processStages: ProcessStage[] = [
  {
    step: '01',
    title: 'Call & triage',
    summary: 'Speak directly with 24/7 dispatch.',
    detail:
      'We listen calmly, confirm whether emergency personnel have released the scene, gather basic property details, and mobilize the right crew.',
    imageKey: 'process-triage',
  },
  {
    step: '02',
    title: 'On-site assessment',
    summary: 'Containment and clear scope plan.',
    detail:
      'Technicians arrive in appropriate PPE, establish safety boundaries, evaluate affected structural materials, and walk you through the plan before work starts.',
    imageKey: 'process-assessment',
  },
  {
    step: '03',
    title: 'Remediation',
    summary: 'Thorough removal and decontamination.',
    detail:
      'Using IICRC-aligned methods, we safely remove biological hazards, clean and sanitize affected surfaces, address odors at the source, and dry structural cavities.',
    imageKey: 'process-remediation',
  },
  {
    step: '04',
    title: 'Verification & documentation',
    summary: 'Final walkthrough and clear records.',
    detail:
      'We inspect treated zones, confirm the space is clean and ready for restoration or re-occupancy, and provide clear work records for your files or insurer.',
    imageKey: 'process-verification',
  },
];

export const companyValues: CompanyValue[] = [
  {
    title: 'Respect',
    description:
      'Every property represents real people and real circumstances. We communicate gently, never rush decisions, and treat your home or facility with care.',
    iconName: 'HeartHandshake',
  },
  {
    title: 'Discretion',
    description:
      'Privacy matters during difficult moments. Our crews prioritize quiet, respectful work practices and keep sensitive details strictly confidential.',
    iconName: 'EyeOff',
  },
  {
    title: 'Thoroughness',
    description:
      'Surface wiping is not enough when fluids or pathogens penetrate subfloors, drywall, or trim. We address hidden pathways systematically.',
    iconName: 'ShieldCheck',
  },
  {
    title: 'Documentation',
    description:
      'Property managers, commercial teams, and families often need organized records. We maintain clear scope notes and completion documentation.',
    iconName: 'FileCheck2',
  },
];

export const whyChoosePoints = [
  '24/7 live emergency dispatch answered day and night, weekends and holidays',
  'IICRC-certified in good standing across eight remediation and restoration disciplines',
  'Calm, compassionate technicians trained for sensitive residential and commercial scenes',
  'Structured containment, air filtration, and source-level decontamination workflows',
  'Clear scope walkthroughs and organized completion records for owners and insurers',
  'Local dispatch supported by nationwide U.S. and international mobilization by request',
];
