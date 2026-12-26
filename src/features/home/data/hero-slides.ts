export type HeroSlide =
  | { readonly id: string; readonly kind: "default" }
  | {
      readonly id: string;
      readonly kind: "video";
      readonly video: string;
      readonly poster?: string | undefined;
      readonly eyebrow: string;
      readonly titleLead: string;
      readonly titleAccent: string;
      readonly subline?: string;
      readonly primary: { readonly label: string; readonly href: string };
      readonly secondary: { readonly label: string; readonly href: string };
    };

export const DEFAULT_SLIDE_DURATION_MS = 6000;
export const VIDEO_DEFAULT_DURATION_MS = 12000;
export const VIDEO_SLIDE_FALLBACK_MS = 20000;

export const HERO_SLIDES: readonly HeroSlide[] = [
  { id: "default", kind: "default" },
  {
    id: "featured-universities",
    kind: "video",
    video: "/videos/hero/hero-universities.mp4",
    poster: "/videos/hero/hero-universities-poster.webp",
    eyebrow: "FEATURED UNIVERSITIES",
    titleLead: "Compare top universities for your",
    titleAccent: "online degree",
    primary: { label: "Explore universities", href: "/universities/" },
    secondary: { label: "Book a 1:1 session", href: "/contact-us/" },
  },
];
