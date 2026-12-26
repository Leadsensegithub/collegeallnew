import {
  BadgePercent,
  ClipboardCheck,
  FileCheck,
  FileText,
  Flag,
  GraduationCap,
  Landmark,
  Users,
  type LucideIcon,
} from "lucide-react";

export interface AdmissionStageMedia {
  readonly kind: "video" | "gif";
  readonly src: string;
  readonly poster?: string | undefined;
  readonly alt: string;
  readonly width: number;
  readonly height: number;
}

export interface AdmissionJourneyStage {
  readonly number: string;
  readonly title: string;
  readonly description: string;
  readonly icon: LucideIcon;
  readonly iconStrokeWidth?: number | undefined;
  readonly media?: AdmissionStageMedia | undefined;
  readonly accent: string;
  readonly tint: string;
  readonly border: string;
  readonly pillShadow: string;
  readonly ringColor: string;
  readonly desktopAccent: string;
  readonly desktopTint: string;
  readonly desktopBorder: string;
}

export const ADMISSION_JOURNEY_ENDPOINTS = {
  start: {
    label: "START",
    mobileLabel: "Your admission journey",
    accessibleLabel: "Start admission journey",
    icon: Flag,
  },
  finish: {
    label: "FINISH",
    mobileLabel: "You are enrolled",
    accessibleLabel: "Finish admission journey",
    icon: GraduationCap,
  },
} as const;

export const ADMISSION_JOURNEY_STAGES: readonly AdmissionJourneyStage[] = [
  {
    number: "01",
    title: "Submit Your Query",
    description: "Share your preferred course and goals.",
    icon: FileText,
    media: {
      kind: "video",
      src: "/images/admission/step-1-query.mp4",
      poster: "/images/admission/step-1-query-poster.webp",
      alt: "A person types a query, taps Submit and sees it sent",
      width: 576,
      height: 384,
    },
    accent: "#0755d9",
    tint: "#eef3ff",
    border: "#c9d8fb",
    pillShadow: "rgba(7, 85, 217, 0.33)",
    ringColor: "rgba(7, 85, 217, 0.18)",
    desktopAccent: "#1c5de0",
    desktopTint: "#eef4ff",
    desktopBorder: "#cfe0ff",
  },
  {
    number: "02",
    title: "Get Personalized Counselling",
    description: "Match universities with expert advice.",
    icon: Users,
    media: {
      kind: "gif",
      src: "/images/admission/step-2-query.webp",
      alt: "Animated personalized university counselling guidance",
      width: 576,
      height: 384,
    },
    accent: "#5b3df5",
    tint: "#f1efff",
    border: "#d4cdfb",
    pillShadow: "rgba(91, 61, 245, 0.33)",
    ringColor: "rgba(91, 61, 245, 0.18)",
    desktopAccent: "#6a3df0",
    desktopTint: "#f2eeff",
    desktopBorder: "#ddd2ff",
  },
  {
    number: "03",
    title: "Fill Application Form",
    description: "Complete your verified university form.",
    icon: ClipboardCheck,
    media: {
      kind: "gif",
      src: "/images/admission/step-3-query.webp",
      alt: "Animated university application form completion",
      width: 576,
      height: 384,
    },
    accent: "#059669",
    tint: "#effaf4",
    border: "#bfead7",
    pillShadow: "rgba(5, 150, 105, 0.33)",
    ringColor: "rgba(5, 150, 105, 0.18)",
    desktopAccent: "#0f9b63",
    desktopTint: "#e9f8ef",
    desktopBorder: "#c3ead3",
  },
  {
    number: "04",
    title: "Check Your Scholarship Eligibility",
    description: "Find out which scholarships you qualify for.",
    icon: BadgePercent,
    media: {
      kind: "gif",
      src: "/images/admission/step-4-query.webp",
      alt: "Animated scholarship eligibility verification",
      width: 576,
      height: 384,
    },
    accent: "#ff9500",
    tint: "#fff7e6",
    border: "#ffd9a0",
    pillShadow: "rgba(255, 149, 0, 0.33)",
    ringColor: "rgba(255, 149, 0, 0.18)",
    desktopAccent: "#f59a0b",
    desktopTint: "#fff5e0",
    desktopBorder: "#fadfa6",
  },
  {
    number: "05",
    title: "Apply for Education Loan",
    description: "Get help to apply for a student loan.",
    icon: Landmark,
    iconStrokeWidth: 1.8,
    media: {
      kind: "gif",
      src: "/images/admission/step-5-query.webp",
      alt: "Animated education loan application assistance",
      width: 576,
      height: 384,
    },
    accent: "#e53a3a",
    tint: "#fff0f0",
    border: "#ffd0d0",
    pillShadow: "rgba(229, 58, 58, 0.33)",
    ringColor: "rgba(229, 58, 58, 0.18)",
    desktopAccent: "#e53a3a",
    desktopTint: "#fff0f0",
    desktopBorder: "#ffd0d0",
  },
  {
    number: "06",
    title: "Submit Documents & Get Enrolled",
    description: "Verify documents and start classes.",
    icon: FileCheck,
    media: {
      kind: "gif",
      src: "/images/admission/step-6-query.webp",
      alt: "Animated document submission and enrolment confirmation",
      width: 576,
      height: 384,
    },
    accent: "#0d9488",
    tint: "#ecfaf8",
    border: "#b6ece5",
    pillShadow: "rgba(13, 148, 136, 0.33)",
    ringColor: "rgba(13, 148, 136, 0.18)",
    desktopAccent: "#0f9b8a",
    desktopTint: "#e6f8f5",
    desktopBorder: "#bfe9e2",
  },
] as const;
