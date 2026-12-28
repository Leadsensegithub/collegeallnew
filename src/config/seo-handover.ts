/**
 * Authoritative SEO metadata extracted verbatim from:
 * "CollegeAll SEO Meta Tags - Developer Handover.pdf" (15 pages).
 *
 * IMPORTANT:
 * - Page 1 ends at #1 (Homepage) and Page 2 begins directly at #9 (LIBA).
 *   Entries #2 through #8 are NOT present in the supplied PDF and are NOT invented here.
 * - `targetKeywords` are kept for editorial/content reference only.
 *   Never emit a `<meta name="keywords">` tag (explicitly prohibited by the PDF).
 * - Social image files `/images/og-home.jpg` and page-specific 1200x630 banners
 *   are not yet uploaded in `public/`; live routes fall back to verified existing
 *   branded assets so no broken 404 `og:image` / `twitter:image` URLs are published.
 */

export const HANDOVER_SITE_ORIGIN = "https://collegeall.com";

/** Entry numbers omitted by the supplied PDF itself (Page 1 -> Page 2 jumps from #1 to #9). */
export const OMITTED_HANDOVER_NUMBERS = [2, 3, 4, 5, 6, 7, 8] as const;

export interface HandoverSeoEntry {
  readonly number: number;
  readonly label: string;
  readonly path: string;
  readonly canonicalUrl: string;
  readonly seoTitle: string;
  readonly metaDescription: string;
  readonly targetKeywords: readonly string[];
  readonly ogTitle: string;
  readonly ogDescription: string;
  readonly ogType: "website";
  readonly ogImageRequirement: string;
  readonly routeExists: boolean;
}

export const HANDOVER_SEO_ENTRIES: readonly HandoverSeoEntry[] = [
  {
    number: 1,
    label: "Homepage",
    path: "/",
    canonicalUrl: "https://collegeall.com/",
    seoTitle: "CollegeAll | Compare Top Online & UG/PG Degree Colleges in India",
    metaDescription:
      "Compare online UG, PG, MBA, and PGDM programs across LIBA, Amrita, Bharathidasan (BDU), and Hindustan University (HITS). Get free admission counselling on CollegeAll.",
    targetKeywords: [
      "best online colleges in India",
      "compare online degrees India",
      "online MBA PGDM admission",
      "free college counselling India",
      "CollegeAll",
    ],
    ogTitle: "CollegeAll — Compare Top Online Degrees & Universities",
    ogDescription:
      "Discover and compare online UG, PG, MBA, and PGDM programs from leading universities including LIBA, Amrita, BDU, and HITS.",
    ogType: "website",
    ogImageRequirement: "https://collegeall.com/images/og-home.jpg (1200 × 630 px branded banner)",
    routeExists: true,
  },
  {
    number: 9,
    label: "LIBA (Loyola Institute of Business Administration)",
    path: "/universities/liba/",
    canonicalUrl: "https://collegeall.com/universities/liba/",
    seoTitle: "LIBA PGDM & Online Programs — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore PGDM and executive management programs from Loyola Institute of Business Administration (LIBA). Compare eligibility, fees, and admission details on CollegeAll.",
    targetKeywords: [
      "LIBA PGDM online",
      "Loyola Institute of Business Administration courses",
      "LIBA fees admission 2026",
    ],
    ogTitle: "LIBA Programs & Admissions | CollegeAll",
    ogDescription:
      "Compare PGDM and management programs from LIBA including eligibility, fees, and admission steps.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a LIBA banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 10,
    label: "PGDM (Post Graduate Diploma in Management)",
    path: "/courses/pgdm/",
    canonicalUrl: "https://collegeall.com/courses/pgdm/",
    seoTitle: "PGDM Programs in India — Fees, Eligibility & Colleges | CollegeAll",
    metaDescription:
      "Compare AICTE-approved PGDM programs including LIBA. Review fees, duration, specialisations, eligibility criteria, and admission timelines on CollegeAll.",
    targetKeywords: [
      "PGDM courses India",
      "online PGDM admission",
      "LIBA PGDM fees",
      "best PGDM colleges 2026",
    ],
    ogTitle: "PGDM Programs — Compare Fees & Admission",
    ogDescription:
      "Discover top PGDM programs in India, compare fee structures, and apply with free counselling on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a PGDM banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 11,
    label: "Online MBA — Artificial Intelligence",
    path: "/courses/online-mba/artificial-intelligence/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/artificial-intelligence/",
    seoTitle: "Online MBA in Artificial Intelligence — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore the Online MBA in Artificial Intelligence. Compare curriculum, fees, eligibility, and top Indian universities offering AI-focused MBA degrees.",
    targetKeywords: [
      "online MBA in AI",
      "online MBA artificial intelligence India",
      "AI MBA fees 2026",
    ],
    ogTitle: "Online MBA in Artificial Intelligence | CollegeAll",
    ogDescription:
      "Compare Online MBA in Artificial Intelligence programs, fees, and admission steps across partner universities.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA AI banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 12,
    label: "Online MBA — Business Analytics",
    path: "/courses/online-mba/business-analytics/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/business-analytics/",
    seoTitle: "Online MBA in Business Analytics — Fees & Eligibility | CollegeAll",
    metaDescription:
      "Compare Online MBA in Business Analytics programs from top Indian universities. Check syllabus, fees, career scope, and apply online with free counselling.",
    targetKeywords: [
      "online MBA business analytics",
      "MBA analytics fees India",
      "best online analytics MBA",
    ],
    ogTitle: "Online MBA in Business Analytics | CollegeAll",
    ogDescription:
      "Review Online MBA in Business Analytics programs, eligibility, and fee details on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA Business Analytics banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 13,
    label: "Online MBA — ESG",
    path: "/courses/online-mba/esg/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/esg/",
    seoTitle: "Online MBA in ESG — Fees, Eligibility & Admission | CollegeAll",
    metaDescription:
      "Discover the Online MBA in ESG (Environmental, Social & Governance). Compare programme details, fees, and admission requirements on CollegeAll.",
    targetKeywords: [
      "online MBA in ESG",
      "sustainability MBA online India",
      "ESG management degree",
    ],
    ogTitle: "Online MBA in ESG | CollegeAll",
    ogDescription:
      "Explore the ESG specialisation in Online MBA programs from accredited Indian universities.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA ESG banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 14,
    label: "Online MBA — Finance",
    path: "/courses/online-mba/finance/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/finance/",
    seoTitle: "Online MBA in Finance — Fees, Colleges & Admission | CollegeAll",
    metaDescription:
      "Compare Online MBA in Finance programs across leading universities. Check fees, eligibility, core subjects, and admission timelines on CollegeAll.",
    targetKeywords: [
      "online MBA in finance",
      "finance MBA fees India",
      "online MBA finance admission 2026",
    ],
    ogTitle: "Online MBA in Finance | CollegeAll",
    ogDescription:
      "Compare Online MBA in Finance fees, eligibility, and university options on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA Finance banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 15,
    label: "Online MBA — FinTech",
    path: "/courses/online-mba/fintech/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/fintech/",
    seoTitle: "Online MBA in FinTech — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore the Online MBA in FinTech covering digital banking, blockchain, and financial analytics. Compare fees and eligibility on CollegeAll.",
    targetKeywords: [
      "online MBA in FinTech",
      "FinTech MBA India fees",
      "financial technology MBA online",
    ],
    ogTitle: "Online MBA in FinTech | CollegeAll",
    ogDescription:
      "Discover Online MBA in FinTech programs, fee structures, and admission steps.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA FinTech banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 16,
    label: "Online MBA — General Management",
    path: "/courses/online-mba/general-management/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/general-management/",
    seoTitle: "Online MBA in General Management — Fees & Eligibility | CollegeAll",
    metaDescription:
      "Compare Online MBA in General Management degrees from accredited Indian universities. Review fees, duration, eligibility, and apply online.",
    targetKeywords: [
      "online MBA general management",
      "general MBA online India",
      "MBA general fees",
    ],
    ogTitle: "Online MBA in General Management | CollegeAll",
    ogDescription:
      "Explore Online MBA in General Management programs and admission details on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA General Management banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 17,
    label: "Online MBA — Human Resources (HR)",
    path: "/courses/online-mba/human-resources/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/human-resources/",
    seoTitle: "Online MBA in Human Resources (HR) — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore Online MBA in Human Resources programs covering talent management, analytics, and leadership. Compare fees and eligibility on CollegeAll.",
    targetKeywords: [
      "online MBA in HR",
      "online MBA human resources India",
      "HR MBA fees 2026",
    ],
    ogTitle: "Online MBA in Human Resources | CollegeAll",
    ogDescription:
      "Compare Online MBA in HR programs, curriculum, and admission steps on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA HR banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 18,
    label: "Online MBA — International Finance & Accounting",
    path: "/courses/online-mba/international-finance/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/international-finance/",
    seoTitle: "Online MBA in International Finance & Accounting | CollegeAll",
    metaDescription:
      "Compare Online MBA in International Finance & Accounting programs. Review fees, eligibility, and global career pathways on CollegeAll.",
    targetKeywords: [
      "online MBA international finance",
      "MBA international accounting India",
      "global finance MBA",
    ],
    ogTitle: "Online MBA in International Finance & Accounting | CollegeAll",
    ogDescription:
      "Explore Online MBA in International Finance & Accounting details and admission guidelines.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA International Finance banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 19,
    label: "Online MBA — Marketing",
    path: "/courses/online-mba/marketing/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/marketing/",
    seoTitle: "Online MBA in Marketing — Fees, Eligibility & Colleges | CollegeAll",
    metaDescription:
      "Compare Online MBA in Marketing programs covering brand strategy, digital marketing, and sales. Check fees and apply with free counselling on CollegeAll.",
    targetKeywords: [
      "online MBA in marketing",
      "marketing MBA fees India",
      "digital marketing MBA online",
    ],
    ogTitle: "Online MBA in Marketing | CollegeAll",
    ogDescription:
      "Discover Online MBA in Marketing programs, fees, and admission steps across partner universities.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA Marketing banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 20,
    label: "Online MBA — Operations",
    path: "/courses/online-mba/operations/",
    canonicalUrl: "https://collegeall.com/courses/online-mba/operations/",
    seoTitle: "Online MBA in Operations — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore Online MBA in Operations covering supply chain, logistics, and project management. Compare fees and eligibility on CollegeAll.",
    targetKeywords: [
      "online MBA in operations",
      "supply chain MBA online India",
      "operations management MBA fees",
    ],
    ogTitle: "Online MBA in Operations | CollegeAll",
    ogDescription:
      "Compare Online MBA in Operations programs, fees, and admission requirements on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MBA Operations banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 21,
    label: "Online MCA",
    path: "/courses/online-mca/",
    canonicalUrl: "https://collegeall.com/courses/online-mca/",
    seoTitle: "Online MCA in India — Fees, Specialisations & Admission | CollegeAll",
    metaDescription:
      "Compare Online MCA programs from accredited Indian universities. Review specialisations like AI & ML and Cyber Security, fees, and eligibility on CollegeAll.",
    targetKeywords: [
      "online MCA India",
      "online MCA fees",
      "UGC online MCA universities",
      "online MCA admission 2026",
    ],
    ogTitle: "Online MCA Programs — Compare Fees & Specialisations",
    ogDescription:
      "Explore Online MCA programs, technology specialisations, fees, and admission steps on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an Online MCA banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 22,
    label: "Online MCA — Artificial Intelligence & Machine Learning",
    path: "/courses/online-mca/artificial-intelligence/",
    canonicalUrl: "https://collegeall.com/courses/online-mca/artificial-intelligence/",
    seoTitle: "Online MCA in AI & Machine Learning — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore Online MCA in Artificial Intelligence & Machine Learning. Compare curriculum, fees, eligibility, and admission guidelines on CollegeAll.",
    targetKeywords: [
      "online MCA AI ML",
      "MCA artificial intelligence India",
      "online MCA machine learning fees",
    ],
    ogTitle: "Online MCA in AI & Machine Learning | CollegeAll",
    ogDescription:
      "Compare Online MCA in Artificial Intelligence & Machine Learning programs and admission details.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MCA AI & ML banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 23,
    label: "Online MCA — Cyber Security & AI",
    path: "/courses/online-mca/cyber-security-ai/",
    canonicalUrl: "https://collegeall.com/courses/online-mca/cyber-security-ai/",
    seoTitle: "Online MCA in Cyber Security & AI — Fees & Eligibility | CollegeAll",
    metaDescription:
      "Discover Online MCA in Cyber Security & Artificial Intelligence. Compare fees, syllabus, and eligibility across top Indian universities on CollegeAll.",
    targetKeywords: [
      "online MCA cyber security",
      "MCA cyber security AI India",
      "cyber security MCA fees",
    ],
    ogTitle: "Online MCA in Cyber Security & AI | CollegeAll",
    ogDescription:
      "Explore Online MCA in Cyber Security & AI program details, fees, and admission steps.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an MCA Cyber Security banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 24,
    label: "Online M.Com",
    path: "/courses/online-mcom/",
    canonicalUrl: "https://collegeall.com/courses/online-mcom/",
    seoTitle: "Online M.Com in India — Fees, Specialisations & Admission | CollegeAll",
    metaDescription:
      "Compare Online M.Com programs from top Indian universities. Explore specialisations in Accounting, Finance, Taxation, ERP, and more on CollegeAll.",
    targetKeywords: [
      "online MCom India",
      "online M.Com fees",
      "UGC online MCom universities",
      "online MCom admission",
    ],
    ogTitle: "Online M.Com Programs — Compare Fees & Specialisations",
    ogDescription:
      "Review Online M.Com programs, specialisations, fees, and admission details on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an Online M.Com banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 25,
    label: "Online M.Com — Accounting",
    path: "/courses/online-mcom/accounting/",
    canonicalUrl: "https://collegeall.com/courses/online-mcom/accounting/",
    seoTitle: "Online M.Com in Accounting — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore Online M.Com in Accounting covering financial reporting, corporate accounting, taxation, and audit. Compare fees and apply on CollegeAll.",
    targetKeywords: [
      "online MCom accounting",
      "M.Com accounting fees India",
      "corporate accounting online degree",
    ],
    ogTitle: "Online M.Com in Accounting | CollegeAll",
    ogDescription:
      "Discover Online M.Com in Accounting program details, fees, and admission guidelines.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an M.Com Accounting banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 26,
    label: "Online M.Com — Financial Management",
    path: "/courses/online-mcom/financial-management/",
    canonicalUrl: "https://collegeall.com/courses/online-mcom/financial-management/",
    seoTitle: "Online M.Com in Financial Management — Fees & Eligibility | CollegeAll",
    metaDescription:
      "Explore Online M.Com in Financial Management covering corporate finance, investments, and financial modelling. Compare universities and fees on CollegeAll.",
    targetKeywords: [
      "online MCom financial management",
      "M.Com finance fees India",
      "online finance masters",
    ],
    ogTitle: "Online M.Com in Financial Management | CollegeAll",
    ogDescription:
      "Compare Online M.Com in Financial Management fees, curriculum, and admission details.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an M.Com Financial Management banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 27,
    label: "Online M.Com — Taxation",
    path: "/courses/online-mcom/taxation/",
    canonicalUrl: "https://collegeall.com/courses/online-mcom/taxation/",
    seoTitle: "Online M.Com in Taxation — Fees & Admission | CollegeAll",
    metaDescription:
      "Discover Online M.Com in Taxation covering GST, corporate tax, and international taxation. Compare fees and eligibility on CollegeAll.",
    targetKeywords: [
      "online MCom taxation",
      "M.Com GST corporate tax online",
      "taxation degree India",
    ],
    ogTitle: "Online M.Com in Taxation | CollegeAll",
    ogDescription:
      "Explore Online M.Com in Taxation programs, fees, and admission guidelines on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an M.Com Taxation banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 28,
    label: "Online M.Com — Financial Markets",
    path: "/courses/online-mcom/financial-markets/",
    canonicalUrl: "https://collegeall.com/courses/online-mcom/financial-markets/",
    seoTitle: "Online M.Com in Financial Markets — Fees & Eligibility | CollegeAll",
    metaDescription:
      "Explore Online M.Com in Financial Markets covering equity research, portfolio management, and investment banking. Compare fees on CollegeAll.",
    targetKeywords: [
      "online MCom financial markets",
      "equity research online MCom",
      "portfolio management degree",
    ],
    ogTitle: "Online M.Com in Financial Markets | CollegeAll",
    ogDescription:
      "Review Online M.Com in Financial Markets programs, fees, and admission requirements.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an M.Com Financial Markets banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 29,
    label: "Online M.Com — Enterprise Resource Planning (ERP)",
    path: "/courses/online-mcom/enterprise-resource-planning/",
    canonicalUrl: "https://collegeall.com/courses/online-mcom/enterprise-resource-planning/",
    seoTitle: "Online M.Com in ERP — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore Online M.Com in Enterprise Resource Planning (ERP) covering business process integration and enterprise systems. Compare details on CollegeAll.",
    targetKeywords: [
      "online MCom ERP",
      "enterprise resource planning MCom",
      "M.Com ERP India",
    ],
    ogTitle: "Online M.Com in Enterprise Resource Planning | CollegeAll",
    ogDescription:
      "Discover Online M.Com in ERP programs, curriculum, and admission details.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an M.Com ERP banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 30,
    label: "Online MA",
    path: "/courses/online-ma/",
    canonicalUrl: "https://collegeall.com/courses/online-ma/",
    seoTitle: "Online MA in India — Fees, Eligibility & Top Universities | CollegeAll",
    metaDescription:
      "Compare Online MA (Master of Arts) programs from accredited Indian universities. Check fees, duration, eligibility, and apply online on CollegeAll.",
    targetKeywords: [
      "online MA India",
      "online Master of Arts fees",
      "UGC online MA admission 2026",
    ],
    ogTitle: "Online MA Programs — Compare Fees & Universities",
    ogDescription:
      "Explore Online MA programs, eligibility criteria, fees, and admission steps on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an Online MA banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 31,
    label: "Online M.Sc",
    path: "/courses/online-msc/",
    canonicalUrl: "https://collegeall.com/courses/online-msc/",
    seoTitle: "Online M.Sc in India — Fees, Eligibility & Universities | CollegeAll",
    metaDescription:
      "Compare Online M.Sc (Master of Science) programs across top Indian universities. Check specialisations, fees, and admission details on CollegeAll.",
    targetKeywords: [
      "online MSc India",
      "online Master of Science fees",
      "UGC online MSc admission 2026",
    ],
    ogTitle: "Online M.Sc Programs — Compare Fees & Universities",
    ogDescription:
      "Discover Online M.Sc degree programs, fees, and admission guidelines on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an Online M.Sc banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 32,
    label: "Online BBA",
    path: "/courses/online-bba/",
    canonicalUrl: "https://collegeall.com/courses/online-bba/",
    seoTitle: "Online BBA in India — Fees, Specialisations & Admission | CollegeAll",
    metaDescription:
      "Explore Online BBA programs from leading Indian universities. Compare specialisations in Digital Marketing, FinTech, Data Analytics, and fees on CollegeAll.",
    targetKeywords: [
      "online BBA India",
      "online BBA fees",
      "UGC online BBA admission 2026",
    ],
    ogTitle: "Online BBA Programs — Compare Fees & Specialisations",
    ogDescription:
      "Compare Online BBA programs, fees, eligibility, and admission steps on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an Online BBA banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 33,
    label: "Online BBA — Digital Marketing & Sales",
    path: "/courses/online-bba/digital-marketing/",
    canonicalUrl: "https://collegeall.com/courses/online-bba/digital-marketing/",
    seoTitle: "Online BBA in Digital Marketing & Sales | CollegeAll",
    metaDescription:
      "Explore Online BBA in Digital Marketing & Sales. Compare fees, eligibility, syllabus, and apply online with free counselling on CollegeAll.",
    targetKeywords: [
      "online BBA digital marketing",
      "BBA digital marketing fees India",
      "digital marketing degree online",
    ],
    ogTitle: "Online BBA in Digital Marketing & Sales | CollegeAll",
    ogDescription:
      "Discover Online BBA in Digital Marketing & Sales programs and admission details.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a BBA Digital Marketing banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 34,
    label: "Online BBA — Data Analytics",
    path: "/courses/online-bba/data-analytics/",
    canonicalUrl: "https://collegeall.com/courses/online-bba/data-analytics/",
    seoTitle: "Online BBA in Data Analytics — Fees & Admission | CollegeAll",
    metaDescription:
      "Compare Online BBA in Data Analytics programs from accredited Indian universities. Review fees, curriculum, and admission steps on CollegeAll.",
    targetKeywords: [
      "online BBA data analytics",
      "BBA analytics fees India",
      "data analytics UG degree online",
    ],
    ogTitle: "Online BBA in Data Analytics | CollegeAll",
    ogDescription:
      "Explore Online BBA in Data Analytics details, fees, and admission guidelines.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a BBA Data Analytics banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 35,
    label: "Online BBA — Banking & FinTech",
    path: "/courses/online-bba/banking-fintech/",
    canonicalUrl: "https://collegeall.com/courses/online-bba/banking-fintech/",
    seoTitle: "Online BBA in Banking & FinTech — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore Online BBA in Banking & FinTech. Compare fees, eligibility, and university options for a career in digital banking on CollegeAll.",
    targetKeywords: [
      "online BBA banking fintech",
      "BBA FinTech fees India",
      "banking finance online BBA",
    ],
    ogTitle: "Online BBA in Banking & FinTech | CollegeAll",
    ogDescription:
      "Review Online BBA in Banking & FinTech programs, fees, and admission steps.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a BBA Banking & FinTech banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 36,
    label: "Online BCA",
    path: "/courses/online-bca/",
    canonicalUrl: "https://collegeall.com/courses/online-bca/",
    seoTitle: "Online BCA in India — Fees, Specialisations & Admission | CollegeAll",
    metaDescription:
      "Compare Online BCA programs from accredited Indian universities. Review fees, eligibility, AI & Data Science options, and apply online on CollegeAll.",
    targetKeywords: [
      "online BCA India",
      "online BCA fees",
      "UGC online BCA admission 2026",
    ],
    ogTitle: "Online BCA Programs — Compare Fees & Specialisations",
    ogDescription:
      "Explore Online BCA programs, study options, fees, and admission steps on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an Online BCA banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 37,
    label: "Online BCA — Artificial Intelligence & Data Science",
    path: "/courses/online-bca/artificial-intelligence-data-science/",
    canonicalUrl: "https://collegeall.com/courses/online-bca/artificial-intelligence-data-science/",
    seoTitle: "Online BCA in AI & Data Science — Fees & Eligibility | CollegeAll",
    metaDescription:
      "Explore Online BCA in Artificial Intelligence & Data Science. Compare fees, curriculum, and admission details across top universities on CollegeAll.",
    targetKeywords: [
      "online BCA AI data science",
      "BCA artificial intelligence fees India",
      "data science BCA online",
    ],
    ogTitle: "Online BCA in AI & Data Science | CollegeAll",
    ogDescription:
      "Discover Online BCA in AI & Data Science programs, fees, and admission steps.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a BCA AI & Data Science banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 38,
    label: "Online B.Com",
    path: "/courses/online-bcom/",
    canonicalUrl: "https://collegeall.com/courses/online-bcom/",
    seoTitle: "Online B.Com in India — Fees, Specialisations & Admission | CollegeAll",
    metaDescription:
      "Compare Online B.Com programs from top Indian universities. Explore Accounting & Finance, Tax & Accounting, fees, and eligibility on CollegeAll.",
    targetKeywords: [
      "online BCom India",
      "online B.Com fees",
      "UGC online BCom admission 2026",
    ],
    ogTitle: "Online B.Com Programs — Compare Fees & Specialisations",
    ogDescription:
      "Explore Online B.Com programs, study areas, fees, and admission steps on CollegeAll.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for an Online B.Com banner (1200 × 630 px).",
    routeExists: true,
  },
  {
    number: 39,
    label: "Online B.Com — Accounting & Finance",
    path: "/courses/online-bcom/accounting-finance/",
    canonicalUrl: "https://collegeall.com/courses/online-bcom/accounting-finance/",
    seoTitle: "Online B.Com in Accounting & Finance — Fees & Admission | CollegeAll",
    metaDescription:
      "Explore Online B.Com in Accounting & Finance. Compare fees, eligibility, curriculum, and admission timelines on CollegeAll.",
    targetKeywords: [
      "online BCom accounting finance",
      "B.Com finance fees India",
      "accounting online degree",
    ],
    ogTitle: "Online B.Com in Accounting & Finance | CollegeAll",
    ogDescription:
      "Compare Online B.Com in Accounting & Finance program details and admission requirements.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a B.Com Accounting & Finance banner (1200 × 630 px).",
    routeExists: false,
  },
  {
    number: 40,
    label: "Online B.Com — Tax & Accounting",
    path: "/courses/online-bcom/tax-accounting/",
    canonicalUrl: "https://collegeall.com/courses/online-bcom/tax-accounting/",
    seoTitle: "Online B.Com in Tax & Accounting — Fees & Eligibility | CollegeAll",
    metaDescription:
      "Discover Online B.Com in Tax & Accounting covering GST, taxation, auditing, and compliance. Compare fees and apply online on CollegeAll.",
    targetKeywords: [
      "online BCom tax accounting",
      "B.Com GST taxation online",
      "taxation UG degree India",
    ],
    ogTitle: "Online B.Com in Tax & Accounting | CollegeAll",
    ogDescription:
      "Explore Online B.Com in Tax & Accounting program details, fees, and admission steps.",
    ogType: "website",
    ogImageRequirement: "Absolute URL for a B.Com Tax & Accounting banner (1200 × 630 px).",
    routeExists: false,
  },
] as const;

const HANDOVER_SEO_BY_PATH = new Map<string, HandoverSeoEntry>(
  HANDOVER_SEO_ENTRIES.map((entry) => [entry.path, entry]),
);

export function getHandoverSeoByPath(path: string): HandoverSeoEntry | undefined {
  const normalized = path === "/" ? "/" : path.endsWith("/") ? path : `${path}/`;
  return HANDOVER_SEO_BY_PATH.get(normalized);
}
