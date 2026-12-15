export type WorkspaceTabId =
  | 'scholarships'
  | 'universities'
  | 'eligibility'
  | 'professors'
  | 'email'
  | 'documents';

export interface ScholarshipProgram {
  id: string;
  name: string;
  track: 'Government' | 'Joint Degree' | 'University';
  country: string;
  degreeScope: string;
  fundingHighlights: string[];
  typicalWindow: string;
  statusTag: string;
}

export interface UniversityProfile {
  id: string;
  name: string;
  city: string;
  country: string;
  portalCode: string;
  trackSupported: string;
  englishPrograms: string[];
  deadlineNote: string;
  supervisorNote: string;
}

export interface CountryDestination {
  id: string;
  name: string;
  region: string;
  flagshipAward: string;
  highlights: string;
  topHubs: string;
  targetTab: WorkspaceTabId;
}

export interface EligibilityCriterion {
  id: string;
  label: string;
  detail: string;
  category: 'Academic' | 'Identity' | 'Language' | 'Documentation';
  defaultMet: boolean;
}

export interface ProfessorRecord {
  id: string;
  name: string;
  title: string;
  university: string;
  country: string;
  department: string;
  researchFocus: string[];
  overlapScore: string;
  preferredInquiry: string;
}

export interface EmailTemplate {
  id: 'alignment' | 'inquiry' | 'followup';
  label: string;
  subject: string;
  recipient: string;
  body: string;
  checklist: string[];
}

export interface DocumentItem {
  id: string;
  title: string;
  requirement: string;
  formatNote: string;
  defaultReady: boolean;
}

export const COUNTRY_DESTINATIONS: CountryDestination[] = [
  {
    id: 'uk',
    name: 'United Kingdom',
    region: 'Europe',
    flagshipAward: 'Chevening & Commonwealth',
    highlights: '1-year Master’s · Full tuition & living stipend',
    topHubs: 'Oxford · Cambridge · Imperial · Edinburgh',
    targetTab: 'scholarships',
  },
  {
    id: 'germany',
    name: 'Germany',
    region: 'Europe',
    flagshipAward: 'DAAD Postgraduate Grants',
    highlights: 'Low/no public tuition · English-taught STEM & policy',
    topHubs: 'Munich · Aachen · Heidelberg · Berlin',
    targetTab: 'universities',
  },
  {
    id: 'eu',
    name: 'European Union',
    region: 'Multi-Country',
    flagshipAward: 'Erasmus Mundus Joint Master’s',
    highlights: 'Study across 2–3 countries · Full EU fellowship',
    topHubs: 'ETH Zurich · KU Leuven · Delft · Sorbonne',
    targetTab: 'scholarships',
  },
  {
    id: 'china',
    name: 'China',
    region: 'Asia',
    flagshipAward: 'CSC Type A & Type B',
    highlights: 'Tuition waiver · Campus housing · Monthly stipend',
    topHubs: 'Beijing · Shanghai · Hangzhou · Harbin',
    targetTab: 'universities',
  },
  {
    id: 'japan',
    name: 'Japan',
    region: 'Asia',
    flagshipAward: 'MEXT Research Scholarship',
    highlights: 'Embassy & University routes · Full funding + airfare',
    topHubs: 'Tokyo · Kyoto · Osaka · Tohoku',
    targetTab: 'scholarships',
  },
  {
    id: 'canada',
    name: 'Canada & Australia',
    region: 'North America / Oceania',
    flagshipAward: 'Vanier · Australia Awards',
    highlights: 'Research assistantships & merit graduate fellowships',
    topHubs: 'Toronto · UBC · Melbourne · ANU',
    targetTab: 'universities',
  },
];

export const DEMO_SCHOLARSHIPS: ScholarshipProgram[] = [
  {
    id: 'daad-epos',
    name: 'DAAD Postgraduate & EPOS Fellowship',
    track: 'Government',
    country: 'Germany',
    degreeScope: "Master's & Doctoral (English & German tracks)",
    fundingHighlights: [
      'Monthly living stipend & health insurance',
      'Travel allowance & study grant',
      'Public university tuition waiver across Germany',
    ],
    typicalWindow: 'Aug – Nov (varies by host program)',
    statusTag: 'Sample · Germany',
  },
  {
    id: 'erasmus-mundus',
    name: 'Erasmus Mundus Joint Master’s (EMJM)',
    track: 'Joint Degree',
    country: 'European Union',
    degreeScope: "Multi-country Master's across partner universities",
    fundingHighlights: [
      'Full tuition & consortium fee coverage',
      'Monthly living allowance throughout degree',
      'Mobility across 2+ European countries',
    ],
    typicalWindow: 'Oct – Feb (consortium-specific portals)',
    statusTag: 'Sample · Europe',
  },
  {
    id: 'chevening-uk',
    name: 'Chevening & Commonwealth Scholarships',
    track: 'Government',
    country: 'United Kingdom',
    degreeScope: "1-Year Full-Time Master's Degrees",
    fundingHighlights: [
      'Full UK university tuition fees',
      'Monthly living allowance & return airfare',
      'Global alumni & leadership network',
    ],
    typicalWindow: 'Aug – Nov (annual intake cycle)',
    statusTag: 'Sample · UK',
  },
  {
    id: 'mext-japan',
    name: 'MEXT Research & Graduate Scholarship',
    track: 'Government',
    country: 'Japan',
    degreeScope: "Master's, Doctoral & Research Students",
    fundingHighlights: [
      '100% tuition & entrance fee exemption',
      'Monthly stipend + round-trip flights',
      'Embassy & direct university tracks',
    ],
    typicalWindow: 'Apr – Jun (Embassy) / Oct – Jan (Campus)',
    statusTag: 'Sample · Japan',
  },
  {
    id: 'csc-global',
    name: 'Chinese Government Scholarship (CSC)',
    track: 'Government',
    country: 'China',
    degreeScope: "Master's & Doctoral (Type A & Type B)",
    fundingHighlights: [
      'Full tuition waiver & campus housing',
      'Comprehensive medical insurance',
      'Monthly stipend per degree tier',
    ],
    typicalWindow: 'Nov – Mar (varies by host university)',
    statusTag: 'Sample · China',
  },
  {
    id: 'university-fellowships',
    name: 'Direct University Merit Fellowships',
    track: 'University',
    country: 'Global (USA · Canada · Switzerland)',
    degreeScope: "Research Master's & Funded PhD Positions",
    fundingHighlights: [
      'Tuition remission via RA/TA or fellowship',
      'Faculty-sponsored laboratory funding',
      'Direct departmental admission review',
    ],
    typicalWindow: 'Nov – Jan (Fall intake deadlines)',
    statusTag: 'Sample · Global',
  },
];

export const DEMO_UNIVERSITIES: UniversityProfile[] = [
  {
    id: 'tum',
    name: 'Technical University of Munich (TUM)',
    city: 'Munich',
    country: 'Germany',
    portalCode: 'TUM-DE',
    trackSupported: 'DAAD · Deutschlandstipendium · Merit Waivers',
    englishPrograms: ['Informatics', 'Robotics & AI', 'Sustainable Energy'],
    deadlineNote: 'Sample window: Jan – May (check official portal)',
    supervisorNote: 'Lab alignment strengthens research thesis & PhD tracks',
  },
  {
    id: 'oxford',
    name: 'University of Oxford',
    city: 'Oxford',
    country: 'United Kingdom',
    portalCode: 'OXF-UK',
    trackSupported: 'Clarendon · Chevening · Rhodes · Reach Oxford',
    englishPrograms: ['Computer Science', 'Public Policy', 'Biomedical Sciences'],
    deadlineNote: 'Sample window: Dec – Jan (funding cutoff)',
    supervisorNote: 'Proposed supervisor recommended for DPhil / research degrees',
  },
  {
    id: 'utokyo',
    name: 'University of Tokyo',
    city: 'Tokyo',
    country: 'Japan',
    portalCode: 'UTK-JP',
    trackSupported: 'MEXT University & Embassy · ADB-JSP',
    englishPrograms: ['Information Science', 'Urban Engineering', 'Global Studies'],
    deadlineNote: 'Sample window: Oct – Dec (international tracks)',
    supervisorNote: 'Informal professor consent typically requested before applying',
  },
  {
    id: 'tsinghua',
    name: 'Tsinghua University',
    city: 'Beijing',
    country: 'China',
    portalCode: 'CSC-10003',
    trackSupported: 'CSC Type A & Type B · Beijing Gov. Scholarship',
    englishPrograms: ['Computer Science', 'Mechanical Engineering', 'Public Policy'],
    deadlineNote: 'Sample window: Dec – Feb (check official portal)',
    supervisorNote: 'Supervisor endorsement strongly recommended for research degrees',
  },
  {
    id: 'utoronto',
    name: 'University of Toronto',
    city: 'Toronto',
    country: 'Canada',
    portalCode: 'UFT-CA',
    trackSupported: 'Graduate Fellowships · Vanier · RA/TA Funding',
    englishPrograms: ['Machine Learning', 'Civil Engineering', 'Health Informatics'],
    deadlineNote: 'Sample window: Dec – Jan (Fall admission)',
    supervisorNote: 'Faculty match reviewed during departmental shortlisting',
  },
];

export interface UniversityReadinessCheck {
  id: string;
  title: string;
  detail: string;
}

export const UNIVERSITY_READINESS_CHECKS: UniversityReadinessCheck[] = [
  {
    id: 'portal-deadline',
    title: 'Dual portal deadlines',
    detail: 'Confirm whether university admission closes before or alongside the scholarship portal.',
  },
  {
    id: 'language-proof',
    title: 'Accepted language proof',
    detail: 'Check exact IELTS/TOEFL minimums or whether an official MOI certificate is accepted.',
  },
  {
    id: 'supervisor-fit',
    title: 'Supervisor requirement',
    detail: 'Verify if prior professor contact is mandatory, recommended, or not required.',
  },
  {
    id: 'doc-attestation',
    title: 'Translation & notarization',
    detail: 'Check whether transcripts or degree certificates require certified translation.',
  },
];

export const DEMO_ELIGIBILITY_CRITERIA: EligibilityCriterion[] = [
  {
    id: 'passport',
    label: 'Valid passport & target country eligibility',
    detail: 'Confirm nationality eligibility for government or regional scholarship tracks.',
    category: 'Identity',
    defaultMet: true,
  },
  {
    id: 'degree-gpa',
    label: "Completed or graduating Bachelor's / Master's degree",
    detail: 'Academic standing and GPA meet the host university and scholarship threshold.',
    category: 'Academic',
    defaultMet: true,
  },
  {
    id: 'language-prof',
    label: 'Language proficiency (IELTS / TOEFL / MOI / Local)',
    detail: 'Verify whether your target program accepts IELTS, TOEFL, or an official MOI letter.',
    category: 'Language',
    defaultMet: true,
  },
  {
    id: 'recommendation',
    label: 'Two academic or professional reference letters',
    detail: 'Signed letters from professors or research supervisors on institutional letterhead.',
    category: 'Documentation',
    defaultMet: true,
  },
  {
    id: 'sop',
    label: 'Statement of Purpose / Research Proposal',
    detail: 'Tailored to the host department’s curriculum, faculty lab, and career goals.',
    category: 'Academic',
    defaultMet: false,
  },
  {
    id: 'transcripts',
    label: 'Official / notarized academic transcripts',
    detail: 'Certified English or host-language translations ready for portal upload.',
    category: 'Documentation',
    defaultMet: false,
  },
];

export const DEMO_PROFESSORS: ProfessorRecord[] = [
  {
    id: 'prof-weber',
    name: 'Dr. Lukas Weber (Sample Profile)',
    title: 'Associate Professor, Autonomous Systems Lab',
    university: 'Technical University of Munich',
    country: 'Germany',
    department: 'School of Computation, Information & Technology',
    researchFocus: ['Graph Neural Networks', 'Medical Robotics', 'Computer Vision'],
    overlapScore: 'High alignment (3 shared keywords)',
    preferredInquiry: 'Concise CV + 1-page research alignment note',
  },
  {
    id: 'prof-tanaka',
    name: 'Prof. Haruki Tanaka (Sample Profile)',
    title: 'Professor, Resilient Urban Infrastructure',
    university: 'University of Tokyo',
    country: 'Japan',
    department: 'Graduate School of Engineering',
    researchFocus: ['Smart Grid Resilience', 'Low-Carbon Materials', 'Digital Twins'],
    overlapScore: 'Strong fit (2 shared keywords)',
    preferredInquiry: 'Transcript summary + thesis abstract',
  },
  {
    id: 'prof-chen',
    name: 'Dr. Lin Chen (Sample Profile)',
    title: 'Principal Investigator, Multimodal AI Group',
    university: 'Tsinghua University',
    country: 'China',
    department: 'Department of Computer Science',
    researchFocus: ['Multimodal Learning', 'Clinical Imaging', 'Efficient Inference'],
    overlapScore: 'Strong fit (2 shared keywords)',
    preferredInquiry: 'Project portfolio link + scholarship timeline',
  },
];

export const DEMO_EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'alignment',
    label: 'Research Alignment',
    subject: 'Prospective Graduate Applicant (Fall 2027) — Research Fit with {{LabName}}',
    recipient: 'Sample Recipient: Associate Professor, Autonomous Systems Lab',
    body: `Dear Prof. Weber,

I am preparing an international Master's application for the Fall 2027 intake and applying for external scholarship funding. My undergraduate thesis focused on multimodal learning for medical imaging, which closely connects with your group's recent work on clinical robotics and vision.

I have attached a 1-page CV and a short research note outlining two questions I would love to explore under your supervision. If you are welcoming graduate candidates this cycle, I would be grateful to hear whether my background aligns with your lab's priorities.

Thank you for your time and consideration.

Sincerely,
[Applicant Name]`,
    checklist: [
      'Verified supervisor’s recent lab publications',
      'Kept inquiry concise under 160 words',
      'Awaiting human review before copying or sending',
    ],
  },
  {
    id: 'inquiry',
    label: 'Scholarship Supervision Inquiry',
    subject: 'Graduate Supervision Inquiry (Scholarship Track) — [Applicant Name]',
    recipient: 'Sample Recipient: Professor, Graduate School of Engineering',
    body: `Dear Prof. Tanaka,

I hope your semester is going well. I am a recent engineering graduate preparing an application for the upcoming government scholarship cycle in Sustainable Urban Infrastructure.

Your lab's work on digital-twin grid resilience directly mirrors my capstone project. I wanted to kindly ask whether you are accepting international Master's applicants this year and if you would be open to reviewing my academic summary and study plan.

Thank you very much for your guidance.

Best regards,
[Applicant Name]`,
    checklist: [
      'Matched scholarship track to host university rules',
      'Personalized to specific lab research focus',
      'Human sign-off required prior to outreach',
    ],
  },
  {
    id: 'followup',
    label: 'Polite Follow-Up',
    subject: 'Follow-up: Prospective Graduate Inquiry — [Applicant Name]',
    recipient: 'Sample Recipient: Faculty Supervisor',
    body: `Dear Prof. Chen,

I am writing to gently follow up on my earlier message regarding a prospective graduate application in Multimodal AI. Since reaching out, I finalized my 800-word research proposal aligned with your group's work on efficient clinical models.

Please let me know if any additional documents would be helpful for your review.

With appreciation,
[Applicant Name]`,
    checklist: [
      'Timed 10+ days after initial outreach',
      'Added concrete new update (research proposal)',
      'Awaiting human approval before sending',
    ],
  },
];

export const DEMO_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-passport',
    title: 'Valid Passport Copy',
    requirement: 'Valid throughout the admission & visa window',
    formatNote: 'PDF · Color Scan',
    defaultReady: true,
  },
  {
    id: 'doc-transcript',
    title: 'Official / Notarized Transcripts',
    requirement: 'Certified English or host-language translation',
    formatNote: 'PDF · Sealed & Signed',
    defaultReady: true,
  },
  {
    id: 'doc-diploma',
    title: 'Degree Certificate / Enrollment Proof',
    requirement: 'Undergraduate diploma or expected graduation letter',
    formatNote: 'PDF · Certified',
    defaultReady: true,
  },
  {
    id: 'doc-recs',
    title: 'Two Academic Recommendation Letters',
    requirement: 'Dated & signed on institutional letterhead',
    formatNote: '2 PDFs · Referees Confirmed',
    defaultReady: true,
  },
  {
    id: 'doc-sop',
    title: 'Statement of Purpose / Research Proposal',
    requirement: 'Tailored to target department & scholarship criteria',
    formatNote: 'PDF · Version v2 Draft',
    defaultReady: false,
  },
  {
    id: 'doc-lang',
    title: 'Language Proficiency Certificate',
    requirement: 'IELTS / TOEFL / official MOI letter per host rule',
    formatNote: 'PDF · Valid Score Report',
    defaultReady: false,
  },
];

export const FAQ_ITEMS = [
  {
    question: 'What is ScholarshipFlow AI?',
    answer:
      'One calm workspace for international students applying to scholarships and universities worldwide—combining scholarship discovery, country & campus comparisons, eligibility checks, professor outreach drafts, and document checklists.',
  },
  {
    question: 'Does it email professors or submit applications automatically?',
    answer:
      'Never. You review, edit, and personally approve every email and application before anything is copied or submitted.',
  },
  {
    question: 'Which countries and scholarship programs can I organize?',
    answer:
      'You can organize applications across Europe (DAAD, Erasmus Mundus, Chevening), Asia (MEXT, CSC), North America, Oceania, and direct university fellowships—all in one unified checklist.',
  },
  {
    question: 'Is the data in this preview live?',
    answer:
      'No—all university cards, scholarship tracks, faculty profiles, and checklists here are labeled sample data. Always confirm final deadlines and requirements on official portals.',
  },
  {
    question: 'Does this guarantee scholarship selection or admission?',
    answer:
      'No tool can guarantee selection—universities and scholarship committees make all decisions. Better organization simply helps you submit a stronger, cleaner application on time.',
  },
] as const;
