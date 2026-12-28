import type {
  AdditionalFeeRecord,
  AdmissionProcessRecord,
  CurriculumTermRecord,
  DiscrepancyFlag,
  EligibilityRecord,
  FaqRecord,
  ProgramRecord,
  ScholarshipRecord,
  SemesterFeeRecord,
  SpecializationRecord,
} from "../types";
import { VERIFIED_ON, formatInr } from "./sources-data";

const HITS_URL = "https://hindustan.collegeall.in/";

interface HitsSeed {
  id: string;
  slug: string;
  shortCode: string;
  name: string;
  level: "UG" | "PG";
  duration: string;
  semesterCount: number;
  perSemesterFee: number;
  specializations: readonly string[];
}

const HITS_SEEDS: readonly HitsSeed[] = [
  {
    id: "hits-mba",
    slug: "online-mba",
    shortCode: "MBA",
    name: "Online MBA — Master of Business Administration",
    level: "PG",
    duration: "2 Years (4 Semesters)",
    semesterCount: 4,
    perSemesterFee: 33000,
    specializations: ["Finance", "Marketing", "Human Resource", "Operations"],
  },
  {
    id: "hits-mca",
    slug: "online-mca",
    shortCode: "MCA",
    name: "Online MCA — Master of Computer Applications",
    level: "PG",
    duration: "2 Years (4 Semesters)",
    semesterCount: 4,
    perSemesterFee: 25000,
    specializations: ["AI", "Cloud Computing", "Data Science", "Cyber Security"],
  },
  {
    id: "hits-ma",
    slug: "online-ma",
    shortCode: "MA",
    name: "Online MA — Master of Arts",
    level: "PG",
    duration: "2 Years (4 Semesters)",
    semesterCount: 4,
    perSemesterFee: 20000,
    specializations: ["English", "Economics", "Public Administration"],
  },
  {
    id: "hits-msc",
    slug: "online-msc",
    shortCode: "M.Sc",
    name: "Online M.Sc — Master of Science",
    level: "PG",
    duration: "2 Years (4 Semesters)",
    semesterCount: 4,
    perSemesterFee: 33000,
    specializations: ["Mathematics", "Computer Science", "Data Analytics"],
  },
  {
    id: "hits-bba",
    slug: "online-bba",
    shortCode: "BBA",
    name: "Online BBA — Bachelor of Business Administration",
    level: "UG",
    duration: "3 Years (6 Semesters)",
    semesterCount: 6,
    perSemesterFee: 19500,
    specializations: ["Marketing", "Finance", "Human Resource"],
  },
  {
    id: "hits-bca",
    slug: "online-bca",
    shortCode: "BCA",
    name: "Online BCA — Bachelor of Computer Applications",
    level: "UG",
    duration: "3 Years (6 Semesters)",
    semesterCount: 6,
    perSemesterFee: 19500,
    specializations: ["Programming", "Cloud", "Web Technologies"],
  },
  {
    id: "hits-bcom",
    slug: "online-bcom",
    shortCode: "B.Com",
    name: "Online B.Com — Bachelor of Commerce",
    level: "UG",
    duration: "3 Years (6 Semesters)",
    semesterCount: 6,
    perSemesterFee: 19500,
    specializations: ["Accounting", "Finance", "Taxation"],
  },
];

export const HITS_PROGRAMS: readonly ProgramRecord[] = HITS_SEEDS.map((seed) => {
  const totalTuition = seed.perSemesterFee * seed.semesterCount;
  return {
    id: seed.id,
    universityId: "hindustan-university",
    slug: seed.slug,
    name: seed.name,
    shortCode: seed.shortCode,
    degreeType:
      seed.level === "PG"
        ? `Online Postgraduate Degree (${seed.shortCode})`
        : `Online Undergraduate Degree (${seed.shortCode})`,
    level: seed.level,
    learningMode: "100% Online (Live Sessions + Recorded LMS 24x7)",
    duration: seed.duration,
    semesterCount: seed.semesterCount,
    overview: `UGC-entitled ${seed.name} from Hindustan Institute of Technology and Science designed for flexible, self-paced online learning with live classes, recorded lectures, digital materials, and semester-wise payments.`,
    highlights: [
      "UGC-Entitled Online Degree",
      "24x7 Digital LMS Access + Live Classes",
      "No Entrance Examination Required",
      `${formatInr(seed.perSemesterFee)} / Semester · ${formatInr(totalTuition)} Total Tuition`,
    ],
    verifiedPerSemesterTuition: seed.perSemesterFee,
    verifiedTotalTuition: totalTuition,
    tuitionSummaryText: `${formatInr(totalTuition)} (${formatInr(seed.perSemesterFee)} × ${seed.semesterCount} Semesters)`,
    curriculumStatusNote:
      "Detailed semester-wise subject syllabus is not itemised on hindustan.collegeall.in; request the official programme brochure for the complete subject list.",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  };
});

export const HITS_SPECIALIZATIONS: readonly SpecializationRecord[] = HITS_SEEDS.flatMap((seed) =>
  seed.specializations.map((specName) => ({
    id: `${seed.id}-spec-${specName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`,
    universityId: "hindustan-university",
    programId: seed.id,
    name: specName,
    summary: `Listed specialisation track under ${seed.name}.`,
    perSemesterFee: seed.perSemesterFee,
    totalTuitionFee: seed.perSemesterFee * seed.semesterCount,
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  })),
);

export const HITS_CURRICULUM: readonly CurriculumTermRecord[] = [];

export const HITS_SEMESTER_FEES: readonly SemesterFeeRecord[] = HITS_SEEDS.flatMap((seed) =>
  Array.from({ length: seed.semesterCount }, (_, idx) => ({
    id: `${seed.id}-sem-${idx + 1}`,
    universityId: "hindustan-university",
    programId: seed.id,
    termLabel: `Semester ${idx + 1}`,
    durationLabel: "6 Months",
    tuitionAmount: seed.perSemesterFee,
    termGrandTotal: seed.perSemesterFee,
    note: "Plus ₹1,000 one-time registration fee during admission (Semester 1).",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  })),
);

export const HITS_ADDITIONAL_FEES: readonly AdditionalFeeRecord[] = [
  {
    id: "hits-add-registration",
    universityId: "hindustan-university",
    category: "registration",
    label: "Admission Registration Fee",
    amount: 1000,
    amountDisplay: "₹1,000 (One-Time)",
    frequency: "One-time (applicable for all online programmes during admission)",
    refundable: false,
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "hits-add-exam",
    universityId: "hindustan-university",
    category: "examination",
    label: "Examination Fee",
    amountDisplay: "Contact for Fee Details (not separately listed on source)",
    frequency: "Not specified",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const HITS_SCHOLARSHIPS: readonly ScholarshipRecord[] = [
  {
    id: "hits-sch-none",
    universityId: "hindustan-university",
    name: "Scholarships & EMI Plans",
    benefit: "Contact for Fee Details",
    eligibilityNotes:
      "hindustan.collegeall.in highlights semester-wise payments; confirm any scholarship or installment plans with Hindustan Online admissions.",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const HITS_ELIGIBILITY: readonly EligibilityRecord[] = HITS_SEEDS.map((seed) => ({
  id: `elig-${seed.id}`,
  universityId: "hindustan-university",
  programId: seed.id,
  minimumQualification:
    seed.level === "UG"
      ? "10+2 or equivalent from a recognized board"
      : "Bachelor's degree from a recognized university in the relevant discipline",
  entranceExamRequirement:
    "No entrance examination required; direct admission based on eligibility",
  sourceUrl: HITS_URL,
  verifiedOn: VERIFIED_ON,
}));

export const HITS_ADMISSIONS: readonly AdmissionProcessRecord[] = [
  {
    id: "hits-adm-process",
    universityId: "hindustan-university",
    overview:
      "Direct online admission in 4 steps based on programme eligibility without an entrance exam.",
    steps: [
      {
        stepNumber: 1,
        title: "Submit Enquiry",
        description: "Fill out the enquiry form with your personal and academic details.",
      },
      {
        stepNumber: 2,
        title: "Counselling Session",
        description: "Our admission counsellor guides you in selecting the right online programme.",
      },
      {
        stepNumber: 3,
        title: "Document Verification",
        description:
          "Upload your educational certificates and identity documents for verification.",
      },
      {
        stepNumber: 4,
        title: "Fee Payment & Enrollment",
        description:
          "Pay the ₹1,000 one-time registration fee and first semester fee to receive LMS credentials.",
      },
    ],
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const HITS_FAQS: readonly FaqRecord[] = [
  {
    id: "hits-faq-1",
    universityId: "hindustan-university",
    category: "Accreditations",
    question: "Are Hindustan Online degrees UGC approved?",
    answer:
      "Yes. Hindustan Online degree programmes are UGC-entitled and recognised for higher education, government examinations, and employment opportunities as per applicable regulations.",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "hits-faq-2",
    universityId: "hindustan-university",
    category: "Programmes & Duration",
    question: "What is the duration of Hindustan Online programmes?",
    answer:
      "Undergraduate programmes (BBA, BCA, B.Com) are 3 years (6 semesters), while postgraduate programmes (MBA, MCA, MA, M.Sc) are 2 years (4 semesters).",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "hits-faq-3",
    universityId: "hindustan-university",
    category: "Admissions",
    question: "Is there any entrance exam for admission?",
    answer:
      "No. Admission is based on the eligibility criteria of the selected programme. Eligible candidates can apply directly online.",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "hits-faq-4",
    universityId: "hindustan-university",
    category: "Learning Mode",
    question: "Are live classes available?",
    answer:
      "Yes. Students receive access to live online sessions, recorded lectures, digital study materials, assignments, and a 24x7 LMS.",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "hits-faq-5",
    universityId: "hindustan-university",
    category: "Fees",
    question: "Can I pay the fees semester-wise?",
    answer:
      "Yes. Students can pay semester-wise as per the fee structure. A one-time registration fee of ₹1,000 applies during admission.",
    sourceUrl: HITS_URL,
    verifiedOn: VERIFIED_ON,
  },
];

export const HITS_DISCREPANCIES: readonly DiscrepancyFlag[] = [];
