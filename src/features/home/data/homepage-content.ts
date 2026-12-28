import {
  BookOpenCheck,
  BriefcaseBusiness,
  GraduationCap,
  Handshake,
  Headset,
  HeartPulse,
  Landmark,
  Laptop,
  Rocket,
  Sparkles,
  Star,
  Trophy,
  UsersRound,
  type LucideIcon,
} from "lucide-react";

export interface PartnerUniversity {
  name: string;
  location: string;
  logo: string;
}

export const PARTNER_UNIVERSITIES: readonly PartnerUniversity[] = [
  {
    name: "Bharathidasan University",
    location: "Tiruchirappalli",
    logo: "/images/universities/bdu.webp",
  },
  {
    name: "LIBA",
    location: "Chennai",
    logo: "/images/universities/liba.webp",
  },
  {
    name: "Amity University",
    location: "Noida",
    logo: "/images/universities/amity.webp",
  },
  {
    name: "Manipal University",
    location: "Jaipur",
    logo: "/images/universities/manipal.webp",
  },
  {
    name: "Jain University",
    location: "Bengaluru",
    logo: "/images/universities/jain.webp",
  },
  {
    name: "OP Jindal Global University",
    location: "Sonipat",
    logo: "/images/universities/op-jindal.webp",
  },
  {
    name: "Vivekananda Global University",
    location: "Jaipur",
    logo: "/images/universities/vgu.webp",
  },
];

export const COURSE_CONCEPTS: readonly {
  title: string;
  description: string;
  icon: LucideIcon;
  image: string;
  summary: string;
  highlights: readonly string[];
}[] = [
  {
    title: "MBA",
    description: "Leadership. Growth.",
    icon: BriefcaseBusiness,
    image: "/images/home/course-mba.webp",
    summary:
      "Master of Business Administration programmes focused on strategic leadership, finance, marketing, and operations for career acceleration.",
    highlights: ["Finance & Analytics", "Marketing Strategy", "Human Resources", "Operations"],
  },
  {
    title: "MCA",
    description: "Code. Innovate.",
    icon: Laptop,
    image: "/images/home/course-mca.webp",
    summary:
      "Master of Computer Applications covering full-stack software engineering, cloud architecture, and modern application development.",
    highlights: ["Cloud Computing", "Software Engineering", "Data Structures", "AI & ML"],
  },
  {
    title: "B.Tech",
    description: "Build. Transform.",
    icon: Sparkles,
    image: "/images/home/course-btech.webp",
    summary:
      "Bachelor of Technology undergraduate engineering pathways across computer science, electronics, and emerging technologies.",
    highlights: ["Computer Science", "AI & Robotics", "Electronics", "Core Engineering"],
  },
  {
    title: "M.Sc",
    description: "Research. Discover.",
    icon: BookOpenCheck,
    image: "/images/home/course-msc.webp",
    summary:
      "Master of Science degree options for analytical research, data science, biotechnology, and specialized scientific careers.",
    highlights: ["Data Science", "Applied Sciences", "Research Methods", "Quantitative Analysis"],
  },
  {
    title: "Healthcare Management",
    description: "Lead in healthcare.",
    icon: HeartPulse,
    image: "/images/home/course-healthcare.webp",
    summary:
      "Specialized management tracks preparing graduates for hospital administration, healthcare operations, and public health leadership.",
    highlights: ["Hospital Operations", "Health Policy", "Quality Systems", "Clinical Admin"],
  },
];

export interface HeroTrustStat {
  value: string;
  label: string;
  icon: LucideIcon;
}

export const HERO_TRUST_STATS: readonly HeroTrustStat[] = [
  {
    value: "15,000+",
    label: "Admissions Across India",
    icon: UsersRound,
  },
  {
    value: "500+",
    label: "Partner Universities",
    icon: Landmark,
  },
  {
    value: "100%",
    label: "Placement Assistance",
    icon: BriefcaseBusiness,
  },
  {
    value: "100%",
    label: "Guidance & Support",
    icon: Handshake,
  },
  {
    value: "Trusted by",
    label: "Students & Parents",
    icon: Star,
  },
];

export const BENEFITS = [
  {
    title: "Expert Counselling",
    description: "Get personalised guidance from our experienced team.",
    icon: Headset,
    tone: "primary",
  },
  {
    title: "Wide University Network",
    description: "Explore top universities across India and abroad.",
    icon: GraduationCap,
    tone: "primary",
  },
  {
    title: "Hassle-Free Process",
    description: "From application to admission, we're with you at every step.",
    icon: Rocket,
    tone: "primary",
  },
  {
    title: "A Brighter Future",
    description: "Take the next step towards a successful career.",
    icon: Trophy,
    tone: "primary",
  },
] as const;
