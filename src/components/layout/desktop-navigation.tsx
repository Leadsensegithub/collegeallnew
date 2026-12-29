"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isNavItemActive, type NavItem } from "@/config/navigation";
import { cn } from "@/utils/cn";

interface DesktopNavigationProps {
  items: readonly NavItem[];
  /** Override the active path (component previews). Defaults to the current URL. */
  currentPath?: string | undefined;
  className?: string;
}

const itemClass =
  "inline-flex items-center gap-1 rounded-full px-2 py-[6px] text-[14.5px] font-medium whitespace-nowrap text-ink-strong transition-colors hover:bg-surface-sky hover:text-primary";
const activeClass =
  "bg-[#0b57d0] px-[15px] py-[6px] text-white hover:bg-primary-hover hover:text-white";

/** Compact horizontal navigation with the active item in a blue pill. */
export function DesktopNavigation({ items, currentPath, className }: DesktopNavigationProps) {
  const pathname = usePathname();
  const path = currentPath ?? pathname ?? "/";

  return (
    <nav aria-label="Main" className={className}>
      <ul className="flex items-center gap-6">
        {items.map((item) => {
          const active = isNavItemActive(item, path);
          return (
            <li key={item.label}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(itemClass, active && activeClass)}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
