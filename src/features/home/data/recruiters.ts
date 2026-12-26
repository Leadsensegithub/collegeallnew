import { FOOTER_COLUMNS } from "@/config/navigation";

export type RecruiterStatIcon = "briefcase" | "people" | "collab";

export interface RecruiterStatItem {
  readonly icon: RecruiterStatIcon;
  readonly value: string;
  readonly label: string;
}

export interface RecruiterLogoItem {
  readonly name: string;
  readonly logo?: string;
  readonly href?: string;
}

export type RecruiterSectorIcon =
  | "technology"
  | "consulting"
  | "banking"
  | "healthcare"
  | "retail"
  | "manufacturing"
  | "education"
  | "logistics";

export interface RecruiterSectorItem {
  readonly icon: RecruiterSectorIcon;
  readonly label: string;
}

export interface RecruiterBandData {
  readonly id: string;
  readonly titleLineOne: string;
  readonly titleLineTwo: string;
  readonly pillValue?: string;
  readonly pillLabel?: string;
  readonly items: readonly RecruiterLogoItem[];
}

export interface RecruitersSectionData {
  readonly stats: readonly RecruiterStatItem[];
  readonly topRecruiters: readonly RecruiterLogoItem[];
  readonly leadingRecruiters: readonly RecruiterLogoItem[];
  readonly industryPartners: readonly RecruiterLogoItem[];
  readonly sectors: readonly RecruiterSectorItem[];
  readonly ctaLabel: string;
  readonly ctaHref?: string;
}

const CAREER_GUIDANCE_HREF = FOOTER_COLUMNS.flatMap((col) => col.links).find(
  (link) => link.href === "/career-guidance/",
)?.href;

export const RECRUITER_STATS: readonly RecruiterStatItem[] = [
  { icon: "briefcase", value: "500+", label: "Hiring Companies" },
  { icon: "people", value: "60+", label: "Fortune 500 & MNCs" },
  { icon: "collab", value: "Industry", label: "Collaboration" },
];

export const TOP_RECRUITERS: readonly RecruiterLogoItem[] = [
  { name: "Daimler", logo: "/recruiters/daimler.webp" },
  { name: "Swiggy", logo: "/recruiters/swiggy.png" },
  { name: "YCH Logistics", logo: "/recruiters/ych-logistics.png" },
  { name: "HDFC Bank", logo: "/recruiters/hdfc-bank.png" },
  { name: "SBI", logo: "/recruiters/sbi.png" },
  { name: "Axis Bank", logo: "/recruiters/axis-bank.jpg" },
];

export const LEADING_RECRUITERS: readonly RecruiterLogoItem[] = [
  { name: "Amazon", logo: "/recruiters/amazon.png" },
  { name: "Infosys", logo: "/recruiters/infosys.png" },
  { name: "TCS", logo: "/recruiters/tcs.jpg" },
  { name: "EY", logo: "/recruiters/ey.png" },
  { name: "KPMG", logo: "/recruiters/kpmg.jpg" },
  { name: "Wipro", logo: "/recruiters/wipro.png" },
  { name: "Cognizant", logo: "/recruiters/cognizant.png" },
  { name: "Accenture", logo: "/recruiters/accenture.png" },
  { name: "Deloitte", logo: "/recruiters/deloitte.png" },
  { name: "PwC", logo: "/recruiters/pwc.png" },
  { name: "HCLTech", logo: "/recruiters/hcltech.png" },
  { name: "Capgemini", logo: "/recruiters/capgemini.jpg" },
];

export const INDUSTRY_PARTNERS: readonly RecruiterLogoItem[] = [
  { name: "Fly Albatross", logo: "/recruiters/fly-albatross.png" },
  { name: "Ethnus", logo: "/recruiters/ethnus.png" },
  { name: "Essilor", logo: "/recruiters/essilor.png" },
  { name: "Enhelion", logo: "/recruiters/enhelion.png" },
  { name: "D-Link", logo: "/recruiters/d-link.svg" },
  { name: "Daimler", logo: "/recruiters/daimler.svg" },
  { name: "Dell EMC", logo: "/recruiters/dell-emc.svg" },
  { name: "Bosch", logo: "/recruiters/bosch.svg" },
  { name: "Aspiring Minds", logo: "/recruiters/aspiring-minds.png" },
  { name: "C-DAC", logo: "/recruiters/cdac.svg" },
  { name: "Royal Enfield", logo: "/recruiters/royal-enfield.svg" },
  { name: "Rane", logo: "/recruiters/rane.png" },
  { name: "Rambal", logo: "/recruiters/rambal.png" },
  { name: "HTC Global Services", logo: "/recruiters/htc-global.png" },
  { name: "Volkswagen", logo: "/recruiters/volkswagen.svg" },
  { name: "Alsim", logo: "/recruiters/alsim.svg" },
  {
    name: "Cambridge University Press & Assessment",
    logo: "/recruiters/cambridge-university-press.svg",
  },
  { name: "IBM", logo: "/recruiters/ibm.svg" },
  { name: "Grant Thornton", logo: "/recruiters/grant-thornton.svg" },
  { name: "Frontier Lifeline", logo: "/recruiters/frontier-lifeline.webp" },
  { name: "Smart Vision Hospital", logo: "/recruiters/smart-vision-hospital.jpg" },
];

export const RECRUITER_SECTORS: readonly RecruiterSectorItem[] = [
  { icon: "technology", label: "Technology" },
  { icon: "consulting", label: "Consulting" },
  { icon: "banking", label: "Banking & Finance" },
  { icon: "healthcare", label: "Healthcare" },
  { icon: "retail", label: "Retail" },
  { icon: "manufacturing", label: "Manufacturing" },
  { icon: "education", label: "Education" },
  { icon: "logistics", label: "Logistics" },
];

export const RECRUITERS_SECTION_DATA: RecruitersSectionData = {
  stats: RECRUITER_STATS,
  topRecruiters: TOP_RECRUITERS,
  leadingRecruiters: LEADING_RECRUITERS,
  industryPartners: INDUSTRY_PARTNERS,
  sectors: RECRUITER_SECTORS,
  ctaLabel: "Explore Career Opportunities",
  ...(CAREER_GUIDANCE_HREF ? { ctaHref: CAREER_GUIDANCE_HREF } : {}),
};
