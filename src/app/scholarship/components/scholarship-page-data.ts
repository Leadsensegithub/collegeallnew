export type ScholarshipCategoryAccent = "blue" | "red" | "amber" | "green";

export interface ScholarshipCategoryCard {
  readonly id: string;
  readonly accent: ScholarshipCategoryAccent;
  readonly title: string;
  readonly tag: string;
  readonly imageSrc: string;
  readonly description: string;
  readonly ctaLabel: string;
}

export interface ScholarshipProcessStep {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly imageSrc: string;
  readonly isFinal?: boolean | undefined;
}

export interface ScholarshipFaqItem {
  readonly question: string;
  readonly answer: string;
}

export const SCHOLARSHIP_HERO_DATA = {
  announcement:
    "Scholarship Applications Open for 2027–28 | Apply Early & Secure Your Opportunity",
  pill: "2027-28 SCHOLARSHIP OPPORTUNITIES",
  titleLine1: "College Scholarships,",
  titleLine2Prefix: "Straight to ",
  titleHighlight: "Your Path.",
  description:
    "Discover the right scholarships you may be eligible for, get clarity on required documents, and receive personalised guidance from our expert counsellors, all in one place.",
  jarImageSrc: "/images/scholarship/scholarship-jar.webp",
  jarImageAlt: "Scholarship opportunities 2027-28 jar of money with graduation cap",
  formTitle: "Check Your Eligibility",
  formSubmitLabel: "Check My Eligibility",
  formDoneLabel: "Check another application",
} as const;

export const SCHOLARSHIP_HERO_STATS = [
  {
    id: "grant-categories",
    value: "6",
    label: "Grant categories",
  },
  {
    id: "eligible-levels",
    value: "UG & PG",
    label: "Both levels eligible",
  },
  {
    id: "documents-required",
    value: "3",
    label: "Documents required on average",
  },
] as const;

export const SCHOLARSHIP_HERO_STRIP = [
  {
    id: "quick-check",
    title: "Quick Eligibility Check",
    subtitle: "Find scholarships that match your profile.",
  },
  {
    id: "counsellor-call",
    title: "Personalised Counselling",
    subtitle: "Get expert guidance on your options.",
  },
  {
    id: "admission-support",
    title: "Admission Assistance",
    subtitle: "Support with applications, documents, and next steps.",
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
    title: "Merit Scholarship",
    tag: "Academic Excellence",
    imageSrc: "/images/scholarship/scholarship-type-merit.webp",
    description:
      "Designed for students with strong academic records and consistent performance in previous qualifying exams.",
    ctaLabel: "Learn more",
  },
  {
    id: "need-based",
    accent: "red",
    title: "Need-based Scholarship",
    tag: "Financial Support",
    imageSrc: "/images/scholarship/scholarship-type-need-based.webp",
    description:
      "Financial support options evaluated for students who require tuition assistance based on family income.",
    ctaLabel: "Learn more",
  },
  {
    id: "early-application",
    accent: "amber",
    title: "Early Application",
    tag: "Apply Early & Benefit",
    imageSrc: "/images/scholarship/scholarship-type-early-application.webp",
    description:
      "Fee concession opportunities available when you complete your eligibility check and apply in an early intake round.",
    ctaLabel: "Learn more",
  },
  {
    id: "special-category",
    accent: "green",
    title: "Special Category",
    tag: "Inclusive Opportunities",
    imageSrc: "/images/scholarship/scholarship-type-special-category.webp",
    description:
      "Dedicated provisions across participating universities for eligible special, defence, sports, or community categories.",
    ctaLabel: "Learn more",
  },
];

export const SCHOLARSHIP_PROCESS_HEADER = {
  pill: "STEP BY STEP PROCESS",
  titleLine1: "How the Scholarship",
  titleHighlight: "Process Works",
  subtitle:
    "From your first enquiry to a confirmed scholarship — here's how it works, in 5 simple steps.",
  ctaLabel: "Check My Scholarship Eligibility",
  doodleSrc: "/images/scholarship/scholarship-step-cap-doodle.webp",
} as const;

export const SCHOLARSHIP_PROCESS_STEPS: readonly ScholarshipProcessStep[] = [
  {
    number: "01",
    title: "Fill the Form",
    description: "Share your contact details and academic background.",
    imageSrc: "/images/scholarship/scholarship-step-form.webp",
  },
  {
    number: "02",
    title: "Counsellor Call",
    description:
      "An admission advisor connects with you to understand your goals and preferences.",
    imageSrc: "/images/scholarship/scholarship-step-call.webp",
  },
  {
    number: "03",
    title: "Eligibility Check",
    description: "Your profile is reviewed against our partner university scholarship criteria.",
    imageSrc: "/images/scholarship/scholarship-step-eligibility.webp",
  },
  {
    number: "04",
    title: "Choose a University",
    description: "Compare suitable programmes, fee structures, and available concessions.",
    imageSrc: "/images/scholarship/scholarship-step-university.webp",
  },
  {
    number: "05",
    title: "Get Your Scholarship",
    description:
      "Submit your verified documents with guidance and receive your admission offer.",
    imageSrc: "/images/scholarship/scholarship-step-scholarship.webp",
    isFinal: true,
  },
];

export type ScholarshipDocumentId =
  | "id-proof"
  | "marksheets"
  | "passport-photo"
  | "income-certificate"
  | "category-certificate";

export interface ScholarshipDocumentItem {
  readonly id: ScholarshipDocumentId;
  readonly title: string;
  readonly description: string;
}

export const SCHOLARSHIP_DOCUMENTS_DATA = {
  pill: "Before You Apply",
  title: "Documents You May Need",
  subtitle: "Keep these ready to make your scholarship application faster and smoother.",
  noteLabel: "Note:",
  noteText:
    "The required documents may vary based on the scholarship type and university. Our counsellor will guide you with the exact list.",
  items: [
    {
      id: "id-proof",
      title: "ID Proof",
      description: "Aadhaar or similar government ID.",
    },
    {
      id: "marksheets",
      title: "Marksheets",
      description: "Your latest qualification mark sheets.",
    },
    {
      id: "passport-photo",
      title: "Passport Photo",
      description: "A recent, clear passport-size photo.",
    },
    {
      id: "income-certificate",
      title: "Income Certificate",
      description: "For need-based scholarships.",
    },
    {
      id: "category-certificate",
      title: "Category Certificate",
      description: "If applicable (SC / ST / OBC / EWS / others).",
    },
  ] as readonly ScholarshipDocumentItem[],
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
