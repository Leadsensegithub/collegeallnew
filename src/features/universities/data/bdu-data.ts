import type {
  AdditionalFeeRecord,
  AdmissionProcessRecord,
  CurriculumTermRecord,
  DiscrepancyFlag,
  EligibilityRecord,
  FaqRecord,
  ProgrammeDeliveryFormat,
  ProgramRecord,
  ScholarshipRecord,
  SemesterFeeRecord,
  SpecializationRecord,
  VerificationStatus,
} from "../types";
import { VERIFIED_ON, formatInr } from "./sources-data";

const BDU_URL = "https://bdu.collegeall.in/";
const BDU_REGISTRATION_FEE = 500;

interface BduYearFeeInput {
  termLabel: string;
  amount: number;
  note?: string;
}

interface BduCourseSeed {
  id: string;
  slug: string;
  name: string;
  shortCode: string;
  degreeType: string;
  level: "UG" | "PG";
  deliveryFormat?: ProgrammeDeliveryFormat;
  duration: string;
  department: string;
  highlights: readonly string[];
  syllabus: readonly string[];
  admissionCriteria: string;
  careerProspects: readonly string[];
  learningMode: string;
  yearlyFees: readonly BduYearFeeInput[];
  totalTuition: number;
  verificationStatus: VerificationStatus;
  feeNote?: string;
}

const BDU_SEEDS: readonly BduCourseSeed[] = [
  {
    id: "bdu-mba",
    slug: "mba-master-of-business-administration",
    name: "Online MBA - Master of Business Administration",
    shortCode: "Online MBA",
    degreeType: "Postgraduate Degree (MBA)",
    level: "PG",
    deliveryFormat: "Online",
    duration: "2 Years",
    department: "Department of Management Studies",
    highlights: ["Industry Internships", "Global Case Studies", "Entrepreneurship Cell"],
    syllabus: [
      "Organizational Behavior",
      "Financial Management",
      "Marketing Strategy",
      "Operations Management",
      "Strategic Leadership",
      "Business Analytics",
    ],
    admissionCriteria:
      "Any UG Degree of this University or an equivalent examination accepted by the Syndicate thereto (10 + 2 + 3) including B.E./B.Tech. with a minimum of 50% marks in Part III",
    careerProspects: [
      "Business Development Manager",
      "Financial Analyst",
      "Marketing Executive",
      "Operations Manager",
      "Management Consultant",
    ],
    learningMode: "100% Online",
    yearlyFees: [
      { termLabel: "Year 1 *", amount: 23500 },
      { termLabel: "Year 2 *", amount: 67500 },
    ],
    totalTuition: 91000,
    verificationStatus: "Needs Confirmation",
    feeNote:
      "* Year 1 (₹23,500*) and Year 2 (₹67,500*) combine to ₹91,000 total programme fee; separate ₹500 registration fee is not included in the tuition total (confirm starred installment note during counselling).",
  },
  {
    id: "bdu-ma-economics",
    slug: "ma-economics",
    name: "MA - Economics",
    shortCode: "MA Economics",
    degreeType: "Postgraduate Degree (MA)",
    level: "PG",
    duration: "2 Years",
    department: "Department of Economics",
    highlights: ["Econometrics Lab", "Policy Analysis", "Research Focus"],
    syllabus: [
      "Micro Economics",
      "Macro Economics",
      "Public Finance",
      "International Trade",
      "Development Economics",
      "Statistical Methods",
    ],
    admissionCriteria: "B.A. Economics / Econometrics",
    careerProspects: [
      "Economic Analyst",
      "Policy Researcher",
      "Data Consultant",
      "Financial Advisor",
      "Academician",
    ],
    learningMode: "2 Years (Max 4 Years · Confirm Online / Distance / Campus Mode)",
    yearlyFees: [
      { termLabel: "Year 1", amount: 38500 },
      { termLabel: "Year 2", amount: 37500 },
    ],
    totalTuition: 76000,
    verificationStatus: "Verified",
    feeNote:
      "Annual tuition covers ₹38,500 in Year 1 and ₹37,500 in Year 2 (Total ₹76,000). A separate ₹500 registration fee applies.",
  },
  {
    id: "bdu-ma-english",
    slug: "ma-english",
    name: "MA - English",
    shortCode: "MA English",
    degreeType: "Postgraduate Degree (MA)",
    level: "PG",
    duration: "2 Years",
    department: "Department of English",
    highlights: ["Classical Literature", "Modern Critical Theory", "Creative Writing"],
    syllabus: [
      "British Literature",
      "American Literature",
      "Literary Criticism",
      "Indian Writing in English",
      "Post-Colonial Studies",
      "Translation Studies",
    ],
    admissionCriteria:
      "A pass in Higher Secondary Examination (10+2). (Source portal prints 10+2 verbatim — flagged for official PG graduation verification)",
    careerProspects: [
      "Content Writer",
      "Editor",
      "Academician",
      "Journalist",
      "Public Relations Officer",
    ],
    learningMode: "2 Years (Max 4 Years · Confirm Online / Distance / Campus Mode)",
    yearlyFees: [
      { termLabel: "Year 1", amount: 38500 },
      { termLabel: "Year 2", amount: 37500 },
    ],
    totalTuition: 76000,
    verificationStatus: "Verified",
    feeNote:
      "Annual tuition covers ₹38,500 in Year 1 and ₹37,500 in Year 2 (Total ₹76,000). A separate ₹500 registration fee applies.",
  },
  {
    id: "bdu-ma-public-admin",
    slug: "ma-public-administration",
    name: "MA - Public Administration",
    shortCode: "MA Public Admin",
    degreeType: "Postgraduate Degree (MA)",
    level: "PG",
    duration: "2 Years",
    department: "Department of Public Administration",
    highlights: ["Governance Studies", "Public Policy", "Administrative Ethics"],
    syllabus: [
      "Administrative Theory",
      "Public Policy Analysis",
      "Human Resource Management",
      "Financial Administration",
      "Local Governance",
      "Comparative Public Administration",
    ],
    admissionCriteria: "Any UG Degree",
    careerProspects: [
      "Policy Analyst",
      "Public Relations Manager",
      "Government Consultant",
      "NGO Coordinator",
      "Social Researcher",
    ],
    learningMode: "2 Years (Max 4 Years · Confirm Online / Distance / Campus Mode)",
    yearlyFees: [
      { termLabel: "Year 1", amount: 38500 },
      { termLabel: "Year 2", amount: 37500 },
    ],
    totalTuition: 76000,
    verificationStatus: "Verified",
    feeNote:
      "Annual tuition covers ₹38,500 in Year 1 and ₹37,500 in Year 2 (Total ₹76,000). A separate ₹500 registration fee applies.",
  },
  {
    id: "bdu-ma-political-science",
    slug: "ma-political-science",
    name: "MA - Political Science",
    shortCode: "MA Political Science",
    degreeType: "Postgraduate Degree (MA)",
    level: "PG",
    duration: "2 Years",
    department: "Department of Political Science",
    highlights: ["International Relations", "Political Theory", "Diplomacy Studies"],
    syllabus: [
      "Western Political Thought",
      "Indian Political System",
      "International Relations",
      "Political Sociology",
      "Public Policy",
      "Modern Political Ideologies",
    ],
    admissionCriteria: "Any UG Degree",
    careerProspects: [
      "Political Analyst",
      "Diplomat",
      "Journalist",
      "Legislative Assistant",
      "Academic Researcher",
    ],
    learningMode: "2 Years (Max 4 Years · Confirm Online / Distance / Campus Mode)",
    yearlyFees: [
      { termLabel: "Year 1", amount: 38500 },
      { termLabel: "Year 2", amount: 37500 },
    ],
    totalTuition: 76000,
    verificationStatus: "Verified",
    feeNote:
      "Annual tuition covers ₹38,500 in Year 1 and ₹37,500 in Year 2 (Total ₹76,000). A separate ₹500 registration fee applies.",
  },
  {
    id: "bdu-ma-history",
    slug: "ma-history",
    name: "MA - History",
    shortCode: "MA History",
    degreeType: "Postgraduate Degree (MA)",
    level: "PG",
    duration: "2 Years",
    department: "Department of History",
    highlights: ["Archaeology Focus", "Cultural Heritage", "Archival Research"],
    syllabus: [
      "Ancient Indian History",
      "Medieval Indian History",
      "Modern World History",
      "Historiography",
      "Archaeology and Epigraphy",
      "History of Tamil Nadu",
    ],
    admissionCriteria: "Any UG Degree",
    careerProspects: [
      "Archaeologist",
      "Museum Curator",
      "Historian",
      "Archivist",
      "Tour Consultant",
    ],
    learningMode: "2 Years (Max 4 Years · Confirm Online / Distance / Campus Mode)",
    yearlyFees: [
      { termLabel: "Year 1", amount: 38500 },
      { termLabel: "Year 2", amount: 37500 },
    ],
    totalTuition: 76000,
    verificationStatus: "Verified",
    feeNote:
      "Annual tuition covers ₹38,500 in Year 1 and ₹37,500 in Year 2 (Total ₹76,000). A separate ₹500 registration fee applies.",
  },
  {
    id: "bdu-bba",
    slug: "bba-bachelor-of-business-administration",
    name: "Online BBA - Bachelor of Business Administration",
    shortCode: "Online BBA",
    degreeType: "Undergraduate Degree (BBA)",
    level: "UG",
    deliveryFormat: "Online",
    duration: "3 Years",
    department: "Department of Management Studies",
    highlights: ["Business Fundamentals", "Soft Skills Training", "Internship Opportunities"],
    syllabus: [
      "Principles of Management",
      "Business Economics",
      "Marketing Management",
      "Human Resource Management",
      "Financial Accounting",
      "Business Statistics",
    ],
    admissionCriteria: "12th Std Pass from Recognized Board.",
    careerProspects: [
      "Business Executive",
      "Marketing Assistant",
      "HR Coordinator",
      "Sales Representative",
      "Entrepreneur",
    ],
    learningMode: "100% Online",
    yearlyFees: [
      { termLabel: "Year 1", amount: 30800 },
      { termLabel: "Year 2", amount: 30000 },
      { termLabel: "Year 3", amount: 30000 },
    ],
    totalTuition: 90800,
    verificationStatus: "Verified",
    feeNote:
      "Annual tuition is ₹30,800 (Year 1), ₹30,000 (Year 2), and ₹30,000 (Year 3) totaling ₹90,800. A separate ₹500 registration fee applies.",
  },
  {
    id: "bdu-ba-english",
    slug: "ba-english",
    name: "Online BA - English",
    shortCode: "Online BA English",
    degreeType: "Undergraduate Degree (BA)",
    level: "UG",
    deliveryFormat: "Online",
    duration: "3 Years",
    department: "Department of English",
    highlights: ["Language Proficiency", "Literary Appreciation", "Communication Skills"],
    syllabus: [
      "English Grammar and Usage",
      "History of English Literature",
      "Poetry and Drama",
      "Fiction and Prose",
      "Communication English",
      "Literary Forms",
    ],
    admissionCriteria: "A pass in Higher Secondary Examination (10+2).",
    careerProspects: [
      "Content Creator",
      "Language Trainer",
      "Customer Support Executive",
      "Copywriter",
      "Administrative Assistant",
    ],
    learningMode: "100% Online",
    yearlyFees: [
      { termLabel: "Year 1", amount: 15800 },
      { termLabel: "Year 2", amount: 15000 },
      { termLabel: "Year 3", amount: 15000 },
    ],
    totalTuition: 45800,
    verificationStatus: "Verified",
    feeNote:
      "Annual tuition is ₹15,800 (Year 1), ₹15,000 (Year 2), and ₹15,000 (Year 3) totaling ₹45,800. A separate ₹500 registration fee applies.",
  },
];

export const BDU_PROGRAMS: readonly ProgramRecord[] = BDU_SEEDS.map((seed) => ({
  id: seed.id,
  universityId: "bharathidasan",
  slug: seed.slug,
  name: seed.name,
  shortCode: seed.shortCode,
  degreeType: seed.degreeType,
  level: seed.level,
  ...(seed.deliveryFormat ? { deliveryFormat: seed.deliveryFormat } : {}),
  learningMode: seed.learningMode,
  duration: seed.duration,
  department: seed.department,
  overview: `${seed.name} is offered under ${seed.department} at Bharathidasan University (${seed.duration}), covering core domain foundations and career-oriented coursework.`,
  highlights: seed.highlights,
  careerOutcomes: seed.careerProspects,
  verifiedTotalTuition: seed.totalTuition,
  tuitionSummaryText: `${formatInr(seed.totalTuition)} total programme fee (+ ${formatInr(BDU_REGISTRATION_FEE)} registration fee)`,
  registrationFeeAmount: BDU_REGISTRATION_FEE,
  additionalFeeSummary: `Registration Fee: ${formatInr(BDU_REGISTRATION_FEE)} (one-time, separate from tuition total)`,
  curriculumStatusNote:
    "The source portal lists core syllabus subjects as a combined overview rather than a semester-by-semester breakup.",
  sourceUrl: BDU_URL,
  verifiedOn: VERIFIED_ON,
  verificationStatus: seed.verificationStatus,
  ...(seed.id === "bdu-mba"
    ? {
        conflictingInformation:
          "Year 1 (₹23,500*) and Year 2 (₹67,500*) are listed with an asterisk summing to ₹91,000; registration fee (₹500) is separate.",
      }
    : {}),
}));

export const BDU_SPECIALIZATIONS: readonly SpecializationRecord[] = [];

export const BDU_CURRICULUM: readonly CurriculumTermRecord[] = BDU_SEEDS.map((seed) => ({
  id: `curr-${seed.id}`,
  universityId: "bharathidasan",
  programId: seed.id,
  termLabel: "Syllabus Overview",
  subtitle: `${seed.department} — Core Subjects Listed on Portal`,
  courses: seed.syllabus.map((title) => ({ title })),
}));

export const BDU_SEMESTER_FEES: readonly SemesterFeeRecord[] = BDU_SEEDS.flatMap((seed) =>
  seed.yearlyFees.map((yr, idx) => ({
    id: `${seed.id}-year-${idx + 1}`,
    universityId: "bharathidasan",
    programId: seed.id,
    termLabel: yr.termLabel,
    durationLabel: "1 Year",
    tuitionAmount: yr.amount,
    termGrandTotal: yr.amount,
    ...(idx === 0 && seed.feeNote ? { note: seed.feeNote } : {}),
    sourceUrl: BDU_URL,
    verifiedOn: VERIFIED_ON,
  })),
);

export const BDU_ADDITIONAL_FEES: readonly AdditionalFeeRecord[] = [
  {
    id: "bdu-fee-registration",
    universityId: "bharathidasan",
    category: "registration",
    label: "Registration Fee (All UG & PG Programmes)",
    amount: BDU_REGISTRATION_FEE,
    amountDisplay: "₹500",
    frequency: "One-time initial registration across all 8 programmes",
    notes:
      "Applies separately across Online BBA (₹90,800), Online BA English (₹45,800), Online MBA (₹91,000), and all 5 MA tracks (₹76,000); not included in the Year-wise tuition total.",
    sourceUrl: BDU_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const BDU_SCHOLARSHIPS: readonly ScholarshipRecord[] = [
  {
    id: "bdu-sch-contact",
    universityId: "bharathidasan",
    name: "University & Government Scholarship Schemes",
    benefit: "Confirm Applicable Concessions",
    eligibilityNotes:
      "Confirm applicable state government or institutional fee concessions with Bharathidasan University admissions during registration.",
    sourceUrl: BDU_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const BDU_ELIGIBILITY: readonly EligibilityRecord[] = BDU_SEEDS.map((seed) => ({
  id: `elig-${seed.id}`,
  universityId: "bharathidasan",
  programId: seed.id,
  minimumQualification: seed.admissionCriteria,
  entranceExamRequirement: "Not specified on admissions portal; verify with department admissions",
  sourceUrl: BDU_URL,
  verifiedOn: VERIFIED_ON,
}));

export const BDU_ADMISSIONS: readonly AdmissionProcessRecord[] = [
  {
    id: "bdu-adm-process",
    universityId: "bharathidasan",
    overview:
      "Applicants review year-wise tuition schedules, pay the separate ₹500 registration fee, and complete eligibility verification for their chosen Online UG, Online MBA, or MA program at Bharathidasan University.",
    steps: [
      {
        stepNumber: 1,
        title: "Select Programme & Check Eligibility",
        description:
          "Choose from Online BBA, Online BA English, Online MBA, or MA tracks and review academic requirements.",
      },
      {
        stepNumber: 2,
        title: "Pay ₹500 Registration Fee & Apply",
        description:
          "Complete the application form with academic transcripts, identity proof, and the separate ₹500 registration fee.",
      },
      {
        stepNumber: 3,
        title: "Complete Year 1 Fee Payment",
        description:
          "Upon document confirmation by university admissions, remit Year 1 tuition to confirm enrollment.",
      },
    ],
    sourceUrl: BDU_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const BDU_FAQS: readonly FaqRecord[] = [
  {
    id: "bdu-faq-1",
    universityId: "bharathidasan",
    category: "University Profile",
    question: "What accreditation does Bharathidasan University hold?",
    answer:
      "As listed on bdu.collegeall.in, Bharathidasan University is accredited with an 'A+' Grade by NAAC and serves 25,000+ students across 140+ affiliated colleges.",
    sourceUrl: BDU_URL,
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "bdu-faq-2",
    universityId: "bharathidasan",
    category: "Fees & Registration",
    question: "Is the ₹500 registration fee included in the total programme fee?",
    answer:
      "No. The ₹500 registration fee applies separately across all Bharathidasan University programmes and is not included in the Year-wise tuition totals (₹90,800 Online BBA, ₹45,800 Online BA English, ₹91,000 Online MBA, ₹76,000 MA programmes).",
    sourceUrl: BDU_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const BDU_DISCREPANCIES: readonly DiscrepancyFlag[] = [
  {
    id: "bdu-disc-ma-english-elig",
    universityId: "bharathidasan",
    programId: "bdu-ma-english",
    title: "MA English Lists 10+2 Admission Criteria on Source Portal",
    description:
      "The BDU portal prints 'A pass in Higher Secondary Examination (10+2).' as the admissionCriteria for both BA - English and MA - English. Confirm graduation prerequisites for MA - English with BDU admissions.",
    sourceUrls: [BDU_URL],
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "bdu-disc-mba-asterisk",
    universityId: "bharathidasan",
    programId: "bdu-mba",
    title: "Online MBA Year 1 & Year 2 Fees Marked With Asterisk",
    description:
      "Online MBA Year 1 (₹23,500*) and Year 2 (₹67,500*) total ₹91,000 alongside the separate ₹500 registration fee. Confirm the asterisk installment condition with BDU admissions.",
    sourceUrls: [BDU_URL],
    verifiedOn: VERIFIED_ON,
  },
];
