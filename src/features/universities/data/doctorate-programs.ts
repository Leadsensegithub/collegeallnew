export type DeliveryMode = "Online" | "Online with Immersion";

export interface DoctorateTrack {
  name: string;
  totalFee: number;
  immersionFee: number | null;
  withImmersion?: number | null;
  scholarship?: number | null;
  scholarshipFeeWithoutImmersion: number | null;
  scholarshipWithImmersion?: number | null;
  scholarshipFeeWithImmersion: number | null;
}

export interface DoctorateProgram {
  slug: string;
  university: string;
  note?: string;
  country: string | null;
  programName: "Online DBA";
  mode: DeliveryMode;
  duration: string;
  registrationFee: number | null;
  overviewText?: string;
  highlights?: { icon?: string; title: string; text: string }[];
  targetAudienceTitle?: string;
  targetAudience?: {
    title: string;
    description: string;
    image?: string;
    alt?: string;
    icon?: "briefcase" | "compass" | "rocket" | "graduation-cap" | "trending-up" | "sparkles";
  }[];
  degreeHighlight?: {
    headingPrefix: string;
    headingHighlight: string;
    headingSuffix?: string;
    splitLayout?: "60-40" | "55-45" | "50-50";
    variant?: "soft-tint" | "clean-white";
    highlightTone?: "gold" | "blue";
    iconShape?: "rounded" | "circle";
    benefits: {
      icon: "certificate" | "shield" | "clock" | "award" | "star";
      title: string;
      description: string;
    }[];
    certificateImage: string;
    certificateAlt: string;
    certificateCaption?: string;
  };
  postDoctorateOutcomes?: {
    headingPrefix: string;
    headingHighlight: string;
    headingSuffix?: string;
    highlightTone?: "gold" | "blue";
    items: {
      icon: "book" | "cap" | "laptop" | "shield" | "handshake" | "award";
      text: string;
    }[];
  };
  programIntro?: {
    headingPrefix?: string;
    headingHighlight: string;
    headingSuffix?: string;
    description: string;
    stats?: string[];
    preserveOverview?: boolean;
    expandableDescription?: boolean;
    highlightTone?: "gold" | "blue";
  };
  aboutProgram?: {
    headingPrefix?: string;
    headingHighlight: string;
    headingSuffix?: string;
    highlights: {
      value: string;
      label: string;
    }[];
    features: {
      icon: "award" | "landmark" | "plane" | "sparkles" | "users";
      title: string;
      description: string;
    }[];
    image: string;
    imageAlt: string;
  };
  doctoralJourney?: {
    headingPrefix?: string;
    headingHighlight: string;
    headingSuffix?: string;
    steps: {
      stepNumber: string;
      title: string;
      points: string[];
    }[];
  };
  careerOutcomesSection?: {
    headingHighlight: string;
    headingSuffix: string;
    description: string;
    subheading: string;
    items: {
      role: string;
      salary: string;
    }[];
  };
  careerOpportunitiesSection?: {
    headingPrefix?: string;
    headingHighlight: string;
    headingSuffix?: string;
    items: {
      icon?: "briefcase" | "graduation-cap" | "compass" | "rocket" | "users" | "award";
      title: string;
      description: string;
    }[];
  };
  curriculum?: {
    termLabel: string;
    subtitle?: string;
    courses: {
      code?: string;
      title: string;
      credits?: number;
      description?: string;
    }[];
  }[];
  scholarshipBadgeText?: string;
  scholarshipNote?: string;
  specializations?: string[];
  totalFee?: number;
  immersionFee?: number | string | null;
  scholarshipFee?: number | null;
  tracks?: DoctorateTrack[];
  unlabeledFee?: number; // London School: unconfirmed, never display
  accreditation: string[];
  logoUrl?: string | null | undefined;
  coverImageUrl?: string | null | undefined;
  /** Optional full programme title for the course page. */
  courseFullName?: string;
  /** Optional rich "Why choose" cards for the course page. */
  highlightCards?: { icon?: string; title: string; text: string }[];
}

export const DOCTORATE_PROGRAMS: DoctorateProgram[] = [
  {
    slug: "golden-gate-university",
    university: "Golden Gate University",
    country: "US",
    programName: "Online DBA",
    mode: "Online with Immersion",
    duration: "27 Months",
    registrationFee: 44999,
    specializations: ["Business Analytics", "Finance", "Leadership & Strategy", "Marketing"],
    tracks: [
      {
        name: "Business Analytics / Finance / Leadership & Strategy / Marketing",
        totalFee: 1065000,
        immersionFee: 1215000,
        scholarshipFeeWithoutImmersion: 800000,
        scholarshipFeeWithImmersion: 900000,
      },
      {
        name: "Emerging Technologies with Concentration in Generative and Agentic AI",
        totalFee: 1400000,
        immersionFee: 1800000,
        scholarshipFeeWithoutImmersion: 1100000,
        scholarshipFeeWithImmersion: null,
      },
    ],
    accreditation: ["WASC", "WSCUC", "WES", "AACSB", "AIU"],
    courseFullName: "Online Doctor of Business Administration (DBA)",
    overviewText:
      "The Online Doctor of Business Administration (DBA) at Golden Gate University is a professionally oriented doctoral programme designed for experienced leaders and executives. It combines rigorous research with real-world business application, delivered online with an immersion experience.",
    highlights: [
      {
        icon: "laptop",
        title: "Online with Immersion",
        text: "Learn flexibly with a real-world campus experience.",
      },
      {
        icon: "target",
        title: "Research-Driven",
        text: "Solve real business challenges with applied research.",
      },
      {
        icon: "calendar",
        title: "27 Months",
        text: "Complete your DBA in just over two years.",
      },
      {
        icon: "globe",
        title: "Globally Recognised",
        text: "Earn a US doctorate from a WASC-accredited university.",
      },
    ],
    targetAudienceTitle: "Who should pursue doctoral studies?",
    targetAudience: [
      {
        title: "For Unstoppable Leaders",
        description:
          "Experienced leaders seeking advanced expertise and greater business impact.",
        image: "/images/courses/audience-leaders.webp",
        alt: "Senior business leader working with executives in a boardroom meeting",
      },
      {
        title: "For Managerial Mentors",
        description:
          "Experienced professionals interested in sharing their knowledge and guiding future leaders.",
        image: "/images/courses/audience-mentors.webp",
        alt: "Experienced mentor guiding a professional team around laptops",
      },
      {
        title: "For Independent Veterans",
        description:
          "Experienced professionals exploring consulting, entrepreneurship and advisory careers.",
        image: "/images/courses/audience-veterans.webp",
        alt: "Mature independent business consultant in a corporate office",
      },
    ],
    degreeHighlight: {
      headingPrefix: "Earn a Prestigious ",
      headingHighlight: "DBA Degree",
      headingSuffix: " from GGU",
      benefits: [
        {
          icon: "certificate",
          title: "Same Doctorate as On Campus",
          description:
            "Receive the same world-class education and global recognition as on-campus doctorates without the need to relocate.",
        },
        {
          icon: "shield",
          title: "Nationally Accredited US Degree",
          description:
            "Since 1959, GGU has been accredited by the prestigious WASC's Senior College and University Commission, recognized by the US Department of Education.",
        },
        {
          icon: "clock",
          title: "Shorter Time to Completion",
          description:
            "An innovative curriculum design, inspired by global standards, that helps you earn your Doctorate faster.",
        },
      ],
      certificateImage: "/certificates/GGU_certificate.webp",
      certificateAlt: "Sample Golden Gate University degree certificate",
      certificateCaption: "Sample degree certificate",
    },
  },
  {
    slug: "rushford-business-school",
    university: "Rushford Business School",
    country: null,
    programName: "Online DBA",
    mode: "Online with Immersion",
    duration: "3 Years",
    registrationFee: 25000,
    specializations: [
      "General Management",
      "Data Science",
      "Marketing",
      "Finance",
      "Supply Chain Management",
      "Big Data",
      "International Business",
      "HRM",
      "HCM",
      "Sustainability & Environmental Management",
    ],
    totalFee: 450000,
    immersionFee: 650000,
    scholarshipFee: 350000,
    accreditation: ["EduQua", "IACBE", "AACSB", "ACBSP", "BGA / PRME"],
    programIntro: {
      headingHighlight: "Doctor of Business Administration (DBA)",
      headingSuffix: " from Rushford Business School",
      description:
        "Designed for professionals looking to elevate. It’s a Doctorate that focuses on building strong business fundamentals and leadership skills giving you a solid foundation before you begin your dissertation journey.",
    },
    degreeHighlight: {
      headingPrefix: "Earn a DBA from ",
      headingHighlight: "Rushford Business School",
      splitLayout: "55-45",
      benefits: [
        {
          icon: "award",
          title: "Designed for Senior Professionals & Executives",
          description:
            "Ideal for managers, founders, and consultants looking to formalise their expertise with a doctoral credential.",
        },
        {
          icon: "certificate",
          title: "DBA from a Recognised B-school",
          description:
            "Rushford is EduQua certified and holds memberships in renowned global bodies like BAC, AACSB, and IACBE.",
        },
        {
          icon: "star",
          title: "Certification from NSDC",
          description:
            "Upon completion of this Doctorate program, students shall be awarded an additional Certification from NSDC, recognised by the Indian Ministry of Skill Development.",
        },
      ],
      certificateImage: "/certificates/Rushford.webp",
      certificateAlt: "Sample Rushford Business School DBA degree certificate",
      certificateCaption: "Sample degree certificate",
    },
    postDoctorateOutcomes: {
      headingPrefix: "What Happens After You Earn Your ",
      headingHighlight: "Doctorate",
      headingSuffix: "?",
      items: [
        { icon: "book", text: "Release your Doctoral dissertation as a book" },
        { icon: "cap", text: "Teach in UGC recognised colleges in your free time" },
        { icon: "laptop", text: "Prototype and pilot your ideas with no-code platforms" },
        { icon: "shield", text: "Protect your ideas with solid IPs in 155 countries" },
        { icon: "handshake", text: "Pitch your ideas to real VCs with chequebooks" },
        { icon: "award", text: "PwC Certification – Optional add-on offering" },
      ],
    },
  },
  {
    slug: "edgewood-university",
    university: "Edgewood University",
    country: "US",
    programName: "Online DBA",
    mode: "Online",
    duration: "2 Years",
    registrationFee: 35000,
    specializations: ["Leadership", "Finance"],
    totalFee: 950000,
    immersionFee: null,
    scholarshipFee: 700000,
    accreditation: ["Institutional Accreditation from the HLC", "ACBSP", "WES"],
    programIntro: {
      headingHighlight: "Doctor of Business Administration",
      headingSuffix: " from Edgewood University",
      description:
        "Designed for leaders with a clear business or industry problem in sight, this accelerated Doctorate program lets you dive straight into solutioning by developing a business plan as part of your thesis",
    },
    doctoralJourney: {
      headingPrefix: "Your Journey Through the ",
      headingHighlight: "Edgewood",
      headingSuffix: " Doctorate of Business Administration",
      steps: [
        {
          stepNumber: "01",
          title: "Develop Core Research Skills",
          points: [
            "Gain expertise in advanced research methodologies.",
            "Understand how to drive impactful business insights.",
          ],
        },
        {
          stepNumber: "02",
          title: "Master Advanced Business-Focused Courses",
          points: [
            "Learn advanced business and management skills.",
            "Apply management concepts to real-world business problems.",
          ],
        },
        {
          stepNumber: "03",
          title: "Sharpen Your Expertise Through Specialisations",
          points: [
            "Grasp essential and in-depth insights through specialisation courses.",
            "Choose from 2 industry-relevant specialisations.",
          ],
        },
        {
          stepNumber: "04",
          title: "Conduct Applied Doctoral Research",
          points: [
            "Showcase your expertise by conducting industry-relevant academic research.",
            "Defend your Applied Doctoral Research in the presence of an expert committee.",
          ],
        },
      ],
    },
    degreeHighlight: {
      headingPrefix: "Earn a Prestigious ",
      headingHighlight: "DBA Degree",
      splitLayout: "50-50",
      variant: "clean-white",
      highlightTone: "blue",
      iconShape: "circle",
      benefits: [
        {
          icon: "certificate",
          title: "Same Doctorate As On Campus",
          description:
            "Receive the same world-class education and global recognition as on-campus doctorates without the need to relocate.",
        },
        {
          icon: "shield",
          title: "Nationally Accredited US Degree",
          description:
            "Edgewood has been accredited by the prestigious Higher Learning Commission, recognized by the US Department of Education.",
        },
        {
          icon: "award",
          title: "NSDC Certified & Recognised in India",
          description:
            "Upon completion of this Doctorate program you shall be awarded with an additional Certification from NSDC, recognised by the Indian Ministry of Skill Development.",
        },
      ],
      certificateImage: "/certificates/DBA_Edgewood University.webp",
      certificateAlt: "Sample Edgewood University Doctorate of Business Administration certificate",
    },
    careerOutcomesSection: {
      headingHighlight: "What are the Career Outcomes",
      headingSuffix: " of Doctorate of Business Administration?",
      description:
        "A Doctorate of Business Administration (DBA) provides you with advanced leadership, research, and analytical skills, preparing you for impactful roles in academia, consulting, and executive management. This degree opens doors to high-paying and influential positions across industries and geographies.",
      subheading:
        "Top Career Opportunities and Salary in India After Completing the Edgewood University DBA",
      items: [
        { role: "Chief Executive Officer (CEO)", salary: "INR 29 lakhs per annum" },
        { role: "Management Consultant", salary: "INR 22 lakhs per annum" },
        { role: "Business Research Analyst", salary: "INR 9 lakhs per annum" },
        { role: "Strategic Business Advisor", salary: "INR 25 lakhs per annum" },
      ],
    },
  },
  {
    slug: "esgci",
    university: "ESGCI",
    country: "France",
    programName: "Online DBA",
    mode: "Online with Immersion",
    duration: "3 Years",
    registrationFee: 35000,
    specializations: ["Leadership & AI Strategy"],
    totalFee: 715000,
    immersionFee: 900000,
    scholarshipFee: 685000,
    accreditation: ["French Ministry of Higher Education", "ACBSP", "IACBE"],
    programIntro: {
      headingHighlight: "Doctorate of Business Administration",
      headingSuffix: " from ESGCI, Paris",
      description:
        "Take your leadership ambitions further with fresh strategic perspectives, advanced business insights and the confidence to shape organisational change. Pursue doctoral studies while continuing your career, with the opportunity to experience a five-day academic immersion in Paris.",
      preserveOverview: true,
      expandableDescription: true,
      highlightTone: "blue",
    },
    degreeHighlight: {
      headingPrefix: "Earn a Prestigious ",
      headingHighlight: "DBA Degree",
      headingSuffix: " from ESGCI, Paris",
      splitLayout: "50-50",
      variant: "clean-white",
      highlightTone: "blue",
      iconShape: "circle",
      benefits: [
        {
          icon: "award",
          title: "Same Doctorate as On-Campus",
          description:
            "Receive the same world-class education and global recognition as on-campus doctorates without the need to relocate.",
        },
        {
          icon: "certificate",
          title: "Degree from a Nationally Accredited European School",
          description:
            "ESGCI holds QUALIOPI certification and awards RNCP qualifications, levels 6 (Bac+3) and 7 (Bac+5), recognized by the French State.",
        },
        {
          icon: "clock",
          title: "Shorter Time to Completion",
          description:
            "An innovative curriculum design, inspired by global standards that helps you earn your Doctorate faster.",
        },
      ],
      certificateImage: "/certificates/ESGCI.webp",
      certificateAlt: "Sample ESGCI Paris Doctorate of Business Administration certificate",
    },
    postDoctorateOutcomes: {
      headingPrefix: "What Happens After You Earn Your ",
      headingHighlight: "Doctorate",
      headingSuffix: "?",
      highlightTone: "blue",
      items: [
        { icon: "handshake", text: "Pitch your ideas to real VCs with chequebooks" },
        { icon: "book", text: "Release your Doctoral dissertation as a book" },
        { icon: "cap", text: "Teach in UGC recognised colleges in your free time" },
        { icon: "laptop", text: "Prototype and pilot your ideas with no-code platforms" },
        { icon: "shield", text: "Protect your ideas with solid IPs in 155 countries" },
        { icon: "award", text: "PwC Certification – Optional add-on offering" },
      ],
    },
  },
  {
    slug: "paris-school-of-business",
    university: "Paris School of Business",
    note: "Certification from IIM Lucknow",
    country: "France",
    programName: "Online DBA",
    mode: "Online with Immersion",
    duration: "36 Months",
    registrationFee: null,
    specializations: ["Management, Leadership & Technology"],
    totalFee: 1700000,
    immersionFee: "+50000",
    scholarshipFee: null,
    accreditation: ["AACSB", "AMBA", "EQUIS", "EFMD"],
    programIntro: {
      headingHighlight: "Global Doctorate of Business Administration",
      headingSuffix:
        "from Paris School of Business with Certification from IIM Lucknow",
      description:
        "A doctorate from Triple Crown accredited Paris School of Business, built on 9 months of research foundations with IIM Lucknow. Complete your 36-month doctoral journey alongside your career.",
      highlightTone: "blue",
    },
    aboutProgram: {
      headingPrefix: "About the ",
      headingHighlight: "Global DBA from PSB",
      headingSuffix: " with Certification from IIM Lucknow",
      highlights: [
        { value: "36 Months", label: "Total duration" },
        { value: "126 Hours", label: "IIM Lucknow faculty-led learning" },
        { value: "4 Milestones", label: "To your defended thesis" },
      ],
      features: [
        {
          icon: "award",
          title: "Dual Credentials",
          description:
            "A Global DBA from PSB and a Professional Certificate in Business Research & AI from IIM Lucknow.",
        },
        {
          icon: "landmark",
          title: "IIM Lucknow Campus Immersion",
          description:
            "3 days on campus to present your research direction to IIML faculty. Included in the fee.",
        },
        {
          icon: "plane",
          title: "Optional Paris Immersion",
          description:
            "Present your research at PSB, meet your supervisor and join PSB's annual DBA Workshop. At an additional cost.",
        },
        {
          icon: "sparkles",
          title: "AI Built Into Research",
          description:
            "A dedicated module on AI for literature synthesis, data analysis and responsible use.",
        },
        {
          icon: "users",
          title: "Dual Alumni Status",
          description:
            "PSB Alumni (included in the base fee) + IIM Lucknow Executive Alumni (at additional fee of ₹11,800).",
        },
      ],
      image: "/images/universities/psb-campus.webp",
      imageAlt: "Paris School of Business campus",
    },
    doctoralJourney: {
      headingPrefix: "Your ",
      headingHighlight: "Learning Journey and Key Deliverables",
      headingSuffix: " at Each Stage",
      steps: [
        {
          stepNumber: "01",
          title: "Research Foundations",
          points: [
            "Concept paper",
            "Literature gap brief",
            "Methodology note to anchor your dissertation.",
          ],
        },
        {
          stepNumber: "02",
          title: "Topic Confirmation & Positioning",
          points: [
            "Approved topic with research intent, theoretical grounding and methodology confirmed.",
          ],
        },
        {
          stepNumber: "03",
          title: "Research Proposal Development",
          points: [
            "PSB-validated proposal covering research problem, literature, methodology and contributions.",
          ],
        },
        {
          stepNumber: "04",
          title: "Data Collection & Advanced Analysis",
          points: [
            "Validated empirical findings and interpretations forming the evidential base for the thesis.",
          ],
        },
        {
          stepNumber: "05",
          title: "Dissertation, Submission & Viva Voce",
          points: [
            "Original dissertation defended at PSB, leading to the award of the DBA.",
          ],
        },
      ],
    },
  },
  {
    slug: "london-school-of-management-and-technology",
    university: "London School of Management and Technology",
    country: "UK",
    programName: "Online DBA",
    mode: "Online",
    duration: "36 Months",
    registrationFee: 25000,
    specializations: ["Specialisation can be chosen on your own"],
    totalFee: 600000,
    unlabeledFee: 300000,
    accreditation: ["ACBSP", "QAHE", "MFHEA"],
    courseFullName: "Online Doctorate in Business Administration (DBA)",
    programIntro: {
      headingPrefix: "Become a Global Business Leader with our ",
      headingHighlight: "Online DBA",
      headingSuffix: " programme",
      description:
        "The Doctorate in Business Administration at London School of Management & Technology is a three-year doctoral programme designed for experienced professionals, senior executives and business leaders. Focus on strategic management, organisational leadership, advanced business research and real-world organisational challenges.",
      stats: ["3 Years", "100% Online", "8 Modules", "7 Taught Modules + Dissertation"],
      highlightTone: "blue",
    },
    highlights: [
      {
        icon: "laptop",
        title: "Flexible Online Learning",
        text: "Complete doctoral coursework and research 100% online while maintaining full-time executive commitments.",
      },
      {
        icon: "target",
        title: "Applied Business Research",
        text: "Address complex, real-world organisational problems using rigorous research design and empirical inquiry.",
      },
      {
        icon: "globe",
        title: "Global Business Perspective",
        text: "Strengthen leadership capabilities across globalisation, corporate governance, and international strategy.",
      },
      {
        icon: "graduation-cap",
        title: "Experienced Academic Guidance",
        text: "Receive dedicated academic supervision and structured research feedback from proposal through thesis completion.",
      },
      {
        icon: "trending-up",
        title: "Strategic Leadership Development",
        text: "Advance senior decision-making across strategic financial management, marketing, and enterprise innovation.",
      },
      {
        icon: "users",
        title: "International Professional Network",
        text: "Connect with seasoned business leaders, founders, consultants, and scholars across global industries.",
      },
    ],
    targetAudienceTitle: "Who Should Pursue This DBA?",
    targetAudience: [
      {
        icon: "briefcase",
        title: "Senior Executives and Managers",
        description:
          "Directors and department heads seeking doctoral credentials and strategic leadership mastery.",
      },
      {
        icon: "compass",
        title: "Aspiring Consultants",
        description:
          "Professionals aiming to advise organisations using evidence-based research and strategic frameworks.",
      },
      {
        icon: "rocket",
        title: "Entrepreneurs and Business Owners",
        description:
          "Founders scaling ventures with deeper expertise in financial management, innovation, and growth.",
      },
      {
        icon: "graduation-cap",
        title: "Academics and Researchers",
        description:
          "Educators and scholars pursuing applied business research alongside executive teaching pathways.",
      },
      {
        icon: "trending-up",
        title: "Mid-Career Professionals",
        description:
          "Experienced practitioners ready to transition into senior leadership and board-level roles.",
      },
      {
        icon: "sparkles",
        title: "Corporate Innovators",
        description:
          "Change leaders driving strategic transformation, entrepreneurship, and governance inside enterprises.",
      },
    ],
    doctoralJourney: {
      headingPrefix: "Curriculum & ",
      headingHighlight: "Doctoral Learning Journey",
      headingSuffix: "",
      steps: [
        {
          stepNumber: "01",
          title: "Year 1 — Taught Modules & Research Foundation",
          points: [
            "M720: Strategic Financial Management",
            "M734: Entrepreneurship and Innovation",
            "M735: Strategic Marketing",
            "M736: Globalisation and Corporate Governance",
            "M703: Developing Strategic Management and Leadership Potential",
            "M804: Developing Research Capability",
          ],
        },
        {
          stepNumber: "02",
          title: "Years 2–3 — Advanced Research & Dissertation",
          points: [
            "M805: Advanced Research Design and Methodologies",
            "M806: Research and Dissertation",
          ],
        },
      ],
    },
    curriculum: [
      {
        termLabel: "Year 1 — Strategic & Research Foundations",
        subtitle: "6 Taught Modules",
        courses: [
          { code: "M720", title: "Strategic Financial Management" },
          { code: "M734", title: "Entrepreneurship and Innovation" },
          { code: "M735", title: "Strategic Marketing" },
          { code: "M736", title: "Globalisation and Corporate Governance" },
          {
            code: "M703",
            title: "Developing Strategic Management and Leadership Potential",
          },
          { code: "M804", title: "Developing Research Capability" },
        ],
      },
      {
        termLabel: "Years 2–3 — Research Design & Dissertation",
        subtitle: "Advanced Research + Thesis",
        courses: [
          { code: "M805", title: "Advanced Research Design and Methodologies" },
          { code: "M806", title: "Research and Dissertation" },
        ],
      },
    ],
    careerOpportunitiesSection: {
      headingPrefix: "Explore ",
      headingHighlight: "Career Outcomes",
      headingSuffix: " After Your DBA",
      items: [
        {
          icon: "briefcase",
          title: "Executive Leadership",
          description:
            "Lead enterprise strategy, P&L operations, and senior management across global organisations.",
        },
        {
          icon: "graduation-cap",
          title: "Academic and Research Positions",
          description:
            "Contribute to university teaching, executive education, and applied management scholarship.",
        },
        {
          icon: "compass",
          title: "Business Consulting",
          description:
            "Advise leadership teams on strategic transformation, governance, finance, and market growth.",
        },
        {
          icon: "rocket",
          title: "Entrepreneurship",
          description:
            "Launch and scale innovation-led businesses grounded in structured commercial research.",
        },
        {
          icon: "users",
          title: "Corporate Training and Development",
          description:
            "Design executive leadership academies and capability-building programmes for enterprises.",
        },
        {
          icon: "award",
          title: "Board and Advisory Roles",
          description:
            "Serve as a non-executive director or strategic advisor on governance and long-term strategy.",
        },
      ],
    },
    degreeHighlight: {
      headingPrefix: "Earn a Prestigious ",
      headingHighlight: "DBA Degree",
      headingSuffix: " from LSMT",
      splitLayout: "55-45",
      variant: "clean-white",
      highlightTone: "blue",
      iconShape: "circle",
      benefits: [
        {
          icon: "certificate",
          title: "Global Applied Business Doctorate",
          description:
            "Develop doctoral-level strategic leadership and applied research mastery tailored to real-world organisational impact.",
        },
        {
          icon: "shield",
          title: "Structured 8-Module Doctoral Pathway",
          description:
            "Progress through 7 core taught modules and an original doctoral dissertation under experienced academic supervision.",
        },
        {
          icon: "clock",
          title: "100% Online Three-Year Flexibility",
          description:
            "Earn your Doctorate online over 3 years without interrupting senior executive or entrepreneurial commitments.",
        },
      ],
      certificateImage: "/certificates/london_school_certificate.webp",
      certificateAlt:
        "Sample London School of Management and Technology Doctorate in Business Administration certificate",
      certificateCaption: "Sample degree certificate",
    },
    scholarshipBadgeText: "Up to 50% Scholarship*",
    scholarshipNote:
      "Scholarships covering up to 50% of total tuition fees are available for eligible candidates, subject to scholarship application review (not guaranteed).",
  },
];
