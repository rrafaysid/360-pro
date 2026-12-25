export type FAQCategory =
  | 'Procedures'
  | 'Response times'
  | 'Discretion & privacy'
  | 'Insurance & billing'
  | 'Safety';

export interface FAQItem {
  id: string;
  category: FAQCategory;
  question: string;
  answer: string;
  featuredOnHome?: boolean;
}

export const faqCategories: FAQCategory[] = [
  'Response times',
  'Discretion & privacy',
  'Procedures',
  'Insurance & billing',
  'Safety',
];

export const faqs: FAQItem[] = [
  // Response times
  {
    id: 'answer-3am',
    category: 'Response times',
    featuredOnHome: true,
    question: 'Do you answer the phone at 3am?',
    answer:
      'Yes. Our emergency dispatch line is answered 24 hours a day, 7 days a week, including nights, weekends, and holidays. When you call during an urgent situation, you speak directly with dispatch so we can begin coordinating help right away.',
  },
  {
    id: 'how-quickly',
    category: 'Response times',
    featuredOnHome: true,
    question: 'How quickly can you get here?',
    answer:
      'Arrival times depend on your property location, traffic, weather, and whether authorities have released the scene. During your initial call, dispatch provides an honest arrival estimate based on crew availability and your address. We prioritize emergency situations and also coordinate nationwide and international mobilizations by request.',
  },
  {
    id: 'when-can-you-enter',
    category: 'Response times',
    question: 'Can you begin work while police or emergency responders are still on site?',
    answer:
      'No. If law enforcement, fire personnel, or medical examiners are investigating or securing a property, our technicians must wait until officials formally release the scene. Once cleared, we can step in immediately to secure, contain, and remediate the affected area.',
  },
  {
    id: 'how-long-cleanup-takes',
    category: 'Response times',
    question: 'How long does biohazard remediation usually take?',
    answer:
      'Project duration depends on the size of the affected area, which building materials fluids or odors have reached, and whether structural drying or multi-stage odor neutralization is needed. After an on-site assessment, we walk you through an expected timeline before work begins.',
  },

  // Discretion & privacy
  {
    id: 'will-neighbors-know',
    category: 'Discretion & privacy',
    featuredOnHome: true,
    question: 'Will the neighbors know?',
    answer:
      'Protecting your privacy is a core priority. Our crews work quietly, keep equipment staging discreet, limit personnel movement through shared hallways or entrances whenever possible, and treat every assignment as confidential. Please ask dispatch directly about specific site-access or vehicle-staging preferences when you call.',
  },
  {
    id: 'confidentiality',
    category: 'Discretion & privacy',
    question: 'How do you protect family or business confidentiality?',
    answer:
      'Only the personnel directly coordinating and performing your remediation receive site details. We do not discuss client incidents, share property photos publicly, or disclose client names without explicit authorization.',
  },
  {
    id: 'need-to-be-present',
    category: 'Discretion & privacy',
    question: 'Do family members or property staff have to remain on site during cleanup?',
    answer:
      'No. Once access is arranged and the scope is approved, you do not need to stay inside the work zone or watch the process. Many families and property managers prefer to step away while we work and return or receive photo/walkthrough updates upon completion.',
  },
  {
    id: 'owner-or-tenant-coordination',
    category: 'Discretion & privacy',
    question: 'Can you coordinate with landlords, property managers, or executors?',
    answer:
      'Yes. With proper authorization from the property owner, executor, or designated representative, we regularly coordinate access, scope walkthroughs, and completion records with property management teams and commercial facility directors.',
  },

  // Procedures
  {
    id: 'what-does-biohazard-include',
    category: 'Procedures',
    question: 'What is included in professional biohazard remediation?',
    answer:
      'Biohazard remediation goes far beyond surface mopping or standard janitorial cleaning. It includes hazard containment, controlled removal of affected porous materials where needed, thorough cleaning and hospital-grade disinfection of non-porous surfaces, source-level odor treatment, air filtration, and compliant waste packaging.',
  },
  {
    id: 'surface-vs-subfloor',
    category: 'Procedures',
    question: 'Why do subfloors, baseboards, or drywall sometimes need removal?',
    answer:
      'Biological fluids, sewage, and decomposition byproducts migrate along seams beneath flooring, behind baseboards, and into porous drywall or insulation. Cleaning only the visible top surface leaves hidden contamination and persistent odors behind. We inspect structural layers carefully and remove only what cannot be safely decontaminated in place.',
  },
  {
    id: 'odor-removal',
    category: 'Procedures',
    question: 'Can you eliminate strong biological, smoke, or sewage odors permanently?',
    answer:
      'We address odors at the source rather than covering them with heavy fragrances. By removing contaminated porous substrates, deep-cleaning structural surfaces, running HEPA air filtration, and applying IICRC-aligned odor control methods, we neutralize odor-causing compounds rather than masking them.',
  },
  {
    id: 'iicrc-certification-meaning',
    category: 'Procedures',
    question: 'What does your IICRC certification cover?',
    answer:
      '360 Pro holds IICRC certification in good standing across eight disciplines: Water Damage Restoration, Fire & Smoke Damage Restoration, Trauma & Crime Scene, Odor Control, Applied Microbial Remediation, Commercial Drying, Applied Structural Drying, and Carpet Cleaning. This training guides our containment, drying, cleaning, and verification practices.',
  },
  {
    id: 'hoarding-sorting',
    category: 'Procedures',
    question: 'During hoarding cleanup, do you throw everything away?',
    answer:
      'No. We approach hoarding remediation without judgment and work from clear sorting guidelines agreed upon beforehand. Keepsakes, important papers, photographs, and designated valuables are set aside carefully while unsanitary debris, spoiled items, and hazardous materials are cleared safely.',
  },
  {
    id: 'post-cleanup-reconstruction',
    category: 'Procedures',
    question: 'Do you leave the space clean and ready for repairs if materials were removed?',
    answer:
      'Yes. After biological or contaminated material removal, we thoroughly clean, sanitize, and dry the remaining framing or subflooring so the area is safe for occupancy or ready for follow-on repair trades such as drywall finishing or flooring replacement.',
  },

  // Insurance & billing
  {
    id: 'what-does-it-cost',
    category: 'Insurance & billing',
    featuredOnHome: true,
    question: 'What does it cost?',
    answer:
      'Every situation is different, so we do not publish flat rates or price estimates online. The scope depends on affected square footage, impacted building materials, waste volume, odor remediation, and structural drying requirements. Call us 24/7 or request a quote so we can evaluate your specific situation and provide a clear scope.',
  },
  {
    id: 'insurance-coverage',
    category: 'Insurance & billing',
    featuredOnHome: true,
    question: 'Is this covered by insurance?',
    answer:
      'Coverage varies significantly depending on your homeowners, renters, commercial property, or auto policy and the specific event involved. While 360 Pro is not an insurance adjuster and cannot guarantee policy coverage, we provide clear work scopes and completion documentation that property owners often submit to their carrier. Always confirm coverage directly with your insurer.',
  },
  {
    id: 'documentation-provided',
    category: 'Insurance & billing',
    question: 'What kind of documentation do you provide when the job is finished?',
    answer:
      'Upon completion, we provide organized project records outlining the scope of remediation, areas treated, structural drying logs where applicable, and confirmation of completion for your personal records, property files, or insurance correspondence.',
  },

  // Safety
  {
    id: 'family-clean-themselves',
    category: 'Safety',
    featuredOnHome: true,
    question: 'Can family members or staff clean up a biohazard scene themselves?',
    answer:
      'We strongly advise against it. Beyond the emotional toll on family members or untrained staff, biological scenes may contain bloodborne pathogens, bacteria, or aerosolized particulates that household cleaners and standard gloves cannot safely manage. Improper cleaning can also spread contamination deeper into subfloors and HVAC pathways.',
  },
  {
    id: 'first-minutes-before-arrival',
    category: 'Safety',
    question: 'What should we do before your crew arrives?',
    answer:
      'Stay out of the affected room, keep children and pets away, and avoid touching, wiping, or spraying household chemicals onto the area. If it is safe and does not disturb an active investigation, closing interior doors to the affected room can help limit air movement. Call 911 first if anyone is in immediate danger.',
  },
  {
    id: 'commercial-reopening',
    category: 'Safety',
    question: 'Is a commercial space safe to reopen immediately after decontamination?',
    answer:
      'Once our remediation, disinfection, air filtration, and final inspection are complete—and any required dry times or dwell times have passed—we walk through the treated zone with your facility contact so you know the space is ready for normal operations or scheduled repairs.',
  },
  {
    id: 'sewage-vs-clean-water',
    category: 'Safety',
    question: 'Why is sewage backup treated differently from a clean pipe leak?',
    answer:
      'Sewage backups involve Category 3 ("black") water that carries harmful microbes, organic waste, and cross-contamination risks. Unlike a clean supply-line leak, sewage requires strict containment, removal of affected porous materials such as carpet pad and saturated drywall, antimicrobial treatment, and verified structural drying.',
  },
];
