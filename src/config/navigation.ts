import type { SocialNetwork } from "@/components/brand/social-icons";

export interface NavLink {
  label: string;
  href: string;
}

export type NavItem = NavLink;

export const PRIMARY_NAV: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Universities", href: "/universities/" },
  { label: "Courses", href: "/courses/" },
  { label: "Scholarship", href: "/scholarship/" },
  { label: "About Us", href: "/about-us/" },
  { label: "Contact Us", href: "/contact-us/" },
];

export const APPLY_LINK: NavLink = { label: "Talk to a Counsellor", href: "/contact-us/" };

export interface FooterColumn {
  title: string;
  links: readonly NavLink[];
}

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Universities", href: "/universities/" },
      { label: "Courses", href: "/courses/" },
      { label: "About Us", href: "/about-us/" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Popular Courses", href: "/courses/" },
      { label: "Admission Guide", href: "/admission-guide/" },
      { label: "Career Guidance", href: "/career-guidance/" },
      { label: "Student Support", href: "/student-support/" },
      { label: "Contact Us", href: "/contact-us/" },
    ],
  },
];

export const LEGAL_LINKS: readonly NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy/" },
  { label: "Terms & Conditions", href: "/terms-condition/" },
];

export const SOCIAL_LINKS: readonly { network: SocialNetwork; href: string }[] = [
  { network: "facebook", href: "https://www.facebook.com/College.all/" },
  { network: "youtube", href: "https://www.youtube.com/@Collegeall" },
  { network: "linkedin", href: "https://www.linkedin.com/company/college-all/about/" },
  { network: "instagram", href: "https://www.instagram.com/collegeall_edu/" },
];

/** True when `href` is the current page or (for non-root links) its section. */
export function isActiveHref(href: string, pathname: string): boolean {
  const baseHref = href.split("?")[0] ?? href;
  if (baseHref === "/") return pathname === "/";
  if (baseHref.startsWith("/#")) return false;
  const normalizedHref =
    baseHref.length > 1 && baseHref.endsWith("/") ? baseHref.slice(0, -1) : baseHref;
  const normalizedPath =
    pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
  return normalizedPath === normalizedHref || normalizedPath.startsWith(`${normalizedHref}/`);
}

export function isNavItemActive(item: NavLink, pathname: string): boolean {
  return isActiveHref(item.href, pathname);
}
