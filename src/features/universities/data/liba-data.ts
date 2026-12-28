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
import { LIBA_VERIFIED_ON } from "./sources-data";

const LIBA_UNIVERSITY_ID = "liba";
const BROCHURE_GATE_NOTE =
  "Official brochures on libaonline.com are delivered upon submitting the online enquiry / download-brochure request form (no direct public PDF link published).";

export const LIBA_PROGRAMS: readonly ProgramRecord[] = [
  {
    id: "liba-online-pgdm",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "online-pgdm",
    name: "Online Post Graduate Diploma in Management (PGDM)",
    shortCode: "Online PGDM",
    degreeType: "PGDM (AICTE Approved)",
    level: "PG",
    programmeCategory: "PGDM / PGP",
    deliveryFormat: "Online",
    learningMode: "100% Online (Weekend Masterclasses + Optional Chennai Campus Immersion)",
    classSchedule: "Weekend live masterclasses & asynchronous self-paced modules",
    duration: "2 Years",
    semesterCount: 6,
    termLabelUnit: "Trimester",
    totalCredits: 96,
    department: "Management Studies · AICTE Approved Online PGDM",
    certificateAwarded: "AICTE-Approved Post Graduate Diploma in Management (LIBA)",
    intakeInfo:
      "Working professionals & graduates · Optional international pathway with Golden Gate University, USA (subject to admission & credit-transfer requirements)",
    overview:
      "AICTE-approved 2-year online PGDM structured across 6 trimesters (96 credits) for working professionals, blending management fundamentals, ethical Jesuit leadership, 5 major specialisations (with dual-specialisation option), weekend masterclasses, and a mentored industry capstone project.",
    highlights: [
      "AICTE Approved 2-Year PGDM across 6 Trimesters (96 Credits)",
      "100% Online Delivery with Weekend Live Masterclasses & Campus Immersion Option",
      "5 Specialisation Tracks with Dual Specialisation Flexibility (+12 Credits)",
      "Industry Capstone Project & Corporate Board Viva Defense",
      "Optional International Pathway to Golden Gate University (USA) — separate admission, credit-transfer & completion requirements apply (second degree not automatically awarded)",
    ],
    learningMethodology: [
      "Asynchronous LMS lectures paired with live weekend faculty masterclasses",
      "Harvard / global case pedagogy & peer-collaborative assignments",
      "Mandatory capstone project with corporate board viva defense",
    ],
    careerOutcomes: [
      "Product & Brand Management",
      "Business Analytics & Strategy",
      "People Operations & HR Leadership",
      "Supply Chain & Operations Management",
    ],
    verifiedTotalTuition: 350000,
    tuitionSummaryText:
      "₹3,50,000 total programme fee (+ ₹3,100 registration fee; confirm GST/schedule)",
    registrationFeeAmount: 3100,
    additionalFeeSummary:
      "Registration Fee: ₹3,100 (initial registration); corporate GST invoicing supported",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    sourcePageTitle: "Online PGDM — AICTE Approved | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Total programme fee (₹3,50,000) and registration fee (₹3,100) are published; programme FAQ advises confirming GST applicability, installment schedules, and whether registration fee adjusts against tuition.",
    counselorNotes:
      "Confirm GST treatment, installment dates, and whether ₹3,100 registration fee is adjustable against ₹3,50,000 tuition via LeadSense billing desk.",
  },
  {
    id: "liba-pgp-healthcare",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "pgp-healthcare-management",
    name: "Post Graduate Programme in Healthcare Management (PGP)",
    shortCode: "PGP Healthcare",
    degreeType: "Post Graduate Programme (PGP)",
    level: "PG",
    programmeCategory: "PGDM / PGP",
    deliveryFormat: "Online",
    learningMode: "100% Online (Asynchronous + Live Sessions)",
    duration: "11 Months",
    semesterCount: 4,
    termLabelUnit: "Term",
    totalCredits: 33,
    department: "Healthcare & Hospital Management",
    certificateAwarded: "Post Graduate Programme Certificate in Healthcare Management (LIBA)",
    intakeInfo: "Working professionals & graduates in healthcare or allied fields",
    overview:
      "11-month, 4-term (33-credit) online PGP built for clinicians, hospital administrators, pharma professionals, and management graduates covering healthcare systems, patient safety, health informatics, analytics, and an applied healthcare capstone.",
    highlights: [
      "11 Months · 4 Terms · 33 Academic Credits",
      "100% Online Asynchronous Modules + Live Faculty Interaction",
      "Covers Health Informatics, Quality & Patient Safety, and Health Law",
      "Mentored Capstone Solving a Real-World Healthcare Challenge",
    ],
    learningMethodology: [
      "Flexible asynchronous recorded lectures for working clinicians",
      "Live interactive sessions & real-world healthcare case reviews",
      "Mentored applied healthcare management capstone",
    ],
    careerOutcomes: [
      "Hospital & Clinic Operations",
      "Healthcare Quality & Patient Safety",
      "Health Informatics & Analytics",
      "Pharma & MedTech Management",
    ],
    verifiedTotalTuition: 111642,
    tuitionSummaryText:
      "₹1,11,642 total programme fee (+ ₹2,250 registration fee; confirm tax treatment)",
    registrationFeeAmount: 2250,
    additionalFeeSummary: "Registration Fee: ₹2,250; corporate sponsorship invoicing available",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/pgp-healthcare/",
    sourcePageTitle: "PGP in Healthcare Management | LIBA Online",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Key metrics grid lists 'Min. 50% marks' while admission block says bachelor's degree in any discipline; GST inclusion on ₹1,11,642 is not explicitly itemized.",
    counselorNotes:
      "Verify exact GST tax breakdown on ₹1,11,642 and minimum graduation percentage requirement with LIBA admissions prior to invoicing.",
  },
  {
    id: "liba-pgp-ai-ds",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "pgp-ai-data-science",
    name: "Post Graduate Programme in AI & Data Science (PGP)",
    shortCode: "PGP AI & Data Science",
    degreeType: "Post Graduate Programme (PGP)",
    level: "PG",
    programmeCategory: "PGDM / PGP",
    deliveryFormat: "Online",
    learningMode: "100% Online (Asynchronous + Live Sessions)",
    duration: "11 Months",
    semesterCount: 4,
    termLabelUnit: "Term",
    department: "Analytics & Artificial Intelligence",
    certificateAwarded: "Post Graduate Programme Certificate in AI & Data Science (LIBA)",
    intakeInfo: "Working professionals & graduates seeking AI/analytics roles",
    overview:
      "11-month, 4-term online PGP designed to build practical fluency across data preparation, Big Data technologies, machine learning for business, text/sentiment mining, prescriptive optimization, forecasting, and a mentored industry capstone.",
    highlights: [
      "11 Months · 4 Terms Structured Online Curriculum",
      "Machine Learning, Big Data Technologies & Prescriptive Optimization",
      "Business Intelligence, Customer Analytics & Text/Sentiment Analysis",
      "Time Series Forecasting & Mentored Capstone Project",
    ],
    learningMethodology: [
      "Online asynchronous modules with live faculty mentoring",
      "Practical enterprise analytics cases & forecasting datasets",
      "Mentored end-to-end AI & Data Science capstone",
    ],
    careerOutcomes: [
      "Business & Data Analytics",
      "Machine Learning Operations",
      "Customer Intelligence & Forecasting",
      "Prescriptive Decision Analytics",
    ],
    verifiedTotalTuition: 111642,
    tuitionSummaryText:
      "₹1,11,642 total programme fee (+ ₹2,250 registration fee; confirm tax treatment)",
    registrationFeeAmount: 2250,
    additionalFeeSummary: "Registration Fee: ₹2,250; corporate reimbursement supported",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/pgp-ai-data-science/",
    sourcePageTitle: "PGP in AI and Data Science | LIBA Online Programme",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Course page specifies ₹1,11,642 fee and ₹2,250 registration fee, while FAQ notes applicants should confirm taxes, installments, and current eligibility threshold with LIBA.",
    counselorNotes:
      "Confirm whether GST is extra on ₹1,11,642 and check coding prerequisites for non-technical graduates.",
  },
  {
    id: "liba-algo-trading",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "investment-management-algorithmic-trading",
    name: "Executive Diploma in Investment Management & Algorithmic Trading",
    shortCode: "Investment & Algo Trading",
    degreeType: "Executive Diploma (Online)",
    level: "PG",
    programmeCategory: "PGDM / PGP",
    deliveryFormat: "Online",
    learningMode: "100% Online (Live Online Classes)",
    classSchedule: "Live interactive online classes across 3 learning terms",
    duration: "11 Months",
    semesterCount: 3,
    termLabelUnit: "Term",
    department: "Finance & Quantitative Trading",
    certificateAwarded:
      "Executive Diploma in Investment Management & Algorithmic Trading (Awarded by LIBA)",
    intakeInfo: "Finance professionals, traders & quantitative analysts",
    overview:
      "11-month live online programme spanning 3 focused terms in Python for Finance, quantitative derivatives & risk modelling, momentum and mean-reversion trading strategies, backtesting, execution systems, and an applied trading capstone.",
    highlights: [
      "11 Months · 3 Learning Terms via Live Online Instruction",
      "Python for Finance, Financial Data Analytics & Derivatives Risk",
      "Backtesting, Walk-Forward Validation & Execution Architecture",
      "Transparent Fee Published Explicitly Excluding GST (+ ₹1,991 Registration)",
    ],
    learningMethodology: [
      "Live online instructor-led coding and quantitative finance sessions",
      "Empirical time-series backtesting & factor analysis exercises",
      "Final algorithmic trading strategy capstone presentation",
    ],
    careerOutcomes: [
      "Quantitative & Algorithmic Trading",
      "Portfolio & Derivatives Analytics",
      "Systematic Strategy Research",
      "Wealth & Investment Advisory",
    ],
    verifiedTotalTuition: 111642,
    tuitionSummaryText: "₹1,11,642 + GST (+ ₹1,991 registration fee)",
    registrationFeeAmount: 1991,
    additionalFeeSummary: "Registration Fee: ₹1,991 + GST applicable on ₹1,11,642 tuition fee",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/algorithmic-trading/",
    sourcePageTitle: "Investment Management & Algorithmic Trading Course | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Verified",
    conflictingInformation:
      "Listed under Online PGDM & PGP on /courses/ and also linked from Executive Diploma pathways; awards an Executive Diploma delivered via 100% live online classes. Eligible degree card lists min. 50% marks while FAQ says bachelor's in any discipline.",
    counselorNotes:
      "Fee breakdown (₹1,11,642 + GST + ₹1,991 registration) is explicitly verified on the official page. Confirm instalment schedule with LeadSense.",
  },
  {
    id: "liba-full-time-pgdm",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "full-time-pgdm",
    name: "Full Time Post Graduate Diploma in Management (PGDM 2026–2028)",
    shortCode: "Full-Time PGDM",
    degreeType: "PGDM (Full-Time Residential · AIU MBA Equivalent)",
    level: "PG",
    programmeCategory: "Full-Time PGDM",
    deliveryFormat: "On-Campus",
    learningMode: "On-Campus Full-Time Residential (Loyola Campus, Chennai)",
    classSchedule: "Full-time residential campus schedule + 8–10 week corporate summer internship",
    duration: "2 Years",
    department: "Flagship Two-Year Full-Time Management Programme",
    certificateAwarded: "Post Graduate Diploma in Management (AICTE Approved & AIU MBA Equivalent)",
    intakeInfo: "Batch 2026–2028 Open (15% supernumerary quota for CIWGC, OCI & Foreign Nationals)",
    overview:
      "LIBA's flagship 2-year Full-Time Residential PGDM at Loyola Campus, Chennai (AICTE approved, NBA accredited, AACSB member, NIRF #55, AIU MBA equivalent). Combines experiential outdoor training, C.K. Prahalad Centre rural immersion, plant field visits, Year-2 dual specialisations, and an 8–10 week summer corporate internship.",
    highlights: [
      "AICTE Approved, NBA Accredited & AIU MBA Equivalence (NIRF #55 Ranked)",
      "Full-Time Residential 2-Year Programme at Loyola Campus, Chennai",
      "Dual Specialisations across Marketing, Finance, HR, Ops Analytics, IB & Ethics",
      "100% Placement Track · ₹11 LPA Avg · ₹21 LPA Highest Package (60+ Recruiters)",
      "15% Supernumerary Intake for CIWGC / OCI / Foreign Nationals",
    ],
    learningMethodology: [
      "Global Case Method, Business Simulations & 15+ Student-Driven Clubs",
      "Outbound Leadership Training & Prof. C.K. Prahalad Rural Immersion",
      "Guided Plant Walkthroughs (Daimler India, Swiggy Instamart, YCH Logistics)",
      "Mandatory 8–10 Week Corporate Summer Internship with Dual Mentorship",
    ],
    careerOutcomes: [
      "Management Consulting & Strategy",
      "Investment Banking & Corporate Finance",
      "Brand Management & Analytics",
      "Global Supply Chain & HR Leadership",
    ],
    verifiedTotalTuition: undefined,
    tuitionSummaryText: "Contact for Fee Details",
    additionalFeeSummary:
      "Tuition fee, hostel & application charges not published on web page; contact +91 94440 28418",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    sourcePageTitle: "Full Time PGDM 2026–2028 | AICTE Approved | LIBA Chennai",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Not Published",
    conflictingInformation:
      "Full programme fee amount and application fee are not published numerically on /courses/fulltime-pgdm/. Page header references Batch 2026–2028 while timeline copy mentions July 2027 (Batch 2027–2029), and phone number (+91 94440 28418) differs from general site helpline (+91 82205 88088).",
    counselorNotes:
      "Direct applicants to request the official Full-Time PGDM fee brochure via +91 94440 28418 and confirm exact 2026–2028 fee tranches and CAT/XAT/LAT deadlines.",
  },
  {
    id: "liba-ed-hrm",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "executive-diploma-human-resource-management",
    name: "Executive Diploma in Human Resource Management",
    shortCode: "ED in HRM",
    degreeType: "Executive Diploma (On-Campus)",
    level: "PG",
    programmeCategory: "Executive Diploma",
    deliveryFormat: "On-Campus",
    learningMode: "On-Campus (Loyola Campus, Chennai · Weekday Evenings)",
    classSchedule: "Monday – Thursday, 6:45 PM – 8:30 PM",
    duration: "11 Months (1 Year per Hub)",
    semesterCount: 3,
    termLabelUnit: "Term",
    department: "Executive Education · Human Resource Management",
    certificateAwarded: "Executive Diploma in Human Resource Management (Awarded by LIBA)",
    intakeInfo: "Working professionals attending evening on-campus sessions in Chennai",
    overview:
      "On-campus 3-term Executive Diploma in HRM built for HR executives and people managers covering workplace behaviour, employment legislation, learning & development, performance & reward systems, digital HR/AI strategy, HR analytics, and a capstone project.",
    highlights: [
      "On-Campus Evening Format (Mon – Thu, 6:45 PM – 8:30 PM at Loyola Campus)",
      "Structured Across 3 Focused Terms Ending in an HR Capstone Project",
      "Integrates Digital HR, AI Strategy & Workforce Analytics with Labour Code",
      "Registration Open at ₹2,500 Initial Fee; Total Published Fee ₹1,28,428",
    ],
    learningMethodology: [
      "In-person faculty classroom lectures and collaborative HR case discussions",
      "Workforce metrics analysis & HR policy application workshops",
      "Applied people-strategy capstone project",
    ],
    careerOutcomes: [
      "HR Business Partner",
      "Learning & Development Specialist",
      "Talent & Performance Manager",
      "People Analytics Lead",
    ],
    verifiedTotalTuition: 128428,
    tuitionSummaryText: "₹1,28,428 total programme fee (+ ₹2,500 registration fee; confirm GST)",
    registrationFeeAmount: 2500,
    additionalFeeSummary:
      "Registration Fee: ₹2,500; confirm GST & payment schedule with LIBA admissions",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/executive-diploma/human-resource-management/",
    sourcePageTitle: "Executive Diploma in Human Resource Management | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Individual page states '11 Months*' while Executive Diploma hub page states '1 Year'; FAQ states students should confirm whether GST and ₹2,500 registration fee are included within ₹1,28,428.",
    counselorNotes:
      "Clarify whether GST is additional to ₹1,28,428 and confirm exact weekday attendance requirements.",
  },
  {
    id: "liba-ed-marketing",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "executive-diploma-marketing-management",
    name: "Executive Diploma in Marketing Management (Marketing in the AI Era)",
    shortCode: "ED in Marketing",
    degreeType: "Executive Diploma (On-Campus)",
    level: "PG",
    programmeCategory: "Executive Diploma",
    deliveryFormat: "On-Campus",
    learningMode: "On-Campus (Loyola Campus, Chennai · Weekday Evenings / Batch Option)",
    classSchedule:
      "Weekday Evening: Mon – Thu, 6:45 PM – 8:30 PM (FAQ notes Weekend batch option subject to intake)",
    duration: "11 Months (1 Year per Hub)",
    semesterCount: 2,
    termLabelUnit: "Semester",
    department: "Executive Education · Marketing & AI",
    certificateAwarded: "Executive Diploma in Marketing Management in the AI Era (Awarded by LIBA)",
    intakeInfo: "Marketing professionals, brand managers & sales leaders",
    overview:
      "On-campus Executive Diploma structured across two semesters plus an applied learning capstone group covering AI-driven strategic marketing, consumer journey mapping, marketing analytics, retail/service innovation, product management, and ethical AI marketing.",
    highlights: [
      "On-Campus Classes at Nungambakkam Campus (Weekday Evenings; Check Weekend Availability)",
      "12 Core Subjects Across 2 Semesters Plus Applied Responsible AI Capstone",
      "Covers AI Consumer Mapping, Sales Enablement, Retailing & Ethical AI",
      "Total Published Fee ₹1,28,428 · Initial Registration ₹2,500",
    ],
    learningMethodology: [
      "On-campus interactive marketing seminars and live AI tool demonstrations",
      "Consumer analytics & digital marketing campaign workshops",
      "Integrated AI marketing strategy capstone project",
    ],
    careerOutcomes: [
      "AI-Enabled Brand & Growth Manager",
      "Digital Marketing Strategist",
      "Product & Customer Experience Lead",
      "Marketing Research & Insights Manager",
    ],
    verifiedTotalTuition: 128428,
    tuitionSummaryText: "₹1,28,428 total programme fee (+ ₹2,500 registration fee; confirm GST)",
    registrationFeeAmount: 2500,
    additionalFeeSummary:
      "Registration Fee: ₹2,500; confirm GST & whether registration adjusts against tuition",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/executive-diploma/marketing-management/",
    sourcePageTitle: "Executive Diploma in Marketing in AI Era | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Page states 11 Months while hub states 1 Year; schedule table cites Mon–Thu evenings while FAQ also references weekend Sat/Sun format availability; GST inclusion in ₹1,28,428 is not confirmed.",
    counselorNotes:
      "Confirm active batch slot (Weekday Evening vs Weekend) and GST applicability on ₹1,28,428.",
  },
  {
    id: "liba-ed-investment-analysis",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "executive-diploma-ai-enabled-investment-analysis",
    name: "Executive Diploma in AI-Enabled Investment Analysis",
    shortCode: "ED in Investment Analysis",
    degreeType: "Executive Diploma (On-Campus)",
    level: "PG",
    programmeCategory: "Executive Diploma",
    deliveryFormat: "On-Campus",
    learningMode: "On-Campus (Loyola Campus, Chennai · Weekend Format)",
    classSchedule: "Saturday: 5:00 PM – 8:30 PM · Sunday: 9:00 AM – 1:30 PM",
    duration: "11 Months (1 Year per Hub)",
    semesterCount: 2,
    termLabelUnit: "Semester",
    department: "Executive Education · Investment Research & Markets",
    certificateAwarded: "Executive Diploma in AI-Enabled Investment Analysis (Awarded by LIBA)",
    intakeInfo: "Finance executives, equity analysts & wealth practitioners",
    overview:
      "Weekend on-campus Executive Diploma covering AI-assisted financial statement analysis, regulatory compliance monitoring, technical and fundamental analysis, futures & options strategies, value investing, forex risk management, and portfolio research.",
    highlights: [
      "Weekend On-Campus Schedule (Sat 5:00–8:30 PM & Sun 9:00 AM–1:30 PM)",
      "2 Semesters Plus Applied Portfolio Insights & Capstone Track",
      "Covers AI/ChatGPT Financial Modelling, F&O Strategies, Value Investing & Forex Risk",
      "Total Published Fee ₹1,28,428 · Initial Registration ₹2,500",
    ],
    learningMethodology: [
      "Weekend faculty-led financial modelling & equity valuation workshops",
      "AI-assisted technical & fundamental financial market analysis labs",
      "Applied portfolio risk-return & investment research capstone",
    ],
    careerOutcomes: [
      "Equity & Investment Research Analyst",
      "Portfolio Advisory & Wealth Associate",
      "Derivatives & Forex Risk Strategist",
      "Market Compliance Analyst",
    ],
    verifiedTotalTuition: 128428,
    tuitionSummaryText: "₹1,28,428 total programme fee (+ ₹2,500 registration fee; confirm GST)",
    registrationFeeAmount: 2500,
    additionalFeeSummary: "Registration Fee: ₹2,500; confirm GST & installment structure with LIBA",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/executive-diploma/investment-analysis/",
    sourcePageTitle: "AI-Enabled Investment Analysis & Portfolio Course | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Duration cited as 11 Months vs 1 Year on hub; FAQ footer copy contains a mismatched reference to 'Marketing in the AI Era'; GST inclusion on ₹1,28,428 requires confirmation.",
    counselorNotes:
      "Flagged minor template text typo on official FAQ footer referencing Marketing; confirm current cohort weekend schedule & GST with LIBA.",
  },
  {
    id: "liba-ed-logistics",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "executive-diploma-logistics-supply-chain-management",
    name: "Executive Diploma in Logistics & Supply Chain Management",
    shortCode: "ED in Logistics & SCM",
    degreeType: "Executive Diploma (On-Campus)",
    level: "PG",
    programmeCategory: "Executive Diploma",
    deliveryFormat: "On-Campus",
    learningMode: "On-Campus (Loyola Campus, Chennai · Weekend Format)",
    classSchedule: "Saturday: 5:00 PM – 8:30 PM · Sunday: 9:00 AM – 1:30 PM",
    duration: "11 Months (1 Year per Hub)",
    semesterCount: 2,
    termLabelUnit: "Semester",
    department: "Executive Education · Operations & Supply Chain",
    certificateAwarded:
      "Executive Diploma in Logistics & Supply Chain Management (Awarded by LIBA)",
    intakeInfo: "Supply chain, procurement, warehouse & e-commerce logistics professionals",
    overview:
      "Weekend on-campus Executive Diploma covering warehouse & transportation planning, supply chain financing, quantitative operations, inventory control, e-commerce/Q-commerce fulfilment, international trade documentation, and AI in supply chains.",
    highlights: [
      "Weekend On-Campus Format at Loyola Campus (Sat Evening & Sun Morning)",
      "Combines Traditional SCM, Trade Documentation & AI/Q-Commerce Fulfilment",
      "Includes Fieldwork, Analytical Lab Sessions & Operations Case Studies",
      "Total Published Fee ₹1,28,428 · Initial Registration ₹2,500",
    ],
    learningMethodology: [
      "Weekend on-campus classroom lectures and operations case discussions",
      "Supply chain quantitative & inventory analytical lab activities",
      "Applied logistics fieldwork and capstone project",
    ],
    careerOutcomes: [
      "Supply Chain & Logistics Manager",
      "E-Commerce & Q-Commerce Fulfilment Lead",
      "Procurement & Sourcing Strategist",
      "Inventory & Trade Operations Specialist",
    ],
    verifiedTotalTuition: 128428,
    tuitionSummaryText: "₹1,28,428 total programme fee (+ ₹2,500 registration fee; confirm GST)",
    registrationFeeAmount: 2500,
    additionalFeeSummary: "Registration Fee: ₹2,500; confirm GST treatment with LIBA",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/executive-diploma/logistics-supplychain/",
    sourcePageTitle: "Executive Diploma in Logistics & Supply Chain with AI | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Duration cited as 11 Months vs 1 Year on hub; FAQ notes students should confirm whether GST/installments are included in ₹1,28,428.",
    counselorNotes: "Confirm whether GST is extra on ₹1,28,428 and verify fieldwork lab calendar.",
  },
  {
    id: "liba-ed-generative-ai",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "executive-diploma-generative-ai",
    name: "Executive Diploma in Generative AI",
    shortCode: "ED in Generative AI",
    degreeType: "Executive Diploma (On-Campus)",
    level: "PG",
    programmeCategory: "Executive Diploma",
    deliveryFormat: "On-Campus",
    learningMode: "On-Campus (Loyola Campus, Chennai · Weekend Format)",
    classSchedule: "Saturday: 5:00 PM – 8:30 PM · Sunday: 9:00 AM – 1:30 PM",
    duration: "11 Months (1 Year per Hub)",
    semesterCount: 2,
    termLabelUnit: "Semester",
    department: "Executive Education · Artificial Intelligence & Analytics",
    certificateAwarded: "Executive Diploma in Generative AI (Awarded by LIBA)",
    intakeInfo:
      "Tech leads, managers, analysts & professionals building enterprise GenAI capabilities",
    overview:
      "Weekend on-campus Executive Diploma covering Python, NumPy/Pandas, supervised/unsupervised machine learning, deep learning with Hugging Face & OpenAI, Power BI dashboards, GANs, prompt engineering across LLMs, responsible/explainable AI, and an enterprise GenAI capstone.",
    highlights: [
      "Weekend On-Campus Format (Sat 5:00–8:30 PM & Sun 9:00 AM–1:30 PM)",
      "Hands-On Stack: Python, NumPy, Pandas, Hugging Face, OpenAI, Power BI, Claude & Gemini",
      "Includes Explainable AI, Responsible AI & Strategic AI Forecasting",
      "Total Published Fee ₹2,41,006 · Initial Registration ₹2,500",
    ],
    learningMethodology: [
      "Weekend hands-on lab sessions with LLM, Neural Network & BI tools",
      "Real-world enterprise case studies & curated industry datasets",
      "Business-impact Generative AI capstone project",
    ],
    careerOutcomes: [
      "Generative AI Strategy & Product Lead",
      "Applied AI & Prompt Engineering Specialist",
      "Enterprise AI Governance & Analytics Lead",
      "Business Intelligence & Transformation Manager",
    ],
    verifiedTotalTuition: 241006,
    tuitionSummaryText: "₹2,41,006 total programme fee (+ ₹2,500 registration fee; confirm GST)",
    registrationFeeAmount: 2500,
    additionalFeeSummary:
      "Registration Fee: ₹2,500; note higher fee tier (₹2,41,006) compared to other Executive Diplomas",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/executive-diploma/generative-ai/",
    sourcePageTitle: "Executive Diploma in Generative AI | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Total published fee is ₹2,41,006 (higher than ₹1,28,428 on other on-campus Executive Diplomas) with GST confirmation advised by FAQ; page states 11 Months vs 1 Year on hub.",
    counselorNotes:
      "Highlight the distinct ₹2,41,006 fee tier clearly and confirm GST/installment plan with LIBA admissions.",
  },
  {
    id: "liba-ed-corporate-finance",
    universityId: LIBA_UNIVERSITY_ID,
    slug: "executive-diploma-corporate-finance",
    name: "Executive Diploma in Corporate Finance",
    shortCode: "ED in Corporate Finance",
    degreeType: "Executive Diploma (On-Campus)",
    level: "PG",
    programmeCategory: "Executive Diploma",
    deliveryFormat: "On-Campus",
    learningMode: "On-Campus (Loyola Campus, Chennai · Weekday Evenings)",
    classSchedule: "Monday – Thursday, 6:45 PM – 8:30 PM",
    duration: "11 Months (1 Year per Hub)",
    semesterCount: 2,
    termLabelUnit: "Semester",
    department: "Executive Education · Corporate Finance & Taxation",
    certificateAwarded: "Executive Diploma in Corporate Finance with AI (Awarded by LIBA)",
    intakeInfo: "Finance, accounting, audit & corporate treasury professionals",
    overview:
      "Weekday evening on-campus Executive Diploma covering financial accounting, spreadsheets & AI in finance, corporate funding decisions, direct taxes & GST, investment & portfolio management with AI, cost/management accounting, MS Excel AI labs, and a capstone research project.",
    highlights: [
      "On-Campus Weekday Evenings (Mon – Thu, 6:45 PM – 8:30 PM at Loyola Campus)",
      "2 Semesters Covering Corporate Finance, Direct Tax, GST & Management Accounting",
      "MS Excel & AI Finance Lab Sessions + Corporate Data Exploration",
      "Total Published Fee ₹1,28,428 · Initial Registration ₹2,500",
    ],
    learningMethodology: [
      "Weekday evening classroom seminars on corporate finance & Indian taxation",
      "MS Excel & AI lab workshops on corporate financial datasets",
      "Financial case discussions & capstone research project",
    ],
    careerOutcomes: [
      "Corporate Finance & FP&A Manager",
      "Taxation & GST Advisory Specialist",
      "Treasury & Financial Strategy Analyst",
      "Cost & Management Accounting Lead",
    ],
    verifiedTotalTuition: 128428,
    tuitionSummaryText: "₹1,28,428 total programme fee (+ ₹2,500 registration fee; confirm GST)",
    registrationFeeAmount: 2500,
    additionalFeeSummary:
      "Registration Fee: ₹2,500; confirm GST & installment availability with LIBA",
    officialBrochureNote: BROCHURE_GATE_NOTE,
    sourceUrl: "https://libaonline.com/courses/executive-diploma/corporate-finance/",
    sourcePageTitle: "Executive Diploma in Corporate Finance with AI | LIBA",
    verifiedOn: LIBA_VERIFIED_ON,
    verificationStatus: "Needs Confirmation",
    conflictingInformation:
      "Duration cited as 11 Months vs 1 Year on hub; FAQ states students should confirm whether GST and registration fee adjust within ₹1,28,428.",
    counselorNotes:
      "Confirm GST applicability and exact weekday attendance schedule for working candidates.",
  },
];

export const LIBA_SPECIALIZATIONS: readonly SpecializationRecord[] = [
  // Online PGDM 5 Major Tracks
  {
    id: "liba-spec-opgdm-marketing",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    name: "Marketing Management",
    summary:
      "Strategic brand building, consumer analytics, digital commerce, and modern market leadership.",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-opgdm-analytics",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    name: "Business Analytics & AI",
    summary:
      "Applied predictive modelling, data visualization, and AI-enabled strategic decision support.",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-opgdm-hr",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    name: "Human Resource Management",
    summary:
      "Talent strategy, organizational leadership, performance systems, and people analytics.",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-opgdm-lscm",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    name: "Logistics & Supply Chain Management",
    summary:
      "End-to-end operations optimization, procurement strategy, and global logistics networks.",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-opgdm-healthcare",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    name: "Healthcare Management",
    summary:
      "Healthcare delivery operations, policy frameworks, quality management, and hospital leadership.",
    accreditationNote: "Dual Specialisation (+12 Credits Option Available)",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },

  // Full-Time PGDM Dual Specialisation Tracks (Year 2)
  {
    id: "liba-spec-ftpgdm-marketing",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    name: "Marketing Management",
    summary:
      "Brand management, digital marketing strategy, consumer behaviour, sales & distribution, and marketing analytics.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-ftpgdm-finance",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    name: "Financial Management",
    summary:
      "Corporate valuation, investment banking, risk management, fintech applications, derivatives, and portfolio management.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-ftpgdm-hrm",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    name: "Human Resource Management",
    summary:
      "Strategic talent management, HR analytics, performance appraisal systems, executive compensation, and change leadership.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-ftpgdm-ops",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    name: "Operations & Business Analytics",
    summary:
      "Supply chain architecture, Lean Six Sigma, predictive analytics, ERP systems, and AI-assisted operations.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-ftpgdm-ib",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    name: "International Business & Logistics",
    summary:
      "Cross-border trade mechanics, MNE strategy, port & shipping logistics, and international commercial law.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-spec-ftpgdm-ethics",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    name: "Ethics & Sustainable Business",
    summary:
      "Corporate governance, ESG frameworks, business ethics, and social entrepreneurship integrated across streams.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
];

export const LIBA_CURRICULUM: readonly CurriculumTermRecord[] = [
  // 1. Online PGDM (6 Trimesters)
  {
    id: "liba-cur-opgdm-t1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    termLabel: "Trimester 1",
    subtitle: "Business Foundations",
    courses: [
      { title: "Managerial Economics" },
      { title: "Financial Accounting" },
      { title: "Marketing Management" },
      { title: "Organizational Behaviour" },
    ],
  },
  {
    id: "liba-cur-opgdm-t2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    termLabel: "Trimester 2",
    subtitle: "Functional Core",
    courses: [
      { title: "Operations Management" },
      { title: "Corporate Finance" },
      { title: "Human Resource Management" },
      { title: "Business Analytics" },
    ],
  },
  {
    id: "liba-cur-opgdm-t3",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    termLabel: "Trimester 3",
    subtitle: "Strategic Leadership",
    courses: [
      { title: "Strategic Management" },
      { title: "Business Ethics & Governance" },
      { title: "Leadership & Change" },
      { title: "Legal Aspects of Business" },
    ],
  },
  {
    id: "liba-cur-opgdm-t4",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    termLabel: "Trimester 4",
    subtitle: "Specialisation Major",
    courses: [
      { title: "Marketing" },
      { title: "Finance" },
      { title: "Analytics" },
      { title: "Human Resources" },
      { title: "Operations" },
    ],
  },
  {
    id: "liba-cur-opgdm-t5",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    termLabel: "Trimester 5",
    subtitle: "Cross-Functional Electives",
    courses: [
      { title: "International Business" },
      { title: "Digital Transformation" },
      { title: "Innovation Management" },
    ],
  },
  {
    id: "liba-cur-opgdm-t6",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    termLabel: "Trimester 6",
    subtitle: "Industry Capstone",
    courses: [
      { title: "Industry Capstone Project" },
      { title: "Applied Business Analysis" },
      { title: "Corporate Board Viva Defense" },
    ],
  },

  // 2. PGP Healthcare Management (4 Terms)
  {
    id: "liba-cur-pgph-t1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-healthcare",
    termLabel: "Term 1",
    subtitle: "Healthcare Foundations",
    courses: [
      { title: "Healthcare Systems and Policy" },
      { title: "Healthcare Marketing" },
      { title: "Healthcare Finance" },
    ],
  },
  {
    id: "liba-cur-pgph-t2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-healthcare",
    termLabel: "Term 2",
    subtitle: "Quality, Technology & Ethics",
    courses: [
      { title: "Healthcare Informatics" },
      { title: "Quality and Patient Safety" },
      { title: "Health Law and Ethics" },
    ],
  },
  {
    id: "liba-cur-pgph-t3",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-healthcare",
    termLabel: "Term 3",
    subtitle: "People, Innovation & Analytics",
    courses: [
      { title: "Healthcare Human Resources" },
      { title: "Healthcare Innovations" },
      { title: "Health Analytics" },
    ],
  },
  {
    id: "liba-cur-pgph-t4",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-healthcare",
    termLabel: "Term 4",
    subtitle: "Healthcare Capstone",
    courses: [
      { title: "Mentored Capstone Project" },
      { title: "Applied Healthcare Problem-Solving" },
    ],
  },

  // 3. PGP AI & Data Science (4 Terms)
  {
    id: "liba-cur-pgpai-t1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-ai-ds",
    termLabel: "Term 1",
    subtitle: "Data Foundations",
    courses: [{ title: "Data Foundations" }, { title: "Data Preparation and Exploration" }],
  },
  {
    id: "liba-cur-pgpai-t2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-ai-ds",
    termLabel: "Term 2",
    subtitle: "Machine Learning & Big Data",
    courses: [
      { title: "Big Data Technologies" },
      { title: "Machine Learning for Business" },
      { title: "Data Warehousing and Data Mining" },
      { title: "Text and Sentiment Analysis" },
    ],
  },
  {
    id: "liba-cur-pgpai-t3",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-ai-ds",
    termLabel: "Term 3",
    subtitle: "Analytics for Business",
    courses: [
      { title: "Business Intelligence" },
      { title: "Prescriptive Analytics and Optimization" },
      { title: "Customer Analytics" },
    ],
  },
  {
    id: "liba-cur-pgpai-t4",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-ai-ds",
    termLabel: "Term 4",
    subtitle: "Capstone & Forecasting",
    courses: [{ title: "Time Series and Forecasting" }, { title: "Mentored Capstone Project" }],
  },

  // 4. Investment Management & Algorithmic Trading (3 Terms)
  {
    id: "liba-cur-algo-t1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-algo-trading",
    termLabel: "Term 01",
    subtitle: "Investment Foundations",
    courses: [
      {
        title: "Financial Markets & Investment Instruments",
        description:
          "Equity, fixed income, derivatives, alternative assets, market mechanisms and regulatory frameworks.",
      },
      {
        title: "Python for Finance",
        description:
          "Programming fundamentals, data structures, functions and financial applications using Python.",
      },
      {
        title: "Investment Analysis & Portfolio Management",
        description:
          "Fundamental and technical analysis, valuation, portfolio construction and performance measurement.",
      },
    ],
  },
  {
    id: "liba-cur-algo-t2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-algo-trading",
    termLabel: "Term 02",
    subtitle: "Quantitative Finance",
    courses: [
      {
        title: "Financial Data Analytics",
        description:
          "Financial time series, factor modelling and Python libraries for data-driven investment decisions.",
      },
      {
        title: "Algorithmic Trading Strategies",
        description:
          "Momentum, mean-reversion, statistical arbitrage and systematic signal generation.",
      },
      {
        title: "Derivatives & Risk Management",
        description:
          "Options pricing, Greeks, hedging approaches and quantitative portfolio-risk measures.",
      },
    ],
  },
  {
    id: "liba-cur-algo-t3",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-algo-trading",
    termLabel: "Term 03",
    subtitle: "Trading & Execution",
    courses: [
      {
        title: "Strategy Development & Backtesting",
        description:
          "Historical backtesting, walk-forward validation, performance attribution and overfitting controls.",
      },
      {
        title: "Algorithmic Trading Systems & Execution",
        description:
          "Order management, execution algorithms, system architecture and live deployment considerations.",
      },
      {
        title: "Capstone Project",
        description:
          "Develop and present an investment strategy or algorithmic trading system as the final applied project.",
      },
    ],
  },

  // 5. Full Time PGDM — experiential & elective modules published on page
  {
    id: "liba-cur-ftpgdm-core",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    termLabel: "Year 1 Core & Experiential Modules",
    subtitle: "Foundations & Immersion",
    courses: [
      {
        title: "Decision Sciences, Strategic Management & Cross-Functional Core",
        description:
          "Global case pedagogy, business simulations, ethics, and executive problem-solving.",
      },
      {
        title: "Outbound Leadership Training & C.K. Prahalad Village Exposure",
        description:
          "Multi-day outdoor retreat plus participatory rural immersion through the Prof. C.K. Prahalad Centre for Emerging India.",
      },
      {
        title: "Guided Industrial Visits (Daimler India, Swiggy Instamart, YCH Logistics)",
        description: "Live automated shop-floor and supply chain operations walkthroughs.",
      },
      {
        title: "Summer Corporate Internship (8–10 Weeks)",
        description: "Dual-mentored corporate project execution between Year 1 and Year 2.",
      },
    ],
  },
  {
    id: "liba-cur-ftpgdm-year2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    termLabel: "Year 2 Dual Specialisation Electives",
    subtitle: "Select Two Major Areas",
    courses: [
      { title: "Marketing Management (Brand, Consumer Behaviour, Digital & Analytics)" },
      { title: "Financial Management (Valuation, Investment Banking, Derivatives & FinTech)" },
      { title: "Human Resource Management (Talent, HR Analytics & Change Leadership)" },
      { title: "Operations & Business Analytics (Lean Six Sigma, ERP & Predictive AI)" },
      { title: "International Business, Global Logistics, Ethics & Sustainable Business" },
    ],
  },

  // 6. Executive Diploma in HRM (3 Terms)
  {
    id: "liba-cur-edhrm-t1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-hrm",
    termLabel: "Term 01",
    subtitle: "People & HR Foundations",
    courses: [
      {
        title: "Individual & Group Behaviour",
        description: "Interpersonal dynamics, workplace interactions, and team collaboration.",
      },
      {
        title: "Strategic Human Resource Management",
        description: "Aligning talent strategy and employee engagement with business goals.",
      },
      {
        title: "Employee Code & Labour Legislation",
        description: "Employment regulations, workplace compliance, and fair HR governance.",
      },
    ],
  },
  {
    id: "liba-cur-edhrm-t2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-hrm",
    termLabel: "Term 02",
    subtitle: "Talent & Performance",
    courses: [
      {
        title: "Learning & Development",
        description: "Reskilling, upskilling, and enterprise workforce capability development.",
      },
      {
        title: "Performance & Reward Management",
        description: "Performance appraisal, feedback frameworks, and compensation strategy.",
      },
      {
        title: "Digital HR & AI Strategy",
        description: "AI workflows and digital platforms in modern people management.",
      },
    ],
  },
  {
    id: "liba-cur-edhrm-t3",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-hrm",
    termLabel: "Term 03",
    subtitle: "HR Analytics & Application",
    courses: [
      {
        title: "HR Metrics & Analytics",
        description: "Evidence-informed workforce analytics and performance measurement.",
      },
      {
        title: "People Strategy & Organisational Effectiveness",
        description: "Connecting talent systems to organizational goals.",
      },
      {
        title: "Capstone Project",
        description:
          "Applied HR challenge focused on people strategy or organizational effectiveness.",
      },
    ],
  },

  // 7. Executive Diploma in Marketing Management
  {
    id: "liba-cur-edmkt-s1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-marketing",
    termLabel: "Semester 01",
    subtitle: "AI Marketing Foundations",
    courses: [
      { title: "Managing Marketing in the AI-Driven World" },
      { title: "AI-Driven Strategic Marketing" },
      { title: "Mapping Consumer Journey Through AI" },
      { title: "AI-Driven Marketing Analytics" },
      { title: "Marketing Research Powered by AI" },
      { title: "Driving Sales Through AI" },
    ],
  },
  {
    id: "liba-cur-edmkt-s2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-marketing",
    termLabel: "Semester 02",
    subtitle: "AI Marketing Applications",
    courses: [
      { title: "AI for Managing Services" },
      { title: "Enhancing Digital Marketing Effectiveness Through AI" },
      { title: "Retailing in the AI Era" },
      { title: "AI-Driven Product Management" },
      { title: "Data-Driven Customer Management and AI" },
      { title: "Ethical Issues in AI-Driven Marketing" },
    ],
  },
  {
    id: "liba-cur-edmkt-app",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-marketing",
    termLabel: "Applied Learning",
    subtitle: "Responsible AI & Capstone (Grouping)",
    courses: [
      { title: "Responsible AI in Marketing" },
      { title: "Integrated AI Marketing Strategy" },
      { title: "Capstone Project" },
    ],
  },

  // 8. Executive Diploma in AI-Enabled Investment Analysis
  {
    id: "liba-cur-edinv-s1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-investment-analysis",
    termLabel: "Semester 01",
    subtitle: "AI & Financial Market Foundations",
    courses: [
      { title: "Financial Statement Analysis for Market Research Using AI / ChatGPT" },
      { title: "Financial Markets and AI Applications" },
      { title: "AI Applications in Market Regulatory Compliance" },
      { title: "Modelling for Financial Market Research Using AI" },
    ],
  },
  {
    id: "liba-cur-edinv-s2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-investment-analysis",
    termLabel: "Semester 02",
    subtitle: "Investment Strategy & Risk Management",
    courses: [
      { title: "Technical Analysis Using AI" },
      { title: "Fundamental Analysis Using AI Applications" },
      { title: "Trade Strategies — Futures and Options" },
      { title: "Value Investing Strategies" },
      { title: "Forex Market and Risk Management" },
    ],
  },
  {
    id: "liba-cur-edinv-app",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-investment-analysis",
    termLabel: "Applied Learning",
    subtitle: "Portfolio Insights & Capstone",
    courses: [
      { title: "AI-Assisted Investment Research" },
      { title: "Portfolio Analysis & Risk-Return Concepts" },
      { title: "Capstone Project" },
    ],
  },

  // 9. Executive Diploma in Logistics & Supply Chain Management
  {
    id: "liba-cur-edlog-s1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-logistics",
    termLabel: "Semester 01",
    subtitle: "Supply Chain Foundations",
    courses: [
      { title: "Operations & Supply Chain Management" },
      { title: "Warehouse & Transportation Management" },
      { title: "Supply Chain Financing" },
      { title: "Quantitative Techniques in Supply Chain Management" },
      { title: "Sourcing and Supply Management" },
      { title: "Supply Chain Inventory Analysis" },
    ],
  },
  {
    id: "liba-cur-edlog-s2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-logistics",
    termLabel: "Semester 02",
    subtitle: "Technology & Logistics Applications",
    courses: [
      { title: "E-Commerce, Q-Commerce & New Logistics Models" },
      { title: "International Trade and Documentation" },
      { title: "Technology & AI in Supply Chain Management" },
    ],
  },
  {
    id: "liba-cur-edlog-app",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-logistics",
    termLabel: "Applied Learning",
    subtitle: "Practical Learning & Capstone",
    courses: [
      { title: "Classroom Sessions & Case Discussions" },
      { title: "Fieldwork & Lab Work" },
      { title: "Analytical Problem-Solving" },
      { title: "Capstone Project" },
    ],
  },

  // 10. Executive Diploma in Generative AI
  {
    id: "liba-cur-edgenai-s1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-generative-ai",
    termLabel: "Semester 01",
    subtitle: "Artificial Intelligence Foundations",
    courses: [
      { title: "Artificial Intelligence, Python, NumPy & Pandas" },
      { title: "Machine Learning" },
      { title: "Deep Learning & Neural Networks (Hugging Face & OpenAI)" },
      { title: "Business Analytics & AI-Powered Dashboards (Power BI)" },
      { title: "Generative AI Fundamentals (GANs & Transfer Learning)" },
    ],
  },
  {
    id: "liba-cur-edgenai-s2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-generative-ai",
    termLabel: "Semester 02",
    subtitle: "Generative AI & Business Applications",
    courses: [
      { title: "Prompt Engineering & Generative AI Tools (ChatGPT, Claude, Gemini, DALL·E)" },
      { title: "Responsible AI & Explainable AI" },
      { title: "Strategic Decision-Making & AI Forecasting" },
    ],
  },
  {
    id: "liba-cur-edgenai-app",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-generative-ai",
    termLabel: "Applied Learning",
    subtitle: "Practical Learning & Capstone",
    courses: [
      { title: "Hands-On AI Tool Practice (ChatGPT, Hugging Face, Power BI)" },
      { title: "Real-World Case Studies & Datasets" },
      { title: "Industry AI Applications" },
      { title: "Capstone Project" },
    ],
  },

  // 11. Executive Diploma in Corporate Finance
  {
    id: "liba-cur-edcf-s1",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-corporate-finance",
    termLabel: "Semester 01",
    subtitle: "Corporate Finance Foundations",
    courses: [
      { title: "Basics of Financial Accounting" },
      { title: "Fundamentals of Spreadsheets and AI in Finance" },
      { title: "Corporate Finance Decisions" },
      { title: "Financial Markets and AI Tools" },
    ],
  },
  {
    id: "liba-cur-edcf-s2",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-corporate-finance",
    termLabel: "Semester 02",
    subtitle: "AI-Driven Financial Decisions",
    courses: [
      { title: "Modern Financial Services and AI Practices" },
      { title: "Direct Taxes" },
      { title: "Goods and Services Tax" },
      { title: "Investment Analysis and Portfolio Management Using AI" },
      { title: "Cost and Management Accounting for Business Decisions Using AI" },
    ],
  },
  {
    id: "liba-cur-edcf-app",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-corporate-finance",
    termLabel: "Applied Learning",
    subtitle: "Financial Analysis & Capstone (Grouping)",
    courses: [
      { title: "Corporate Data Exploration" },
      { title: "MS Excel and AI Lab Sessions" },
      { title: "Financial Case Discussions & Problem-Solving" },
      { title: "Capstone Research Project" },
    ],
  },
];

// Semester-wise payment splits are intentionally omitted where libaonline.com publishes only lump-sum fees.
export const LIBA_SEMESTER_FEES: readonly SemesterFeeRecord[] = [];

export const LIBA_ADDITIONAL_FEES: readonly AdditionalFeeRecord[] = [
  {
    id: "liba-fee-reg-online-pgdm",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    category: "registration",
    label: "Initial Registration Fee (Online PGDM)",
    amount: 3100,
    amountDisplay: "₹3,100",
    frequency: "One-time registration payment",
    notes: "Confirm with LIBA/LeadSense whether ₹3,100 adjusts into ₹3,50,000 total fee.",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-fee-reg-pgp-healthcare",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-healthcare",
    category: "registration",
    label: "Initial Registration Fee (PGP Healthcare Management)",
    amount: 2250,
    amountDisplay: "₹2,250",
    frequency: "One-time registration payment",
    notes:
      "Applicable on registration; programme fee published at ₹1,11,642 (confirm tax treatment).",
    sourceUrl: "https://libaonline.com/courses/pgp-healthcare/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-fee-reg-pgp-ai",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-ai-ds",
    category: "registration",
    label: "Initial Registration Fee (PGP AI & Data Science)",
    amount: 2250,
    amountDisplay: "₹2,250",
    frequency: "One-time registration payment",
    notes:
      "Applicable on registration; programme fee published at ₹1,11,642 (confirm tax treatment).",
    sourceUrl: "https://libaonline.com/courses/pgp-ai-data-science/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-fee-reg-algo",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-algo-trading",
    category: "registration",
    label: "Initial Registration Fee (Investment & Algorithmic Trading)",
    amount: 1991,
    amountDisplay: "₹1,991",
    frequency: "One-time registration payment",
    notes: "Tuition published explicitly as ₹1,11,642 + GST.",
    sourceUrl: "https://libaonline.com/courses/algorithmic-trading/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-fee-reg-ed-all",
    universityId: LIBA_UNIVERSITY_ID,
    category: "registration",
    label: "Initial Registration Fee (On-Campus Executive Diplomas)",
    amount: 2500,
    amountDisplay: "₹2,500",
    frequency: "One-time initial registration across all 6 Executive Diplomas",
    notes:
      "Applies to HRM, Marketing, Investment Analysis, Logistics & SCM, Corporate Finance (₹1,28,428 fee) and Generative AI (₹2,41,006 fee). Confirm GST applicability.",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-fee-fulltime-unpublished",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    category: "application",
    label: "Full-Time PGDM Tuition, Application & Hostel Charges",
    amountDisplay: "Contact for Fee Details",
    frequency: "2 Years Full-Time Instalment Plan (Unpublished)",
    notes:
      "Official web page does not publish numeric fee amounts; call +91 94440 28418 or request official brochure.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-fee-refund-policy",
    universityId: LIBA_UNIVERSITY_ID,
    category: "other",
    label: "Tuition Refund & Official Policy Terms",
    amountDisplay: "Governed by Official LIBA Policy",
    frequency: "Confirm applicable refund window & non-refundable fees for your programme prior to payment",
    refundable: true,
    notes:
      "Authorized online admissions & payment billing is managed by LeadSense Media India Pvt. Ltd. under formal LIBA MoU (signed 8 Dec 2020). Check exact deductions on registration fee in official terms.",
    sourceUrl: "https://libaonline.com/terms-condition/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
];

export const LIBA_SCHOLARSHIPS: readonly ScholarshipRecord[] = [
  {
    id: "liba-sch-corp-reimb",
    universityId: LIBA_UNIVERSITY_ID,
    programIds: [
      "liba-online-pgdm",
      "liba-pgp-healthcare",
      "liba-pgp-ai-ds",
      "liba-algo-trading",
      "liba-ed-hrm",
      "liba-ed-marketing",
      "liba-ed-investment-analysis",
      "liba-ed-logistics",
      "liba-ed-generative-ai",
      "liba-ed-corporate-finance",
    ],
    name: "Corporate Sponsorship & GST Invoicing Assistance",
    benefit: "Official corporate sponsorship & GST invoice support for employer reimbursement",
    eligibilityNotes:
      "Supported via LIBA & authorised billing partner LeadSense Media India Pvt. Ltd. Confirm corporate billing documents prior to fee remittance.",
    sourceUrl: "https://libaonline.com/billing-partner/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-sch-ftpgdm-merit",
    universityId: LIBA_UNIVERSITY_ID,
    programIds: ["liba-full-time-pgdm"],
    name: "Full-Time PGDM Merit Scholarships & CIWGC Concessions",
    benefit: "Merit-based fee concessions & category scholarships (exact percentages unpublished)",
    eligibilityNotes:
      "Available to high-performing Full-Time PGDM candidates and eligible CIWGC / supernumerary applicants. Request brochure for slab amounts.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-sch-ftpgdm-loans",
    universityId: LIBA_UNIVERSITY_ID,
    programIds: ["liba-full-time-pgdm"],
    name: "Institutional Education Loan Tie-Ups (HDFC, SBI & Axis Bank)",
    benefit: "Dedicated education loan financing support with partner banks",
    eligibilityNotes:
      "Facilitated for admitted Full-Time PGDM students. EMI plans on Online/Executive programmes are not published as fixed numbers — confirm with counselor.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
];

export const LIBA_ELIGIBILITY: readonly EligibilityRecord[] = [
  {
    id: "liba-elig-online-pgdm",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    minimumQualification: "Bachelor's Degree in any discipline from a recognized university",
    minimumMarks: "Min. 50% marks",
    entranceExamRequirement: "No separate CAT/GMAT published; document screening applies",
    workExperienceRequirement: "Working professionals preferred / tailored for working executives",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-pgp-healthcare",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-healthcare",
    minimumQualification: "Bachelor's degree in any discipline",
    minimumMarks: "Min. 50% marks (metrics block; FAQ/block notes any discipline)",
    entranceExamRequirement: "No separate entrance test published",
    workExperienceRequirement: "Healthcare or management experience preferred (not mandatory)",
    sourceUrl: "https://libaonline.com/courses/pgp-healthcare/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-pgp-ai",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-pgp-ai-ds",
    minimumQualification: "Bachelor's degree in a relevant/recognized discipline",
    minimumMarks: "Min. 50% marks (metrics block; confirm exact threshold per FAQ)",
    entranceExamRequirement: "No separate entrance test published",
    workExperienceRequirement: "Designed for working professionals & analytics aspirants",
    sourceUrl: "https://libaonline.com/courses/pgp-ai-data-science/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-algo-trading",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-algo-trading",
    minimumQualification: "Bachelor's Degree from a recognized institution",
    minimumMarks: "Min. 50% marks in key highlights (FAQ states any discipline)",
    entranceExamRequirement: "Application screening; prior programming not mandatory per syllabus",
    workExperienceRequirement: "Suitable for finance professionals, analysts, traders & graduates",
    sourceUrl: "https://libaonline.com/courses/algorithmic-trading/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-fulltime-pgdm",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    minimumQualification:
      "Class 10, Class 12 & Regular Undergraduate Degree from an AIU-recognized university",
    minimumMarks: "Minimum 60% aggregate in Class 10, Class 12 & UG (max 2 arrears ineligible)",
    entranceExamRequirement:
      "CAT 2025, XAT 2026, or LAT (LIBA Admission Test) + WAT, GD & Personal Interview",
    workExperienceRequirement: "Open to fresh graduates & experienced candidates",
    foreignEducationRequirement:
      "15% supernumerary quota for CIWGC (Gulf Indian workers' children), OCI & Foreign Nationals",
    notes: [
      "First-attempt academic passes preferred; candidates with more than two arrears are ineligible.",
    ],
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-ed-hrm",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-hrm",
    minimumQualification: "Bachelor's Degree in any discipline",
    minimumMarks: "Min. 50% marks (verify current threshold with LIBA)",
    entranceExamRequirement: "No national entrance test published",
    workExperienceRequirement: "Geared toward working professionals (evening schedule)",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/human-resource-management/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-ed-marketing",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-marketing",
    minimumQualification: "Bachelor's Degree in any discipline",
    minimumMarks: "Min. 50% marks (verify current threshold with LIBA)",
    entranceExamRequirement: "No national entrance test published",
    workExperienceRequirement: "Designed for working professionals & marketing practitioners",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/marketing-management/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-ed-investment",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-investment-analysis",
    minimumQualification: "Bachelor's Degree in any discipline",
    minimumMarks: "Min. 50% marks (verify current threshold with LIBA)",
    entranceExamRequirement: "No national entrance test published",
    workExperienceRequirement: "Built for working professionals (weekend format)",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/investment-analysis/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-ed-logistics",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-logistics",
    minimumQualification: "Bachelor's Degree in any discipline",
    minimumMarks: "Min. 50% marks (verify current threshold with LIBA)",
    entranceExamRequirement: "No national entrance test published",
    workExperienceRequirement: "Built for supply chain & operations professionals (weekend)",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/logistics-supplychain/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-ed-genai",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-generative-ai",
    minimumQualification: "Bachelor's Degree in any discipline",
    minimumMarks: "Min. 50% marks (verify current threshold with LIBA)",
    entranceExamRequirement: "No national entrance test published",
    workExperienceRequirement: "Built for working professionals & AI adoption leaders",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/generative-ai/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-elig-ed-corporate-finance",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-corporate-finance",
    minimumQualification: "Bachelor's Degree in any discipline",
    minimumMarks: "Min. 50% marks (verify current threshold with LIBA)",
    entranceExamRequirement: "No national entrance test published",
    workExperienceRequirement: "Built for finance & accounting professionals (Mon–Thu evening)",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/corporate-finance/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
];

export const LIBA_ADMISSIONS: readonly AdmissionProcessRecord[] = [
  {
    id: "liba-adm-online-exec",
    universityId: LIBA_UNIVERSITY_ID,
    programIds: [
      "liba-online-pgdm",
      "liba-pgp-healthcare",
      "liba-pgp-ai-ds",
      "liba-algo-trading",
      "liba-ed-hrm",
      "liba-ed-marketing",
      "liba-ed-investment-analysis",
      "liba-ed-logistics",
      "liba-ed-generative-ai",
      "liba-ed-corporate-finance",
    ],
    overview:
      "Admission to LIBA Online PGDM, PGP programmes, and On-Campus Executive Diplomas follows an online application, academic/professional document review, and registration payment facilitated via LeadSense Media India Pvt. Ltd.",
    steps: [
      {
        stepNumber: 1,
        title: "Register Online",
        description:
          "Create an applicant account and fill in academic, career, and programme details.",
      },
      {
        stepNumber: 2,
        title: "Pay Initial Registration Fee",
        description:
          "Remit the applicable initial registration fee (₹3,100 Online PGDM · ₹2,250 PGP · ₹1,991 Algo Trading · ₹2,500 Executive Diplomas).",
      },
      {
        stepNumber: 3,
        title: "Document & Eligibility Verification",
        description:
          "Upload degree certificates, mark sheets, ID proof, and professional documents for review.",
      },
      {
        stepNumber: 4,
        title: "Fee Settlement & Enrolment",
        description:
          "Complete programme tuition payment or corporate sponsorship invoicing through LeadSense Media to unlock cohort access.",
      },
    ],
    requiredDocuments: [
      "Bachelor's degree certificate & consolidated/semester mark sheets",
      "Government photo ID proof (Aadhaar / Passport / PAN)",
      "Updated CV / resume or work experience proof (where applicable)",
      "Corporate sponsorship authorization letter (if claiming employer funding)",
    ],
    sourceUrl: "https://libaonline.com/billing-partner/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-adm-fulltime-pgdm",
    universityId: LIBA_UNIVERSITY_ID,
    programIds: ["liba-full-time-pgdm"],
    overview:
      "LIBA's Full-Time PGDM selection combines national/institute entrance scores (CAT 2025, XAT 2026, or LAT) with Written Ability Test, Group Discussion, and Personal Interview evaluation.",
    steps: [
      {
        stepNumber: 1,
        title: "Online Application",
        description:
          "Submit academic history and CAT 2025, XAT 2026, or LAT registration roll numbers on LIBA's admission portal.",
      },
      {
        stepNumber: 2,
        title: "Entrance Test Screening",
        description:
          "Candidates are shortlisted using valid CAT 2025, XAT 2026, or LAT percentiles.",
      },
      {
        stepNumber: 3,
        title: "WAT & Group Discussion (GD)",
        description:
          "Shortlisted candidates appear for Written Ability Test and structured Group Discussion rounds.",
      },
      {
        stepNumber: 4,
        title: "Personal Interview & Offer",
        description:
          "Faculty & industry panel interview followed by composite merit scoring and final admission offer.",
      },
    ],
    importantDates: [
      { label: "Cohort Heading", value: "Batch 2026–2028 (Verify July 2027 reference)" },
      { label: "Full-Time Helpline", value: "+91 94440 28418" },
    ],
    requiredDocuments: [
      "Class 10, Class 12 & regular UG degree mark sheets (min. 60% aggregate; <=2 arrears)",
      "Valid CAT 2025 / XAT 2026 / LAT scorecard",
      "CIWGC / OCI / Foreign National proof (if applying under 15% supernumerary quota)",
    ],
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
];

export const LIBA_FAQS: readonly FaqRecord[] = [
  {
    id: "liba-faq-opgdm-aicte",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    category: "Accreditation & Pathway",
    question: "Is the LIBA Online PGDM AICTE approved and eligible for international pathways?",
    answer:
      "Yes. According to libaonline.com/courses/onlinepgdm/, the 2-year (6-trimester, 96-credit) Online PGDM is AICTE approved and includes an optional international pathway with Golden Gate University (USA). Participation is subject to applicable programme and admission requirements; a second degree is NOT automatically awarded and depends on Golden Gate University's admission, academic, credit-transfer, and completion requirements.",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-faq-opgdm-gst",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-online-pgdm",
    category: "Fees & GST",
    question: "Does ₹3,50,000 include GST and registration fee for Online PGDM?",
    answer:
      "The total published fee is ₹3,50,000 plus a ₹3,100 registration fee, and GST invoicing is supported for corporate reimbursements. The FAQ recommends confirming exact GST treatment and payment schedules before enrolling.",
    sourceUrl: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-faq-algo-gst",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-algo-trading",
    category: "Fees & Schedule",
    question: "What is the exact fee and delivery mode for Algorithmic Trading?",
    answer:
      "The published tuition is ₹1,11,642 + GST alongside a ₹1,991 initial registration fee. Unlike the Nungambakkam Executive Diplomas, this 11-month, 3-term course runs via 100% live online classes.",
    sourceUrl: "https://libaonline.com/courses/algorithmic-trading/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-faq-exec-mode",
    universityId: LIBA_UNIVERSITY_ID,
    category: "On-Campus Executive Diplomas",
    question: "Are the 6 LIBA Executive Diplomas taught online or on campus?",
    answer:
      "All 6 specialisations on /courses/executive-diploma/ (HRM, Marketing, Investment Analysis, Logistics & SCM, Generative AI, and Corporate Finance) are delivered on campus at Loyola Campus, Nungambakkam, Chennai — either Mon–Thu evenings (6:45–8:30 PM) or Sat–Sun weekend sessions.",
    sourceUrl: "https://libaonline.com/courses/executive-diploma/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-faq-billing-partner",
    universityId: LIBA_UNIVERSITY_ID,
    category: "Billing & Refund",
    question: "Who processes online admissions and tuition billing for LIBA, and what is the refund policy?",
    answer:
      "LeadSense Media India Private Limited is LIBA's authorised partner under an MoU signed on 8 December 2020. Refund eligibility, applicable periods, deductions, and exceptions are governed by the applicable official LIBA programme refund policy. LIBA's published Terms & Conditions for non-accredited online learning programmes (liba.edu) list a 100% tuition refund within 45 days of payment or 15 days from commencement (whichever is earlier), no refund after 15 days, up to 30 working days for processing, and strictly non-refundable application/admission fees. Applicants for AICTE-approved Online PGDM and other programmes should verify the exact refund schedule in writing with LIBA admissions before paying.",
    sourceUrl: "https://libaonline.com/billing-partner/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-faq-ftpgdm-fee",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    category: "Full-Time PGDM",
    question: "Why is the Full-Time PGDM tuition fee shown as Contact for Fee Details?",
    answer:
      "LIBA's official Full-Time PGDM page does not publish exact semester or total rupee fees online — it directs applicants to request the official fee brochure or call +91 94440 28418.",
    sourceUrl: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
];

export const LIBA_DISCREPANCIES: readonly DiscrepancyFlag[] = [
  {
    id: "liba-disc-gst-ambiguity",
    universityId: LIBA_UNIVERSITY_ID,
    title: "GST & Registration Adjustment Confirmation Across Online & ED Programmes",
    description:
      "Investment Management & Algorithmic Trading explicitly states '₹1,11,642 + GST'. Online PGDM (₹3,50,000), PGP Healthcare/AI (₹1,11,642), Executive Diplomas (₹1,28,428), and ED Generative AI (₹2,41,006) publish total rupee fees + registration fees (₹3,100 / ₹2,250 / ₹2,500), while FAQs advise confirming GST inclusion, instalment schedules, and registration adjustment before payment.",
    sourceUrls: [
      "https://libaonline.com/courses/onlinepgdm/",
      "https://libaonline.com/courses/algorithmic-trading/",
      "https://libaonline.com/courses/executive-diploma/generative-ai/",
    ],
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-disc-ed-duration-count",
    universityId: LIBA_UNIVERSITY_ID,
    title: "Executive Diploma Duration (11 Months vs 1 Year) & Specialisation Count",
    description:
      "Individual Executive Diploma pages display '11 Months' while the /courses/executive-diploma/ overview title reads '1 Year | 6 Specialisations' and body copy mentions '7 industry-aligned specialisations'.",
    sourceUrls: [
      "https://libaonline.com/courses/executive-diploma/",
      "https://libaonline.com/courses/executive-diploma/human-resource-management/",
    ],
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-disc-ftpgdm-intake-phone",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-full-time-pgdm",
    title: "Full-Time PGDM Intake Labels & Helpline Difference",
    description:
      "Full-Time PGDM page does not publish numeric fees (shown as Contact for Fee Details), lists Batch 2026–2028 in the header alongside a July 2027 (Batch 2027–2029) table reference, and uses +91 94440 28418 instead of the general site helpline +91 82205 88088.",
    sourceUrls: [
      "https://libaonline.com/courses/fulltime-pgdm/",
      "https://libaonline.com/contact-us/",
    ],
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "liba-disc-investment-footer-typo",
    universityId: LIBA_UNIVERSITY_ID,
    programId: "liba-ed-investment-analysis",
    title: "Source Page Template Note on AI-Enabled Investment Analysis",
    description:
      "The official investment-analysis FAQ/CTA contains a minor template reference mentioning 'Marketing in the AI Era' and Marketing schedule options combine weekday/weekend notes. Verify batch timetable with LIBA prior to registration.",
    sourceUrls: [
      "https://libaonline.com/courses/executive-diploma/investment-analysis/",
      "https://libaonline.com/courses/executive-diploma/marketing-management/",
    ],
    verifiedOn: LIBA_VERIFIED_ON,
  },
];
