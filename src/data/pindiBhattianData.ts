export type InstitutionCategory = 'Public Degree' | 'Private Group' | 'Technical / Vocational';
export type GenderWing = 'Boys' | 'Girls' | 'Separate Wings';
export type ProgramLevel = 'Intermediate' | 'DAE / Diploma' | 'ADP' | 'BS Degree';
export type QuickHeroCategory = 'All' | 'Degree' | 'Intermediate' | 'Technical / TEVTA';

export interface Institution {
  id: string;
  name: string;
  shortName: string;
  urduLabel: string;
  category: InstitutionCategory;
  genderWing: GenderWing;
  programLevels: ProgramLevel[];
  affiliation: string;
  establishedNote: string;
  summary: string;
  highlights: string[];
  programsOffered: string[];
  feeRange: string;
  feeAnnualNote: string;
  scholarships: string[];
  transportRoutes: string[];
  facilities: string[];
  placementOrResultNote: string;
  landmark: string;
  corridorZone: string;
  phone: string;
  whatsapp: string;
  visitingHours: string;
  imageUrl?: string;
  imageAlt: string;
  mapCoords: { x: number; y: number };
}

export type ProgramTrackTab = 'All' | 'Intermediate' | 'Technical & DAE' | 'ADP & BS Degrees';

export interface ProgramEntry {
  id: string;
  title: string;
  track: Exclude<ProgramTrackTab, 'All'>;
  level: ProgramLevel;
  duration: string;
  eligibility: string;
  shift: 'Morning' | 'Evening' | 'Morning & Evening';
  affiliation: string;
  offeredBy: string[];
  careerPath: string;
}

export interface AdmissionStep {
  stepNumber: string;
  title: string;
  windowLabel: string;
  description: string;
}

export interface ChecklistDocument {
  id: string;
  label: string;
  detail: string;
  requiredFor: string;
}

export const HERO_CAMPUS_IMAGE = 'https://www.google.com/imgres?q=gct%20pindi%20bhattian%20principal%20pick&imgurl=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D122220316598001198&imgrefurl=https%3A%2F%2Fwww.facebook.com%2Fgctpindibhatianofficial%2F&docid=fXjOZF1t66AE0M&tbnid=6a6ykG4BwF70YM&vet=12ahUKEwjSj9W1w9SYAxW2d0EAHb_kB3MQnPAOegQIaBAA..i&w=2048&h=1365&hcb=2&ved=2ahUKEwjSj9W1w9SYAxW2d0EAHb_kB3MQnPAOegQIaBAA';

export const INSTITUTIONS: Institution[] = [
  {
    id: 'tevta-pb',
    name: 'TEVTA — Govt. college of technology , Pindi Bhattian',
    shortName: 'TEVTA Pindi Bhattian',
    urduLabel: 'ٹیکنیکل و ووکیشنل ٹریننگ انسٹی ٹیوٹ',
    category: 'Technical / Vocational',
    genderWing: 'Separate Wings',
    programLevels: ['DAE / Diploma'],
    affiliation: 'TEVTA Punjab · PBTE Lahore',
    establishedNote: 'Public Vocational & DAE Mandate',
    summary:
      'Flagship public-sector skills and technical institute serving Pindi Bhattian and Tehsil villages with hands-on workshops, DAE tracks, and industry-aligned certifications.',
    highlights: [
      'DAE & 3 year Technical Certifications',
      'Solar PV, Electrical, Welding & Auto-Mechanic Workshops ',
      'computer shot corues 3-to-6 month'
    ],
    programsOffered: [
      'DAE Electrical & Mechanical Pathways',
      'Electrical Technician & Industrial Wiring',
      'Solar PV & Refrigeration / HVACR',
      'Auto-Mechanic & Diesel Engine Diagnostics',
      'Arc & Gas Welding Fabrication',
      'CIT Computer' ,
      'civil department ',
    ],
    feeRange: 'PKR 0 – 6,500 / term',
    feeAnnualNote: 'Subsidized govt. fee; monthly trainee stipends on eligible trades',
    scholarships: ['TEVTA Free Skills Scholarship', 'PSDF Funded Trades', 'Zakat & Bait-ul-Mal Stipend'],
    transportRoutes: ['Pindi Bhattian City', 'Sukheki ', 'hazfbad', 'jalalpur'],
    facilities: [
      'High-Voltage Electrical Power Lab',
      'Solar Inverter & HVACR Test Rig',
      'Auto-Mechanic & Welding Workshop Bay',
      ' CIT Computer LAB, & phy & chy Laboratory',
    ],
    placementOrResultNote:
      'Active graduate placement coordination with regional textile, solar EPC, and M-2 industrial corridor workshops.',
    landmark: 'college road, Pindi Bhattian',
    corridorZone: 'college road',
    phone: '+92345347895',
    whatsapp: '+92 300 0000142',
    visitingHours: 'Mon–Sat · 8:00 AM – 3:30 PM',
    imageUrl: ' https://www.google.com/imgres?q=technical%20college%20pindi%20gct%20pindi%20bhattian%20pick&imgurl=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D61550035956948&imgrefurl=https%3A%2F%2Fwww.facebook.com%2Fgctpindibhatianofficial%2F&docid=fXjOZF1t66AE0M&tbnid=mUHayur02cJxvM&vet=12ahUKEwjJnqbGt9SYAxVEfKQEHXSGEgwQnPAOegQIKhAA..i&w=240&h=240&hcb=2&ved=2ahUKEwjJnqbGt9SYAxVEfKQEHXSGEgwQnPAOegQIKhAA',
    imageAlt: 'https://www.google.com/imgres?q=technical%20college%20pindi%20gct%20pindi%20bhattian%20pick&imgurl=https%3A%2F%2Flookaside.fbsbx.com%2Flookaside%2Fcrawler%2Fmedia%2F%3Fmedia_id%3D100054384077005&imgrefurl=https%3A%2F%2Fwww.facebook.com%2FG.C.TPindiBhattian%2F&docid=NvCZvkbH3Cw0pM&tbnid=S30a90dcaex-OM&vet=12ahUKEwjJnqbGt9SYAxVEfKQEHXSGEgwQnPAOegQIKRAA..i&w=540&h=533&hcb=2&ved=2ahUKEwjJnqbGt9SYAxVEfKQEHXSGEgwQnPAOegQIKRAA',
    mapCoords: { x: 540, y: 248 },
  },
  {
    id: 'punjab-pb',
    name: 'Punjab College — Punjab Group of Colleges, Pindi Bhattian Campus',
    shortName: 'Punjab College (PGC)',
    urduLabel: 'پنجاب کالج پنڈی بھٹیاں',
    category: 'Private Group',
    genderWing: 'Separate Wings',
    programLevels: ['Intermediate', 'ADP'],
    affiliation: 'BISE Gujranwala ',
    establishedNote: 'PGC Network Campus',
    summary:
      'Structured Intermediate and Associate Degree campus offering FSc, ICS, I.Com, and FA with board-exam test systems, equipped science labs, and merit scholarships.',
    highlights: [
      'FSc Pre-Medical, Pre-Engineering, ICS, I.Com & FA',
      'Equipped Physics, Chemistry, Biology & CS Labs',
      'BISE Gujranwala Merit Scholarships & Top Board Prep',
    ],
    programsOffered: [
      'FSc Pre-Medical',
      'FSc Pre-Engineering',
      'ICS (Physics / Statistics / Economics)',
      'I.Com (Commerce)',
      'FA Humanities & IT',
      'ADP Computer Science & Commerce',
    ],
    feeRange: 'PKR 42,000 – 68,000 / year',
    feeAnnualNote: 'Up to 100% merit scholarship on high Matric BISE scores',
    scholarships: ['PGC Merit Scholarship (75%–90%+)', 'Kinship & Orphan Concession', 'PEEF Eligible'],
    transportRoutes: ['Sukheki Mandi', 'Jalalpur Bhattian', 'Kot Sarwar', 'Vanike Tarar', 'Hafizabad Road'],
    facilities: [
      'Separate Boys & Girls Academic Wings',
      'Modern Physics, Chemistry & Bio Labs',
      'Networked Computer Science Lab',
      'Digital Attendance & Parent Portal',
    ],
    placementOrResultNote:
      'Consistent BISE Gujranwala board merit distinctions across FSc and ICS groups.',
    landmark: 'lahore road near al-junat marke marojhall, Pindi Bhattian',
    corridorZone: 'lahor road link M ',
    phone: '+92 (547) 531-210',
    whatsapp: '+92 301 0000210',
    visitingHours: 'Mon–Sat · 8:00 AM – 3:00 PM',
    imageUrl: '/src/assets/images/campus_punjab_science_lab_1797301964127.jpg',
    imageAlt: 'Punjab College Pindi Bhattian science and computer laboratory',
    mapCoords: { x: 235, y: 175 },
  },
  {
    id: 'superior-pb',
    name: 'Superior College — Superior Group of Colleges, Pindi Bhattian Campus',
    shortName: 'Superior College',
    urduLabel: 'سپیریئر کالج پنڈی بھٹیاں',
    category: 'Private Group',
    genderWing: 'Separate Wings',
    programLevels: ['Intermediate', 'ADP', 'BS Degree'],
    affiliation: 'BISE Gujranwala · Superior University Pathway',
    establishedNote: 'Career & Entrepreneurship Focus',
    summary:
      'Modern private campus combining BISE Intermediate programs with Associate Degree and BS pathways, structured entrepreneurship workshops, and flexible fee concessions.',
    highlights: [
      'Intermediate, ADP & BS Degree Pathways',
      'Entrepreneurship & Career Readiness Seminars',
      'Need-Based & Merit Fee-Concession Schemes',
    ],
    programsOffered: [
      'FSc Pre-Medical & Pre-Engineering',
      'ICS & I.Com',
      'FA Arts & General Science',
      'ADP (CS, Business & IT)',
      'BS Bridging & Career Readiness Tracks',
    ],
    feeRange: 'PKR 38,000 – 64,000 / year',
    feeAnnualNote: 'Installment plans and special tehsil merit concessions available',
    scholarships: ['Superior Merit Waiver', '3E Entrepreneurship Grant', 'Deserving Student Concession'],
    transportRoutes: ['Sukheki', 'Kot Sarwar', 'Kaleke Mandi', 'Jalalpur Bhattian', 'Bypass Belt'],
    facilities: [
      'Multimedia Seminar & Career Hall',
      'Separate Boys & Girls Wings',
      'Science & IT Teaching Labs',
      'Student Counseling & Placement Desk',
    ],
    placementOrResultNote:
      'Structured career mentoring connecting Intermediate graduates to ADP and BS university pathways.',
    landmark: 'Bypass / college Road Corridor, Pindi Bhattian',
    corridorZone: 'Bypass · M-2 Corridor',
    phone: '+92 (547) 531-388',
    whatsapp: '+92 302 0000388',
    visitingHours: 'Mon–Sat · 8:00 AM – 3:30 PM',
    imageUrl: '/src/assets/images/campus_superior_lecture_1797301963829.jpg',
    imageAlt: 'Superior College Pindi Bhattian career seminar and lecture hall',
    mapCoords: { x: 350, y: 112 },
  },
  {
    id: 'govt-grad-boys',
    name: 'Govt. Graduate College for Boys, Pindi Bhattian',
    shortName: 'Govt. Graduate College (Boys)',
    urduLabel: 'گورنمنٹ گریجویٹ کالج برائے طلباء',
    category: 'Public Degree',
    genderWing: 'Boys',
    programLevels: ['Intermediate', 'ADP', 'BS Degree'],
    affiliation: 'BISE Gujranwala · University of the Punjab / UOS · HEC',
    establishedNote: 'Public Sector Higher Education',
    summary:
      'Established public degree college providing accessible Intermediate, Associate Degree (BA/BSc/ADP), and 4-year BS programs with full PEEF and Ehsaas scholarship support.',
    highlights: [
      'Affordable Public-Sector FA/FSc, ADP & BS Degrees',
      'Central Academic Library & Science Block',
      'PEEF, Ehsaas & Honhaar Scholarship Facilitation',
    ],
    programsOffered: [
      'FA & FSc (Pre-Medical / Pre-Engineering)',
      'ICS & General Science',
      'BA / BSc / ADP (2-Year)',
      'BS 4-Year Affiliated Degree Programs',
    ],
    feeRange: 'PKR 4,500 – 14,000 / year',
    feeAnnualNote: 'Punjab HED subsidized tuition; zero hidden admission charges',
    scholarships: ['PEEF Merit Scholarship', 'Ehsaas / Honhaar Undergraduate', 'HED Fee Waiver'],
    transportRoutes: ['Hafizabad Road Bus Stop', 'Sukheki Public Vans', 'Kot Sarwar Route'],
    facilities: [
      'Central Reference & Lending Library',
      'Spacious Sports Ground & Examination Hall',
      'Physics, Chemistry & Biology Labs',
      'Computer Lab & Student Reading Room',
    ],
    placementOrResultNote:
      'Primary public pathway in Tehsil Pindi Bhattian for affordable 4-year BS and ADP graduation.',
    landmark: 'College Road off Hafizabad Road, Pindi Bhattian',
    corridorZone: 'Hafizabad Road',
    phone: '+92 (547) 531-109',
    whatsapp: '+92 303 0000109',
    visitingHours: 'Mon–Sat · 8:00 AM – 2:00 PM',
    imageUrl: '/src/assets/images/campus_govt_library_1797301964489.jpg',
    imageAlt: 'Government Graduate College Pindi Bhattian central academic library',
    mapCoords: { x: 430, y: 170 },
  },
  {
    id: 'govt-women-pb',
    name: 'Govt. Associate College for Women, Pindi Bhattian',
    shortName: 'Govt. Women College',
    urduLabel: 'گورنمنٹ ایسوسی ایٹ کالج برائے خواتین',
    category: 'Public Degree',
    genderWing: 'Girls',
    programLevels: ['Intermediate', 'ADP'],
    affiliation: 'BISE Gujranwala · University of Sargodha · HED Punjab',
    establishedNote: 'Dedicated Public Women Campus',
    summary:
      'Dedicated public women’s institution in Pindi Bhattian offering safe, affordable Intermediate and Associate Degree education with library resources and provincial stipends.',
    highlights: [
      'Dedicated Safe Campus for Female Students',
      'FA, FSc Pre-Medical, ICS & BA / ADP Programs',
      'PEEF & Provincial Girls Education Stipends',
    ],
    programsOffered: [
      'FA Humanities & Islamic Studies',
      'FSc Pre-Medical',
      'ICS (Computer Science)',
      'BA / BSc / ADP (Arts & Sciences)',
    ],
    feeRange: 'PKR 3,800 – 11,500 / year',
    feeAnnualNote: 'Lowest public fee schedule with provincial girls education stipends',
    scholarships: ['PEEF Special Quota', 'Punjab Girls Merit Stipend', 'Bait-ul-Mal Support'],
    transportRoutes: ['Dedicated College Bus', 'City Circular Route', 'Sukheki & Jalalpur Feeder'],
    facilities: [
      'Walled Dedicated Girls Campus',
      'Academic Library & Quiet Study Hall',
      'Home Economics & Science Labs',
      'Female Faculty & Student Common Room',
    ],
    placementOrResultNote:
      'Enabling young women from Pindi Bhattian and surrounding villages to complete degrees locally.',
    landmark: 'Near Tehsil Complex & Civil Hospital Road, Pindi Bhattian',
    corridorZone: 'City Center · Tehsil Road',
    phone: '+92 (547) 531-195',
    whatsapp: '+92 304 0000195',
    visitingHours: 'Mon–Sat · 8:00 AM – 1:45 PM',
    imageAlt: 'Government Associate College for Women Pindi Bhattian academic crest',
    mapCoords: { x: 325, y: 245 },
  },
];

export const PROGRAMS: ProgramEntry[] = [
  {
    id: 'prog-fsc-med',
    title: 'FSc Pre-Medical',
    track: 'Intermediate',
    level: 'Intermediate',
    duration: '2 Years',
    eligibility: 'Matric (Science) · Min 55–60%',
    shift: 'Morning',
    affiliation: 'BISE Gujranwala',
    offeredBy: ['Punjab College (PGC)', 'Superior College', 'Govt. Graduate College (Boys)', 'Govt. Women College'],
    careerPath: 'MBBS, BDS, DPT, Pharmacy, Biotechnology',
  },
  {
    id: 'prog-fsc-eng',
    title: 'FSc Pre-Engineering',
    track: 'Intermediate',
    level: 'Intermediate',
    duration: '2 Years',
    eligibility: 'Matric (Science) · Min 55–60%',
    shift: 'Morning',
    affiliation: 'BISE Gujranwala',
    offeredBy: ['Punjab College (PGC)', 'Superior College', 'Govt. Graduate College (Boys)'],
    careerPath: 'BE / BS Engineering, Architecture, CS',
  },
  {
    id: 'prog-ics',
    title: 'ICS (Computer Science)',
    track: 'Intermediate',
    level: 'Intermediate',
    duration: '2 Years',
    eligibility: 'Matric (Science / Comp) · Min 50%',
    shift: 'Morning & Evening',
    affiliation: 'BISE Gujranwala',
    offeredBy: ['Punjab College (PGC)', 'Superior College', 'Govt. Graduate College (Boys)', 'Govt. Women College'],
    careerPath: 'BS Computer Science, Software Engineering, AI',
  },
  {
    id: 'prog-icom',
    title: 'I.Com (Commerce)',
    track: 'Intermediate',
    level: 'Intermediate',
    duration: '2 Years',
    eligibility: 'Matric (Any Group) · Min 45%',
    shift: 'Morning',
    affiliation: 'BISE Gujranwala',
    offeredBy: ['Punjab College (PGC)', 'Superior College'],
    careerPath: 'B.Com, BBA, CA, ACCA, Banking',
  },
  {
    id: 'prog-fa',
    title: 'FA (Humanities & IT)',
    track: 'Intermediate',
    level: 'Intermediate',
    duration: '2 Years',
    eligibility: 'Matric Pass · Min 40%',
    shift: 'Morning',
    affiliation: 'BISE Gujranwala',
    offeredBy: ['Punjab College (PGC)', 'Superior College', 'Govt. Graduate College (Boys)', 'Govt. Women College'],
    careerPath: 'BS English, Education, Law, Civil Services',
  },
  {
    id: 'prog-dae-elec',
    title: 'DAE Electrical & Mechanical Pathways',
    track: 'Technical & DAE',
    level: 'DAE / Diploma',
    duration: '3 Years',
    eligibility: 'Matric (Science / Tech)',
    shift: 'Morning & Evening',
    affiliation: 'PBTE Lahore · TEVTA',
    offeredBy: ['TEVTA Pindi Bhattian'],
    careerPath: 'Sub-Engineer, Industrial Supervisor, B-Tech',
  },
  {
    id: 'prog-tevta-solar',
    title: 'Solar PV, Refrigeration & HVACR',
    track: 'Technical & DAE',
    level: 'DAE / Diploma',
    duration: '6–12 Months',
    eligibility: 'Middle / Matric Pass',
    shift: 'Morning & Evening',
    affiliation: 'TEVTA Punjab · PBTE',
    offeredBy: ['TEVTA Pindi Bhattian'],
    careerPath: 'Solar EPC Installer, HVAC Technician, Gulf Trades',
  },
  {
    id: 'prog-tevta-auto',
    title: 'Auto-Mechanic, Welding & IT Applications',
    track: 'Technical & DAE',
    level: 'DAE / Diploma',
    duration: '6–12 Months',
    eligibility: 'Middle / Matric Pass',
    shift: 'Morning & Evening',
    affiliation: 'TEVTA Punjab · PBTE',
    offeredBy: ['TEVTA Pindi Bhattian'],
    careerPath: 'Workshop Technician, CNC/Welding, Office IT',
  },
  {
    id: 'prog-adp',
    title: 'Associate Degree Program (ADP — CS / Commerce / Arts)',
    track: 'ADP & BS Degrees',
    level: 'ADP',
    duration: '2 Years',
    eligibility: 'Intermediate (FA/FSc/ICS/I.Com) · Min 45%',
    shift: 'Morning & Evening',
    affiliation: 'University of the Punjab / UOS',
    offeredBy: ['Punjab College (PGC)', 'Superior College', 'Govt. Graduate College (Boys)', 'Govt. Women College'],
    careerPath: 'Direct 5th-Semester BS Entry or Employment',
  },
  {
    id: 'prog-bs',
    title: 'BS 4-Year Degree Programs (CS, English, Commerce, Sciences)',
    track: 'ADP & BS Degrees',
    level: 'BS Degree',
    duration: '4 Years',
    eligibility: 'Intermediate · Min 50%',
    shift: 'Morning',
    affiliation: 'University of the Punjab / UOS / Superior Univ.',
    offeredBy: ['Superior College', 'Govt. Graduate College (Boys)'],
    careerPath: '16-Year HEC-Recognized Graduation & Postgraduate',
  },
   {
    id: 'prog-CIT',
    title: 'CIT 3-Year Degree Programs ( c++, java sript, HTML)',
    track:  '"technonical & DAE degree"',
    level: "cit Degree",
    duration: '3 Years',
    eligibility: 'Intermediate · Min 50%',
    shift: 'evening',
    affiliation: 'Tevta Punjab .PBTE',
    offeredBy: ['govt college of technology'],
    careerPath: '16-Year HEC-Recognized Graduation & Postgraduate',
  },
];

export const ADMISSION_TIMELINE: AdmissionStep[] = [
  {
    stepNumber: '01',
    title: 'Matric / Inter Result & Merit Check',
    windowLabel: 'July – August',
    description:
      'Collect your BISE Gujranwala result card or online gazette marks and check scholarship tiers before seats fill.',
  },
  {
    stepNumber: '02',
    title: 'Prospectus & Campus Visit',
    windowLabel: 'August – September',
    description:
      'Visit campuses along Sargodha Road, Lahore Road, or College Road to inspect science/TEVTA labs and confirm bus routes.',
  },
  {
    stepNumber: '03',
    title: 'Document Verification & Fee Voucher',
    windowLabel: 'September',
    description:
      'Submit attested academic transcripts, B-Form/CNIC, and character certificate to lock Morning or Evening shift enrollment.',
  },
  {
    stepNumber: '04',
    title: 'Scholarship & Stipend Filing',
    windowLabel: 'October – November',
    description:
      'Apply for PEEF, Ehsaas/Honhaar, or TEVTA trade stipends through your college’s financial aid focal person.',
  },
];

export const CHECKLIST_DOCUMENTS: ChecklistDocument[] = [
  {
    id: 'doc-result',
    label: 'Matric / Intermediate Result Card (2 Copies)',
    detail: 'Attested photocopies of BISE marks sheet or online provisional result',
    requiredFor: 'All Intermediate, TEVTA & Degree Admissions',
  },
  {
    id: 'doc-bform',
    label: 'Student B-Form / CNIC & Father CNIC',
    detail: 'NADRA computerized B-Form (under 18) or CNIC + guardian CNIC copy',
    requiredFor: 'Board Registration & Scholarship Filing',
  },
  {
    id: 'doc-character',
    label: 'School / College Leaving & Character Certificate',
    detail: 'Original certificate signed by previous principal or headmaster',
    requiredFor: 'BISE Gujranwala & University Migration',
  },
  {
    id: 'doc-photos',
    label: 'Passport-Size Photographs (4–6 Copies)',
    detail: 'Recent blue/white background photos for admission form and bus card',
    requiredFor: 'Campus ID & Transport Pass',
  },
  {
    id: 'doc-income',
    label: 'Income / Utility Bill Copy (If Applying for Financial Aid)',
    detail: 'Required only for PEEF, Ehsaas, or private fee-concession applications',
    requiredFor: 'Need-Based Scholarships & TEVTA Stipends',
  },
];

export type StaffRoleCategory =
  | 'Principal & Vice Principal'
  | 'Department Teachers'
  | 'Admin & Lab Staff';

export interface StaffMember {
  id: string;
  name: string;
  roleTitle: string;
  roleCategory: StaffRoleCategory;
  department: string;
  institutionId: string;
  institutionShortName: string;
  qualification: string;
  experienceNote: string;
  officeHours: string;
  photoUrl?: string;
  photoAlt?: string;
}

export const STAFF_DIRECTORY: StaffMember[] = [
  // 1. TEVTA Pindi Bhattian
  {
    id: 'staff-tevta-principal',
    name: 'Engr.Asif Ajaz Bhatti',
    roleTitle: 'Principal / Chief Technical Officer',
    roleCategory: 'Principal & Vice Principal',
    department: 'Technical Administration & DAE',
    institutionId: 'tevta-pb',
    institutionShortName: 'TEVTA Pindi Bhattian',
    qualification: 'B.sc computer  Engineering · PBTE Certified',
    experienceNote: 'Leads the all DAE department Pindi Bhattian.',
    officeHours: 'Mon–Sat · 8:30 AM – 2:00 PM',
    photoUrl:'' ,
    photoAlt:  '' ,
  },
  {
    id: 'staff-tevta-vp',
    name: 'Engr. Zahid Ali',
    roleTitle: 'Vice Principal (Training & Shifts)',
    roleCategory: 'Principal & Vice Principal',
    department: 'Mechanical & Auto-Workshop',
    institutionId: 'tevta-pb',
    institutionShortName: 'TEVTA Pindi Bhattian',
    qualification: 'B.Tech (Hons) Mechanical · TEVTA Master Trainer',
    experienceNote: 'Oversees Morning & Evening vocational schedules, safety protocols, and trade testing.',
    officeHours: 'Mon–Sat · 8:30 AM – 2:30 PM',
  },
  {
    id: 'staff-tevta-teacher-solar',
    name: 'Engr-Waqas Ali',
    roleTitle: 'Senior Instructor — Solar PV & HVACR',
    roleCategory: 'Department Teachers',
    department: 'HOD of Electrical',
    institutionId: 'tevta-pb',
    institutionShortName: 'TEVTA Pindi Bhattian',
    qualification: 'DAE Electrical · NAVTTC Solar PV Level-4',
    experienceNote: 'Teaches inverter wiring, load sizing, and commercial refrigeration diagnostics.',
    officeHours: 'Morning & Evening Workshop Sessions',
  },
  {
    id: 'staff-tevta-teacher-it',
    name: 'Engr Ismeel ',
    roleTitle: 'Trade Instructor — IT & CAD Applications',
    roleCategory: 'Department Teachers',
    department: 'CIT HOD',
    institutionId: 'tevta-pb',
    institutionShortName: 'TEVTA Pindi Bhattian',
    qualification: 'BS Information Technology · TEVTA Certified',
    experienceNote: 'Conducts office automation, AutoCAD drafting, and digital freelancing modules.',
    officeHours: 'Mon–Sat · 9:00 AM – 12:00 PM',
  },
  {
    id: 'staff-tevta-staff-placement',
    name: 'Zahid Ali',
    roleTitle: 'Workshop Storekeeper & Placement Staff',
    roleCategory: 'Admin & Lab Staff',
    department: 'admin',
    institutionId: 'tevta-pb',
    institutionShortName: 'TEVTA Pindi Bhattian',
    qualification: 'DAE Mechanical · Industrial Safety Cert. CIT & and all deparetment',
    experienceNote: 'Manages toolkits, trainee stipend records, and regional employer interviews.',
    officeHours: 'Mon–Sat · 8:00 AM – 2:30 PM',
  },

  // 2. Punjab College (PGC) Pindi Bhattian
  {
    id: 'staff-pgc-principal',
    name: 'Prof. Rana Imran Akram',
    roleTitle: 'Campus Principal',
    roleCategory: 'Principal & Vice Principal',
    department: 'Campus Administration',
    institutionId: 'punjab-pb',
    institutionShortName: 'Punjab College (PGC)',
    qualification: 'M.Phil Chemistry · 16 Years Academic Leadership',
    experienceNote: 'Directs BISE Gujranwala board test series, academic standards, and merit scholarships.',
    officeHours: 'Mon–Sat · 8:30 AM – 2:30 PM',
  },
  {
    id: 'staff-pgc-vp',
    name: 'Prof. Samina Tariq',
    roleTitle: 'Vice Principal (Girls Wing & Academics)',
    roleCategory: 'Principal & Vice Principal',
    department: 'Academic Coordination & Girls Wing',
    institutionId: 'punjab-pb',
    institutionShortName: 'Punjab College (PGC)',
    qualification: 'M.Phil English Literature · Senior Educator',
    experienceNote: 'Supervises Girls Wing faculty, parent-teacher briefings, and ADP academic counseling.',
    officeHours: 'Mon–Sat · 8:30 AM – 2:30 PM',
    photoUrl: '/src/assets/images/staff_vice_principal_1797302544493.jpg',
    photoAlt: 'Prof. Samina Tariq, Vice Principal in the Punjab College academic corridor',
  },
  {
    id: 'staff-pgc-teacher-bio',
    name: 'Prof. Dr. Naila Jabeen',
    roleTitle: 'Head of Biology (FSc Pre-Medical)',
    roleCategory: 'Department Teachers',
    department: 'Science & Pre-Medical',
    institutionId: 'punjab-pb',
    institutionShortName: 'Punjab College (PGC)',
    qualification: 'M.Phil Zoology · MDCAT Prep Coordinator',
    experienceNote: 'Leads FSc Pre-Medical practicals, microscopy labs, and board conceptual testing.',
    officeHours: 'Mon–Sat · 8:30 AM – 1:45 PM',
  },
  {
    id: 'staff-pgc-teacher-comm',
    name: 'Prof. Waqas Mahmood',
    roleTitle: 'Senior Lecturer — Accounting & I.Com',
    roleCategory: 'Department Teachers',
    department: 'Commerce & Management',
    institutionId: 'punjab-pb',
    institutionShortName: 'Punjab College (PGC)',
    qualification: 'M.Com · ACMA (Part Qualified)',
    experienceNote: 'Teaches Principles of Accounting, Business Math, and ADP Commerce tracks.',
    officeHours: 'Mon–Sat · 8:30 AM – 2:00 PM',
  },
  {
    id: 'staff-pgc-staff-admin',
    name: 'Faisal Khan',
    roleTitle: 'Admission & Parent Portal Coordinator',
    roleCategory: 'Admin & Lab Staff',
    department: 'Admissions & Transport Office',
    institutionId: 'punjab-pb',
    institutionShortName: 'Punjab College (PGC)',
    qualification: 'MBA · Student Operations',
    experienceNote: 'Handles fee vouchers, merit scholarship verification, and Sukheki/Jalalpur bus passes.',
    officeHours: 'Mon–Sat · 8:00 AM – 3:00 PM',
    photoUrl: '/src/assets/images/staff_campus_admin_1797302545512.jpg',
    photoAlt: 'Faisal Khan, Admission and Transport Coordinator at his campus office desk',
  },

  // 3. Superior College Pindi Bhattian
  {
    id: 'staff-sup-principal',
    name: 'Prof. Azhar Iqbal Gondal',
    roleTitle: 'Campus Principal',
    roleCategory: 'Principal & Vice Principal',
    department: 'Campus Leadership & BS Pathways',
    institutionId: 'superior-pb',
    institutionShortName: 'Superior College',
    qualification: 'M.Phil Mathematics · Educational Management',
    experienceNote: 'Leads Intermediate, ADP, and entrepreneurship readiness seminars in Pindi Bhattian.',
    officeHours: 'Mon–Sat · 8:30 AM – 3:00 PM',
  },
  {
    id: 'staff-sup-vp',
    name: 'Prof. Zubair Ahmed',
    roleTitle: 'Vice Principal & Career Counselor',
    roleCategory: 'Principal & Vice Principal',
    department: 'Student Affairs & 3E Program',
    institutionId: 'superior-pb',
    institutionShortName: 'Superior College',
    qualification: 'MS Management Sciences',
    experienceNote: 'Coordinates fee-concession evaluations, career readiness workshops, and discipline.',
    officeHours: 'Mon–Sat · 8:30 AM – 3:00 PM',
  },
  {
    id: 'staff-sup-teacher-cs',
    name: 'Prof. Usman Ali',
    roleTitle: 'Head of Computer Science & Physics (ICS)',
    roleCategory: 'Department Teachers',
    department: 'Science & Computer Science',
    institutionId: 'superior-pb',
    institutionShortName: 'Superior College',
    qualification: 'MS Computer Science · Python & Networks',
    experienceNote: 'Teaches ICS programming, database systems, and ADP Computing practicals.',
    officeHours: 'Mon–Sat · 8:30 AM – 2:30 PM',
    photoUrl: '/src/assets/images/staff_science_lecturer_1797302544951.jpg',
    photoAlt: 'Prof. Usman Ali inside the computer science and physics laboratory',
  },
  {
    id: 'staff-sup-staff-lab',
    name: 'Sadia Noreen',
    roleTitle: 'IT Lab Demonstrator & Front Desk Staff',
    roleCategory: 'Admin & Lab Staff',
    department: 'Computer Lab & Admissions Desk',
    institutionId: 'superior-pb',
    institutionShortName: 'Superior College',
    qualification: 'BS Computer Science',
    experienceNote: 'Assists ICS/ADP students during coding lab sessions and manages campus inquiries.',
    officeHours: 'Mon–Sat · 8:00 AM – 3:00 PM',
  },

  // 4. Govt. Graduate College for Boys, Pindi Bhattian
  {
    id: 'staff-ggcb-principal',
    name: 'Dr. Rashid Khan',
    roleTitle: 'Principal (BS-20)',
    roleCategory: 'Principal & Vice Principal',
    department: 'Higher Education Administration',
    institutionId: 'govt-grad-boys',
    institutionShortName: 'Govt. Graduate College (Boys)',
    qualification: 'PhD Economics · Punjab HED',
    experienceNote: 'Oversees BS 4-Year affiliated degrees, ADP, FSc faculties, and PEEF/Ehsaas focal desk.',
    officeHours: 'Mon–Sat · 8:30 AM – 1:45 PM',
    photoUrl: '/src/assets/images/staff_principal_male_1797302544151.jpg',
    photoAlt: 'Dr. Rashid Khan, Principal of Government Graduate College for Boys at his study desk',
  },
  {
    id: 'staff-ggcb-vp',
    name: 'Prof. Muhammad Boota Bhatti',
    roleTitle: 'Vice Principal & Controller Exams',
    roleCategory: 'Principal & Vice Principal',
    department: 'Examinations & Academic Council',
    institutionId: 'govt-grad-boys',
    institutionShortName: 'Govt. Graduate College (Boys)',
    qualification: 'M.Phil Urdu · Associate Professor',
    experienceNote: 'Coordinates BISE Gujranwala & University of the Punjab internal assessments and admissions.',
    officeHours: 'Mon–Sat · 8:30 AM – 1:45 PM',
  },
  {
    id: 'staff-ggcb-teacher-math',
    name: 'Prof. Shafqat Ullah',
    roleTitle: 'Assistant Professor — Mathematics & Engineering',
    roleCategory: 'Department Teachers',
    department: 'Science & Mathematics',
    institutionId: 'govt-grad-boys',
    institutionShortName: 'Govt. Graduate College (Boys)',
    qualification: 'M.Phil Mathematics · PU Affiliated Faculty',
    experienceNote: 'Teaches FSc Pre-Engineering, ICS Calculus, and BS Mathematics core courses.',
    officeHours: 'Mon–Sat · 8:15 AM – 1:30 PM',
  },
  {
    id: 'staff-ggcb-staff-lib',
    name: 'Hafiz Nasir Mehmood',
    roleTitle: 'Senior Librarian & Science Lab Staff',
    roleCategory: 'Admin & Lab Staff',
    department: 'Central Library & Lab Support',
    institutionId: 'govt-grad-boys',
    institutionShortName: 'Govt. Graduate College (Boys)',
    qualification: 'MLIS (Library & Information Science)',
    experienceNote: 'Manages textbook lending, reference archive, and reading room access for BS/ADP students.',
    officeHours: 'Mon–Sat · 8:00 AM – 2:00 PM',
  },

  // 5. Govt. Associate College for Women, Pindi Bhattian
  {
    id: 'staff-gwc-principal',
    name: 'Prof. Riffat Yasmeen',
    roleTitle: 'Principal',
    roleCategory: 'Principal & Vice Principal',
    department: 'Women Campus Administration',
    institutionId: 'govt-women-pb',
    institutionShortName: 'Govt. Women College',
    qualification: 'M.Phil Islamiat · Senior HED Educator',
    experienceNote: 'Leads women’s Intermediate and Associate Degree programs, campus security, and stipends.',
    officeHours: 'Mon–Sat · 8:30 AM – 1:30 PM',
  },
  {
    id: 'staff-gwc-vp',
    name: 'Prof. Uzma Parveen',
    roleTitle: 'Vice Principal & Admission Convener',
    roleCategory: 'Principal & Vice Principal',
    department: 'Science & Student Welfare',
    institutionId: 'govt-women-pb',
    institutionShortName: 'Govt. Women College',
    qualification: 'M.Sc. Physics · B.Ed.',
    experienceNote: 'Supervises FSc Pre-Medical, ICS admissions, and provincial girls merit stipends.',
    officeHours: 'Mon–Sat · 8:30 AM – 1:30 PM',
  },
  {
    id: 'staff-gwc-teacher-eng',
    name: 'Prof. Ayesha Siddiqa',
    roleTitle: 'Head of English & Humanities',
    roleCategory: 'Department Teachers',
    department: 'Humanities & Social Sciences',
    institutionId: 'govt-women-pb',
    institutionShortName: 'Govt. Women College',
    qualification: 'M.Phil English · University of Sargodha Panel',
    experienceNote: 'Chairs FA Humanities, BA/ADP English composition, and academic seminar societies.',
    officeHours: 'Mon–Sat · 8:30 AM – 1:30 PM',
    photoUrl: '/src/assets/images/staff_women_department_head_1797302544872.jpg',
    photoAlt: 'Prof. Ayesha Siddiqa, Head of English and Humanities in the college library',
  },
  {
    id: 'staff-gwc-staff-bus',
    name: 'Razia Sultana',
    roleTitle: 'Office Superintendent & Transport Staff',
    roleCategory: 'Admin & Lab Staff',
    department: 'Campus Office & Girls Transport',
    institutionId: 'govt-women-pb',
    institutionShortName: 'Govt. Women College',
    qualification: 'BA · HED Clerical Cadre',
    experienceNote: 'Coordinates dedicated girls bus passes, PEEF forms, and BISE registration records.',
    officeHours: 'Mon–Sat · 8:00 AM – 1:45 PM',
  },
];

