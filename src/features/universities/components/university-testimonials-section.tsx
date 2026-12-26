import Image from "next/image";

import type {
  UniversityEntry,
  UniversityProfile,
  UniversityTestimonialItem,
} from "../types";
import { UniversityTestimonialsCarousel } from "./university-testimonials-carousel";
import "./university-testimonials-section.css";

interface UniversityTestimonialsSectionProps {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly headingId?: string | undefined;
}

const AVATAR_BG_COLORS = ["#0b57d0", "#7c3aed", "#0f9b63"] as const;
const ACCENT_PHRASE = "successful learners";

function getInitials(name: string): string {
  const words = name
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (words.length === 0) return "S";
  if (words.length === 1) return words[0]!.slice(0, 2).toUpperCase();
  return `${words[0]!.charAt(0)}${words[1]!.charAt(0)}`.toUpperCase();
}

function QuoteMarkIcon({ className }: { readonly className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M10.2 6.5H5.8C4.8 6.5 4 7.3 4 8.3V12.5C4 13.5 4.8 14.3 5.8 14.3H8.2C8.1 15.8 7.2 16.9 5.5 17.5C5.1 17.7 4.9 18.2 5.1 18.6C5.3 19 5.8 19.2 6.2 19C9.3 17.8 10.8 15.5 10.8 12.1V8.3C10.8 7.3 10.5 6.5 10.2 6.5ZM19.4 6.5H15C14 6.5 13.2 7.3 13.2 8.3V12.5C13.2 13.5 14 14.3 15 14.3H17.4C17.3 15.8 16.4 16.9 14.7 17.5C14.3 17.7 14.1 18.2 14.3 18.6C14.5 19 15 19.2 15.4 19C18.5 17.8 20 15.5 20 12.1V8.3C20 7.3 19.7 6.5 19.4 6.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function renderHeadingText(title: string) {
  const lower = title.toLowerCase();
  const idx = lower.indexOf(ACCENT_PHRASE);
  if (idx === -1) return title;

  const before = title.slice(0, idx);
  const match = title.slice(idx, idx + ACCENT_PHRASE.length);
  const after = title.slice(idx + ACCENT_PHRASE.length);

  return (
    <>
      {before}
      <span className="utest-title-accent">{match}</span>
      {after}
    </>
  );
}

function cleanTestimonials(
  items: readonly UniversityTestimonialItem[] | undefined,
): readonly UniversityTestimonialItem[] {
  if (!items || items.length === 0) return [];
  return items.filter(
    (item) => item.quote.trim().length > 0 && item.name.trim().length > 0,
  );
}

/**
 * Reusable, data-driven university Student Testimonials section.
 * Hidden automatically when a university has no testimonials.
 */
export function UniversityTestimonialsSection({
  university,
  profile,
  headingId = "university-testimonials-heading",
}: UniversityTestimonialsSectionProps) {
  const items = cleanTestimonials(profile.testimonials ?? university.testimonials);
  if (items.length === 0) return null;

  const universityShortName = university.shortName?.trim() || university.name;
  const title =
    (profile.testimonialsTitle ?? university.testimonialsTitle)?.trim() ||
    "Hear from our successful learners";
  const subtitle =
    (profile.testimonialsSubtitle ?? university.testimonialsSubtitle)?.trim() ||
    `Thousands of learners have upgraded their careers through ${universityShortName} programs. Here's what they have to say.`;

  return (
    <section aria-labelledby={headingId} className="utest-section">
      <div className="utest-inner">
        <header className="utest-header">
          <span className="utest-chip">Student testimonials</span>
          <h2 id={headingId} className="utest-title">
            {renderHeadingText(title)}
          </h2>
          <div aria-hidden="true" className="utest-bar" />
          <p className="utest-subtitle">{subtitle}</p>
        </header>

        <UniversityTestimonialsCarousel count={items.length}>
          {items.map((item, idx) => {
            const photoUrl = item.photo?.trim();
            const avatarBg = AVATAR_BG_COLORS[idx % AVATAR_BG_COLORS.length] ?? AVATAR_BG_COLORS[0];

            return (
              <figure key={`${item.name}-${idx}`} className="utest-card">
                <div className="utest-quote-badge" aria-hidden="true">
                  <QuoteMarkIcon className="utest-quote-badge-svg" />
                </div>

                <QuoteMarkIcon className="utest-quote-deco" />

                <blockquote className="utest-quote">{item.quote}</blockquote>

                <hr aria-hidden="true" className="utest-divider" />

                <figcaption className="utest-author">
                  <span
                    className="utest-avatar"
                    style={photoUrl ? undefined : { backgroundColor: avatarBg }}
                    aria-hidden={photoUrl ? undefined : true}
                  >
                    {photoUrl ? (
                      <Image
                        src={photoUrl}
                        alt={item.name}
                        fill
                        sizes="48px"
                        unoptimized
                        className="utest-avatar-img"
                      />
                    ) : (
                      <span className="utest-avatar-initials">{getInitials(item.name)}</span>
                    )}
                  </span>

                  <div className="utest-author-meta">
                    <p className="utest-author-name">{item.name}</p>
                    {item.programme.trim() ? (
                      <span className="utest-programme-chip">{item.programme}</span>
                    ) : null}
                  </div>
                </figcaption>
              </figure>
            );
          })}
        </UniversityTestimonialsCarousel>
      </div>
    </section>
  );
}
