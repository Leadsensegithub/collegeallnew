export type AccreditationVerificationStatus =
  | "Accredited"
  | "Certified"
  | "State Recognized"
  | "Institutional Member"
  | "Credential Service"
  | "Framework Alignment"
  | "Verified Listing";

export interface AccreditationLogoAsset {
  readonly src: string;
  readonly alt: string;
}

export interface AccreditationMetadata {
  readonly id: string;
  readonly name: string;
  readonly shortWordmark: string;
  readonly fullTitle: string;
  readonly officialLogo?: string | undefined;
  readonly officialLogos?: readonly AccreditationLogoAsset[] | undefined;
  readonly officialWebsite?: string | undefined;
  readonly verificationStatus: AccreditationVerificationStatus;
  readonly relationshipDescription: string;
}

interface BodyCatalogEntry {
  readonly id: string;
  readonly shortWordmark: string;
  readonly fullTitle: string;
  readonly officialLogo?: string | undefined;
  readonly officialLogos?: readonly AccreditationLogoAsset[] | undefined;
  readonly officialWebsite?: string | undefined;
  readonly defaultStatus: AccreditationVerificationStatus;
  readonly defaultDescription: string;
}

const ACCREDITATION_BODIES: Record<string, BodyCatalogEntry> = {
  aacsb: {
    id: "aacsb",
    shortWordmark: "AACSB",
    fullTitle: "AACSB International",
    officialLogo: "/images/accreditation/aacsb.svg",
    officialWebsite: "https://www.aacsb.edu/",
    defaultStatus: "Accredited",
    defaultDescription: "International business education quality standard.",
  },
  amba: {
    id: "amba",
    shortWordmark: "AMBA",
    fullTitle: "Association of MBAs",
    officialWebsite: "https://www.amba-bga.com/",
    defaultStatus: "Accredited",
    defaultDescription: "Verified postgraduate management programme accreditation.",
  },
  equis: {
    id: "equis",
    shortWordmark: "EQUIS",
    fullTitle: "EFMD Quality Improvement System",
    officialWebsite: "https://www.efmdglobal.org/",
    defaultStatus: "Accredited",
    defaultDescription: "Verified EFMD international business school accreditation.",
  },
  efmd: {
    id: "efmd",
    shortWordmark: "EFMD",
    fullTitle: "EFMD Global",
    officialWebsite: "https://www.efmdglobal.org/",
    defaultStatus: "Institutional Member",
    defaultDescription: "European Foundation for Management Development network.",
  },
  eduqua: {
    id: "eduqua",
    shortWordmark: "EduQua",
    fullTitle: "Swiss Quality Label for Further Education",
    officialLogo: "/images/accreditation/eduqua.svg",
    officialWebsite: "https://www.alice.ch/en/services/eduqua/",
    defaultStatus: "Certified",
    defaultDescription:
      "Certified under Switzerland's adult and continuing education quality standard.",
  },
  iacbe: {
    id: "iacbe",
    shortWordmark: "IACBE",
    fullTitle: "International Accreditation Council for Business Education",
    officialLogo: "/images/accreditation/iacbe.svg",
    officialWebsite: "https://iacbe.org/",
    defaultStatus: "Institutional Member",
    defaultDescription: "Business education council affiliation listed by the institution.",
  },
  acbsp: {
    id: "acbsp",
    shortWordmark: "ACBSP",
    fullTitle: "Accreditation Council for Business Schools and Programs",
    officialLogo: "/images/accreditation/acbsp.png",
    officialWebsite: "https://acbsp.org/",
    defaultStatus: "Accredited",
    defaultDescription: "Global business programme accreditation body.",
  },
  qahe: {
    id: "qahe",
    shortWordmark: "QAHE",
    fullTitle: "International Association for Quality Assurance in Higher Education",
    defaultStatus: "Verified Listing",
    defaultDescription: "Independent higher education quality assurance listing.",
  },
  mfhea: {
    id: "mfhea",
    shortWordmark: "MFHEA",
    fullTitle: "Malta Further and Higher Education Authority",
    officialWebsite: "https://mfhea.mt/",
    defaultStatus: "Framework Alignment",
    defaultDescription: "Maltese further and higher education qualifications authority.",
  },
  "bga / prme": {
    id: "bga-prme",
    shortWordmark: "BGA · PRME",
    fullTitle: "Business Graduates Association & UN PRME",
    officialLogo: "/images/accreditation/bga.svg",
    officialLogos: [
      {
        src: "/images/accreditation/bga.svg",
        alt: "Business Graduates Association (BGA) logo",
      },
      {
        src: "/images/accreditation/prme.svg",
        alt: "UN Principles for Responsible Management Education (PRME) logo",
      },
    ],
    officialWebsite: "https://www.unprme.org/",
    defaultStatus: "Institutional Member",
    defaultDescription:
      "Member of BGA and signatory to UN Principles for Responsible Management Education.",
  },
  "institutional accreditation from the hlc": {
    id: "hlc",
    shortWordmark: "HLC",
    fullTitle: "Higher Learning Commission",
    officialWebsite: "https://www.hlcommission.org/",
    defaultStatus: "Accredited",
    defaultDescription:
      "Verified institutional accreditation recognized across U.S. higher education.",
  },
  wasc: {
    id: "wasc",
    shortWordmark: "WASC",
    fullTitle: "Western Association of Schools and Colleges",
    officialLogo: "/images/accreditation/wasc-wscuc.png",
    officialWebsite: "https://www.wscuc.org/",
    defaultStatus: "Accredited",
    defaultDescription: "U.S. regional accrediting commission.",
  },
  wscuc: {
    id: "wscuc",
    shortWordmark: "WSCUC",
    fullTitle: "WASC Senior College and University Commission",
    officialLogo: "/images/accreditation/wasc-wscuc.png",
    officialWebsite: "https://www.wscuc.org/",
    defaultStatus: "Accredited",
    defaultDescription: "Verified U.S. senior college and university institutional accreditation.",
  },
  wes: {
    id: "wes",
    shortWordmark: "WES",
    fullTitle: "World Education Services",
    officialLogo: "/images/accreditation/wes.svg",
    officialWebsite: "https://www.wes.org/",
    defaultStatus: "Credential Service",
    defaultDescription:
      "International academic credential evaluation agency (not an accrediting body).",
  },
  aiu: {
    id: "aiu",
    shortWordmark: "AIU",
    fullTitle: "Association of Indian Universities",
    officialLogo: "/images/accreditation/aiu.svg",
    officialWebsite: "https://www.aiu.ac.in/",
    defaultStatus: "Framework Alignment",
    defaultDescription: "Foreign degree equivalence framework referenced for Indian recognition.",
  },
  "french ministry of higher education": {
    id: "french-ministry",
    shortWordmark: "French Ministry",
    fullTitle: "French Ministry of Higher Education",
    officialWebsite: "https://www.enseignementsup-recherche.gouv.fr/",
    defaultStatus: "State Recognized",
    defaultDescription:
      "State-recognized French private higher education & RNCP qualification framework.",
  },
  mqf: {
    id: "mqf",
    shortWordmark: "MQF",
    fullTitle: "Malta Qualifications Framework",
    officialWebsite: "https://mfhea.mt/",
    defaultStatus: "Framework Alignment",
    defaultDescription:
      "Referenced via partner degree-awarding pathway aligned to the Maltese EQF/MQF.",
  },
  ehea: {
    id: "ehea",
    shortWordmark: "EHEA",
    fullTitle: "European Higher Education Area",
    officialWebsite: "https://www.ehea.info/",
    defaultStatus: "Framework Alignment",
    defaultDescription: "Intergovernmental European higher education comparability area.",
  },
  "bologna process": {
    id: "bologna-process",
    shortWordmark: "Bologna Process",
    fullTitle: "Bologna Process (ECTS Comparability)",
    officialWebsite: "https://www.ehea.info/",
    defaultStatus: "Framework Alignment",
    defaultDescription: "European credit-transfer and degree-cycle comparability framework.",
  },
  ugc: {
    id: "ugc",
    shortWordmark: "UGC",
    fullTitle: "University Grants Commission",
    officialLogo: "/images/recognitions/ugc.png",
    officialWebsite: "https://www.ugc.gov.in/",
    defaultStatus: "Accredited",
    defaultDescription: "Statutory Indian higher education regulator.",
  },
  naac: {
    id: "naac",
    shortWordmark: "NAAC",
    fullTitle: "National Assessment and Accreditation Council",
    officialLogo: "/images/recognitions/naac.png",
    officialWebsite: "https://www.naac.gov.in/",
    defaultStatus: "Accredited",
    defaultDescription: "Indian higher education quality assessment council.",
  },
  aicte: {
    id: "aicte",
    shortWordmark: "AICTE",
    fullTitle: "All India Council for Technical Education",
    officialLogo: "/images/recognitions/aicte.png",
    officialWebsite: "https://www.aicte-india.org/",
    defaultStatus: "Accredited",
    defaultDescription: "Statutory council for technical and management education in India.",
  },
  nba: {
    id: "nba",
    shortWordmark: "NBA",
    fullTitle: "National Board of Accreditation",
    officialLogo: "/images/recognitions/nba.svg",
    officialWebsite: "https://www.nbaind.org/",
    defaultStatus: "Accredited",
    defaultDescription: "Programme accreditation body in India.",
  },
  "enic-naric": {
    id: "enic-naric",
    shortWordmark: "ENIC-NARIC",
    fullTitle: "ENIC-NARIC Recognition Network",
    officialWebsite: "https://www.enic-naric.net/",
    defaultStatus: "Credential Service",
    defaultDescription:
      "Academic qualification recognition information network (not an accrediting body).",
  },
};

const UNIVERSITY_ACCREDITATION_OVERRIDES: Record<
  string,
  Record<
    string,
    Partial<Pick<AccreditationMetadata, "verificationStatus" | "relationshipDescription">>
  >
> = {
  "paris-school-of-business": {
    aacsb: {
      verificationStatus: "Accredited",
      relationshipDescription: "Verified AACSB programmatic business accreditation (Triple Crown).",
    },
    amba: {
      verificationStatus: "Accredited",
      relationshipDescription:
        "Verified AMBA accreditation for postgraduate management programmes.",
    },
    equis: {
      verificationStatus: "Accredited",
      relationshipDescription: "Verified EFMD EQUIS institutional business school accreditation.",
    },
    efmd: {
      verificationStatus: "Institutional Member",
      relationshipDescription: "EFMD Global member institution and EQUIS accredited school.",
    },
  },
  "rushford-business-school": {
    eduqua: {
      verificationStatus: "Certified",
      relationshipDescription:
        "Certified under Switzerland's EduQua quality standard for adult education.",
    },
    aacsb: {
      verificationStatus: "Institutional Member",
      relationshipDescription:
        "AACSB Business Education Alliance member (membership, not AACSB-accredited).",
    },
    acbsp: {
      verificationStatus: "Institutional Member",
      relationshipDescription:
        "ACBSP educational member (institutional membership, not ACBSP-accredited).",
    },
    iacbe: {
      verificationStatus: "Institutional Member",
      relationshipDescription:
        "IACBE educational member (institutional membership, not IACBE-accredited).",
    },
    "bga / prme": {
      verificationStatus: "Institutional Member",
      relationshipDescription: "BGA Bronze/Institutional member and UN PRME signatory.",
    },
  },
  "golden-gate-university": {
    wasc: {
      verificationStatus: "Accredited",
      relationshipDescription: "Verified U.S. institutional accreditation via WASC/WSCUC.",
    },
    wscuc: {
      verificationStatus: "Accredited",
      relationshipDescription: "Verified WSCUC institutional accreditation covering degree awards.",
    },
    aacsb: {
      verificationStatus: "Institutional Member",
      relationshipDescription: "AACSB Business Education Alliance member (not AACSB-accredited).",
    },
    wes: {
      verificationStatus: "Credential Service",
      relationshipDescription: "Evaluated as regionally accredited U.S. institution by WES.",
    },
    aiu: {
      verificationStatus: "Framework Alignment",
      relationshipDescription: "Eligible for AIU foreign degree equivalence evaluation pathways.",
    },
  },
  "edgewood-university": {
    "institutional accreditation from the hlc": {
      verificationStatus: "Accredited",
      relationshipDescription: "Verified HLC institutional accreditation covering degree awards.",
    },
    acbsp: {
      verificationStatus: "Accredited",
      relationshipDescription:
        "ACBSP programmatic business accreditation held within business school portfolio.",
    },
    wes: {
      verificationStatus: "Credential Service",
      relationshipDescription:
        "U.S. HLC-accredited degrees eligible for WES credential evaluation.",
    },
  },
  esgci: {
    "french ministry of higher education": {
      verificationStatus: "State Recognized",
      relationshipDescription:
        "State-recognized French business school with RNCP Level 7 & Qualiopi status.",
    },
    acbsp: {
      verificationStatus: "Accredited",
      relationshipDescription: "Verified ACBSP programmatic accreditation for business programmes.",
    },
    iacbe: {
      verificationStatus: "Institutional Member",
      relationshipDescription:
        "IACBE educational member (membership, not full programmatic accreditation).",
    },
  },
  "london-school-of-management-and-technology": {
    acbsp: {
      verificationStatus: "Verified Listing",
      relationshipDescription:
        "Referenced on the LSMT Online DBA programme page; verify current accreditation scope directly with ACBSP.",
    },
    qahe: {
      verificationStatus: "Verified Listing",
      relationshipDescription:
        "Independent quality assurance listing referenced by LSMT.",
    },
    mfhea: {
      verificationStatus: "Framework Alignment",
      relationshipDescription:
        "Maltese further and higher education qualifications authority referenced via partner award pathway.",
    },
    mqf: {
      verificationStatus: "Framework Alignment",
      relationshipDescription:
        "Partner award structure referenced against the Malta Qualifications Framework (non-UK degree award).",
    },
    ehea: {
      verificationStatus: "Framework Alignment",
      relationshipDescription:
        "References European Higher Education Area alignment via partner structure.",
    },
    "bologna process": {
      verificationStatus: "Framework Alignment",
      relationshipDescription:
        "References Bologna Process credit comparability (not a UK degree-awarding body).",
    },
    "enic-naric": {
      verificationStatus: "Credential Service",
      relationshipDescription:
        "Qualification recognition information network (not an accrediting agency).",
    },
  },
};

function makeFallbackWordmark(label: string): string {
  const words = label
    .split(/\s+/)
    .map((word) => word.trim())
    .filter(Boolean);
  if (words.length <= 2 && label.length <= 14) {
    return label;
  }
  return words.slice(0, 2).join(" ");
}

/**
 * Resolves verified accreditation, certification, membership, or framework status metadata
 * for a university recognition label without inventing unofficial artwork or misrepresenting memberships.
 */
export function resolveUniversityAccreditation(
  universitySlug: string,
  label: string,
): AccreditationMetadata {
  const normalized = label.trim().toLowerCase();
  const base = ACCREDITATION_BODIES[normalized];
  const override = UNIVERSITY_ACCREDITATION_OVERRIDES[universitySlug]?.[normalized];

  if (!base) {
    return {
      id: normalized.replace(/[^a-z0-9]+/g, "-"),
      name: label,
      shortWordmark: makeFallbackWordmark(label),
      fullTitle: label,
      verificationStatus: override?.verificationStatus ?? "Verified Listing",
      relationshipDescription:
        override?.relationshipDescription ??
        "Listed institutional recognition or quality credential.",
    };
  }

  return {
    id: base.id,
    name: label,
    shortWordmark: base.shortWordmark,
    fullTitle: base.fullTitle,
    ...(base.officialLogo ? { officialLogo: base.officialLogo } : {}),
    ...(base.officialLogos ? { officialLogos: base.officialLogos } : {}),
    ...(base.officialWebsite ? { officialWebsite: base.officialWebsite } : {}),
    verificationStatus: override?.verificationStatus ?? base.defaultStatus,
    relationshipDescription: override?.relationshipDescription ?? base.defaultDescription,
  };
}

export function isVerifiedAccreditationStatus(status: AccreditationVerificationStatus): boolean {
  return status === "Accredited" || status === "Certified" || status === "State Recognized";
}
