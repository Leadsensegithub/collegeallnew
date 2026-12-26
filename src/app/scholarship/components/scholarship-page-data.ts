export type ScholarshipCategoryAccent = "blue" | "red" | "amber" | "green";

export interface ScholarshipCategoryCard {
  readonly id: string;
  readonly accent: ScholarshipCategoryAccent;
  readonly title: string;
  readonly description: string;
  readonly ctaLabel: string;
}

export interface ScholarshipProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly isFinal?: boolean | undefined;
}

export interface ScholarshipFaqItem {
  readonly question: string;
  readonly answer: string;
}

export const SCHOLARSHIP_HERO_DATA = {
  pill: "Scholarships 2026",
  titlePrefix: "Find the scholarship ",
  titleHighlight: "you qualify for",
  description:
    "Check your eligibility in two minutes. A counsellor guides you through every step, from the form to your admission.",
  primaryCtaLabel: "Check eligibility",
  secondaryCtaLabel: "See how it works",
  ticks: ["Takes 2 minutes", "Counsellor support", "Step-by-step help"] as const,
} as const;

export const SCHOLARSHIP_HERO_STRIP = [
  {
    id: "quick-check",
    title: "Quick eligibility check",
    subtitle: "Share your basic academic profile",
  },
  {
    id: "counsellor-call",
    title: "Personal counsellor call",
    subtitle: "Guided matching with verified options",
  },
  {
    id: "admission-support",
    title: "Support till admission",
    subtitle: "Help with forms, documents, and next steps",
  },
] as const;

export const SCHOLARSHIP_CATEGORIES_HEADER = {
  pill: "WHO CAN APPLY",
  title: "Scholarships for every kind of student",
  subtitle: "Pick the type that matches you. Our counsellor confirms the exact one for you.",
} as const;

export const SCHOLARSHIP_CATEGORIES: readonly ScholarshipCategoryCard[] = [
  {
    id: "merit",
    accent: "blue",
    title: "Merit scholarship",
    description:
      "Designed for students with strong academic records and consistent performance in previous qualifying exams.",
    ctaLabel: "Learn more",
  },
  {
    id: "need-based",
    accent: "red",
    title: "Need-based scholarship",
    description:
      "Financial support options evaluated for students who require tuition assistance based on family income.",
    ctaLabel: "Learn more",
  },
  {
    id: "early-application",
    accent: "amber",
    title: "Early application",
    description:
      "Fee concession opportunities available when you complete your eligibility check and apply in an early intake round.",
    ctaLabel: "Learn more",
  },
  {
    id: "special-category",
    accent: "green",
    title: "Special category",
    description:
      "Dedicated provisions across participating universities for eligible special, defence, sports, or community categories.",
    ctaLabel: "Learn more",
  },
];

export const SCHOLARSHIP_PROCESS_HEADER = {
  title: "How the scholarship process works",
  subtitle: "Five simple steps from your query to your scholarship.",
} as const;

export const SCHOLARSHIP_PROCESS_STEPS: readonly ScholarshipProcessStep[] = [
  {
    number: "01",
    title: "Fill the form",
    description: "Share your contact details and basic academic background in under two minutes.",
  },
  {
    number: "02",
    title: "Counsellor call",
    description: "An admission advisor calls you to understand your preferred course and goals.",
  },
  {
    number: "03",
    title: "Eligibility check",
    description: "Your profile is reviewed against current partner university scholarship criteria.",
  },
  {
    number: "04",
    title: "Choose a university",
    description: "Compare matched programmes, fee structures, and available concession options.",
  },
  {
    number: "05",
    title: "Get your scholarship",
    description: "Submit your verified documents with guidance and lock in your admission offer.",
    isFinal: true,
  },
];

export const SCHOLARSHIP_DOCUMENTS_DATA = {
  pill: "BEFORE YOU APPLY",
  title: "Documents you may need",
  subtitle: "Keep these ready to speed up your application.",
  items: [
    "ID proof (Aadhaar or similar)",
    "Marksheets of your last qualification",
    "Passport-size photograph",
    "Income certificate (for need-based)",
    "Category certificate (if applicable)",
  ] as const,
} as const;

export const SCHOLARSHIP_QUICK_FORM_COPY = {
  tag: "Takes 2 minutes",
  title: "Quick eligibility check",
  subtitle: "Fill this and a counsellor calls you back.",
  submitLabel: "Check eligibility",
  doneLabel: "Check another application",
} as const;

export const SCHOLARSHIP_FAQ_HEADER = {
  pill: "FAQ",
  title: "Questions students ask",
} as const;

export const SCHOLARSHIP_FAQS: readonly ScholarshipFaqItem[] = [
  {
    question: "Who can check scholarship eligibility through CollegeAll?",
    answer:
      "Any prospective student exploring undergraduate, postgraduate, online degree, or executive programmes across our partner universities can submit the eligibility form for a personalised review.",
  },
  {
    question: "Is there any fee to check my scholarship eligibility?",
    answer:
      "No. Checking your scholarship eligibility and speaking with a CollegeAll counsellor is completely free with no obligation.",
  },
  {
    question: "How does a counsellor confirm the right scholarship for me?",
    answer:
      "After you submit the form, a counsellor reviews your academic qualification, experience, and preferred course against participating university schemes and walks you through what fits.",
  },
  {
    question: "Do I need all documents uploaded before checking eligibility?",
    answer:
      "No documents are needed just to submit the eligibility check. Keeping your ID proof and marksheets handy simply helps speed things up once you proceed with a university application.",
  },
];

export const SCHOLARSHIP_CTA_DATA = {
  title: "Ready to find your scholarship?",
  phoneDisplay: "+91 82205 88088",
  phoneHref: "tel:+918220588088",
  emailDisplay: "info@collegeall.com",
  emailHref: "mailto:info@collegeall.com",
  buttonLabel: "Check eligibility",
} as const;
