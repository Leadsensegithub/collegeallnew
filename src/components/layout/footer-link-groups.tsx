"use client";

import { ChevronDown, Plus } from "lucide-react";
import Link from "next/link";
import { useId, useState } from "react";

import type { NavLink } from "@/config/navigation";

export interface FooterLinkGroup {
  readonly title: string;
  readonly links: readonly NavLink[];
  readonly viewAllHref?: string | undefined;
}

interface FooterLinkGroupsProps {
  groups: readonly FooterLinkGroup[];
  specializations?: readonly NavLink[];
}

export function FooterLinkGroups({ groups, specializations = [] }: FooterLinkGroupsProps) {
  const baseId = useId();
  const [openMap, setOpenMap] = useState<Record<string, boolean>>(() => ({
    ...(groups[0]?.title ? { [groups[0].title]: true } : {}),
    Specializations: true,
  }));

  function handleToggle(title: string) {
    setOpenMap((prev) => ({
      ...prev,
      [title]: !prev[title],
    }));
  }

  return (
    <div className="ca-footer-link-sections">
      <div
        className={
          specializations.length === 0
            ? "ca-footer-groups has-closing-border"
            : "ca-footer-groups"
        }
      >
        {groups.map((group, index) => {
          const isOpen = Boolean(openMap[group.title]);
          const headingId = `${baseId}-heading-${index}`;
          const panelId = `${baseId}-panel-${index}`;

          return (
            <nav key={group.title} aria-labelledby={headingId} className="ca-footer-group">
              {/* Desktop Heading (>= 1024px); sr-only on mobile for nav aria-labelledby */}
              <div className="ca-footer-col-head">
                <h2 id={headingId} className="ca-footer-col-heading">
                  {group.title}
                </h2>
                <span aria-hidden="true" className="ca-footer-col-bar" />
              </div>

              {/* Mobile Accordion Trigger (< 1024px) */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => handleToggle(group.title)}
                className="ca-footer-acc-trigger"
              >
                <span>{group.title}</span>
                <ChevronDown
                  aria-hidden="true"
                  size={20}
                  strokeWidth={2}
                  className={isOpen ? "ca-footer-acc-chevron is-open" : "ca-footer-acc-chevron"}
                />
              </button>

              <div
                id={panelId}
                data-open={isOpen ? "true" : "false"}
                className="ca-footer-acc-panel"
              >
                <div className="ca-footer-acc-inner">
                  <ul className="ca-footer-link-list">
                    {group.links.map((link) => (
                      <li key={`${group.title}-${link.label}`}>
                        <Link href={link.href} className="ca-footer-link">
                          {link.label}
                        </Link>
                      </li>
                    ))}
                    {group.viewAllHref ? (
                      <li>
                        <Link href={group.viewAllHref} className="ca-footer-view-all">
                          <span>View all</span>
                          <Plus aria-hidden="true" size={14} strokeWidth={2.5} />
                        </Link>
                      </li>
                    ) : null}
                  </ul>
                </div>
              </div>
            </nav>
          );
        })}
      </div>

      {specializations.length > 0 ? (
        <nav
          aria-labelledby={`${baseId}-heading-specializations`}
          className="ca-footer-spec-section"
        >
          <div className="ca-footer-col-head">
            <h2 id={`${baseId}-heading-specializations`} className="ca-footer-col-heading">
              Specializations
            </h2>
            <span aria-hidden="true" className="ca-footer-col-bar" />
          </div>

          <button
            type="button"
            aria-expanded={Boolean(openMap["Specializations"])}
            aria-controls={`${baseId}-panel-specializations`}
            onClick={() => handleToggle("Specializations")}
            className="ca-footer-acc-trigger"
          >
            <span>Specializations</span>
            <ChevronDown
              aria-hidden="true"
              size={20}
              strokeWidth={2}
              className={
                openMap["Specializations"]
                  ? "ca-footer-acc-chevron is-open"
                  : "ca-footer-acc-chevron"
              }
            />
          </button>

          <div
            id={`${baseId}-panel-specializations`}
            data-open={openMap["Specializations"] ? "true" : "false"}
            className="ca-footer-acc-panel"
          >
            <div className="ca-footer-acc-inner">
              <ul className="ca-footer-spec-grid">
                {specializations.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="ca-footer-link">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
