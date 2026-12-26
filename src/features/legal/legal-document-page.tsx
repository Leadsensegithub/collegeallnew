import { Calendar, ChevronRight, FileText, Mail, ShieldCheck } from "lucide-react";
import Link from "next/link";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";

export interface LegalListItem {
  readonly label?: string;
  readonly text: string;
}

export type LegalParagraph =
  | string
  | {
      readonly prefix: string;
      readonly link: {
        readonly label: string;
        readonly href: string;
      };
      readonly suffix?: string;
    };

export interface LegalContactLink {
  readonly label: string;
  readonly email: string;
}

export interface LegalSection {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly paragraphs: readonly LegalParagraph[];
  readonly items?: readonly LegalListItem[];
  readonly contact?: LegalContactLink;
}

export interface LegalDocumentPageProps {
  readonly currentPath: string;
  readonly headingId: string;
  readonly title: string;
  readonly badgeLabel: string;
  readonly badgeIcon: "shield" | "file-text";
  readonly lastUpdatedLabel?: string | undefined;
  readonly lastUpdatedIso?: string | undefined;
  readonly introductionParagraphs: readonly string[];
  readonly highlightSecondIntro?: boolean | undefined;
  readonly tocAriaLabel: string;
  readonly tocHeading: string;
  readonly sections: readonly LegalSection[];
  readonly closingNote?: string | undefined;
}

function paragraphKey(paragraph: LegalParagraph): string {
  return typeof paragraph === "string"
    ? paragraph
    : `${paragraph.prefix}|${paragraph.link.href}|${paragraph.suffix ?? ""}`;
}

/**
 * Shared legal-document layout used by Privacy Policy and Terms & Conditions
 * so typography, spacing, header/footer chrome, and accessible section navigation stay uniform.
 */
export function LegalDocumentPage({
  currentPath,
  headingId,
  title,
  badgeLabel,
  badgeIcon,
  lastUpdatedLabel,
  lastUpdatedIso,
  introductionParagraphs,
  highlightSecondIntro = false,
  tocAriaLabel,
  tocHeading,
  sections,
  closingNote,
}: LegalDocumentPageProps) {
  const BadgeIcon = badgeIcon === "shield" ? ShieldCheck : FileText;

  return (
    <div className="flex min-h-full flex-col bg-surface">
      <Header currentPath={currentPath} />

      <main className="flex-1 bg-surface">
        {/* Top Legal Header Band */}
        <section
          aria-labelledby={headingId}
          className="border-b border-border bg-surface-sky/55 py-10 sm:py-12 lg:py-14"
        >
          <div className="container-site">
            <div className="mx-auto max-w-4xl">
              <nav aria-label="Breadcrumb" className="mb-4 text-xs text-ink-muted sm:text-sm">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li>
                    <Link href="/" className="font-medium transition-colors hover:text-primary">
                      Home
                    </Link>
                  </li>
                  <li aria-hidden="true">
                    <ChevronRight className="size-3.5 text-ink-subtle" />
                  </li>
                  <li aria-current="page" className="font-semibold text-navy">
                    {title}
                  </li>
                </ol>
              </nav>

              <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-surface px-3.5 py-1 text-xs font-semibold text-primary shadow-2xs">
                <BadgeIcon aria-hidden="true" className="size-3.5 text-primary" />
                <span>{badgeLabel}</span>
              </div>

              <h1
                id={headingId}
                className="mt-4 text-3xl leading-tight font-bold tracking-tight text-navy sm:text-4xl"
              >
                {title}
              </h1>

              {lastUpdatedLabel && lastUpdatedIso ? (
                <p className="mt-3 inline-flex items-center gap-2 rounded-lg bg-surface px-3 py-1.5 text-xs font-medium text-ink-muted ring-1 ring-border sm:text-sm">
                  <Calendar aria-hidden="true" className="size-4 text-primary" />
                  <span>
                    Last Updated:{" "}
                    <time dateTime={lastUpdatedIso} className="font-semibold text-navy">
                      {lastUpdatedLabel}
                    </time>
                  </span>
                </p>
              ) : null}

              <div className="mt-6 rounded-card border border-brand-100 bg-surface p-5 shadow-card sm:p-6">
                <div className="space-y-3 text-sm leading-relaxed text-ink sm:text-base sm:leading-7">
                  {introductionParagraphs.map((paragraph, index) => (
                    <p
                      key={paragraph}
                      className={
                        highlightSecondIntro && index === 1 ? "font-medium text-navy" : undefined
                      }
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quick Contents Strip & Numbered Sections */}
        <div className="container-site py-10 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-4xl space-y-6">
            <nav
              aria-label={tocAriaLabel}
              className="rounded-card border border-border bg-surface-sky/45 p-4 sm:p-5"
            >
              <p className="text-xs font-bold tracking-wider text-primary uppercase">
                {tocHeading}
              </p>
              <ol className="mt-3 grid gap-x-6 gap-y-2 text-xs font-medium text-ink-muted sm:grid-cols-2 sm:text-sm lg:grid-cols-3">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="inline-flex items-baseline gap-2 transition-colors hover:text-primary hover:underline"
                    >
                      <span className="font-semibold text-primary">
                        {String(section.number).padStart(2, "0")}.
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="divide-y divide-border rounded-card border border-border bg-surface shadow-card">
              {sections.map((section) => {
                const sectionHeadingId = `heading-${section.id}`;
                return (
                  <section
                    key={section.id}
                    id={section.id}
                    aria-labelledby={sectionHeadingId}
                    className="scroll-mt-24 p-5 sm:p-7"
                  >
                    <h2
                      id={sectionHeadingId}
                      className="flex items-center gap-3 text-lg font-bold text-navy sm:text-xl"
                    >
                      <span
                        aria-hidden="true"
                        className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-surface-sky text-xs font-bold text-primary sm:size-8 sm:text-sm"
                      >
                        {section.number}
                      </span>
                      <span>
                        {section.number}. {section.title}
                      </span>
                    </h2>

                    <div className="mt-3 space-y-3 pl-0 text-sm leading-relaxed text-ink-muted sm:pl-11 sm:text-base sm:leading-7">
                      {section.paragraphs.map((paragraph) =>
                        typeof paragraph === "string" ? (
                          <p key={paragraphKey(paragraph)}>{paragraph}</p>
                        ) : (
                          <p key={paragraphKey(paragraph)}>
                            {paragraph.prefix}
                            <Link
                              href={paragraph.link.href}
                              className="font-semibold text-primary underline underline-offset-2 transition-colors hover:text-primary-hover"
                            >
                              {paragraph.link.label}
                            </Link>
                            {paragraph.suffix ?? ""}
                          </p>
                        ),
                      )}

                      {section.items && section.items.length > 0 ? (
                        <ul className="space-y-2.5 pt-1">
                          {section.items.map((item) => (
                            <li key={item.text} className="flex items-start gap-2.5">
                              <span
                                aria-hidden="true"
                                className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                              />
                              <span>
                                {item.label ? (
                                  <>
                                    <strong className="font-semibold text-navy">
                                      {item.label}:
                                    </strong>{" "}
                                  </>
                                ) : null}
                                {item.text}
                              </span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {section.contact ? (
                        <p className="pt-1">
                          <span className="font-semibold text-navy">{section.contact.label}: </span>
                          <a
                            href={`mailto:${section.contact.email}`}
                            className="inline-flex items-center gap-1.5 font-semibold text-primary underline-offset-2 hover:text-primary-hover hover:underline"
                          >
                            <Mail aria-hidden="true" className="size-4 shrink-0" />
                            <span>{section.contact.email}</span>
                          </a>
                        </p>
                      ) : null}
                    </div>
                  </section>
                );
              })}
            </div>

            {closingNote ? (
              <p className="rounded-card border border-brand-100 bg-surface-sky/45 px-5 py-4 text-sm leading-relaxed font-medium text-navy sm:px-7 sm:text-base">
                {closingNote}
              </p>
            ) : null}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
