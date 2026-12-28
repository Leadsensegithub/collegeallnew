import { Headset, Mail, Phone } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/logo";
import { SOCIAL_NETWORKS, YoutubeGlyph } from "@/components/brand/social-icons";
import { TamilNaduSkyline } from "@/components/brand/tamil-nadu-skyline";
import { APPLY_LINK, LEGAL_LINKS, SOCIAL_LINKS, type NavLink } from "@/config/navigation";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { getGroupedCourseBySlug } from "@/features/courses/data/grouped-courses-data";
import {
  PROGRAMS_CATALOG,
  SPECIALIZATIONS_CATALOG,
  UNIVERSITIES_CATALOG,
  resolveUniversityDestinationHref,
} from "@/features/universities/data/catalog";
import { cn } from "@/utils/cn";

import { CopyrightYear } from "./copyright-year";
import { FooterLinkGroups, type FooterLinkGroup } from "./footer-link-groups";
import "./footer-mobile.css";

interface FooterProps {
  groups?: readonly FooterLinkGroup[];
  specializations?: readonly NavLink[];
  legal?: readonly NavLink[];
  className?: string;
}

const PRIORITY_SPECIALIZATION_NAMES: readonly string[] = [
  "Finance",
  "Marketing",
  "Human Resource",
  "Business Analytics",
  "Data Science",
  "Digital Marketing & Sales",
  "Leadership & Strategy",
  "FinTech",
  "Operations",
  "International Business",
  "Healthcare Management",
  "Artificial Intelligence",
  "Supply Chain Management",
  "Entrepreneurship",
  "Banking & FinTech",
];

function buildSpecializationsLinks(): readonly NavLink[] {
  const programById = new Map(PROGRAMS_CATALOG.map((program) => [program.id, program]));
  const universitySlugById = new Map(
    UNIVERSITIES_CATALOG.map((university) => [university.id, university.slug]),
  );

  const hrefByLowerName = new Map<string, { label: string; href: string }>();
  for (const spec of SPECIALIZATIONS_CATALOG) {
    const label = spec.name.trim();
    if (!label) continue;
    const program = programById.get(spec.programId);
    const uniSlug = program ? universitySlugById.get(program.universityId) : undefined;
    if (!program || !uniSlug) continue;

    const key = label.toLowerCase();
    if (!hrefByLowerName.has(key)) {
      hrefByLowerName.set(key, {
        label,
        href: `/universities/${uniSlug}/${program.slug}/`,
      });
    }
  }

  return PRIORITY_SPECIALIZATION_NAMES.map((name) => hrefByLowerName.get(name.toLowerCase())).filter(
    (entry): entry is NavLink => Boolean(entry),
  );
}

const ONLINE_MBA_FALLBACK_LINKS: readonly NavLink[] = [
  { label: "Finance Management", href: "/courses/online-mba/" },
  { label: "Marketing Management", href: "/courses/online-mba/" },
  { label: "HR Management", href: "/courses/online-mba/" },
];

const UNIVERSITIES_FALLBACK_LINKS: readonly NavLink[] = [
  { label: "Loyola Institute of Business Administration (LIBA)", href: "/universities/liba/" },
  { label: "Amrita Vishwa Vidyapeetham", href: "/universities/amrita-university/" },
  { label: "Bharathidasan University", href: "/universities/bharathidasan-university/" },
  {
    label: "Hindustan Institute of Technology and Science (HITS)",
    href: "/universities/hindustan-university/",
  },
];

const PROGRAMMES_LINKS: readonly NavLink[] = [
  { label: "Online PGDM", href: "/universities/liba/online-pgdm/" },
  { label: "Post Graduate Programme (PGP)", href: "/courses/pgp/" },
  { label: "Executive Diploma", href: "/courses/executive-diploma/" },
  { label: "Full-Time PGDM", href: "/universities/liba/full-time-pgdm/" },
];

const COMPANY_LINKS: readonly NavLink[] = [
  { label: "About Us", href: "/about-us/" },
  { label: "Scholarships", href: "/scholarship/" },
  { label: "Admission Guidance", href: "/admission-guide/" },
  { label: "Career Guidance", href: "/career-guidance/" },
  { label: "Student Support", href: "/student-support/" },
  { label: "Contact Us", href: "/contact-us/" },
];

function buildOnlineMbaGroup(): FooterLinkGroup {
  const onlineMba = getGroupedCourseBySlug("online-mba");
  const viewAllHref = onlineMba?.href ?? "/courses/online-mba/";
  const seen = new Set<string>();
  const links: NavLink[] = [];

  for (const programme of onlineMba?.programmes ?? []) {
    for (const spec of programme.specializations ?? []) {
      const trimmed = spec.trim();
      if (!trimmed) continue;
      const key = trimmed.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      links.push({ label: trimmed, href: programme.href });
      if (links.length >= 3) break;
    }
    if (links.length >= 3) break;
  }

  return {
    title: "Online MBA",
    links: links.length > 0 ? links : ONLINE_MBA_FALLBACK_LINKS,
    viewAllHref,
  };
}

function buildUniversitiesGroup(): FooterLinkGroup {
  const links: readonly NavLink[] =
    UNIVERSITIES_CATALOG.length > 0
      ? UNIVERSITIES_CATALOG.slice(0, 4).map((university) => ({
          label: university.name,
          href: resolveUniversityDestinationHref(university),
        }))
      : UNIVERSITIES_FALLBACK_LINKS;

  return {
    title: "Universities",
    links,
    viewAllHref: "/universities/",
  };
}

function getDefaultFooterGroups(): readonly FooterLinkGroup[] {
  return [
    buildOnlineMbaGroup(),
    buildUniversitiesGroup(),
    {
      title: "Programmes",
      links: PROGRAMMES_LINKS,
      viewAllHref: "/courses/",
    },
    {
      title: "Explore CollegeAll",
      links: COMPANY_LINKS,
    },
  ];
}

function FooterSocialLinks() {
  return (
    <ul className="ca-footer-social-list">
            {SOCIAL_LINKS.map(({ network, href }) => {
        const { label, Glyph } = SOCIAL_NETWORKS[network];
        return (
          <li key={network}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`CollegeAll on ${label} (opens in a new tab)`}
              className="ca-footer-social-btn"
            >
              {network === "youtube" ? (
                <YoutubeGlyph aria-hidden="true" width={17} height={17} />
              ) : (
                <Glyph aria-hidden="true" width={17} height={17} />
              )}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function Footer({ groups, specializations, legal = LEGAL_LINKS, className }: FooterProps) {
  const resolvedGroups = groups ?? getDefaultFooterGroups();
  const resolvedSpecializations = specializations ?? buildSpecializationsLinks();

  return (
    <footer id="footer" className={cn("ca-footer", className)}>
      {/* Top 4px Brand Stripe */}
      <div aria-hidden="true" className="ca-footer-stripe" />

      <div className="ca-footer-container">
        <div className="ca-footer-main">
          {/* Brand, Contact & Social (top on mobile, left 300px column on desktop) */}
          <div className="ca-footer-brand">
            <Logo variant="inverse" size="lg" className="ca-footer-logo" />
            <p className="ca-footer-tagline">
              Dream · <span className="ca-footer-tagline-accent">Explore</span> ·{" "}
              <span className="ca-footer-tagline-accent">Achieve</span>
            </p>

            <p className="ca-footer-contact-label">Contact us</p>
            <div className="ca-footer-contact-list">
              <a href="tel:+918220588088" className="ca-footer-contact-row">
                <span aria-hidden="true" className="ca-footer-contact-icon-box">
                  <Phone size={18} strokeWidth={2} />
                </span>
                <span>+91 82205 88088</span>
              </a>
              <a href="mailto:info@collegeall.com" className="ca-footer-contact-row">
                <span aria-hidden="true" className="ca-footer-contact-icon-box">
                  <Mail size={18} strokeWidth={2} />
                </span>
                <span>info@collegeall.com</span>
              </a>
            </div>

            <FooterSocialLinks />

            <div className="ca-footer-counsellor-card">
              <div className="ca-footer-counsellor-head">
                <span aria-hidden="true" className="ca-footer-counsellor-icon-box">
                  <Headset size={22} strokeWidth={2} />
                </span>
                <p className="ca-footer-counsellor-title">Need help choosing?</p>
              </div>
              <p className="ca-footer-counsellor-desc">
                Talk to a counsellor and find the right programme for you.
              </p>
              <div className="ca-footer-counsellor-cta">
                <ApplyEnquiryDialog
                  triggerLabel={APPLY_LINK.label}
                  placement="header_nav"
                  triggerVariant="accent"
                  triggerClassName="ca-footer-counsellor-btn"
                />
              </div>
            </div>
          </div>

          {/* Right Area: 4 Link Columns on top + Specialisations grid underneath (Desktop) / 5 Accordions (Mobile) */}
          <FooterLinkGroups groups={resolvedGroups} specializations={resolvedSpecializations} />
        </div>
      </div>

      {/* Temple Skyline Strip above bottom bar */}
      <div aria-hidden="true" className="ca-footer-skyline-wrap">
        <TamilNaduSkyline className="ca-footer-skyline" />
      </div>

      {/* Bottom Copyright & Legal Bar */}
      <div className="ca-footer-bottom-wrap">
        <div className="ca-footer-bottom-inner">
          <p className="ca-footer-copyright">
            © <CopyrightYear /> CollegeAll. All rights reserved.
          </p>
          <ul className="ca-footer-legal-list">
            {legal.map((link, index) => (
              <li key={link.label} className="ca-footer-legal-item">
                {index > 0 ? <span aria-hidden="true" className="ca-footer-legal-sep" /> : null}
                <Link href={link.href} className="ca-footer-legal-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
