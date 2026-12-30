/**
 * CENTRALIZED HOSPITAL CONFIGURATION & DEMO DATA
 * ------------------------------------------------------------------
 * Replace placeholder values below with verified hospital details
 * confirmed by Sukhibhava Hospital, Nizamabad Branch before live deployment.
 */

export const HOSPITAL_INFO = {
  name: 'Sukhibhava',
  suffix: 'Hospital',
  fullName: 'Sukhibhava Hospital',
  category: 'Super Specialty Hospital',
  locationShort: 'Nizamabad, Telangana',
  address: 'Main Road, [Landmark / Street], Nizamabad, Telangana — [PIN Code]',
  hours: 'Working Hour: 24 Hours / 7 Days a Week',
  hoursShort: '24×7 Support (Verify Timings)',
  phoneDisplay: '+91 00000 00000',
  phoneHref: 'tel:+910000000000',
  emergencyDisplay: '+91 00000 00001',
  whatsappHref: '#appointment',
  email: 'contact@sukhibhava-nizamabad.demo',
  emailHref: 'mailto:contact@sukhibhava-nizamabad.demo',
  mapEmbedUrl:
    'https://www.google.com/maps?q=Nizamabad,Telangana,India&output=embed',
  mapExternalUrl:
    'https://www.google.com/maps/search/?api=1&query=Nizamabad+Telangana+India',
  social: [
    { label: 'Facebook', href: '#contact', key: 'facebook' },
    { label: 'X', href: '#contact', key: 'x' },
    { label: 'Instagram', href: '#contact', key: 'instagram' },
  ],
  hero: {
    badge: 'Sukhibhava Hospital — Nizamabad Branch, Telangana',
    headline: 'Compassionate Care. Better Health. Brighter Futures.',
    description:
      'Dedicated to delivering attentive, patient-first super specialty healthcare at our Nizamabad branch — built around clinical integrity, modern medical spaces, and dignified comfort for every family.',
    primaryCta: 'Book an Appointment',
    secondaryCta: 'Explore Our Services',
    trustNote: 'Presentation Preview — Verified ratings & metrics added prior to launch',
  },
  heroSignage: [
    { label: 'EMERGENCY', icon: 'Siren', tone: 'red' },
    { label: 'ICU & CCU', icon: 'Activity', tone: 'blue' },
    { label: 'CRITICAL CARE', icon: 'HeartPulse', tone: 'blue' },
    { label: 'DIAGNOSTICS', icon: 'ScanLine', tone: 'blue' },
    { label: 'PHARMACY', icon: 'Pill', tone: 'blue' },
    { label: 'LABORATORY', icon: 'FlaskConical', tone: 'blue' },
    { label: 'RADIOLOGY', icon: 'Microscope', tone: 'blue' },
  ],
  about: {
    eyebrow: 'About Sukhibhava Hospital',
    title: 'Patient-Centered Healthcare Built on Trust & Dignity',
    summary:
      'Sukhibhava Hospital (Nizamabad Branch) envisions accessible, well-organized super specialty care for families across Nizamabad and surrounding communities in Telangana. Every touchpoint—from consultation rooms to inpatient recovery—is planned around clarity, safety, and compassionate communication.',
    extended:
      'This demonstration website illustrates how Sukhibhava Hospital can present its clinical strengths, medical leadership, diagnostic capabilities, and patient convenience features online. All department listings, doctor profiles, capacity figures, and service descriptions remain modular and easy to update with verified hospital information.',
    philosophy:
      'We believe great healthcare begins with listening carefully, explaining treatment options clearly, and treating every patient and caregiver with respect.',
    mission:
      'To deliver attentive, ethical, and coordinated medical care in a clean, supportive clinical environment accessible to patients of all age groups.',
    vision:
      'To become a trusted regional healthcare destination in Nizamabad, Telangana recognized for clinical professionalism and compassionate patient experiences.',
    values: [
      {
        title: 'Compassion First',
        description: 'Kindness, empathy, and patience guide every conversation with patients and families.',
      },
      {
        title: 'Clinical Integrity',
        description: 'Transparent communication, evidence-aligned care plans, and ethical medical practices.',
      },
      {
        title: 'Patient Safety',
        description: 'Structured clinical workflows, hygiene protocols, and calm, well-lit recovery environments.',
      },
      {
        title: 'Community Access',
        description: 'Thoughtful digital access and local convenience tailored to patients across all age groups.',
      },
    ],
  },
};

export const HIGHLIGHTS = [
  {
    id: 'infrastructure',
    value: 'Modern',
    label: 'Hospital Infrastructure',
    note: 'Editable overview',
    icon: 'Building2',
  },
  {
    id: 'beds',
    value: '[XX] Beds',
    label: 'Inpatient Capacity',
    note: 'Placeholder count',
    icon: 'BedDouble',
  },
  {
    id: 'departments',
    value: '[XX]+ Depts',
    label: 'Medical Specialties',
    note: 'Editable list',
    icon: 'Stethoscope',
  },
  {
    id: 'doctors',
    value: '[XX]+ Doctors',
    label: 'Medical Specialists',
    note: 'Sample directory',
    icon: 'UserCheck',
  },
  {
    id: 'services',
    value: '24×7 Ready',
    label: 'Patient Support',
    note: 'Verify timings',
    icon: 'Clock',
  },
];

export const SPECIALTIES = [
  {
    id: 'general-medicine',
    name: 'General Medicine',
    icon: 'Stethoscope',
    short:
      'Comprehensive evaluation, preventive health guidance, and ongoing management for everyday and chronic medical conditions.',
    overview:
      'Acts as the primary point of care for adult patients seeking diagnosis, fever and infection management, metabolic care, and long-term wellness monitoring.',
    services: [
      'Adult outpatient consultations',
      'Preventive health screening guidance',
      'Hypertension & diabetes follow-up care',
      'Coordinated specialist referrals',
    ],
    editableTag: 'Confirm availability',
  },
  {
    id: 'cardiology',
    name: 'Cardiology Care',
    icon: 'HeartPulse',
    short:
      'Dedicated heart health consultations, risk evaluation, and coordinated cardiac care planning (subject to department confirmation).',
    overview:
      'Structured template section showcasing how non-invasive and preventive cardiac services can be presented once confirmed by the hospital team.',
    services: [
      'Heart health consultations',
      'Cardiac risk factor assessment',
      'ECG & cardiac screening workflow',
      'Ongoing follow-up monitoring',
    ],
    editableTag: 'Demo module',
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Joint Care',
    icon: 'Bone',
    short:
      'Focused musculoskeletal consultations for joint discomfort, mobility concerns, fractures, and post-injury rehabilitation planning.',
    overview:
      'Designed to highlight bone, spine, and joint care services cleanly for patients looking for timely evaluation and recovery support.',
    services: [
      'Joint & back pain consultations',
      'Injury & fracture evaluation',
      'Mobility & rehabilitation guidance',
      'Age-friendly bone health advice',
    ],
    editableTag: 'Demo module',
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Child Care',
    icon: 'Baby',
    short:
      'Gentle, reassuring medical consultations supporting infant growth, childhood illnesses, and routine family wellness.',
    overview:
      'Created with warm, approachable messaging so parents can quickly find pediatric consultation timings and child-focused care options.',
    services: [
      'Infant & child checkups',
      'Growth & developmental guidance',
      'Acute illness consultations',
      'Immunization schedule guidance',
    ],
    editableTag: 'Demo module',
  },
  {
    id: 'gynecology',
    name: 'Women’s Health & Obstetrics',
    icon: 'Flower2',
    short:
      'Private, respectful medical care focused on women’s wellness, routine checkups, and maternity consultation support.',
    overview:
      'Placeholder specialty block illustrating compassionate women’s healthcare information across every stage of life.',
    services: [
      'Routine gynecological consultations',
      'Antenatal & postnatal guidance',
      'Preventive women’s wellness visits',
      'Patient privacy-first consultation suites',
    ],
    editableTag: 'Demo module',
  },
  {
    id: 'general-surgery',
    name: 'General Surgery',
    icon: 'Scissors',
    short:
      'Structured pre-operative evaluation, surgical consultation, and attentive post-operative recovery guidance.',
    overview:
      'Showcases how surgical specialties and sterile theatre readiness can be transparently presented upon hospital verification.',
    services: [
      'Surgical consultations & second opinions',
      'Pre-operative evaluation',
      'Post-operative recovery follow-ups',
      'Wound care & outpatient guidance',
    ],
    editableTag: 'Demo module',
  },
  {
    id: 'critical-care',
    name: 'Critical Care & Emergency',
    icon: 'Siren',
    short:
      'Dedicated overview space for urgent medical triage, acute stabilization, and monitored critical care beds.',
    overview:
      'Clear, high-visibility section layout intended for verified emergency contact numbers, ambulance details, and ICU/CCU protocols.',
    services: [
      'Emergency triage desk layout',
      'Continuous patient monitoring suites',
      'Rapid physician coordination',
      'Clear family communication protocols',
    ],
    editableTag: 'Verify 24×7 status',
  },
  {
    id: 'diagnostics',
    name: 'Diagnostics & Imaging',
    icon: 'ScanLine',
    short:
      'Integrated presentation space for radiology, laboratory testing, and timely diagnostic reporting workflows.',
    overview:
      'Allows patients to easily see available lab and imaging services before visiting the hospital.',
    services: [
      'Clinical pathology & biochemistry preview',
      'Digital imaging & radiology overview',
      'Coordinated report collection desk',
      'Quality-focused sample handling',
    ],
    editableTag: 'Verify equipment',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'Patient-Centered Healthcare',
    description:
      'Every consultation, corridor, and digital touchpoint is organized around patient comfort, dignity, and clarity.',
    icon: 'HeartHandshake',
  },
  {
    title: 'Qualified Medical Professionals',
    description:
      'Structured presentation ready to highlight verified doctors, credentials, clinical specializations, and schedules.',
    icon: 'Award',
  },
  {
    title: 'Modern Facilities',
    description:
      'Clean, bright architectural spaces planned to support efficient diagnostics, inpatient comfort, and infection control.',
    icon: 'Building2',
  },
  {
    title: 'Accessible Local Healthcare',
    description:
      'Conveniently centered for patients and families across Nizamabad and nearby communities across the district.',
    icon: 'MapPin',
  },
  {
    title: 'Compassionate Treatment',
    description:
      'Unhurried communication that helps patients of all age groups understand their care journey with confidence.',
    icon: 'Smile',
  },
  {
    title: 'Patient Convenience',
    description:
      'Mobile-friendly appointment requests, clear department navigation, and easy access to verified contact details.',
    icon: 'Smartphone',
  },
];

export const DOCTORS = [
  {
    id: 'dr-sample-1',
    name: 'Dr. Raghavendra Rao',
    qualification: 'MBBS, MD (General Medicine) — Sample',
    specialization: 'General Medicine',
    departmentId: 'general-medicine',
    experience: 'XX+ Years (Sample)',
    languages: 'Telugu, English, Hindi',
    availability: 'Mon – Sat • Editable Timings',
    image: '/images/doctor-1.jpg',
    bio: 'Demonstration profile illustrating how Sukhibhava Hospital can present senior consultant biographies, clinical focus areas, and outpatient schedules once real physician profiles are confirmed.',
    focusAreas: [
      'Adult internal medicine consultations',
      'Chronic lifestyle condition management',
      'Preventive health counseling',
    ],
    isDemo: true,
  },
  {
    id: 'dr-sample-2',
    name: 'Dr. Kavitha Reddy',
    qualification: 'MBBS, MS (OB-GYN) — Sample',
    specialization: 'Women’s Health & Obstetrics',
    departmentId: 'gynecology',
    experience: 'XX+ Years (Sample)',
    languages: 'Telugu, English',
    availability: 'Mon – Sat • Editable Timings',
    image: '/images/doctor-2.jpg',
    bio: 'Demonstration profile showcasing a warm, approachable layout for women’s health specialists. Replace name, degree, photograph, and schedule with verified hospital faculty details.',
    focusAreas: [
      'Women’s preventive wellness',
      'Maternity & antenatal care planning',
      'Patient education & follow-up care',
    ],
    isDemo: true,
  },
  {
    id: 'dr-sample-3',
    name: 'Dr. Siddharth Nair',
    qualification: 'MBBS, MS (General Surgery) — Sample',
    specialization: 'General Surgery',
    departmentId: 'general-surgery',
    experience: 'XX+ Years (Sample)',
    languages: 'Telugu, English, Hindi',
    availability: 'Mon – Fri • Editable Timings',
    image: '/images/doctor-3.jpg',
    bio: 'Demonstration profile prepared for showcasing surgical specialists, fellowship details, and consultation availability. All credentials are sample placeholders for client review.',
    focusAreas: [
      'Surgical evaluation & counseling',
      'Pre- and post-operative coordination',
      'Outpatient procedural consultations',
    ],
    isDemo: true,
  },
  {
    id: 'dr-sample-4',
    name: 'Dr. Ananya Deshmukh',
    qualification: 'MBBS, MD (Pediatrics) — Sample',
    specialization: 'Pediatrics & Child Care',
    departmentId: 'pediatrics',
    experience: 'XX+ Years (Sample)',
    languages: 'Telugu, English, Hindi',
    availability: 'Mon – Sat • Editable Timings',
    image: '/images/doctor-4.jpg',
    bio: 'Demonstration profile created to preview pediatric doctor cards, specialty filtering, and direct appointment request flows. Replace with confirmed specialist details before going live.',
    focusAreas: [
      'Infant & child wellness visits',
      'Growth & nutrition counseling',
      'Family-centered pediatric care',
    ],
    isDemo: true,
  },
];

export const FACILITIES = [
  {
    id: 'icu',
    title: 'Intensive Care Unit (ICU)',
    category: 'Critical Care',
    image: '/images/facility-icu.jpg',
    summary:
      'Designed layout for presenting monitored critical care suites, bedside equipment, and nurse visibility. Verify bed count and equipment specifications before launch.',
    highlights: ['Monitored bedside setup', 'Glass observation layout', 'Calm clinical lighting'],
    verificationNote: 'Preview showcase — confirm live specs',
  },
  {
    id: 'diagnostics',
    title: 'Diagnostic Imaging & Radiology',
    category: 'Diagnostics',
    image: '/images/facility-diagnostics.jpg',
    summary:
      'Dedicated space to showcase verified imaging services (CT, X-Ray, Ultrasound, etc.) with patient preparation instructions and reporting hours.',
    highlights: ['Bright imaging suite', 'Clear patient guidance', 'Verify active modalities'],
    verificationNote: 'Verify available scanners prior to launch',
  },
  {
    id: 'ot',
    title: 'Modular Operation Theatre',
    category: 'Surgical Care',
    image: '/images/facility-ot.jpg',
    summary:
      'Highlights sterile surgical infrastructure, lighting, and infection-control environment for families seeking reassurance before procedures.',
    highlights: ['Hygienic glass wall design', 'Modern surgical lighting', 'Dedicated recovery flow'],
    verificationNote: 'Preview showcase — confirm live specs',
  },
  {
    id: 'laboratory',
    title: 'Clinical Pathology Laboratory',
    category: 'Diagnostics',
    image: '/images/facility-lab.jpg',
    summary:
      'Clean visual presentation for in-house blood tests, biochemistry, and diagnostic sample collection desks once confirmed by the hospital.',
    highlights: ['Organized sample handling', 'Streamlined report desk', 'Verify test menu'],
    verificationNote: 'Verify available tests prior to launch',
  },
  {
    id: 'pharmacy',
    title: 'In-House Pharmacy',
    category: 'Patient Support',
    image: '/images/facility-pharmacy.jpg',
    summary:
      'Shows patients how easily they can access prescribed medicines right inside the hospital premises along with verified pharmacy hours.',
    highlights: ['Well-organized counter', 'Accessible ground-level flow', 'Verify 24×7 hours'],
    verificationNote: 'Verify pharmacy hours prior to launch',
  },
  {
    id: 'wards',
    title: 'Private Inpatient Rooms',
    category: 'Hospitality',
    image: '/images/facility-ward.jpg',
    summary:
      'Quiet, daylight-filled inpatient suites built to make recovery more restful for patients and accompanying family members.',
    highlights: ['Natural daylight windows', 'Comfortable attendee seating', 'Clean modern interiors'],
    verificationNote: 'Illustrative demo image',
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      '“This sample card demonstrates how verified patient stories about attentive nursing care, clear doctor explanations, and clean hospital rooms will appear on the live website.”',
    name: 'Sample Patient Feedback 01',
    context: 'Placeholder Entry — Replace with Verified Review',
    department: 'General Medicine (Sample)',
  },
  {
    id: 't2',
    quote:
      '“Use this carousel slot to share authentic feedback from families who appreciated prompt reception guidance, organized diagnostics, and calm follow-up care.”',
    name: 'Sample Patient Feedback 02',
    context: 'Placeholder Entry — Replace with Verified Review',
    department: 'Women’s Health (Sample)',
  },
  {
    id: 't3',
    quote:
      '“Real patient testimonials collected with consent can be displayed here to help new visitors feel reassured before booking a consultation at Sukhibhava Hospital.”',
    name: 'Sample Patient Feedback 03',
    context: 'Placeholder Entry — Replace with Verified Review',
    department: 'Pediatrics (Sample)',
  },
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Hospital Exterior Architecture',
    category: 'Hospital',
    image: '/images/hero-building.jpg',
    caption: 'Illustrative exterior concept — replace with actual Nizamabad branch campus photography.',
  },
  {
    id: 'g2',
    title: 'Reception Lobby & Atrium',
    category: 'Hospital',
    image: '/images/about-hospital.jpg',
    caption: 'Welcoming front-desk interior showcase for client presentation.',
  },
  {
    id: 'g3',
    title: 'Intensive Care Unit (ICU)',
    category: 'Facilities',
    image: '/images/facility-icu.jpg',
    caption: 'Illustrative critical care room layout.',
  },
  {
    id: 'g4',
    title: 'Diagnostic Imaging Suite',
    category: 'Facilities',
    image: '/images/facility-diagnostics.jpg',
    caption: 'Illustrative radiology and imaging showcase.',
  },
  {
    id: 'g5',
    title: 'Modular Operation Theatre',
    category: 'Facilities',
    image: '/images/facility-ot.jpg',
    caption: 'Illustrative sterile surgical environment.',
  },
  {
    id: 'g6',
    title: 'Clinical Pathology Laboratory',
    category: 'Facilities',
    image: '/images/facility-lab.jpg',
    caption: 'Illustrative diagnostic laboratory interior.',
  },
  {
    id: 'g7',
    title: 'In-House Pharmacy Counter',
    category: 'Facilities',
    image: '/images/facility-pharmacy.jpg',
    caption: 'Illustrative patient pharmacy showcase.',
  },
  {
    id: 'g8',
    title: 'Private Recovery Room',
    category: 'Hospital',
    image: '/images/facility-ward.jpg',
    caption: 'Illustrative private inpatient suite.',
  },
  {
    id: 'g9',
    title: 'Dr. Raghavendra Rao (Sample)',
    category: 'Doctors',
    image: '/images/doctor-1.jpg',
    caption: 'Sample doctor portrait — replace with verified faculty photo.',
  },
  {
    id: 'g10',
    title: 'Dr. Kavitha Reddy (Sample)',
    category: 'Doctors',
    image: '/images/doctor-2.jpg',
    caption: 'Sample doctor portrait — replace with verified faculty photo.',
  },
  {
    id: 'g11',
    title: 'Dr. Siddharth Nair (Sample)',
    category: 'Doctors',
    image: '/images/doctor-3.jpg',
    caption: 'Sample doctor portrait — replace with verified faculty photo.',
  },
  {
    id: 'g12',
    title: 'Dr. Ananya Deshmukh (Sample)',
    category: 'Doctors',
    image: '/images/doctor-4.jpg',
    caption: 'Sample doctor portrait — replace with verified faculty photo.',
  },
];

export const NAV_LINKS = [
  { label: 'HOME', path: '/' },
  { label: 'ABOUT US', path: '/about' },
  {
    label: 'SPECIALTIES',
    path: '/specialties',
    hasDropdown: true,
  },
  { label: 'DOCTORS', path: '/doctors' },
  { label: 'FACILITIES', path: '/facilities' },
  { label: 'GALLERY', path: '/gallery' },
  { label: 'CONTACT', path: '/contact' },
];
