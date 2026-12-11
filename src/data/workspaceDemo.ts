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
  track: 'Type A' | 'Type B' | 'Regional';
  degreeScope: string;
  fundingHighlights: string[];
  typicalWindow: string;
  statusTag: string;
}

export interface UniversityProfile {
  id: string;
  name: string;
  city: string;
  cscCode: string;
  trackSupported: string;
  englishPrograms: string[];
  deadlineNote: string;
  acceptanceLetterNote: string;
}

export interface ReadinessCheck {
  id: 'funding' | 'teaching-language' | 'language-proof' | 'candidate-eligibility';
  title: string;
  detail: string;
  scope: 'University' | 'Applicant';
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

export interface WorkflowStage {
  step: string;
  id: 'discover' | 'verify' | 'research' | 'prepare' | 'review' | 'apply';
  label: string;
  headline: string;
  summary: string;
  artifact: string;
  humanGate?: boolean;
}

export const NAV_LINKS = [
  { label: 'Workspace', href: '#preview', id: 'preview' },
  { label: 'What It Checks', href: '#features', id: 'features' },
  { label: 'How It Works', href: '#how-it-works', id: 'how-it-works' },
  { label: 'FAQ', href: '#faq', id: 'faq' },
] as const;

export const UNIVERSITY_READINESS_CHECKS: ReadinessCheck[] = [
  {
    id: 'funding',
    title: 'Full funding at the target university',
    detail: 'Confirm the scholarship covers the chosen program and intake.',
    scope: 'University',
  },
  {
    id: 'teaching-language',
    title: 'Program taught in English',
    detail: 'Check the language of instruction for the exact degree.',
    scope: 'University',
  },
  {
    id: 'language-proof',
    title: 'MOI or language certificate accepted',
    detail: 'Verify the university accepts the candidate’s proof for this admission route.',
    scope: 'University',
  },
  {
    id: 'candidate-eligibility',
    title: 'Candidate meets published eligibility rules',
    detail: 'Compare the candidate’s profile with current scholarship and program criteria.',
    scope: 'Applicant',
  },
];

export const DEMO_SCHOLARSHIPS: ScholarshipProgram[] = [
  {
    id: 'csc-type-b',
    name: 'CSC Type B — Chinese University Program',
    track: 'Type B',
    degreeScope: "Master's & Doctoral (Direct University Application)",
    fundingHighlights: [
      'Full tuition waiver',
      'On-campus accommodation or housing subsidy',
      'Comprehensive medical insurance',
      'Monthly living stipend per CSC standards',
    ],
    typicalWindow: 'Nov – Mar (varies by host university)',
    statusTag: 'Sample Track: Direct Campus Route',
  },
  {
    id: 'csc-type-a',
    name: 'CSC Type A — Bilateral Program',
    track: 'Type A',
    degreeScope: "Undergraduate, Master's, Doctoral & Visiting",
    fundingHighlights: [
      'Full tuition waiver via dispatching authority',
      'Campus housing & medical coverage',
      'Monthly living stipend per degree tier',
    ],
    typicalWindow: 'Jan – Apr (via embassy or dispatching agency)',
    statusTag: 'Sample Track: Embassy Route',
  },
  {
    id: 'silk-road',
    name: 'CSC High-Level Postgraduate / Silk Road Track',
    track: 'Regional',
    degreeScope: "Master's & Doctoral Priority Disciplines",
    fundingHighlights: [
      'Full tuition & accommodation coverage',
      'Priority alignment with designated research labs',
      'Structured faculty pre-admission review',
    ],
    typicalWindow: 'Dec – Mar (institution-specific quotas)',
    statusTag: 'Sample Track: Priority Research',
  },
];

export const DEMO_UNIVERSITIES: UniversityProfile[] = [
  {
    id: 'tsinghua',
    name: 'Tsinghua University',
    city: 'Beijing',
    cscCode: '10003',
    trackSupported: 'CSC Type A & Type B',
    englishPrograms: ['Computer Science', 'Mechanical Engineering', 'Public Policy'],
    deadlineNote: 'Sample window: Late Feb (check official portal)',
    acceptanceLetterNote: 'Strongly recommended for research-based degrees',
  },
  {
    id: 'zhejiang',
    name: 'Zhejiang University',
    city: 'Hangzhou',
    cscCode: '10335',
    trackSupported: 'CSC Type B (High-Level Postgraduate)',
    englishPrograms: ['Artificial Intelligence', 'Biomedical Sciences', 'Civil Engineering'],
    deadlineNote: 'Sample window: Early Mar (dual portal + CSC)',
    acceptanceLetterNote: 'Optional for some tracks; boosts supervisor match',
  },
  {
    id: 'sjtu',
    name: 'Shanghai Jiao Tong University',
    city: 'Shanghai',
    cscCode: '10248',
    trackSupported: 'CSC Type A & Type B',
    englishPrograms: ['Electrical & Computer Eng.', 'Marine Architecture', 'Materials Science'],
    deadlineNote: 'Sample window: Mid Feb – Mar',
    acceptanceLetterNote: 'Recommended prior to final departmental screening',
  },
  {
    id: 'hit',
    name: 'Harbin Institute of Technology',
    city: 'Harbin',
    cscCode: '10213',
    trackSupported: 'CSC Type B & Bilateral',
    englishPrograms: ['Aerospace Engineering', 'Robotics & Control', 'Environmental Science'],
    deadlineNote: 'Sample window: Early Mar',
    acceptanceLetterNote: 'Supervisor endorsement letter commonly requested',
  },
];

export const DEMO_ELIGIBILITY_CRITERIA: EligibilityCriterion[] = [
  {
    id: 'citizenship',
    label: 'Non-Chinese citizenship & valid passport',
    detail: 'Applicant holds a valid foreign passport meeting CSC nationality rules.',
    category: 'Identity',
    defaultMet: true,
  },
  {
    id: 'degree-age',
    label: "Bachelor's degree & age under 35 (Master's track)",
    detail: 'Completed or graduating undergraduate degree; age threshold verified for target cycle.',
    category: 'Academic',
    defaultMet: true,
  },
  {
    id: 'language-prof',
    label: 'Language proficiency (IELTS / TOEFL or HSK)',
    detail: 'English-taught Master’s typically asks for IELTS/TOEFL; Chinese-taught asks for HSK 4–5.',
    category: 'Language',
    defaultMet: true,
  },
  {
    id: 'recommendation',
    label: 'Two academic recommendation letters',
    detail: 'Signed letters from professors or associate professors in relevant fields.',
    category: 'Documentation',
    defaultMet: true,
  },
  {
    id: 'physical-form',
    label: 'Foreigner Physical Examination Form',
    detail: 'Standardized medical check completed within the valid 6-month window.',
    category: 'Documentation',
    defaultMet: false,
  },
  {
    id: 'study-plan',
    label: 'Research proposal / Study plan (800+ words)',
    detail: 'Tailored to host department research priorities and proposed supervisor.',
    category: 'Academic',
    defaultMet: false,
  },
];

export const DEMO_PROFESSORS: ProfessorRecord[] = [
  {
    id: 'prof-chen',
    name: 'Dr. Lin Chen (Sample Profile)',
    title: 'Associate Professor, Intelligent Systems Lab',
    university: 'Zhejiang University',
    department: 'College of Computer Science & Technology',
    researchFocus: ['Graph Neural Networks', 'Multimodal Learning', 'Medical Imaging'],
    overlapScore: 'High alignment (3 shared keywords)',
    preferredInquiry: 'Concise CV + 1-page research alignment note',
  },
  {
    id: 'prof-wang',
    name: 'Prof. Wei Zhang (Sample Profile)',
    title: 'Professor, Sustainable Urban Infrastructure',
    university: 'Shanghai Jiao Tong University',
    department: 'School of Naval Architecture & Civil Eng.',
    researchFocus: ['Smart Grid Resilience', 'Carbon-Neutral Materials', 'Digital Twins'],
    overlapScore: 'Strong fit (2 shared keywords)',
    preferredInquiry: 'Academic transcript summary + thesis abstract',
  },
  {
    id: 'prof-li',
    name: 'Dr. Mei-Hua Li (Sample Profile)',
    title: 'Principal Investigator, Autonomous Robotics',
    university: 'Harbin Institute of Technology',
    department: 'School of Mechatronics Engineering',
    researchFocus: ['SLAM Navigation', 'Aerial Manipulation', 'Embedded Control'],
    overlapScore: 'Moderate fit (2 shared keywords)',
    preferredInquiry: 'Project portfolio link + CSC Type B timeline',
  },
];

export const DEMO_EMAIL_TEMPLATES: EmailTemplate[] = [
  {
    id: 'alignment',
    label: 'Research Alignment',
    subject: 'Prospective Master’s Applicant (CSC 2027) — Alignment with {{LabName}}',
    recipient: 'Sample Recipient: Associate Professor, Intelligent Systems Lab',
    body: `Dear Prof. Chen,

I am preparing an application for the Chinese Government Scholarship (CSC Type B) for the Fall 2027 Master's intake in Computer Science. My undergraduate thesis examined multimodal representation learning for clinical imaging, which closely parallels your group's recent work on graph-structured medical diagnostics.

I have attached a concise 1-page CV and a brief research summary outlining two questions I would hope to explore under your supervision. If you are considering international Master's candidates this cycle, I would be grateful for the chance to discuss whether my background fits your lab's priorities.

Thank you for your time and consideration.

Sincerely,
[Applicant Name]`,
    checklist: [
      'Verified supervisor’s recent lab focus',
      'Kept email concise under 180 words',
      'Awaiting human review before copying or sending',
    ],
  },
  {
    id: 'inquiry',
    label: 'Pre-Acceptance Inquiry',
    subject: 'CSC Type B Pre-Admission Guidance — [Applicant Name], B.Sc. Robotics',
    recipient: 'Sample Recipient: Principal Investigator, Autonomous Robotics',
    body: `Dear Prof. Li,

I hope your semester is going well. I am an undergraduate engineering graduate planning to apply for the CSC High-Level Postgraduate track at Harbin Institute of Technology.

Because your laboratory's work on SLAM navigation aligns directly with my capstone project on autonomous indoor mapping, I wanted to ask whether your group is accepting Master's applicants for the upcoming cycle and if you would be open to reviewing my academic transcript and study plan.

Thank you for your guidance.

Best regards,
[Applicant Name]`,
    checklist: [
      'Matched CSC track to host university rule',
      'No generic mass-mail phrasing detected',
      'Human sign-off required prior to outreach',
    ],
  },
  {
    id: 'followup',
    label: 'Polite Follow-Up',
    subject: 'Follow-up: CSC Master’s Supervision Inquiry — [Applicant Name]',
    recipient: 'Sample Recipient: Faculty Supervisor',
    body: `Dear Prof. Zhang,

I am writing to gently follow up on my earlier note regarding a prospective CSC Master's application in Sustainable Urban Infrastructure. Since my previous email, I have finalized my 900-word study plan aligned with your lab's digital-twin resilience projects.

Please let me know if any additional materials would be helpful for your consideration.

With appreciation,
[Applicant Name]`,
    checklist: [
      'Timed 10+ days after initial outreach',
      'Added concrete new update (study plan)',
      'Awaiting human approval before sending',
    ],
  },
];

export const DEMO_DOCUMENTS: DocumentItem[] = [
  {
    id: 'doc-passport',
    title: 'Passport Information Page',
    requirement: 'Valid beyond March of admission year',
    formatNote: 'PDF · Color Scan',
    defaultReady: true,
  },
  {
    id: 'doc-transcript',
    title: 'Notarized Academic Transcripts',
    requirement: 'Official English or Chinese translation',
    formatNote: 'PDF · Sealed & Signed',
    defaultReady: true,
  },
  {
    id: 'doc-diploma',
    title: 'Highest Diploma / Pre-Graduation Certificate',
    requirement: 'Notarized undergraduate degree proof',
    formatNote: 'PDF · Notarized',
    defaultReady: true,
  },
  {
    id: 'doc-recs',
    title: 'Two Professor Recommendation Letters',
    requirement: 'Dated & signed on institutional letterhead',
    formatNote: '2 PDFs · Referees Verified',
    defaultReady: true,
  },
  {
    id: 'doc-plan',
    title: 'Study Plan / Research Proposal',
    requirement: '800–1,000 words tailored to target lab',
    formatNote: 'PDF · Version v2 Draft',
    defaultReady: false,
  },
  {
    id: 'doc-medical',
    title: 'Foreigner Physical Examination Form',
    requirement: 'Hospital stamp + blood test attachments',
    formatNote: 'PDF · Valid 6 Months',
    defaultReady: false,
  },
];

export const PROBLEM_POINTS = [
  {
    code: '01',
    title: 'Scattered Scholarship Portals',
    detail: 'CSC campus rules, bilateral embassy deadlines, and departmental guidelines live across disconnected PDFs and portals.',
  },
  {
    code: '02',
    title: 'Confusing Track & Agency Rules',
    detail: 'Mixing up Type A agency codes, Type B university codes, or language requirements can invalidate months of preparation.',
  },
  {
    code: '03',
    title: 'Difficult Supervisor Discovery',
    detail: 'Finding active professors whose current research actually aligns with your undergraduate background takes weeks of manual searching.',
  },
  {
    code: '04',
    title: 'Repetitive Outreach Drafting',
    detail: 'Writing thoughtful, non-generic emails to faculty across multiple departments quickly leads to copy-paste fatigue.',
  },
  {
    code: '05',
    title: 'Disorganized Application Dossiers',
    detail: 'Notarized transcripts, medical forms, and study plan revisions easily slip out of sync before university cutoffs.',
  },
] as const;

export const SOLUTION_PILLARS = [
  {
    step: '01',
    title: 'Discover Scholarships',
    description: 'Compare CSC Type A, Type B, and priority postgraduate tracks side by side with clear funding and route notes.',
    tag: 'Track Clarity',
  },
  {
    step: '02',
    title: 'Verify Eligibility',
    description: 'Cross-check citizenship, degree status, age limits, and language requirements before investing weeks in a target.',
    tag: 'Pre-Check',
  },
  {
    step: '03',
    title: 'Research Universities',
    description: 'Inspect CSC agency codes, English-taught Master’s programs, and dual-portal submission windows in one view.',
    tag: 'Atlas Index',
  },
  {
    step: '04',
    title: 'Find Professors',
    description: 'Find relevant departments and publicly listed faculty contacts, then connect their research interests or papers to your goals with source links.',
    tag: 'Lab Match',
  },
  {
    step: '05',
    title: 'Prepare Professional Emails',
    description: 'Structure concise, respectful supervisor outreach drafts anchored in real research interests—never spam.',
    tag: 'Human Approved',
  },
  {
    step: '06',
    title: 'Organize Applications',
    description: 'Track notarizations, recommendation letters, medical forms, and portal deadlines in one calm dossier.',
    tag: 'Dossier Ready',
  },
] as const;

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    step: '01',
    id: 'discover',
    label: 'DISCOVER',
    headline: 'Map eligible CSC scholarship routes',
    summary: 'Identify whether CSC Type A (embassy), Type B (direct university), or regional tracks match your nationality and intake cycle.',
    artifact: 'Shortlisted 3 relevant CSC tracks & intake windows',
  },
  {
    step: '02',
    id: 'verify',
    label: 'VERIFY',
    headline: 'Validate academic & language criteria early',
    summary: 'Confirm degree equivalency, age limits, GPA expectations, and IELTS/HSK readiness before drafting applications.',
    artifact: 'Eligibility checklist: 4 met, 2 action items flagged',
  },
  {
    step: '03',
    id: 'research',
    label: 'RESEARCH',
    headline: 'Shortlist Chinese universities & supervisors',
    summary: 'Review institutional CSC codes, English-taught Master’s curricula, and faculty research groups aligned with your thesis.',
    artifact: '4 target universities · 3 aligned supervisor profiles',
  },
  {
    step: '04',
    id: 'prepare',
    label: 'PREPARE',
    headline: 'Draft tailored outreach & organize documents',
    summary: 'Assemble concise professor inquiry drafts, study plan outlines, and a clean checklist of notarized documents.',
    artifact: 'Draft inquiry ready · 6-item document dossier organized',
  },
  {
    step: '05',
    id: 'review',
    label: 'REVIEW',
    headline: 'Human approval before every send or submit',
    summary: 'You inspect, edit, and explicitly approve every supervisor email and final application form—nothing is sent autonomously.',
    artifact: 'Human-in-the-loop sign-off gate active',
    humanGate: true,
  },
  {
    step: '06',
    id: 'apply',
    label: 'APPLY',
    headline: 'Submit with confidence across both portals',
    summary: 'Track CSC portal numbers alongside host university application IDs and stay ahead of interview and pre-admission dates.',
    artifact: 'Dual-portal submission tracker & milestone log',
  },
];

export const BENEFIT_CARDS = [
  {
    eyebrow: 'Focused Research',
    title: 'Hours of tab-hopping compressed into structured clarity',
    description:
      'Instead of piecing together outdated forum threads and scattered PDFs, keep scholarship rules, university codes, and lab notes in one navigable workspace.',
    highlight: 'Unified Track + Campus + Lab Context',
  },
  {
    eyebrow: 'Authentic Outreach',
    title: 'Thoughtful supervisor emails grounded in actual research',
    description:
      'Prepare concise, academically respectful letters tailored to a professor’s published focus—always reviewed and approved by you before sending.',
    highlight: 'Zero Auto-Spam · Mandatory Review Gate',
  },
  {
    eyebrow: 'Dossier Discipline',
    title: 'Every required document tracked against real cutoffs',
    description:
      'Keep notarized transcripts, language certificates, physical exam forms, and study plan drafts aligned across CSC and university portals.',
    highlight: 'Complete Submission Readiness',
  },
] as const;

export const FAQ_ITEMS = [
  {
    question: 'What is CSC Scholarship Agent?',
    answer:
      'CSC Scholarship Agent is an AI-powered research and preparation workspace designed for international students pursuing Chinese Government Scholarships—organizing scholarship tracks, university checks, eligibility verification, supervisor outreach drafting, and document tracking in one place.',
  },
  {
    question: 'Does the workspace automatically email professors or submit applications for me?',
    answer:
      'No. Human approval is built directly into the workflow. The workspace helps you research faculty and draft structured emails or checklists, but you always review, edit, and explicitly choose when to send an email or submit an official portal application.',
  },
  {
    question: 'How does it check MOI and English-language requirements?',
    answer:
      'Language rules vary by university, degree, and application cycle. The workflow is designed to verify whether the selected program is taught in English and whether that specific admission route accepts an MOI letter or another proficiency certificate. Applicants should confirm the result against the university’s current official instructions.',
  },
  {
    question: 'Is the data shown on this landing page live scholarship data?',
    answer:
      'No—all university cards, professor entries, deadlines, and checklists in the interactive preview on this page are clearly labeled demonstration samples to illustrate how the workspace organizes real application preparation. Applicants should always verify final deadlines on official CSC and university portals.',
  },
  {
    question: 'Which scholarship tracks and degree levels does it support?',
    answer:
      'The workspace is built primarily for undergraduate graduates and international applicants preparing fully funded Master’s (as well as doctoral and bilateral) applications across CSC Type A, Type B, and priority postgraduate tracks.',
  },
  {
    question: 'Does using this workspace guarantee CSC scholarship admission?',
    answer:
      'No platform can guarantee scholarship selection. Admission and CSC awards are decided exclusively by host Chinese universities, dispatching authorities, and the China Scholarship Council based on academic merit and quota availability. Better preparation simply helps you present a thorough, well-aligned application.',
  },
] as const;
