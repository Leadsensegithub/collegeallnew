import { ChevronRight, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const COLLAGE_CAMPUSES = [
  {
    src: "/images/universities/liba-c.webp",
    alt: "LIBA campus in Chennai",
    label: "Chennai · LIBA",
  },
  {
    src: "/images/universities/bharathidasan-university/campus.webp",
    alt: "Bharathidasan University campus in Tiruchirappalli",
    label: "Tiruchirappalli · BDU",
  },
  {
    src: "/images/universities/amrita/campus.webp",
    alt: "Amrita Vishwa Vidyapeetham campus in Coimbatore",
    label: "Coimbatore · Amrita",
  },
  {
    src: "/images/universities/hindustan-university/campus.webp",
    alt: "Hindustan Institute of Technology and Science (HITS) campus in Chennai",
    label: "Chennai · Hindustan",
  },
] as const;

export function SuggestionsHero() {
  return (
    <section
      aria-labelledby="suggestions-hero-title"
      className="relative isolate overflow-hidden bg-linear-to-br from-navy-deep via-brand-900 to-brand-700 text-ink-inverse"
    >
      {/* Subtle geometric accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 size-72 rounded-full bg-brand-400/20 blur-3xl"
      />

      <div className="relative z-10 container-site py-5 sm:py-6 lg:py-7">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-2.5 text-xs text-ink-inverse-muted sm:mb-3 sm:text-sm"
        >
          <ol className="flex flex-wrap items-center gap-1.5">
            <li>
              <Link href="/" className="hover:text-ink-inverse hover:underline">
                Home
              </Link>
            </li>
            <li aria-hidden="true">
              <ChevronRight className="size-3.5 text-ink-inverse-muted" />
            </li>
            <li aria-current="page" className="font-semibold text-ink-inverse">
              Universities
            </li>
          </ol>
        </nav>

        <div className="grid items-center gap-5 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-6 xl:gap-8">
          {/* Left Column: Discovery Copy */}
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 text-xs font-bold text-accent-foreground shadow-xs">
              <Sparkles aria-hidden="true" className="size-3.5" />
              Explore Universities with CollegeAll
            </p>

            <h1
              id="suggestions-hero-title"
              className="mt-2.5 text-[clamp(1.625rem,2.7vw,2.375rem)] leading-[1.12] font-bold tracking-tight text-ink-inverse"
            >
              Find the University That Matches Your <span className="text-accent">Goals.</span>
            </h1>

            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-inverse-muted sm:text-[0.9375rem]">
              Explore recognised universities, discover online programmes and find the right path
              for your career with CollegeAll.
            </p>
          </div>

          {/* Right Column: Compact 2x2 Campus Photography Collage */}
          <div
            aria-label="Partner university campuses"
            className="grid grid-cols-2 gap-2 sm:gap-2.5"
          >
            {COLLAGE_CAMPUSES.map((campus) => (
              <div
                key={campus.src}
                className="group relative overflow-hidden rounded-xl border border-white/20 bg-navy shadow-card"
              >
                <div className="relative h-18 w-full sm:h-22 lg:h-24">
                  <Image
                    src={campus.src}
                    alt={campus.alt}
                    fill
                    sizes="(min-width: 1024px) 20vw, 45vw"
                    className="object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-deep/80 via-navy-deep/15 to-transparent"
                  />
                  <span className="absolute right-2 bottom-1.5 left-2 truncate text-[0.6875rem] font-semibold text-ink-inverse">
                    {campus.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
