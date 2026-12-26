"use client";

import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronRight,
  GraduationCap,
  Home,
  Layers,
  Menu,
  MessageCircle,
  Users,
  X,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ComponentType } from "react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { trackContactClick } from "@/lib/analytics";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { isNavItemActive, type NavItem, type NavLink } from "@/config/navigation";
import { ApplyEnquiryDialog } from "@/features/home/components/apply-enquiry-dialog";
import { cn } from "@/utils/cn";

interface MobileNavigationProps {
  items: readonly NavItem[];
  apply?: NavLink;
  currentPath?: string | undefined;
  defaultUniversity?: string | undefined;
  universityId?: string | undefined;
  className?: string;
}

const TOP_LEVEL_ICONS: Record<string, ComponentType<{ className?: string }>> = {
  Home,
  Universities: GraduationCap,
  Courses: Layers,
  "About Us": Users,
  Scholarship: Award,
  "Contact Us": MessageCircle,
};

function MenuHeaderWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 400 22"
      preserveAspectRatio="none"
      className="pointer-events-none block h-4 w-full shrink-0"
    >
      <path d="M0,12 Q180,2 400,14 L400,22 L0,22 Z" className="fill-accent" />
      <path d="M0,16 Q210,6 400,16 L400,22 L0,22 Z" className="fill-primary" />
      <path d="M0,19 Q220,12 400,19 L400,22 L0,22 Z" className="fill-surface" />
    </svg>
  );
}

export function MobileNavigation({
  items,
  currentPath,
  defaultUniversity,
  universityId,
  className,
}: MobileNavigationProps) {
  const pathname = usePathname();
  const path = currentPath ?? pathname ?? "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const [enquiryOpen, setEnquiryOpen] = useState(false);

  function handleOpenCounsellor() {
    setMenuOpen(false);
    setEnquiryOpen(true);
  }

  return (
    <>
      <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" aria-label="Open menu" className={className}>
            <Menu aria-hidden="true" />
          </Button>
        </SheetTrigger>
        <SheetContent
          side="right"
          size="full"
          hideCloseButton
          aria-describedby={undefined}
          className="bg-surface p-0"
        >
          <SheetTitle className="sr-only">Menu</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>

          {/* Branded Mobile Menu Header */}
          <div className="relative isolate shrink-0 overflow-hidden bg-linear-to-b from-surface-sky via-brand-50 to-surface pt-[env(safe-area-inset-top)]">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
              <Image
                src="/images/home/hero-campus-bg.jpg"
                alt=""
                fill
                unoptimized
                sizes="100vw"
                className="object-cover object-[86%_45%] opacity-55"
              />
              <div className="absolute inset-0 bg-linear-to-r from-surface/95 via-surface/75 to-surface-sky/25" />
            </div>

            <div className="flex items-center justify-between gap-3 px-4 pt-3 pb-2.5 sm:px-6">
              <div className="min-w-0">
                <Logo size="sm" href={null} />
                <p className="mt-0.5 truncate text-[0.6875rem] font-medium text-ink-muted xs:text-xs">
                  Your Higher Education Partner
                </p>
              </div>

              <SheetClose asChild>
                <button
                  type="button"
                  aria-label="Close menu"
                  className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-white text-ink-strong shadow-card transition-colors hover:bg-surface-sky hover:text-primary xs:size-10"
                >
                  <X aria-hidden="true" className="size-4.5 xs:size-5" />
                </button>
              </SheetClose>
            </div>

            <MenuHeaderWave />
          </div>

          {/* Independently Scrollable Navigation Hierarchy */}
          <nav
            aria-label="Mobile"
            className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-2 sm:px-6"
          >
            <ul className="flex flex-col">
              {items.map((item, index) => {
                const Icon = TOP_LEVEL_ICONS[item.label] ?? BookOpen;
                const active = isNavItemActive(item, path);
                const showDivider = index < items.length - 1;

                return (
                  <li
                    key={item.label}
                    className={cn("py-1.5", showDivider && !active && "border-b border-border/70")}
                  >
                    <SheetClose asChild>
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex min-h-11 w-full items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-[0.9375rem] font-semibold transition-colors",
                          active
                            ? "bg-primary text-primary-foreground shadow-button"
                            : "text-ink-strong hover:bg-surface-sky hover:text-primary",
                        )}
                      >
                        <span className="flex min-w-0 items-center gap-3">
                          <Icon
                            aria-hidden="true"
                            className={cn(
                              "size-4.5 shrink-0",
                              active ? "text-primary-foreground" : "text-primary",
                            )}
                          />
                          <span className="truncate">{item.label}</span>
                        </span>
                        <ChevronRight
                          aria-hidden="true"
                          className={cn(
                            "size-4 shrink-0",
                            active ? "text-primary-foreground/90" : "text-ink-subtle",
                          )}
                        />
                      </Link>
                    </SheetClose>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Pinned Bottom Counselling CTA Section */}
          <div className="shrink-0 border-t border-border/60 bg-surface px-4 pt-3 pb-[max(0.875rem,env(safe-area-inset-bottom))] sm:px-6">
            <div className="relative isolate flex items-end gap-2 overflow-hidden rounded-2xl bg-linear-to-r from-brand-700 via-primary to-brand-500 p-3.5 text-ink-inverse shadow-panel xs:gap-3 xs:p-4">
              {/* Decorative geometric wave & yellow accents */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 -right-8 size-36 rounded-full bg-brand-400/25"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-10 left-12 size-28 rounded-full bg-brand-800/35"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-3 w-16 rounded-tr-full bg-accent/90"
              />

              {/* Student visual on the left */}
              <div className="relative -mb-3.5 h-24 w-20 shrink-0 overflow-hidden rounded-t-xl xs:-mb-4 xs:h-28 xs:w-24 sm:h-30 sm:w-28">
                <Image
                  src="/images/home/hero-student.webp"
                  alt="CollegeAll admission counselling student"
                  fill
                  unoptimized
                  sizes="120px"
                  className="object-cover object-[58%_15%]"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-transparent to-primary/45"
                />
              </div>

              {/* CTA text & existing ApplyEnquiryDialog trigger */}
              <div className="relative z-10 min-w-0 flex-1 py-0.5">
                <h2 className="text-sm leading-tight font-bold text-ink-inverse xs:text-base">
                  Talk to a Counsellor
                </h2>
                <p className="mt-1 text-[0.6875rem] leading-snug text-ink-inverse-muted xs:text-xs">
                  Get personalised guidance for courses, universities, and admissions.
                </p>
                <Button
                  type="button"
                  variant="accent"
                  size="sm"
                  onClick={() => {
                    trackContactClick({ method: "form", placement: "mobile_menu_drawer" });
                    handleOpenCounsellor();
                  }}
                  className="mt-2.5 h-9 w-full justify-center rounded-full px-4 text-xs font-bold shadow-button xs:w-auto xs:px-5"
                >
                  Talk to a Counsellor
                  <ArrowRight aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      <ApplyEnquiryDialog
        hideTrigger
        open={enquiryOpen}
        onOpenChange={setEnquiryOpen}
        defaultUniversity={defaultUniversity ?? ""}
        universityId={universityId}
        placement="mobile_menu_drawer"
        title="Talk to a Counsellor"
        description="Get personalised guidance for courses, universities, and admissions."
      />
    </>
  );
}
