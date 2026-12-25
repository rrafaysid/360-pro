export type ServiceGroupId = 'biohazard-trauma' | 'cleanup-decontamination';

export interface ServiceProcessStep {
  title: string;
  description: string;
}

export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface CrisisSupportNote {
  heading: string;
  body: string;
  lifelineLabel: string;
  lifelineNumber: string;
}

export interface ServiceItem {
  code: string;
  slug: string;
  title: string;
  shortTitle: string;
  group: ServiceGroupId;
  groupLabel: string;
  visible: boolean;
  oneLiner: string;
  heroPromise: string;
  seoTitle: string;
  seoDescription: string;
  imageKey: string;
  overviewParagraphs: string[];
  coversIntro: string;
  coversItems: string[];
  processSteps: ServiceProcessStep[];
  whenToCallIntro: string;
  whenToCallScenarios: string[];
  discretionNote: string;
  crisisSupport?: CrisisSupportNote;
  faqs: ServiceFAQ[];
  relatedSlugs: string[];
}

export const serviceGroups: Array<{ id: ServiceGroupId; label: string; description: string }> = [
  {
    id: 'biohazard-trauma',
    label: 'Biohazard & Trauma',
    description:
      'Compassionate, discreet biological remediation for families, property owners, and public agencies.',
  },
  {
    id: 'cleanup-decontamination',
    label: 'Cleanup & Decontamination',
    description:
      'Structured containment, pathogen disinfection, sewage extraction, and material restoration.',
  },
];

export const services: ServiceItem[] = [
  {
    code: 'SVC / 01',
    slug: 'crime-trauma-scene-cleanup',
    title: 'Crime & Trauma Scene Cleanup',
    shortTitle: 'Crime & Trauma Scene',
    group: 'biohazard-trauma',
    groupLabel: 'Biohazard & Trauma',
    visible: true,
    oneLiner:
      'Discreet, IICRC-aligned remediation after violent or traumatic events, restoring a space to safe condition.',
    heroPromise:
      'Once authorities release a property, families and owners should never have to carry the burden of cleanup alone. We restore the space calmly, thoroughly, and discreetly.',
    seoTitle: 'Crime & Trauma Scene Cleanup | 24/7 | 360 Pro',
    seoDescription:
      'Compassionate, IICRC-certified crime and trauma scene cleanup answered 24/7. Discreet biological remediation for homes and businesses.',
    imageKey: 'svc-crime-trauma',
    overviewParagraphs: [
      'After law enforcement or emergency responders complete their work, property owners and loved ones are often left facing an overwhelming environment. Standard housekeeping services are neither equipped nor trained to address biological materials, porous structural penetration, or the emotional weight of a traumatic event.',
      '360 Pro steps in quietly once the property is cleared for entry. Guided by our IICRC Trauma & Crime Scene certification, our technicians isolate affected rooms, remove compromised materials when necessary, sanitize structural surfaces, and neutralize lingering odors so the space can be safely re-entered or repaired.',
      'Throughout the process, we communicate directly with family representatives, property managers, or executors at a pace that respects what you are navigating—never rushing, never speaking insensitively, and never leaving incomplete work behind.',
    ],
    coversIntro:
      'Every trauma scene is unique. Before work begins, we inspect visible surfaces as well as adjacent seams, subfloors, and trim to ensure nothing hidden is overlooked.',
    coversItems: [
      'Containment setup and air filtration to protect unaffected rooms',
      'Safe removal of blood and biological fluids from hard and porous surfaces',
      'Controlled removal of saturated flooring, padding, baseboards, or drywall where needed',
      'Hospital-grade disinfection of framing, subfloors, fixtures, and contact surfaces',
      'Source-level odor neutralization and compliant packaging of biological waste',
      'Final walkthrough and organized completion records for owners or insurers',
    ],
    processSteps: [
      {
        title: 'Confirm clearance & dispatch',
        description:
          'Speak with 24/7 dispatch to confirm law enforcement has released the property and schedule an immediate or planned arrival.',
      },
      {
        title: 'Containment & safety evaluation',
        description:
          'Technicians establish discrete work boundaries, inspect affected materials, and explain the remediation scope clearly.',
      },
      {
        title: 'Biological removal & material extraction',
        description:
          'Visible biological matter and non-salvageable porous materials are carefully removed and packaged for compliant handling.',
      },
      {
        title: 'Deep sanitization & odor control',
        description:
          'Exposed structural surfaces and surrounding touchpoints undergo multi-stage disinfection and air scrubbing.',
      },
      {
        title: 'Final inspection & documentation',
        description:
          'We verify the cleanliness and safety of every treated zone and provide clear documentation of the completed work.',
      },
    ],
    whenToCallIntro:
      'Contact 360 Pro as soon as first responders indicate the property will be released—or even beforehand so we can prepare dispatch while you wait.',
    whenToCallScenarios: [
      'Residential homes, apartments, or rental units following an assault, accident, or police response',
      'Commercial offices, retail properties, or parking areas after a traumatic injury',
      'Vehicles or garages affected by trauma where safe interior remediation is required',
      'Properties requiring tear-gas or chemical-agent residue cleanup alongside biological decontamination',
    ],
    discretionNote:
      'We understand neighbors, tenants, and coworkers do not need to know why our team is present. Our crews work calmly, keep staging understated, and treat every conversation with strict confidentiality.',
    faqs: [
      {
        question: 'When can 360 Pro enter a crime scene?',
        answer:
          'We can arrive on standby or schedule entry immediately after investigating officers formally release the scene back to the property owner or authorized representative.',
      },
      {
        question: 'Do family members need to walk through the room first?',
        answer:
          'No. If you prefer not to enter the affected room, an authorized contact can grant access and let our technicians evaluate and document the scope calmly.',
      },
      {
        question: 'Can you clean fingerprint dust or chemical residue left during an investigation?',
        answer:
          'Yes. Alongside biological remediation, we can clean investigative powders and surface residues from surrounding fixtures and walls.',
      },
      {
        question: 'How is pricing determined for trauma cleanup?',
        answer:
          'Every situation is different. Scope depends on the affected rooms, materials impacted, and waste volume. Call us 24/7 or request a quote for a clear assessment.',
      },
    ],
    relatedSlugs: ['blood-bodily-fluid-cleanup', 'biohazard-cleanup', 'unattended-death-cleanup'],
  },
  {
    code: 'SVC / 02',
    slug: 'blood-bodily-fluid-cleanup',
    title: 'Blood & Bodily Fluid Cleanup',
    shortTitle: 'Blood & Bodily Fluid',
    group: 'biohazard-trauma',
    groupLabel: 'Biohazard & Trauma',
    visible: true,
    oneLiner:
      'Removal and decontamination beyond surface wiping, including materials the fluids reached.',
    heroPromise:
      'Blood and bodily fluids travel fast beneath seams, grout, and flooring. We trace every pathway and restore affected spaces safely without exposing loved ones or staff.',
    seoTitle: 'Blood & Bodily Fluid Cleanup | 24/7 | 360 Pro',
    seoDescription:
      'Safe, thorough blood and bodily fluid cleanup beyond surface wiping. IICRC-certified biological decontamination answered 24/7.',
    imageKey: 'svc-blood-fluid',
    overviewParagraphs: [
      'Even a small medical emergency or workplace injury can leave blood or bodily fluids across tile grout, carpet backing, wood seams, or vehicle interiors. Wiping visible spots with household sprays rarely eliminates pathogens that have soaked beneath the surface.',
      '360 Pro inspects both the visible zone and the hidden layers underneath. Using moisture and fluid-tracing techniques, our trained technicians determine where porous materials can be saved through deep extraction and where subfloor, pad, or drywall sections must be removed for complete safety.',
      'Whether the incident occurred in a family kitchen, a senior-living suite, a hotel room, or a commercial warehouse, we respond quickly, protect unaffected areas, and restore peace of mind.',
    ],
    coversIntro:
      'Our blood and bodily fluid remediation protocol addresses both immediate health risks and structural preservation.',
    coversItems: [
      'Pathway inspection along flooring seams, baseboards, grout lines, and subfloors',
      'Targeted containment to prevent cross-contamination into hallways or HVAC vents',
      'Deep sanitization of hard surfaces, cabinetry, fixtures, and furnishings where salvageable',
      'Controlled removal of contaminated carpet padding, upholstery, or porous backing',
      'Antimicrobial treatment, air filtration, and odor neutralization',
      'Compliant containment and disposal of biohazardous materials',
    ],
    processSteps: [
      {
        title: 'Rapid triage & access plan',
        description:
          'Call our 24/7 line to describe the location and surface types so we arrive prepared with the right containment gear.',
      },
      {
        title: 'Subsurface pathway check',
        description:
          'We evaluate how far fluids migrated beneath flooring seams, trim, or soft furnishings before establishing the cleanup plan.',
      },
      {
        title: 'Containment & extraction',
        description:
          'Affected porous items are safely isolated and removed while non-porous materials are pre-cleaned systematically.',
      },
      {
        title: 'Pathogen-grade disinfection',
        description:
          'Surfaces receive thorough cleaning followed by appropriate disinfectant contact time and air scrubbing.',
      },
      {
        title: 'Verification walkthrough',
        description:
          'We confirm treated zones are dry, clean, odor-free, and safe for family members, residents, or employees.',
      },
    ],
    whenToCallIntro:
      'Reach out anytime blood or bodily fluids are present outside a controlled healthcare disposal workflow.',
    whenToCallScenarios: [
      'Home medical emergencies, falls, or chronic-care incidents on carpet or hardwood',
      'Workplace or industrial injuries in warehouses, kitchens, or commercial restrooms',
      'Hospitality, apartment, or rental turnovers involving biological spills',
      'Personal or fleet vehicles requiring safe interior biological decontamination',
    ],
    discretionNote:
      'Medical emergencies happen unexpectedly and without warning. Our crew arrives with calm professionalism, avoids unnecessary disruption, and helps restore normalcy quickly.',
    faqs: [
      {
        question: 'Why is household bleach not enough for blood cleanup?',
        answer:
          'Bleach is rapidly neutralized by organic matter, damages wood and textiles, and cannot reach fluids trapped beneath carpet pad, grout, or baseboard seams.',
      },
      {
        question: 'Can hardwood floors or tile be saved after a spill?',
        answer:
          'Often yes, depending on finish integrity and how long fluids remained. We evaluate seams carefully before recommending extraction or selective replacement.',
      },
      {
        question: 'How soon should cleanup happen after an incident?',
        answer:
          'Prompt remediation limits fluid migration into subfloors and reduces odor development, though we can safely remediate older stains and dried residue as well.',
      },
    ],
    relatedSlugs: ['biohazard-cleanup', 'crime-trauma-scene-cleanup', 'infectious-disease-decontamination'],
  },
  {
    code: 'SVC / 03',
    slug: 'biohazard-cleanup',
    title: 'Biohazard Cleanup',
    shortTitle: 'Biohazard Cleanup',
    group: 'biohazard-trauma',
    groupLabel: 'Biohazard & Trauma',
    visible: true,
    oneLiner:
      'Safe removal of biological materials and decontamination of the affected space.',
    heroPromise:
      'Biological hazards demand trained containment, certified methods, and steady hands. We handle every step safely so you do not put yourself or others at risk.',
    seoTitle: 'Biohazard Cleanup Services | 24/7 | 360 Pro',
    seoDescription:
      'IICRC-certified biohazard cleanup and decontamination for residential, commercial, and institutional properties. Answered 24/7.',
    imageKey: 'svc-biohazard',
    overviewParagraphs: [
      'A biohazard event can arise from many circumstances—medical incidents, animal or pest waste accumulation, sewage contamination, unattended passing, or industrial accidents. What unites them all is the presence of biological agents that pose genuine health hazards when disturbed without training.',
      '360 Pro provides comprehensive biohazard cleanup anchored in IICRC-certified disciplines including Trauma & Crime Scene remediation, Applied Microbial Remediation, Odor Control, and Structural Drying. Instead of rushing through a visual wipe-down, we apply structured containment, personal protective protocols, and thorough surface verification.',
      'From single residential rooms to multi-unit apartment buildings and commercial facilities, our team delivers calm, reliable decontamination and organized documentation.',
    ],
    coversIntro:
      'Our biohazard remediation scope adapts to the specific biological material, surface porosity, and occupancy needs of your property.',
    coversItems: [
      'Site hazard isolation and negative-air or barrier containment where appropriate',
      'Removal of organic matter, animal waste, or contaminated porous materials',
      'Multi-step cleaning and disinfection of structural and high-touch surfaces',
      'HEPA air filtration to capture airborne particulates during work',
      'Odor neutralization and moisture checks to prevent secondary microbial growth',
      'Compliant waste packaging and documented handoff upon completion',
    ],
    processSteps: [
      {
        title: '24/7 intake & risk review',
        description:
          'Dispatch gathers key facts about the space, occupancy, and hazards so the responding crew arrives fully outfitted.',
      },
      {
        title: 'Zone isolation',
        description:
          'We establish clear clean-to-dirty boundaries to protect family members, tenants, or adjacent business operations.',
      },
      {
        title: 'Removal & containment',
        description:
          'Biological debris and unsalvageable porous materials are carefully extracted and sealed in regulated containers.',
      },
      {
        title: 'Sanitization & air treatment',
        description:
          'Surfaces are scrubbed, disinfected, and treated for lingering odors while air scrubbers filter the work zone.',
      },
      {
        title: 'Clearance & records',
        description:
          'A final inspection confirms the space is clean and ready for safe use or follow-on repairs.',
      },
    ],
    whenToCallIntro:
      'Call 360 Pro whenever biological contamination exceeds safe routine housekeeping or puts untrained people at risk.',
    whenToCallScenarios: [
      'Biological spills in homes, senior residences, or vacation rentals',
      'Severe pest, rodent, or animal waste contamination in attics, crawlspaces, or units',
      'Tenant turnover emergencies requiring complete sanitation and odor clearance',
      'Commercial, retail, or municipal incidents needing rapid, documented remediation',
    ],
    discretionNote:
      'Every biohazard call is handled without judgment and with full respect for the privacy of homeowners, tenants, and organizations.',
    faqs: [
      {
        question: 'What counts as a biohazard in a home or building?',
        answer:
          'Common examples include blood, bodily fluids, decomposition materials, human or animal waste, sewage backups, and environments contaminated by infectious pathogens.',
      },
      {
        question: 'Do you handle both residential homes and commercial properties?',
        answer:
          'Yes. We serve private families as well as landlords, HOAs, offices, retail sites, healthcare facilities, and industrial spaces.',
      },
      {
        question: 'What does biohazard cleanup cost?',
        answer:
          'Every situation is different. Call us or request a quote so we can assess the affected area, materials involved, and scope accurately.',
      },
    ],
    relatedSlugs: ['blood-bodily-fluid-cleanup', 'infectious-disease-decontamination', 'hazardous-waste-removal'],
  },
  {
    code: 'SVC / 04',
    slug: 'unattended-death-cleanup',
    title: 'Unattended Death Cleanup',
    shortTitle: 'Unattended Death',
    group: 'biohazard-trauma',
    groupLabel: 'Biohazard & Trauma',
    visible: true,
    oneLiner:
      'Decomposition remediation, structural decontamination, and source-level odor neutralization.',
    heroPromise:
      'When a passing goes undiscovered for days or weeks, specialized structural remediation is essential. We restore the property safely, respectfully, and thoroughly.',
    seoTitle: 'Unattended Death Cleanup | Discreet 24/7 | 360 Pro',
    seoDescription:
      'IICRC-certified unattended death and decomposition cleanup. Structural decontamination and permanent odor control answered 24/7.',
    imageKey: 'svc-unattended-death',
    overviewParagraphs: [
      'When an individual passes away alone and days or weeks pass before discovery, biological decomposition affects more than surface flooring. Fluids can penetrate subfloors, framing, and joists, while persistent odors settle into drywall, ductwork, and soft furnishings.',
      'Attempting to clean an unattended death scene with standard cleaners—or masking odors with ozone alone—leaves biological hazards behind and allows smells to return as temperatures shift. 360 Pro combines Trauma & Crime Scene remediation with Applied Structural Drying, Odor Control, and Microbial Remediation to address the entire affected envelope.',
      'We work gently with grieving families, estate attorneys, landlords, and senior housing managers, protecting keepsakes and leaving the residence clean, odor-free, and safe.',
    ],
    coversIntro:
      'Our remediation addresses visible contamination, deep structural absorption, and airborne odor compounds.',
    coversItems: [
      'Respectful recovery and safekeeping of unaffected personal belongings and documents',
      'Full containment and negative-pressure air filtration during structural work',
      'Removal of decomposition-impacted flooring, subflooring, drywall, or insulation as needed',
      'Deep antimicrobial cleaning and sealing of structural framing where appropriate',
      'Multi-stage source odor neutralization across rooms and affected air pathways',
      'Detailed completion documentation for estates, property managers, and insurers',
    ],
    processSteps: [
      {
        title: 'Confidential intake & clearance check',
        description:
          'Confirm authorities have released the property and review access instructions with the family or estate representative.',
      },
      {
        title: 'Structural & odor assessment',
        description:
          'Technicians evaluate how deeply fluids and odor molecules penetrated flooring, subfloors, trim, and neighboring rooms.',
      },
      {
        title: 'Containment & careful material removal',
        description:
          'Affected porous materials are isolated and removed cleanly while keeping unaffected keepsakes safe.',
      },
      {
        title: 'Decontamination & source odor control',
        description:
          'Structural surfaces are disinfected, dried, and treated with targeted IICRC-aligned odor neutralization.',
      },
      {
        title: 'Final verification',
        description:
          'We verify odor clearance and cleanliness before handing the property back for estate wrap-up or repairs.',
      },
    ],
    whenToCallIntro:
      'Contact 360 Pro as soon as authorities complete their notification and release the residence.',
    whenToCallScenarios: [
      'Private homes where an out-of-town family discovers an unattended passing',
      'Apartments or condominiums where odors or fluids affect adjacent units',
      'Senior living apartments or independent-living communities',
      'Estate properties being prepared for safe family walkthrough or renovation',
    ],
    discretionNote:
      'Discovery of an unattended passing is painful enough without neighborhood attention or lingering odors. We work quietly, protect family dignity, and keep every detail confidential.',
    faqs: [
      {
        question: 'Can you save personal keepsakes, jewelry, or paperwork in the home?',
        answer:
          'Yes. Whenever items are outside the direct fluid zone, we carefully gather, protect, and surface-clean or deodorize salvageable belongings per your instructions.',
      },
      {
        question: 'Why do odors sometimes come back after DIY cleaning?',
        answer:
          'Odors return when fluids remain trapped beneath floorboards, tack strips, or drywall edges. Removing compromised porous layers and neutralizing the source stops recurrence.',
      },
      {
        question: 'Do you coordinate with out-of-state family members?',
        answer:
          'Frequently. We can communicate by phone and email with out-of-state executors or relatives, arrange authorized key pickup, and send clear progress and completion updates.',
      },
    ],
    relatedSlugs: ['crime-trauma-scene-cleanup', 'biohazard-cleanup', 'drywall-cleaning'],
  },
  {
    code: 'SVC / 05',
    slug: 'hoarding-cleanup',
    title: 'Hoarding Cleanup',
    shortTitle: 'Hoarding Cleanup',
    group: 'biohazard-trauma',
    groupLabel: 'Biohazard & Trauma',
    visible: true,
    oneLiner:
      'Judgment-free clutter removal, deep sanitization, sorting assistance, and property restoration.',
    heroPromise:
      'Restoring a hoarded home takes patience, respect, and careful hands—never shame. We help sort keepsakes, clear hazards, and make the space livable again.',
    seoTitle: 'Compassionate Hoarding Cleanup | 360 Pro',
    seoDescription:
      'Judgment-free hoarding cleanup, sorting assistance, biohazard sanitation, and property restoration for families and landlords.',
    imageKey: 'svc-hoarding',
    overviewParagraphs: [
      'Hoarding environments often develop gradually around grief, health challenges, or life transitions—and by the time family members or property managers step in, conditions may include blocked exits, spoiled food, animal waste, moisture damage, or hidden structural wear.',
      '360 Pro approaches hoarding cleanup with empathy and structure rather than rush or judgment. Before clearing anything, we agree on clear sorting rules so important financial records, family photos, heirlooms, and requested items are preserved safely while unusable clutter and biological hazards are removed.',
      'Once spaces are cleared, our IICRC-certified technicians perform deep sanitation, microbial treatment where moisture or mold is present, and odor remediation so the residence becomes safe and comfortable again.',
    ],
    coversIntro:
      'Our hoarding remediation combines organized sorting with certified biohazard cleaning and structural drying.',
    coversItems: [
      'Pre-work sorting plan to protect documents, heirlooms, medications, and valuables',
      'Room-by-room clearing of clutter, spoiled items, and unsanitary debris',
      'Safe remediation of animal waste, pest residue, or biological hazards uncovered during clearing',
      'Deep cleaning of kitchens, bathrooms, floors, appliances, and reachable ductwork',
      'Microbial remediation and odor control for damp or stagnant interiors',
      'Final broom-clean or repair-ready restoration for residents, families, or property owners',
    ],
    processSteps: [
      {
        title: 'Respectful consultation & sorting plan',
        description:
          'We discuss priorities with the resident, family, or property manager and establish clear keep, donate, and discard guidelines.',
      },
      {
        title: 'Pathway & safety clearing',
        description:
          'Crew members clear doorways, hallways, and utility access first while watching carefully for hidden valuables.',
      },
      {
        title: 'Organized sorting & haul-away',
        description:
          'Items are sorted systematically; keepsakes are boxed and labeled while hazardous or unsanitary debris is removed.',
      },
      {
        title: 'Deep sanitization & odor treatment',
        description:
          'Once rooms are empty, surfaces undergo thorough biohazard cleaning, microbial treatment, and odor neutralization.',
      },
      {
        title: 'Walkthrough & safe return',
        description:
          'We review the restored home together so the resident or family feels comfortable stepping back inside.',
      },
    ],
    whenToCallIntro:
      'Call 360 Pro whenever clutter has created fire, trip, sanitary, or moisture hazards that exceed safe DIY cleanup.',
    whenToCallScenarios: [
      'Helping a loved one transition safely back home after a hospitalization or fall',
      'Clearing an estate property responsibly while preserving family heirlooms and paperwork',
      'Resolving municipal code, HOA, or landlord compliance notices discreetly',
      'Addressing hidden animal waste, plumbing leaks, or mold discovered beneath clutter',
    ],
    discretionNote:
      'Hoarding is personal and sensitive. Our technicians never lecture, rush, or discard sentimental items without permission, and we keep all project details confidential.',
    faqs: [
      {
        question: 'Will you throw away important documents, photos, or jewelry?',
        answer:
          'No. We train crews to inspect boxes, drawers, pockets, and papers carefully, setting aside financial records, photos, legal documents, and valuables in clearly labeled keep bins.',
      },
      {
        question: 'Can the resident be involved—or stay away during the work?',
        answer:
          'Either works. Some clients prefer to review sorted categories in a calm staging area, while others ask a family member to oversee guidelines while they stay elsewhere.',
      },
      {
        question: 'Do you clean up animal waste or mold found under clutter?',
        answer:
          'Yes. Because we are IICRC-certified in Applied Microbial Remediation and Odor Control, we handle hidden biological hazards as part of the restoration.',
      },
    ],
    relatedSlugs: ['biohazard-cleanup', 'hazardous-waste-removal', 'drywall-cleaning'],
  },
  {
    code: 'SVC / 06',
    slug: 'hazardous-waste-removal',
    title: 'Hazardous Waste Removal',
    shortTitle: 'Hazardous Waste Removal',
    group: 'cleanup-decontamination',
    groupLabel: 'Cleanup & Decontamination',
    visible: true,
    oneLiner:
      'Compliant containment, handling, and disposal coordination for biological and hazardous materials.',
    heroPromise:
      'Contaminated materials cannot go in household trash or regular dumpsters. We contain, package, and route hazardous remediation waste safely and compliantly.',
    seoTitle: 'Hazardous & Biohazard Waste Removal | 360 Pro',
    seoDescription:
      'Safe containment, packaging, and compliant disposal coordination for biohazardous and contaminated remediation materials. Call 24/7.',
    imageKey: 'svc-hazardous-waste',
    overviewParagraphs: [
      'After a biohazard incident, sewage overflow, chemical spill, or severe hoarding clear-out, contaminated carpeting, sharp objects, biological debris, and chemical residues pose real dangers if placed into municipal trash streams.',
      '360 Pro provides disciplined hazardous waste containment and removal as part of property remediation or standalone site clearing. Our crews segregate incompatible waste streams, package biological and hazardous materials in properly labeled UN-rated containers, and coordinate compliant transfer and disposal according to applicable local and state requirements.',
      'Note that regulated third-party medical waste hauling for healthcare generators is not offered unless explicitly licensed and confirmed for your jurisdiction; our focus is remediation-generated biohazard and property hazardous waste.',
    ],
    coversIntro:
      'We handle hazardous material containment safely from initial isolation through verified site departure.',
    coversItems: [
      'Identification and segregation of biological, sharps-adjacent, or chemical-contaminated debris',
      'Double-bagging and rigid, leak-proof packaging inside rated containment vessels',
      'Safe removal of contaminated drywall, insulation, textiles, and furnishings',
      'Surface decontamination of storage rooms, garages, or loading areas after removal',
      'Organized waste handling records for property managers and commercial facilities',
    ],
    processSteps: [
      {
        title: 'Waste stream assessment',
        description:
          'Confirm the type, volume, and location of hazardous or bio-contaminated materials on site.',
      },
      {
        title: 'Containment & PPE setup',
        description:
          'Technicians establish safe handling zones to prevent spills, punctures, or airborne dust.',
      },
      {
        title: 'Segregation & rated packaging',
        description:
          'Materials are carefully sorted, sealed, and labeled in approved containment drums or boxes.',
      },
      {
        title: 'Compliant removal & surface cleaning',
        description:
          'Packaged waste is removed discreetly and the underlying storage or work surface is sanitized.',
      },
    ],
    whenToCallIntro:
      'Call us whenever contaminated property debris or biological waste requires safe, documented removal.',
    whenToCallScenarios: [
      'Bio-contaminated furniture, mattresses, or building materials following an incident',
      'Abandoned chemical containers, solvents, or unknown household hazards in an estate or rental',
      'Sharps-adjacent clutter or unsafe debris discovered during property turnovers',
      'Commercial facility spills requiring contained material removal and surface decontamination',
    ],
    discretionNote:
      'Materials are packaged securely and moved discreetly so residents, neighbors, and building guests are never exposed.',
    faqs: [
      {
        question: 'Can biohazard waste go in a normal commercial dumpster?',
        answer:
          'No. Placing blood-soaked items or regulated biohazard materials into municipal dumpsters creates health risks for haulers and violates local waste rules.',
      },
      {
        question: 'Do you handle ongoing routine medical waste pickups for clinics?',
        answer:
          'No—we focus on remediation-related biohazard and property hazardous waste removal rather than routine healthcare facility medical waste hauling.',
      },
      {
        question: 'Can you also clean the room after removing the waste?',
        answer:
          'Yes. After packaged materials leave the building, we sanitize and deodorize the room so it is safe to use.',
      },
    ],
    relatedSlugs: ['biohazard-cleanup', 'hoarding-cleanup', 'commercial-biohazard-cleaning'],
  },
  {
    code: 'SVC / 07',
    slug: 'sewage-contamination-cleanup',
    title: 'Sewage & Contamination Cleanup',
    shortTitle: 'Sewage Cleanup',
    group: 'cleanup-decontamination',
    groupLabel: 'Cleanup & Decontamination',
    visible: true,
    oneLiner:
      'Category 3 black-water extraction, microbial remediation, and verified structural drying.',
    heroPromise:
      'Sewage backups bring harmful pathogens and rapid structural saturation. We extract black water quickly, sanitize framing, and dry the building properly.',
    seoTitle: 'Sewage & Black-Water Cleanup | 24/7 | 360 Pro',
    seoDescription:
      '24/7 Category 3 sewage backup cleanup, microbial remediation, and IICRC-certified structural drying for homes and commercial buildings.',
    imageKey: 'svc-sewage',
    overviewParagraphs: [
      'Unlike a clean supply-line leak, a sewer main backup, septic overflow, or toilet waste flood introduces Category 3 ("black") water loaded with bacteria, viruses, parasites, and organic solids. Within hours, moisture wicks up drywall, saturates subfloors, and creates conditions for microbial growth.',
      'Drawing directly on our IICRC certifications in Water Damage Restoration, Applied Microbial Remediation, Applied Structural Drying, Commercial Drying, and Odor Control, 360 Pro manages every phase of sewage recovery. We extract standing waste water, remove non-salvageable porous materials, sanitize structural cavities, and deploy commercial dehumidifiers and air scrubbers until moisture meters confirm dry targets.',
      'Acting promptly prevents secondary mold growth, protects structural framing, and restores healthy indoor air quality.',
    ],
    coversIntro:
      'Our Category 3 water and sewage protocol covers emergency extraction through verified dry-down.',
    coversItems: [
      'Containment barriers to isolate sewage zones from clean living or work areas',
      'Commercial-grade extraction of standing black water and solid waste',
      'Controlled removal of saturated carpet pad, swollen baseboards, and contaminated drywall',
      'Antimicrobial wash and disinfection of subfloors, concrete slabs, and wall studs',
      'Engineered structural drying with daily moisture and humidity tracking',
      'HEPA air scrubbing and source-level sewage odor elimination',
    ],
    processSteps: [
      {
        title: 'Emergency containment & extraction',
        description:
          'We stop migration into clean rooms and extract standing sewage and sludge safely.',
      },
      {
        title: 'Moisture mapping & porous removal',
        description:
          'Meters locate hidden saturation inside walls and floors; non-salvageable porous materials are removed.',
      },
      {
        title: 'Microbial & antimicrobial treatment',
        description:
          'Framing, slabs, and non-porous surfaces are thoroughly cleaned and treated to halt microbial growth.',
      },
      {
        title: 'Applied structural drying',
        description:
          'Dehumidifiers and controlled airflow dry framing and subfloors while technicians log moisture readings.',
      },
      {
        title: 'Odor check & repair-ready handoff',
        description:
          'Once dry goals and odor clearance are verified, the space is ready for finish repairs.',
      },
    ],
    whenToCallIntro:
      'Call 24/7 as soon as sewage or contaminated floodwater enters any interior space.',
    whenToCallScenarios: [
      'Main sewer line backups into basements, ground-floor bathrooms, or laundry rooms',
      'Septic system overflows or lift-station failures in residential or commercial properties',
      'Multi-unit plumbing backups affecting lower-floor ceilings, walls, and hallways',
      'Stormwater intrusion carrying exterior mud, runoff, or organic contaminants indoors',
    ],
    discretionNote:
      'Sewage emergencies are stressful and disruptive. We respond rapidly day or night, keep equipment neat, and help protect your property from costly secondary damage.',
    faqs: [
      {
        question: 'Can carpet be saved after a sewage backup?',
        answer:
          'Under standard Category 3 black-water restoration guidelines, porous carpet and padding saturated with sewage generally cannot be safely sanitized and are removed for health safety.',
      },
      {
        question: 'How do you make sure mold does not grow inside the walls afterward?',
        answer:
          'We use moisture meters and thermal inspection to find trapped dampness, remove wet drywall above the saturation line, apply antimicrobial treatment, and monitor structural drying until dry targets are met.',
      },
      {
        question: 'Do you fix the broken sewer pipe too?',
        answer:
          'A licensed plumber repairs the underlying pipe or septic line; we coordinate seamlessly right alongside or immediately after plumbing containment to remediate and dry the structure.',
      },
    ],
    relatedSlugs: ['biohazard-cleanup', 'drywall-cleaning', 'commercial-biohazard-cleaning'],
  },
  {
    code: 'SVC / 08',
    slug: 'infectious-disease-decontamination',
    title: 'Infectious Disease Decontamination',
    shortTitle: 'Infectious Disease',
    group: 'cleanup-decontamination',
    groupLabel: 'Cleanup & Decontamination',
    visible: true,
    oneLiner:
      'Targeted viral, bacterial, and pathogen disinfection for homes, facilities, and high-touch spaces.',
    heroPromise:
      'When an outbreak or confirmed infectious exposure occurs, routine wiping falls short. We deliver methodical, high-touch and airborne-particulate decontamination.',
    seoTitle: 'Infectious Disease Decontamination | 360 Pro',
    seoDescription:
      'Thorough viral, bacterial, and pathogen decontamination for residences, offices, healthcare sites, and commercial facilities. 24/7 dispatch.',
    imageKey: 'svc-infectious-disease',
    overviewParagraphs: [
      'Norovirus, C. diff, MRSA, influenza, COVID-19, and other transmissible pathogens can linger on shared fixtures, upholstery, restrooms, and air-return grilles long after an affected person leaves the building. Protecting vulnerable family members, residents, students, or staff requires disciplined disinfection protocols rather than rushed spraying.',
      '360 Pro conducts structured infectious disease decontamination tailored to your property layout. Our technicians map high-touch pathways, pre-clean organic soil that can shield microbes, apply appropriate disinfectants with full wet-contact dwell times, and deploy HEPA air filtration where needed.',
      'We schedule residential and commercial treatments discreetly—including after-hours commercial turnarounds—so facilities can reopen safely and with documented clarity.',
    ],
    coversIntro:
      'Every decontamination plan pairs physical surface cleaning with verified disinfectant contact times.',
    coversItems: [
      'High-touch mapping across door hardware, switches, railings, phones, and shared equipment',
      'Pre-cleaning of soils and biofilms so disinfectants work effectively',
      'Full-dwell disinfection of restrooms, breakrooms, medical suites, and common areas',
      'HEPA air scrubbing and safe treatment of soft surfaces where applicable',
      'After-hours or rapid-turnaround scheduling for active workplaces and facilities',
      'Written disinfection log confirming zones and protocols completed',
    ],
    processSteps: [
      {
        title: 'Exposure scope & scheduling',
        description:
          'Identify affected zones, vulnerable occupants, and preferred daytime or overnight access windows.',
      },
      {
        title: 'Containment & air filtration',
        description:
          'Isolate target areas and begin HEPA filtration to reduce airborne particulate load.',
      },
      {
        title: 'Pre-clean & high-touch detailing',
        description:
          'Remove dust and organic residue from touchpoints, fixtures, and work surfaces.',
      },
      {
        title: 'Full-dwell pathogen disinfection',
        description:
          'Apply appropriate antimicrobial solutions observing strict surface wet-contact times.',
      },
      {
        title: 'Clearance summary',
        description:
          'Confirm dry-down and provide a clear summary of treated areas before re-entry.',
      },
    ],
    whenToCallIntro:
      'Reach out when a confirmed illness, outbreak, or sensitive return-home transition requires verified decontamination.',
    whenToCallScenarios: [
      'Preparing a home before an immunocompromised loved one returns from hospital care',
      'Offices, clinics, gyms, or schools managing a viral or bacterial outbreak',
      'Senior living, memory care, or hospitality properties requiring rapid room decontamination',
      'Fleet vehicles, shuttles, or shared equipment following known exposure',
    ],
    discretionNote:
      'We can work overnight or during low-traffic windows to protect occupant privacy and keep commercial operations calm.',
    faqs: [
      {
        question: 'Is fogging alone enough to disinfect a building?',
        answer:
          'No. Effective decontamination starts with physical cleaning of dirt and oils on high-touch surfaces followed by proper disinfectant contact time; fogging or misting alone cannot penetrate soil.',
      },
      {
        question: 'How soon can people re-enter after decontamination?',
        answer:
          'Re-entry depends on the specific solution dwell time and ventilation cycle, typically shortly after surfaces dry completely. Your crew lead confirms exact timing on site.',
      },
      {
        question: 'Can you schedule office decontamination overnight or on weekends?',
        answer:
          'Yes. Our 24/7 dispatch regularly schedules off-hours commercial decontamination to minimize workplace disruption.',
      },
    ],
    relatedSlugs: ['commercial-biohazard-cleaning', 'biohazard-cleanup', 'blood-bodily-fluid-cleanup'],
  },
  {
    code: 'SVC / 09',
    slug: 'commercial-biohazard-cleaning',
    title: 'Commercial Biohazard Cleaning',
    shortTitle: 'Commercial Biohazard',
    group: 'cleanup-decontamination',
    groupLabel: 'Cleanup & Decontamination',
    visible: true,
    oneLiner:
      'Rapid-response biohazard and industrial remediation for offices, facilities, and properties.',
    heroPromise:
      'When a biological or structural incident affects your workplace, downtime and safety risks escalate quickly. We mobilize 24/7 with discreet containment and clear records.',
    seoTitle: 'Commercial Biohazard Cleaning | 24/7 | 360 Pro',
    seoDescription:
      '24/7 commercial biohazard remediation, workplace trauma cleanup, sewage extraction, and facility decontamination for businesses and property managers.',
    imageKey: 'svc-commercial',
    overviewParagraphs: [
      'Property managers, facility directors, hotels, retailers, and industrial employers face unique pressures during a biohazard incident: protecting employee and visitor safety, maintaining privacy, avoiding prolonged operational shutdowns, and keeping clear documentation for risk management and insurers.',
      '360 Pro delivers dedicated commercial biohazard cleaning backed by eight IICRC certifications—spanning Trauma & Crime Scene, Commercial Drying, Applied Microbial Remediation, Odor Control, and Fire/Water restoration. Our crews isolate affected bays, suites, or restrooms quickly so unaffected parts of your building stay safe and orderly.',
      'Whether supporting a local business or mobilizing across state lines for multi-site property portfolios, we communicate clearly with operations contacts from dispatch through sign-off.',
    ],
    coversIntro:
      'Designed around commercial buildings, multi-family properties, warehouses, and institutional sites.',
    coversItems: [
      '24/7 emergency dispatch and off-hours scheduling to minimize business interruption',
      'OSHA-mindful containment zones separating public corridors from active remediation',
      'Workplace injury, restroom biohazard, sewage, and tenant-unit remediation',
      'Large-scale commercial drying and odor control for hallways, lobbies, and offices',
      'Detailed scope summaries, before/after notes, and completion documentation for facility files',
      'Local, nationwide U.S., and international mobilization available by request',
    ],
    processSteps: [
      {
        title: 'Priority facility intake',
        description:
          'Coordinate directly with your facility manager, security desk, or risk team on access, staging, and urgency.',
      },
      {
        title: 'Low-disruption containment',
        description:
          'Set up clean barriers and discreet equipment routing away from customer or tenant traffic.',
      },
      {
        title: 'Certified remediation & drying',
        description:
          'Execute biological removal, pathogen disinfection, odor control, and commercial structural drying.',
      },
      {
        title: 'Operations handoff & paperwork',
        description:
          'Walk through the cleared zone with site leadership and deliver organized completion records.',
      },
    ],
    whenToCallIntro:
      'Keep our 24/7 line saved in your facility emergency binder for immediate commercial dispatch.',
    whenToCallScenarios: [
      'Industrial or warehouse workplace accidents involving blood or bodily fluids',
      'Hotels, retail stores, and restaurants facing sudden biohazard or sewage incidents',
      'Multi-family apartment complexes handling unattended passings or severe unit turnovers',
      'Commercial buildings needing emergency water/sewage extraction and commercial drying',
    ],
    discretionNote:
      'Protecting your brand reputation, tenants, and employees is central to how we operate. We coordinate quietly with building security and work during off-hours whenever requested.',
    faqs: [
      {
        question: 'Can your crew arrive after business hours or overnight?',
        answer:
          'Yes. We operate 24/7/365 and routinely schedule commercial remediation overnight or over weekends to reduce disruption.',
      },
      {
        question: 'Do you work with multi-property management firms across regions?',
        answer:
          'Yes. Alongside local response, we support nationwide U.S. and international mobilization by request for commercial portfolios.',
      },
      {
        question: 'What documentation do commercial clients receive?',
        answer:
          'We provide structured scope notes, treated-area summaries, moisture logs when structural drying is performed, and completion confirmation for your records.',
      },
    ],
    relatedSlugs: ['infectious-disease-decontamination', 'sewage-contamination-cleanup', 'hazardous-waste-removal'],
  },
  {
    code: 'SVC / 10',
    slug: 'drywall-cleaning',
    title: 'Drywall Cleaning',
    shortTitle: 'Drywall Cleaning',
    group: 'cleanup-decontamination',
    groupLabel: 'Cleanup & Decontamination',
    visible: true,
    oneLiner:
      'Surface decontamination, soot and smoke cleaning, and targeted drywall restoration.',
    heroPromise:
      'Walls absorb smoke residue, biological splatter, and odors quickly. We assess what can be safely cleaned in place versus what should be selectively removed.',
    seoTitle: 'Drywall Cleaning & Decontamination | 360 Pro',
    seoDescription:
      'IICRC-certified drywall cleaning, soot and smoke removal, biological surface decontamination, and moisture assessment. Answered 24/7.',
    imageKey: 'svc-drywall',
    overviewParagraphs: [
      'Drywall and painted plasterboard are among the largest surface areas in any room—meaning they readily collect smoke soot, biological aerosol or splatter, and persistent odors. Scrubbing soot or contaminated paint with the wrong wet cleaner often smears residue permanently into the gypsum or drives moisture into wall cavities.',
      'Drawing on our IICRC certifications in Fire & Smoke Damage Restoration, Odor Control, and Applied Structural Drying, 360 Pro evaluates painted and unpainted drywall carefully. Where paint seals the surface and moisture readings remain normal, dry-chemical sponge cleaning, HEPA vacuuming, and targeted decontamination can preserve intact walls.',
      'Where fluids, Category 3 sewage, or heavy smoke have penetrated porous gypsum or backing paper, we perform clean, squared-off selective removal so framing dries thoroughly before repainting or patching.',
    ],
    coversIntro:
      'Our drywall cleaning and restoration workflow protects sound walls while safely addressing compromised sections.',
    coversItems: [
      'Moisture and penetration inspection to separate cleanable surfaces from saturated gypsum',
      'Dry-sponge soot and smoke residue removal without smearing finishes',
      'Biological surface decontamination and odor-sealing preparation on sound painted walls',
      'Clean, contained flood-cut or selective drywall removal where penetration occurred',
      'Wall-cavity drying and framing sanitization prior to rebuild',
    ],
    processSteps: [
      {
        title: 'Wall & moisture inspection',
        description:
          'Test painted finishes and interior moisture levels to determine safe cleaning versus selective removal.',
      },
      {
        title: 'Containment & floor protection',
        description:
          'Mask adjacent trim and flooring so dust, soot, or cleaning residue stays contained.',
      },
      {
        title: 'Specialized wall cleaning',
        description:
          'Apply dry chemical sponges, HEPA vacuuming, or controlled antimicrobial surface cleaning.',
      },
      {
        title: 'Selective removal & drying (if needed)',
        description:
          'Remove compromised porous sections cleanly and dry exposed studs and sill plates.',
      },
    ],
    whenToCallIntro:
      'Call 360 Pro before painting over stained or smoke-marked walls—trapped odors and contaminants will bleed through fresh primer.',
    whenToCallScenarios: [
      'Kitchen puff-backs, small fires, or smoke-darkened ceilings and hallways',
      'Walls affected by biological splatter, trauma residue, or unattended death odors',
      'Drywall along baseboards exposed to water intrusion or sewage wicking',
      'Rental turnovers with nicotine staining, persistent odors, or neglected wall surfaces',
    ],
    discretionNote:
      'We avoid unnecessary demolition whenever drywall can be safely cleaned and verified, saving time and preserving intact finishes where safe.',
    faqs: [
      {
        question: 'Can you paint directly over smoke-stained or odor-affected drywall?',
        answer:
          'No. Painting without removing soot and neutralizing odor compounds causes peeling and lets smells bleed back through. Proper cleaning and odor treatment come first.',
      },
      {
        question: 'When does drywall have to be cut out instead of cleaned?',
        answer:
          'Drywall usually requires selective removal when Category 3 sewage wicks into the gypsum, biological fluids reach unsealed paper/seams, or heavy saturation softens the core.',
      },
      {
        question: 'Do you clean textured ceilings and trim at the same time?',
        answer:
          'Yes. We evaluate ceilings, crown molding, baseboards, and door casings together so odors and residue are not left behind above eye level.',
      },
    ],
    relatedSlugs: ['biohazard-cleanup', 'sewage-contamination-cleanup', 'unattended-death-cleanup'],
  },
  // Hidden pending client licensing confirmation (Section 7 & Section 14)
  {
    code: 'SVC / 12',
    slug: 'medical-waste-transportation',
    title: 'Medical Waste Transportation',
    shortTitle: 'Medical Waste Transport',
    group: 'cleanup-decontamination',
    groupLabel: 'Cleanup & Decontamination',
    visible: false,
    oneLiner:
      'Regulated medical waste transport service — hidden until required permits are confirmed.',
    heroPromise: 'Service pending licensing confirmation.',
    seoTitle: 'Medical Waste Transportation | 360 Pro',
    seoDescription: 'Service pending permitting confirmation.',
    imageKey: 'svc-hazardous-waste',
    overviewParagraphs: [],
    coversIntro: '',
    coversItems: [],
    processSteps: [],
    whenToCallIntro: '',
    whenToCallScenarios: [],
    discretionNote: '',
    faqs: [],
    relatedSlugs: [],
  },
];

export const visibleServices = services.filter((s) => s.visible);

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  if (!slug) return undefined;
  return visibleServices.find((s) => s.slug === slug);
}

export function getServicesByGroup(group: ServiceGroupId): ServiceItem[] {
  return visibleServices.filter((s) => s.group === group);
}
