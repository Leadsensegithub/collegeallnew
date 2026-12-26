import type { SourceReference, UniversityProfile } from "../types";
import { DOCTORATE_PROGRAMS } from "./doctorate-programs";

export const VERIFIED_ON = "2026-12-02";
export const LIBA_VERIFIED_ON = "2026-12-03";

export interface ProgramClassificationInput {
  readonly level?: string | undefined;
  readonly programmeCategory?: string | undefined;
  readonly degreeType?: string | undefined;
  readonly name?: string | undefined;
  readonly shortCode?: string | undefined;
  readonly courseFullName?: string | undefined;
}

function isDoctorateDescriptor(value?: string | null): boolean {
  if (!value) return false;
  const normalized = value.trim().toLowerCase();
  if (!normalized) return false;
  return (
    normalized === "doctorate" ||
    normalized === "doctoral" ||
    /\b(doctorate|doctoral|dba|phd)\b/.test(normalized) ||
    normalized.includes("doctor of business administration") ||
    normalized.includes("doctor of philosophy")
  );
}

/**
 * Normalizes inconsistent programme-level fields (`Doctorate`, `doctorate`, `doctoral`,
 * DBA/PhD degree titles, or category labels) into canonical `"Doctorate"` so Programme Details
 * and Fees & Tuition use the same classification source of truth.
 */
export function resolveProgramLevel(program: ProgramClassificationInput): string {
  if (
    isDoctorateDescriptor(program.level) ||
    isDoctorateDescriptor(program.programmeCategory) ||
    isDoctorateDescriptor(program.degreeType) ||
    isDoctorateDescriptor(program.courseFullName) ||
    isDoctorateDescriptor(program.name) ||
    isDoctorateDescriptor(program.shortCode)
  ) {
    return "Doctorate";
  }
  return program.level?.trim() || "";
}

export function isDoctorateProgram(program: ProgramClassificationInput): boolean {
  return resolveProgramLevel(program) === "Doctorate";
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}

export function formatImmersionFeeDisplay(
  value: number | string | null | undefined,
): string | undefined {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "number") return formatInr(value);
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  const numericMatch = trimmed.match(/^([+-])?\s*(\d+)$/);
  if (numericMatch) {
    const sign = numericMatch[1] ?? "";
    return `${sign}${formatInr(Number(numericMatch[2]))}`;
  }
  return trimmed;
}

const DOCTORATE_PROFILE_SUPPLEMENTS: Partial<Record<string, Partial<UniversityProfile>>> = {
  "golden-gate-university": {
    heroBadgeText: "WASC Accredited US University",
    heroImage: "/images/universities/ggu-hero.webp",
    heroSummary:
      "A 27-month online Doctor of Business Administration (DBA) with immersion, from a WASC accredited US university.",
    recognitionFullName: "Senior College and University Commission",
    heroHighlights: [
      { icon: "people", text: "For Experienced Professionals" },
      { icon: "chart", text: "Advance Your Leadership" },
      { icon: "globe", text: "US University Accreditation" },
      { icon: "layers", text: "Flexible & Career-Friendly" },
    ],
    faculty: [
      {
        name: "Prof. Geoffrey Ngene",
        role: "Associate Professor, Finance",
        photo: "/images/faculty/ggu/geoffrey-ngene.webp",
        organization: "Golden Gate University",
        companyLogo: "/images/faculty/logos/ggu.jpg",
        background:
          "Ph.D. & MS in Financial Economics, MBA & B.Com (Finance). Associate Professor of Financial Economics and Endowed Professor teaching corporate finance and investments.",
        profileUrl:
          "https://business.mercer.edu/faculty-and-insights/faculty-directory/dr-geoffrey-ngene/",
      },
      {
        name: "Prof. Tommy Moreno",
        role: "Adjunct Professor, GGU",
        photo: "/images/faculty/ggu/tommy-moreno.jpg",
        organization: "Golden Gate University",
        companyLogo: "/images/faculty/logos/ggu.jpg",
        background:
          "Ed.D. in Organization and Leadership (University of San Francisco). Career talent development leader with global Fortune 500 executive leadership experience.",
        profileUrl: "https://www.ggu.edu/faculty/tommy-moreno/",
      },
      {
        name: "Prof. Anthony De Leon",
        role: "Former Partner, Accenture",
        photo: "/images/faculty/ggu/anthony-de-leon.jpg",
        organization: "Accenture",
        companyLogo: "/images/faculty/logos/accenture.svg",
        background:
          "DBA (GGU), MBA (Wharton), AB summa cum laude (Harvard). Former Accenture Partner with 18 years advising executives in management consulting and strategy.",
        profileUrl: "https://www.ggu.edu/faculty/anthony-deleon/",
      },
      {
        name: "Dr. Judy Lee",
        role: "Professor & Director, GGU",
        photo: "/images/faculty/ggu/judy-lee.jpg",
        organization: "Golden Gate University",
        companyLogo: "/images/faculty/logos/ggu.jpg",
        background:
          "DBA, MBA, PMP. Tenured Professor & Chair of Business Innovation & Technology at GGU with 35+ years in IT management and high-tech consulting.",
        profileUrl: "https://www.ggu.edu/faculty/judith-lee/",
      },
      {
        name: "Prof. Marion Moreno",
        role: "Adjunct Professor, GGU",
        photo: "/images/faculty/ggu/marion-moreno.jpg",
        organization: "Golden Gate University",
        companyLogo: "/images/faculty/logos/ggu.jpg",
        background:
          "Ed.D. in Organization and Leadership (University of San Francisco). Senior talent management and executive education leader across Fortune 500 firms.",
        profileUrl: "https://www.ggu.edu/faculty/marion-moreno/",
      },
      {
        name: "Dr. Anitha Manohar",
        role: "Dept. Chair, Finance, GGU",
        photo: "/images/faculty/ggu/anitha-manohar.jpg",
        organization: "Golden Gate University",
        companyLogo: "/images/faculty/logos/ggu.jpg",
        background:
          "Ph.D. in Finance (University of South Carolina). Professor and Department Chair of Finance & Economics teaching investments, derivatives, and corporate finance.",
        profileUrl: "https://www.ggu.edu/faculty/anitha-manohar/",
      },
      {
        name: "Dr. Mick Mcgee",
        role: "Director, DBA Program",
        photo: "/images/faculty/ggu/mick-mcgee.webp",
        organization: "Golden Gate University",
        companyLogo: "/images/faculty/logos/ggu.jpg",
        background:
          "DPA & MPA (GGU). Associate Dean & Director of GGU's DBA program; former Assistant VP at HSBC, Naval Postgraduate School Deputy Director, and U.S. Army officer.",
        profileUrl: "https://www.ggu.edu/faculty/mick-mcgee/",
      },
    ],
    accreditations: [
      {
        name: "Association of Indian Universities",
        shortName: "AIU",
        logo: "/images/accreditation/aiu.svg",
        alt: "Association of Indian Universities (AIU) official logo",
        description:
          "GGU is associated with membership in the AIU, the body that lets Indian universities collaborate on common academic matters.",
      },
      {
        name: "WASC Senior College and University Commission",
        shortName: "WASC",
        logo: "/images/accreditation/wasc-wscuc.png",
        alt: "WASC Senior College and University Commission (WSCUC) official logo",
        description:
          "GGU is accredited by WASC (WSCUC), the commission that also accredits other leading US universities, supporting high academic standards.",
      },
      {
        name: "WES recognition",
        shortName: "WES",
        logo: "/images/accreditation/wes.svg",
        alt: "World Education Services (WES) official logo",
        description:
          "WES recognition helps working professionals worldwide with degree evaluation for immigration and professional licensing.",
      },
    ],
    learnerProfiles: [],
  },
  "rushford-business-school": {
    heroBadgeText: "EduQua Certified Swiss Institution",
  },
  "edgewood-university": {
    heroBadgeText: "HLC & ACBSP Accredited US University",
  },
  esgci: {
    heroBadgeText: "French Ministry Recognised · Qualiopi & RNCP",
  },
  "paris-school-of-business": {
    heroBadgeText: "Triple Crown Accredited (AACSB · AMBA · EQUIS)",
  },
  "london-school-of-management-and-technology": {
    heroBadgeText: "QAHE & ACBSP Listed · Global Online DBA",
  },
};

const DOCTORATE_UNIVERSITY_PROFILES: readonly UniversityProfile[] = DOCTORATE_PROGRAMS.map(
  (entry) => ({
    universityId: entry.slug,
    officialTitle: entry.university,
    primarySourceUrl: "",
    verifiedOn: "",
    campusAddress: "",
    detailedOverview: "",
    recognitionAndAccreditation: entry.accreditation,
    learningModesSummary: "",
    keyMetrics: [],
    ...(DOCTORATE_PROFILE_SUPPLEMENTS[entry.slug] ?? {}),
  }),
);

export const UNIVERSITY_PROFILES: readonly UniversityProfile[] = [
  {
    universityId: "liba",
    officialTitle: "Loyola Institute of Business Administration (LIBA) · Chennai",
    primarySourceUrl: "https://libaonline.com/",
    verifiedOn: LIBA_VERIFIED_ON,
    establishedYear: 1979,
    heroBadgeText: "Est. 1979 · AICTE & NBA Accredited",
    campusAddress: "1, Sterling Road, Nungambakkam, Chennai - 600 034, Tamil Nadu, India",
    detailedOverview:
      "Established in 1979 by the Society of Jesus (Jesuits) and managed by the Loyola College Society, LIBA is a premier Chennai business school offering 100% Online AICTE-approved PGDM, online PGP & Executive Quantitative programmes, On-Campus Executive Diplomas for working professionals, and its flagship 2-year Full-Time Residential PGDM. Online admissions and billing are supported by LIBA's authorised partner LeadSense Media India Pvt. Ltd. (MoU signed 8 December 2020).",
    recognitionAndAccreditation: [
      "AICTE Approved (Full-Time PGDM & Online PGDM)",
      "NBA Accredited",
      "SAQS Accredited (2009)",
      "AACSB Global Member",
      "AIU MBA Equivalence (Full-Time PGDM)",
      "NIRF Ranked #55 in India (Management)",
    ],
    learningModesSummary:
      "Online Programmes (100% online weekend masterclasses, asynchronous modules, and capstone projects) and On-Campus Programmes at Loyola Campus, Nungambakkam (weekday evening Mon–Thu, weekend Sat–Sun, and Full-Time Residential).",
    keyMetrics: [
      { label: "Established in Chennai", value: "Since 1979" },
      { label: "Active Catalog", value: "11 Programmes" },
      { label: "NIRF Management Rank", value: "Ranked #55" },
      { label: "Full-Time PGDM Package", value: "₹11L Avg · ₹21L High" },
    ],
    contactPhone: "+91 82205 88088 (Online/ED) · +91 94440 28418 (Full-Time PGDM)",
    recruiters: [
      {
        name: "Daimler India Commercial Vehicles",
        logo: "/images/universities/logo/Daimler_logo.webp",
      },
      { name: "Swiggy", logo: "/images/universities/logo/Swiggy_logo.png" },
      { name: "YCH Logistics", logo: "/images/universities/logo/ycl_logo.png" },
      { name: "HDFC Bank", logo: "/images/universities/logo/HDFC_logo.png" },
      { name: "State Bank of India (SBI)", logo: "/images/universities/logo/SBI_logo.png" },
      { name: "Axis Bank", logo: "/images/universities/logo/AXIS_logo.jpg" },
    ],
    recruitersSummary: "60+ Fortune 500 & MNC Recruiters (Full-Time PGDM)",
    vision:
      "A Jesuit business school that forms leaders who excel in their chosen fields and are guided by values and ethics.",
    mission:
      "Every learning experience builds character as well as competence, with teaching that stays relevant, innovative and dynamic.",
    coreValues: [
      "Magis · Excellence",
      "Cura Personalis · Care of the Individual",
      "Ad Maiorem Dei Gloriam",
    ],
    visionSubtitle: "Our Jesuit values, and a word from the person who leads the school.",
    director: {
      name: "Rev. Dr. C. Joe Arun, SJ",
      title: "Director, LIBA",
      photoUrl: "/images/universities/Dr.C.Joe-Arun.webp",
      message: [
        "LIBA is a Jesuit business school guided by Ignatian values. We prepare leaders who excel in the fields they choose, and we keep our teaching relevant, innovative and dynamic.",
        "Every learning experience should shape character as well as skills. Students learn to discern, collaborate and network, and to do it with integrity and ethics.",
      ],
      quote: "We want our graduates to become men and women for others.",
    },
    videos: {
      channelUrl: "https://www.youtube.com/@Liba_Online",
      items: [
        { id: "LwGmlmgHvlQ", category: "PROGRAMMES" },
        { id: "FSKMnNlhDdo", category: "STUDENT EXPERIENCE" },
        { id: "7B-PXtyyULE", category: "FACULTY" },
        { id: "RN0IS_URY3Q", category: "PROGRAMMES" },
      ],
    },
  },
  {
    universityId: "bharathidasan",
    officialTitle: "Bharathidasan University — Admissions 2026",
    primarySourceUrl: "https://bdu.collegeall.in/",
    verifiedOn: VERIFIED_ON,
    establishedYear: 1982,
    heroBadgeText: "NAAC 'A+' State Public University",
    campusAddress: "Palkalaiperur, Tiruchirappalli - 620 024, Tamil Nadu, India",
    detailedOverview:
      "Established in February 1982 and named after the revolutionary Tamil poet Bharathidasan, Bharathidasan University is a state public university in Tiruchirappalli offering undergraduate, postgraduate, and research programs across management, arts, economics, and humanities.",
    recognitionAndAccreditation: [
      "NAAC Accredited with 'A+' Grade",
      "State Public University (Est. 1982)",
      "140+ Affiliated Colleges",
    ],
    learningModesSummary:
      "Online UG & PG tracks (Online BBA, Online BA English, Online MBA) alongside 2-year annual-fee MA programmes; one-time ₹500 registration fee applies separately across all programmes.",
    keyMetrics: [
      { label: "University Programs", value: "150+" },
      { label: "Students", value: "25,000+" },
      { label: "NAAC Grade", value: "A+" },
      { label: "Affiliated Colleges", value: "140+" },
    ],
  },
  {
    universityId: "hindustan-university",
    officialTitle: "Hindustan Institute of Technology and Science — Online Degree Programs",
    primarySourceUrl: "https://hindustan.collegeall.in/",
    verifiedOn: VERIFIED_ON,
    heroBadgeText: "Top 100 NIRF Ranked Deemed University",
    campusAddress: "Rajiv Gandhi Salai (OMR), Padur, Chennai - 603103, Tamil Nadu, India",
    detailedOverview:
      "Hindustan Institute of Technology and Science (Hindustan University) offers UGC-entitled Online UG and PG degree programs tailored for working professionals, fresh graduates, and entrepreneurs through 24x7 LMS access, live classes, and recorded lectures.",
    recognitionAndAccreditation: [
      "UGC-Entitled Online Degrees",
      "Top 100 NIRF Ranked",
      "Deemed-to-be University",
    ],
    learningModesSummary:
      "100% Online via Digital LMS (24x7 access) with live interactive sessions, recorded lectures, and semester-wise fee payments.",
    keyMetrics: [
      { label: "Active Students", value: "15,000+" },
      { label: "Hiring Partners", value: "500+" },
      { label: "Expert Faculty", value: "100+" },
      { label: "NIRF Ranking", value: "Top 100" },
    ],
    contactPhone: "+91 9840453188",
    recognitions: [
      {
        name: "UGC",
        alt: "University Grants Commission (UGC) India logo",
        logo: "/images/recognitions/ugc.png",
      },
      {
        name: "NAAC",
        alt: "National Assessment and Accreditation Council (NAAC) logo",
        logo: "/images/recognitions/naac.png",
      },
      {
        name: "AIU",
        alt: "Association of Indian Universities (AIU) logo",
        logo: "/images/recognitions/aiu.svg",
      },
      {
        name: "NBA",
        alt: "National Board of Accreditation (NBA) logo",
        logo: "/images/recognitions/nba.svg",
      },
      {
        name: "NIRF",
        alt: "National Institutional Ranking Framework (NIRF) logo",
        logo: "/images/recognitions/nirf.png",
      },
      {
        name: "MHRD Category II",
        alt: "Ministry of Human Resource Development (MHRD) Category II University logo",
        logo: "/images/recognitions/mhrd.png",
      },
      {
        name: "AICTE",
        alt: "All India Council for Technical Education (AICTE) logo",
        logo: "/images/recognitions/aicte.png",
      },
      {
        name: "Council of Architecture",
        alt: "Council of Architecture (CoA) India logo",
        logo: "/images/recognitions/council-of-architecture.png",
      },
      {
        name: "NAFSA",
        alt: "NAFSA: Association of International Educators logo",
        logo: "/images/recognitions/nafsa.png",
      },
      {
        name: "IAO",
        alt: "International Accreditation Organization (IAO) logo",
        logo: "/images/recognitions/iao.png",
      },
      {
        name: "THE World Rankings 2022",
        alt: "Times Higher Education (THE) World University Rankings logo",
        logo: "/images/recognitions/the-world-rankings.png",
      },
      {
        name: "THE Impact Rankings 2022",
        alt: "Times Higher Education (THE) Impact Rankings 2022 logo",
        logo: "",
      },
      {
        name: "ABBS",
        alt: "Association of BRICS Business Schools (ABBS) logo",
        logo: "/images/recognitions/abbs.png",
      },
      {
        name: "ARIIA",
        alt: "Atal Ranking of Institutions on Innovation Achievements (ARIIA) logo",
        logo: "/images/recognitions/ariia.jpg",
      },
      {
        name: "AUAP",
        alt: "Association of Universities of Asia and the Pacific (AUAP) logo",
        logo: "/images/recognitions/auap.png",
      },
      {
        name: "QS World Rankings",
        alt: "QS World University Rankings logo",
        logo: "/images/recognitions/qs-world-rankings.svg",
      },
      {
        name: "ACU",
        alt: "Association of Commonwealth Universities (ACU) logo",
        logo: "/images/recognitions/acu.png",
      },
      {
        name: "Recognition 18",
        alt: "Recognition 18",
        logo: "",
      },
    ],
    industryPartners: [
      {
        name: "Fly Albatross",
        alt: "The Fly Albatross logo",
        logo: "/images/industry-partners/fly-albatross.png",
      },
      {
        name: "Ethnus",
        alt: "Ethnus logo",
        logo: "/images/industry-partners/ethnus.png",
      },
      {
        name: "Essilor",
        alt: "Essilor logo",
        logo: "/images/industry-partners/essilor.png",
      },
      {
        name: "Enhelion",
        alt: "Enhelion logo",
        logo: "/images/industry-partners/enhelion.png",
      },
      {
        name: "D-Link",
        alt: "D-Link logo",
        logo: "/images/industry-partners/d-link.svg",
      },
      {
        name: "Daimler",
        alt: "Daimler logo",
        logo: "/images/industry-partners/daimler.svg",
      },
      {
        name: "Dell EMC",
        alt: "Dell EMC logo",
        logo: "/images/industry-partners/dell-emc.svg",
      },
      {
        name: "Partner 08",
        alt: "Partner 08",
        logo: "",
      },
      {
        name: "Chettinad Academy",
        alt: "Chettinad Academy of Research and Education logo",
        logo: "/images/industry-partners/chettinad-academy.png",
      },
      {
        name: "Bosch",
        alt: "Bosch logo",
        logo: "/images/industry-partners/bosch.svg",
      },
      {
        name: "Tenth Anniversary",
        alt: "Tenth Anniversary",
        logo: "",
      },
      {
        name: "Aspiring Minds",
        alt: "Aspiring Minds logo",
        logo: "/images/industry-partners/aspiring-minds.png",
      },
      {
        name: "C-DAC",
        alt: "Centre for Development of Advanced Computing (C-DAC) logo",
        logo: "/images/industry-partners/cdac.svg",
      },
      {
        name: "Royal Enfield",
        alt: "Royal Enfield logo",
        logo: "/images/industry-partners/royal-enfield.svg",
      },
      {
        name: "Rane TRW",
        alt: "Rane TRW Steering Systems logo",
        logo: "/images/industry-partners/rane-trw.png",
      },
      {
        name: "Rambal Limited",
        alt: "Rambal Limited logo",
        logo: "/images/industry-partners/rambal.png",
      },
      {
        name: "HTC Global",
        alt: "HTC Global Services logo",
        logo: "/images/industry-partners/htc-global.png",
      },
      {
        name: "Volkswagen",
        alt: "Volkswagen logo",
        logo: "/images/industry-partners/volkswagen.svg",
      },
      {
        name: "FlightPath",
        alt: "FlightPath International logo",
        logo: "/images/industry-partners/flightpath.png",
      },
      {
        name: "Partner 20",
        alt: "Partner 20",
        logo: "",
      },
      {
        name: "ALSIM",
        alt: "ALSIM Flight Training Solutions logo",
        logo: "/images/industry-partners/alsim.svg",
      },
      {
        name: "Adam-i",
        alt: "Adam-i logo",
        logo: "/images/industry-partners/adam-i.png",
      },
      {
        name: "Cambridge University Press",
        alt: "Cambridge University Press logo",
        logo: "/images/industry-partners/cambridge-university-press.svg",
      },
      {
        name: "IBM",
        alt: "IBM logo",
        logo: "/images/industry-partners/ibm.svg",
      },
      {
        name: "Grant Thornton",
        alt: "Grant Thornton logo",
        logo: "/images/industry-partners/grant-thornton.svg",
      },
      {
        name: "Frontier Lifeline",
        alt: "Frontier Lifeline Hospital logo",
        logo: "/images/industry-partners/frontier-lifeline.webp",
      },
      {
        name: "Smart Vision Diabetes Clinic",
        alt: "Smart Vision Hospital and Diabetes Clinic logo",
        logo: "/images/industry-partners/smart-vision-diabetes-clinic.jpg",
      },
    ],
    trainingPartners: [
      {
        name: "Cambridge University Press",
        alt: "Cambridge University Press logo",
        logo: "/images/training-partners/cambridge-university-press.svg",
      },
      {
        name: "CADD Centre",
        alt: "CADD Centre logo",
        logo: "/images/training-partners/cadd-centre.svg",
      },
      {
        name: "Ethnus",
        alt: "Ethnus logo",
        logo: "/images/training-partners/ethnus.png",
      },
      {
        name: "FACE",
        alt: "FACE (Focus Academy for Career Enhancement) logo",
        logo: "/images/training-partners/face.svg",
      },
      {
        name: "Six Phrase",
        alt: "Six Phrase logo",
        logo: "/images/training-partners/six-phrase.png",
      },
    ],
    testimonials: [
      {
        quote:
          "The flexibility of the online learning platform helped me balance my full-time job and studies. The recorded lectures and faculty support made learning convenient and effective.",
        name: "Rahul Sharma",
        programme: "MBA Student",
      },
      {
        quote:
          "The curriculum is industry-oriented and easy to follow. The online classes allowed me to continue my education while managing my work schedule.",
        name: "Priya Patel",
        programme: "MCA Student",
      },
      {
        quote:
          "Affordable fees, experienced faculty and a well-designed learning platform helped me improve my skills and confidently pursue better career opportunities.",
        name: "Amit Kumar",
        programme: "BCA Student",
      },
    ],
  },
  {
    universityId: "amrita-university",
    officialTitle: "Amrita Vishwa Vidyapeetham — Amrita Online",
    primarySourceUrl: "https://amritaonline.collegeall.com/",
    verifiedOn: VERIFIED_ON,
    heroBadgeText: "NIRF Rank #8 · NAAC A++ University",
    campusAddress:
      "Multi-campus University (10 Campuses in India; CollegeAll Profile: Kochi, Kerala)",
    detailedOverview:
      "Amrita Vishwa Vidyapeetham (Amrita Online) provides UGC-entitled online undergraduate, postgraduate, and internationally benchmarked commerce and management degrees combining weekend live classes, recorded lectures, zero-cost EMI options, and global industry certifications.",
    recognitionAndAccreditation: [
      "UGC-Entitled Online Degrees",
      "NAAC A++ Accredited (Highest Grade)",
      "NIRF Rank 8 in India (2025)",
      "ACCA UK Accredited (Online B.Com International)",
    ],
    learningModesSummary:
      "100% Online with weekend live classes, recorded self-paced lectures, virtual labs, and integrated industry certifications.",
    keyMetrics: [
      { label: "NIRF Rank (2025)", value: "#8 in India" },
      { label: "NAAC Accreditation", value: "A++" },
      { label: "Learners Empowered", value: "1 Lakh+" },
      { label: "Hiring Partners", value: "500+" },
    ],
    contactEmail: "amrita.university@collegeall.org",
    recruiters: [
      { name: "Amazon", logo: "/images/universities/logo/Amezon_logo.png", logoScale: 1.5 },
      { name: "Infosys", logo: "/images/universities/logo/infosys_logo.png", logoScale: 1.4 },
      { name: "TCS", logo: "/images/universities/logo/Tcs_logo.jpg", logoScale: 1.1 },
      { name: "EY", logo: "/images/universities/logo/EY_logo.png", logoScale: 1.1 },
      { name: "KPMG", logo: "/images/universities/logo/KPMG_logo.jpg", logoScale: 1.1 },
      { name: "Wipro", logo: "/images/universities/logo/wipro_logo.png", logoScale: 1.4 },
      { name: "Cognizant", logo: "/images/universities/logo/cognizant_logo.png", logoScale: 1.5 },
      { name: "Accenture", logo: "/images/universities/logo/accenture_logo.png", logoScale: 1 },
      { name: "Deloitte", logo: "/images/universities/logo/deloitte_logo.png", logoScale: 1 },
      { name: "PwC", logo: "/images/universities/logo/pwc_logo.png", logoScale: 0.85 },
      { name: "HCL" ,logo: "/images/universities/logo/hcl_logo.png", logoScale: 0.85  },
      { name: "Capgemini", logo: "/images/universities/logo/capgemini_logo.jpg", logoScale: 1.4 },
    ],
    faculty: [
      {
        name: "Dr. Shekar Babu",
        role: "Professor, AMRITA School of Business, Bangalore",
        photoUrl: "/images/universities/prof/rbs-logo.png",
      },
      {
        name: "Jay Misra",
        role: "Professor, School of Business",
        photoUrl: "/images/universities/prof/jay-misra.png",
      },
      {
        name: "Sreevalsan Moothedath",
        role: "CISCO Network Academy and Head, ICTS, Amrita",
        photoUrl: "/images/universities/prof/sreevalsan.png",
      },
      {
        name: "Dr. Bharath Jayaraman",
        role: "Professor, Dept. of Computer Science & Engineering, University at Buffalo, NY. Adjunct Faculty, Amrita School of Business",
        photoUrl: "/images/universities/prof/bharath.png",
      },
      {
        name: "Dr. Sethuraman Srinivas",
        role: "Professor, Dept. of Computer Science & Engineering, University at Buffalo, NY. Adjunct Faculty, Amrita School of Business",
        photoUrl: "/images/universities/prof/sethuraman.png",
      },
    ],
    sampleCertificate: {
      image: "/certificates/amrita-sample.png",
      downloadUrl: "/certificates/amrita-sample.png",
      title: "A degree that opens doors, globally recognized.",
      description:
        "Every Amrita Online graduate receives a UGC-entitled degree certificate, valid for higher education, government jobs and corporate careers. Same as an on-campus degree.",
      points: [
        {
          title: "UGC entitled",
          text: "Recognized by the University Grants Commission of India.",
          icon: "badge",
        },
        {
          title: "Globally accepted",
          text: "Valid for higher studies and jobs in India and abroad.",
          icon: "globe",
        },
        {
          title: "Verifiable and secure",
          text: "Digitally verifiable and issued by Amrita Vishwa Vidyapeetham.",
          icon: "shield",
        },
      ],
    },
    studentStories: [
      {
        name: "Aarav R.",
        programme: "MBA · Business Analytics",
        quote:
          "The MBA program gave me the flexibility to learn while working. Faculty is top-notch, and the curriculum is genuinely industry-relevant. I got promoted within 6 months of graduating.",
      },
      {
        name: "Sneha P.",
        programme: "BBA · Marketing",
        quote:
          "As a working professional, I needed flexibility. Amrita Online exceeded every expectation. The LMS is excellent, and support is always available when you need it.",
      },
      {
        name: "Rahul K.",
        programme: "MCA · Data Science",
        quote:
          "The MCA program helped me transition into a data science role. Hands-on projects and expert mentorship made all the difference. Highly recommended.",
      },
      {
        name: "Meera I.",
        programme: "M.Com — Finance",
        quote:
          "I chose Amrita for its reputation and UGC recognition. The program was rigorous yet flexible — I balanced my job and studies seamlessly.",
      },
    ],
  },
  ...DOCTORATE_UNIVERSITY_PROFILES,
];

export const SOURCE_REFERENCES: readonly SourceReference[] = [
  // LIBA (Official primary source: https://libaonline.com/)
  {
    id: "src-liba-home",
    universityId: "liba",
    label: "LIBA Official Homepage",
    pageTitle: "The Complete Online PGDM Programme for Working Professionals :: LIBA",
    url: "https://libaonline.com/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-courses",
    universityId: "liba",
    label: "LIBA Complete Programme Listing",
    pageTitle: "Executive PGDM, PGP & Diploma Programmes | LIBA Online",
    url: "https://libaonline.com/courses/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-exec-diploma-hub",
    universityId: "liba",
    label: "LIBA On-Campus Executive Diploma Hub",
    pageTitle: "Executive Diploma Courses | 1 Year | 6 Specializations | LIBA",
    url: "https://libaonline.com/courses/executive-diploma/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-about",
    universityId: "liba",
    label: "About LIBA, Accreditations & LeadSense Partnership",
    pageTitle: "About LIBA Online | Jesuit Legacy & Accreditation",
    url: "https://libaonline.com/about-us/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-billing",
    universityId: "liba",
    label: "LIBA Billing Partner — LeadSense Media India Pvt. Ltd.",
    pageTitle: "LIBA | LeadSense Media",
    url: "https://libaonline.com/billing-partner/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-terms",
    universityId: "liba",
    label: "LIBA Terms, Refund Policy & Disclaimers",
    pageTitle: "Terms and Conditions | LIBA Online",
    url: "https://libaonline.com/terms-condition/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-contact",
    universityId: "liba",
    label: "LIBA Admissions Contact & Loyola Campus Address",
    pageTitle: "Contact Us | LIBA Online",
    url: "https://libaonline.com/contact-us/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-online-pgdm",
    universityId: "liba",
    label: "Online PGDM — AICTE Approved | LIBA",
    pageTitle: "Online PGDM — AICTE Approved | LIBA",
    url: "https://libaonline.com/courses/onlinepgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-pgp-healthcare",
    universityId: "liba",
    label: "PGP Healthcare Management | LIBA Online",
    pageTitle: "PGP in Healthcare Management | LIBA Online",
    url: "https://libaonline.com/courses/pgp-healthcare/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-pgp-ai",
    universityId: "liba",
    label: "PGP AI & Data Science | LIBA Online Programme",
    pageTitle: "PGP in AI and Data Science | LIBA Online Programme",
    url: "https://libaonline.com/courses/pgp-ai-data-science/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-algo-trading",
    universityId: "liba",
    label: "Investment Management & Algorithmic Trading | LIBA",
    pageTitle: "Investment Management & Algorithmic Trading Course | LIBA",
    url: "https://libaonline.com/courses/algorithmic-trading/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-fulltime-pgdm",
    universityId: "liba",
    label: "Full Time PGDM 2026–2028 | AICTE Approved | LIBA Chennai",
    pageTitle: "Full Time PGDM 2026–2028 | AICTE Approved | LIBA Chennai",
    url: "https://libaonline.com/courses/fulltime-pgdm/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-ed-hrm",
    universityId: "liba",
    label: "Executive Diploma in Human Resource Management | LIBA",
    pageTitle: "Executive Diploma in Human Resource Management | LIBA",
    url: "https://libaonline.com/courses/executive-diploma/human-resource-management/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-ed-marketing",
    universityId: "liba",
    label: "Executive Diploma in Marketing Management | LIBA",
    pageTitle: "Executive Diploma in Marketing in AI Era | LIBA",
    url: "https://libaonline.com/courses/executive-diploma/marketing-management/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-ed-investment",
    universityId: "liba",
    label: "Executive Diploma in AI-Enabled Investment Analysis | LIBA",
    pageTitle: "AI-Enabled Investment Analysis & Portfolio Course | LIBA",
    url: "https://libaonline.com/courses/executive-diploma/investment-analysis/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-ed-logistics",
    universityId: "liba",
    label: "Executive Diploma in Logistics & Supply Chain Management | LIBA",
    pageTitle: "Executive Diploma in Logistics & Supply Chain with AI | LIBA",
    url: "https://libaonline.com/courses/executive-diploma/logistics-supplychain/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-ed-genai",
    universityId: "liba",
    label: "Executive Diploma in Generative AI | LIBA",
    pageTitle: "Executive Diploma in Generative AI | LIBA",
    url: "https://libaonline.com/courses/executive-diploma/generative-ai/",
    verifiedOn: LIBA_VERIFIED_ON,
  },
  {
    id: "src-liba-ed-corp-finance",
    universityId: "liba",
    label: "Executive Diploma in Corporate Finance | LIBA",
    pageTitle: "Executive Diploma in Corporate Finance with AI | LIBA",
    url: "https://libaonline.com/courses/executive-diploma/corporate-finance/",
    verifiedOn: LIBA_VERIFIED_ON,
  },

  // BDU
  {
    id: "src-bdu-home",
    universityId: "bharathidasan",
    label: "Bharathidasan University Admissions 2026 Portal",
    url: "https://bdu.collegeall.in/",
    verifiedOn: VERIFIED_ON,
  },

  // Hindustan
  {
    id: "src-hits-home",
    universityId: "hindustan-university",
    label: "Hindustan University Online Degree Programs 2026",
    url: "https://hindustan.collegeall.in/",
    verifiedOn: VERIFIED_ON,
  },

  // Amrita
  {
    id: "src-amrita-home",
    universityId: "amrita-university",
    label: "Amrita Online Admissions Portal",
    url: "https://amritaonline.collegeall.com/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-mba",
    universityId: "amrita-university",
    label: "Amrita Online MBA",
    url: "https://amritaonline.collegeall.com/mba/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-mca",
    universityId: "amrita-university",
    label: "Amrita Online MCA",
    url: "https://amritaonline.collegeall.com/mca/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-mcom",
    universityId: "amrita-university",
    label: "Amrita Online M.Com",
    url: "https://amritaonline.collegeall.com/mcom/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-mcom-intl",
    universityId: "amrita-university",
    label: "Amrita Online M.Com International Finance & Accounting",
    url: "https://amritaonline.collegeall.com/mcom-international/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-bba",
    universityId: "amrita-university",
    label: "Amrita Online BBA",
    url: "https://amritaonline.collegeall.com/bba/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-bca",
    universityId: "amrita-university",
    label: "Amrita Online BCA",
    url: "https://amritaonline.collegeall.com/bca/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-bcom",
    universityId: "amrita-university",
    label: "Amrita Online B.Com",
    url: "https://amritaonline.collegeall.com/bcom/",
    verifiedOn: VERIFIED_ON,
  },
  {
    id: "src-amrita-bcom-intl",
    universityId: "amrita-university",
    label: "Amrita Online B.Com International Finance & Accounting (ACCA)",
    url: "https://amritaonline.collegeall.com/bcom-international/",
    verifiedOn: VERIFIED_ON,
  },
];
