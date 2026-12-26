import type { ReactNode } from "react";

import { Logo } from "@/components/brand/logo";
import { APPLY_LINK, PRIMARY_NAV, type NavItem, type NavLink } from "@/config/navigation";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { resolveUniversityBrand } from "@/features/universities/client";
import { cn } from "@/utils/cn";

import { DesktopNavigation } from "./desktop-navigation";
import { MobileNavigation } from "./mobile-navigation";

interface HeaderProps {
  items?: readonly NavItem[];
  apply?: NavLink;
  /** Optional custom Apply button slot (e.g. an interactive modal trigger). */
  applySlot?: ReactNode;
  /** Override the active path (component previews). */
  currentPath?: string;
  /** Optional university slug resolved from `/universities/[universitySlug]/` routes. */
  universitySlug?: string;
  /** Stick to the top while scrolling (default true). */
  sticky?: boolean;
  className?: string;
}

export function Header({
  items = PRIMARY_NAV,
  apply = APPLY_LINK,
  applySlot,
  currentPath,
  universitySlug,
  sticky = true,
  className,
}: HeaderProps) {
  const universityBrand = resolveUniversityBrand({ universitySlug, currentPath });
  const logoHref = universityBrand?.href ?? "/";

  return (
    <header
      className={cn(
        "w-full bg-surface shadow-header lg:border-b lg:border-[#e3eafb]",
        sticky && "sticky top-0 z-header",
        className,
      )}
    >
      <div className="container-site flex h-header-mobile items-center gap-2 sm:gap-4 lg:h-header lg:gap-3 xl:gap-8">
        <Logo priority brand={universityBrand} href={logoHref} className="xl:hidden" size="sm" />
        <Logo
          priority
          brand={universityBrand}
          href={logoHref}
          className="hidden xl:inline-flex"
          size="md"
        />

        <DesktopNavigation
          items={items}
          currentPath={currentPath}
          className="hidden flex-1 justify-center lg:flex"
        />

        <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2 lg:ml-0 lg:gap-3 xl:gap-5">
          {applySlot ?? (
            <ApplyEnquiryDialog
              triggerLabel={apply.label}
              triggerSize="sm"
              placement="header_nav"
              defaultUniversity={universityBrand?.name}
              universityId={universityBrand?.slug}
              triggerClassName="hidden h-8 px-2.5 text-[0.6875rem] xs:inline-flex min-[400px]:px-3 min-[400px]:text-xs sm:h-9 sm:px-4 sm:text-sm lg:h-auto lg:px-[18px] lg:py-[8px] lg:text-[12.5px] lg:font-semibold lg:shadow-[0_6px_14px_rgba(11,87,208,0.25)] lg:[&_svg]:size-3.5"
            />
          )}
          <MobileNavigation
            items={items}
            apply={apply}
            currentPath={currentPath}
            defaultUniversity={universityBrand?.name}
            universityId={universityBrand?.slug}
            className="lg:hidden"
          />
        </div>
      </div>
    </header>
  );
}
