import type { EditorialFaqItem } from "@/components/marketing/editorial";

export const ADMISSION_PROCESS_STEPS = [
  {
    number: "01",
    title: "Submit Your Query",
    description:
      "Share your preferred discipline, qualification background, and whether you prefer online or campus study.",
  },
  {
    number: "02",
    title: "Get Personalised Counselling",
    description:
      "Discuss suitable universities, programme structures, and fee breakdowns with an admission counsellor.",
  },
  {
    number: "03",
    title: "Choose Your University and Course",
    description:
      "Compare accredited options and select the course and institution that align best with your goals.",
  },
  {
    number: "04",
    title: "Complete the Application",
    description:
      "Fill in your academic details accurately and review programme-specific submission requirements.",
  },
  {
    number: "05",
    title: "Attend Assessment or Interview (if required)",
    description:
      "Participate in university entrance tests, statement checks, or personal interviews where applicable.",
  },
  {
    number: "06",
    title: "Submit Documents and Complete Enrolment",
    description:
      "Upload or verify official transcripts and identity proofs to finalise seat reservation and enrolment.",
  },
] as const;

export const ELIGIBILITY_GROUPS = [
  {
    badge: "UG",
    title: "Undergraduate Programmes",
    summary:
      "Designed for learners transitioning from higher secondary school into foundational degree studies.",
    points: [
      "Typically requires completion of 10+2 or an equivalent recognised board examination.",
      "Minimum aggregate percentage or subject prerequisites depend on the chosen stream (e.g. Science, Commerce, or Computing).",
      "Age limits or entrance screenings may apply for specific on-campus degrees.",
    ],
  },
  {
    badge: "PG",
    title: "Postgraduate Programmes",
    summary:
      "Tailored for graduates building specialised leadership, technical, or academic depth.",
    points: [
      "Generally requires a recognised bachelor's degree in any or a relevant discipline.",
      "Management and technical programmes may consider entrance test scores, work experience, or personal interviews.",
      "Graduates awaiting final-semester results may check provisional application rules per university.",
    ],
  },
  {
    badge: "Online",
    title: "Online Programmes",
    summary:
      "Flexible UGC-entitled and AICTE-approved programmes suited for students and working professionals.",
    points: [
      "Follows academic eligibility aligned with regular degree regulations for UG and PG levels.",
      "Well suited for working learners seeking structured weekend sessions and recorded LMS access.",
      "Requires reliable digital access alongside standard academic and identity verification.",
    ],
  },
] as const;

export const REQUIRED_DOCUMENT_ITEMS = [
  {
    title: "Academic certificates",
    detail:
      "Passing certificates, transfer certificates, or provisional degree certificates from previous institutions.",
  },
  {
    title: "Previous qualification marksheets",
    detail:
      "Class 10, Class 12, and semester-wise or consolidated undergraduate marksheets as applicable.",
  },
  {
    title: "Identity proof",
    detail:
      "Government-issued photo ID such as Aadhaar card, passport, PAN card, or driving licence.",
  },
  {
    title: "Passport-size photographs",
    detail:
      "Recent colour photographs meeting the digital resolution or print specifications requested.",
  },
  {
    title: "Other university-specific documents",
    detail:
      "Migration certificates, category certificates, work experience letters, or entrance scorecards if applicable.",
  },
] as const;

export const ADMISSION_TIPS = [
  {
    title: "Keep Digital Scans Ready Early",
    description:
      "Prepare clear PDF or image scans of your marksheets and ID proofs before filling forms to avoid last-minute delays.",
  },
  {
    title: "Compare Curriculum, Not Just Titles",
    description:
      "Two degrees with the same name may offer different electives, term formats, or practical projects—review the syllabus carefully.",
  },
  {
    title: "Confirm Total Cost & Registration Fees",
    description:
      "Check semester-wise tuition alongside one-time registration or examination fees so you can plan finances transparently.",
  },
  {
    title: "Verify Interview or Entrance Timelines",
    description:
      "Ask early whether your chosen institution conducts personal interviews (PI) or aptitude reviews as part of selection.",
  },
] as const;

export const ADMISSION_GUIDE_FAQS: readonly EditorialFaqItem[] = [
  {
    id: "ag-eligibility",
    question: "How do I know if I am eligible for a specific programme?",
    answer:
      "Each university and degree specifies its own minimum academic qualification and percentage requirements. You can review each course page on CollegeAll or speak with a counsellor to check programme-specific criteria before applying.",
  },
  {
    id: "ag-pi",
    question: "Do all universities require a Personal Interview (PI)?",
    answer:
      "No. Several postgraduate and management programmes include a personal interview or interaction stage, while many undergraduate and online degree tracks admit candidates based on academic eligibility and document verification.",
  },
  {
    id: "ag-documents",
    question: "Can I start my application if my final marksheet is awaited?",
    answer:
      "Many universities accept provisional marksheets or semester records during initial counselling and application submission, with final certificates verified prior to enrolment completion.",
  },
  {
    id: "ag-online-recognition",
    question: "Are online programmes offered by partner universities recognised?",
    answer:
      "Yes, partner online degrees listed on CollegeAll include recognition details such as UGC entitlement, AICTE approvals (where applicable), and institutional NAAC/NIRF credentials directly on each university profile.",
  },
];

export const CAREER_AREAS = [
  {
    id: "management",
    title: "Management & Business",
    description:
      "Build leadership, strategy, marketing, finance, operations, and organisational skills through BBA, MBA, and PGDM tracks.",
    href: "/courses/?area=Management",
  },
  {
    id: "computing",
    title: "Computer Applications & IT",
    description:
      "Develop software engineering, cloud systems, data analytics, and cybersecurity expertise via BCA and MCA pathways.",
    href: "/courses/?area=Computer%20Applications",
  },
  {
    id: "engineering",
    title: "Engineering & Technology",
    description:
      "Explore applied computing, emerging digital technologies, and structured problem-solving foundations.",
    href: "/courses/?area=More%20Areas",
  },
  {
    id: "science",
    title: "Science & Research",
    description:
      "Deepen quantitative analysis, scientific inquiry, and laboratory or computational research capabilities.",
    href: "/courses/?area=Science",
  },
  {
    id: "commerce",
    title: "Commerce & Finance",
    description:
      "Strengthen accounting, corporate finance, taxation, auditing, and analytical business numeracy.",
    href: "/courses/?area=Commerce",
  },
  {
    id: "arts",
    title: "Arts & Humanities",
    description:
      "Study communication, public administration, history, literature, economics, and policy analysis.",
    href: "/courses/?area=Arts%20%26%20Humanities",
  },
  {
    id: "healthcare",
    title: "Healthcare",
    description:
      "Prepare for hospital administration, healthcare operations management, and public health service leadership.",
    href: "/courses/?area=More%20Areas",
  },
  {
    id: "education",
    title: "Education",
    description:
      "Build academic foundations across teaching, educational administration, curriculum thinking, and lifelong learning.",
    href: "/courses/",
  },
] as const;

export const DIRECTION_STEPS = [
  {
    title: "Identifying interests",
    description:
      "Notice which subjects, projects, or real-world challenges naturally hold your curiosity and energy.",
  },
  {
    title: "Understanding strengths",
    description:
      "Reflect honestly on analytical, creative, communication, and collaborative habits you already perform well.",
  },
  {
    title: "Exploring career options",
    description:
      "Look closely at day-to-day roles across industries rather than choosing fields purely by familiarity.",
  },
  {
    title: "Selecting suitable qualifications",
    description:
      "Match your current educational stage and work commitments with the right UG, PG, or online degree structure.",
  },
  {
    title: "Comparing universities and programmes",
    description:
      "Evaluate syllabus depth, recognition, learning mode, and fees side by side before submitting applications.",
  },
] as const;

export const CAREER_GUIDANCE_PROCESS = [
  {
    step: "01",
    title: "Understand Your Interests",
    detail: "Clarify academic curiosity, preferred work style, and long-term learning goals.",
  },
  {
    step: "02",
    title: "Explore Career Options",
    detail: "Review broad industry domains without restricting choices too early.",
  },
  {
    step: "03",
    title: "Identify Suitable Courses",
    detail: "Shortlist undergraduate, postgraduate, or online degrees aligned with those fields.",
  },
  {
    step: "04",
    title: "Plan Your Education Journey",
    detail: "Set realistic timelines for applications, assessments, and document preparation.",
  },
] as const;

export const SUPPORT_CATEGORIES = [
  {
    title: "Course Selection Assistance",
    description:
      "Help comparing UG, PG, and online courses across Management, Computing, Commerce, Arts, and Science.",
    href: "/courses/",
    cta: "Explore Courses",
  },
  {
    title: "University Information",
    description:
      "Verified details on university recognition, campus locations, programme counts, and delivery formats.",
    href: "/universities/",
    cta: "View Universities",
  },
  {
    title: "Admission Process Assistance",
    description:
      "Clear stage-by-stage walkthroughs covering queries, counselling calls, interviews, and enrolment.",
    href: "/admission-guide/",
    cta: "Read Admission Guide",
  },
  {
    title: "Application Guidance",
    description:
      "Practical support to ensure application details are entered accurately and submitted on time.",
    href: "/contact-us/",
    cta: "Ask for Help",
  },
  {
    title: "Document Preparation Guidance",
    description:
      "Checklists clarifying standard academic certificates, marksheets, and identity proof formats.",
    href: "/admission-guide/#required-documents",
    cta: "View Checklist",
  },
  {
    title: "General Student Enquiries",
    description:
      "Answers to questions about fees, eligibility variations, or choosing between flexible and on-campus study.",
    href: "/contact-us/",
    cta: "Submit Enquiry",
  },
] as const;

export const HOW_WE_HELP_STEPS = [
  {
    step: "01",
    title: "Tell us what you need",
    detail: "Share your questions, academic level, or course preferences with our team.",
  },
  {
    step: "02",
    title: "Connect with our counselling team",
    detail: "Get attentive assistance tailored to your specific educational stage.",
  },
  {
    step: "03",
    title: "Receive relevant guidance",
    detail: "Review verified university details, checklists, and clear next steps.",
  },
  {
    step: "04",
    title: "Take your next step confidently",
    detail: "Move ahead with your applications and admission milestones with clarity.",
  },
] as const;

export const STUDENT_SUPPORT_FAQS: readonly EditorialFaqItem[] = [
  {
    id: "ss-find-course",
    question: "How can I find the right course?",
    answer:
      "Start on the Explore All Courses page to filter programmes by UG, PG, Online mode, and study area, or visit our Career Guidance page to map your interests to suitable disciplines before speaking with a counsellor.",
  },
  {
    id: "ss-compare-universities",
    question: "How do I compare universities?",
    answer:
      "Use the Universities directory or University Suggestions page to review recognition badges, campus locations, available programmes, and transparent fee schedules side by side.",
  },
  {
    id: "ss-admission-guidance",
    question: "How can I get admission guidance?",
    answer:
      "You can request guidance at any time using the Talk to a Counsellor button across CollegeAll or by submitting a detailed message on the Contact Us page.",
  },
  {
    id: "ss-documents",
    question: "What documents are commonly required?",
    answer:
      "Universities typically request Class 10 and 12 marksheets, bachelor's degree certificates/marksheets (for PG applicants), government photo identity proof, and passport-size photographs. Exact items vary by institution.",
  },
  {
    id: "ss-contact",
    question: "How can I contact CollegeAll?",
    answer:
      "Visit our Contact Us page to submit your enquiry with your preferred course, university, and message, or connect through our verified social channels in the footer.",
  },
];
