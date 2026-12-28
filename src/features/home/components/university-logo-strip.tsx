import Image from "next/image";
import Link from "next/link";

import type { TrustedUniversityLogoItem } from "../data/homepage-sections-data";

interface UniversityLogoStripProps {
  universities: readonly TrustedUniversityLogoItem[];
}

/**
 * Horizontal partner logo strip with vertical separators on desktop
 * and horizontal scroll-snap on compact viewports.
 */
export function UniversityLogoStrip({ universities }: UniversityLogoStripProps) {
  return (
    <div className="scrollbar-none min-w-0 flex-1 overflow-x-auto">
      <ul
        aria-label="Trusted partner universities"
        className="flex snap-x snap-mandatory items-center divide-x divide-divider lg:w-full"
      >
        {universities.map((university) => (
          <li
            key={university.id}
            className="flex min-w-[9.5rem] shrink-0 snap-start items-center justify-center px-3 py-1.5 sm:min-w-[10.5rem] lg:min-w-0 lg:flex-1 lg:px-3"
          >
            <Link
              href={university.href}
              aria-label={`Explore ${university.name}`}
              className="group flex h-12 items-center justify-center gap-2.5 rounded-lg px-2 transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-brand-500"
            >
              <Image
                src={university.logo}
                alt={`${university.name} logo`}
                width={40}
                height={40}
                sizes="40px"
                className="size-9 shrink-0 object-contain sm:size-10"
              />
              <span className="text-sm font-bold tracking-wide text-ink-strong uppercase transition-colors group-hover:text-primary">
                {university.displayLabel}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
