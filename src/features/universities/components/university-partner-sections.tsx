import type { CSSProperties } from "react";

import type {
  UniversityEntry,
  UniversityPartnerLogoItem,
  UniversityProfile,
} from "../types";
import {
  ExpandablePartnerLogoGrid,
  PartnerLogoTile,
} from "./university-partner-logo-tile";
import "./university-partner-sections.css";

interface UniversityPartnerSectionsProps {
  readonly university: UniversityEntry;
  readonly profile: UniversityProfile;
  readonly idPrefix?: string | undefined;
}

function cleanItems(
  items: readonly UniversityPartnerLogoItem[] | undefined,
): readonly UniversityPartnerLogoItem[] {
  if (!items || items.length === 0) return [];
  return items.filter((item) => item.name.trim().length > 0);
}

export function UniversityRecognitionSection({
  items,
  headingId = "university-recognition-heading",
}: {
  readonly items: readonly UniversityPartnerLogoItem[];
  readonly headingId?: string | undefined;
}) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="up-section up-rec-section">
      <div className="up-inner">
        <header className="up-header">
          <p className="up-eyebrow">RECOGNITION</p>
          <h2 id={headingId} className="up-title">
            Approved, accredited and ranked
          </h2>
          <p className="up-subtext">
            Regulators, accreditation bodies and global rankings that recognise the university.
          </p>
        </header>

        <ExpandablePartnerLogoGrid
          items={items}
          gridClassName="up-rec-grid"
          tileClassName="up-rec-tile"
          imageSizes="(max-width: 1023px) 33vw, 180px"
        />
      </div>
    </section>
  );
}

export function UniversityIndustryPartnersSection({
  items,
  headingId = "university-industry-partners-heading",
}: {
  readonly items: readonly UniversityPartnerLogoItem[];
  readonly headingId?: string | undefined;
}) {
  if (items.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className="up-section up-ind-section">
      <div className="up-inner">
        <header className="up-header">
          <p className="up-eyebrow">INDUSTRY PARTNERS</p>
          <h2 id={headingId} className="up-title">
            Learn with the industry
          </h2>
          <p className="up-subtext">
            Companies and institutions the university works with on projects, internships and
            training.
          </p>
        </header>

        <ExpandablePartnerLogoGrid
          items={items}
          gridClassName={items.length < 24 ? "up-ind-grid is-cols-8" : "up-ind-grid"}
          tileClassName="up-ind-tile"
          imageSizes="(max-width: 1023px) 33vw, 130px"
        />
      </div>
    </section>
  );
}

export function UniversityTrainingPartnersSection({
  items,
  headingId = "university-training-partners-heading",
}: {
  readonly items: readonly UniversityPartnerLogoItem[];
  readonly headingId?: string | undefined;
}) {
  if (items.length === 0) return null;

  const desktopCols = Math.max(1, Math.min(items.length, 5));

  return (
    <section aria-labelledby={headingId} className="up-section up-train-section">
      <div className="up-inner">
        <div className="up-train-card">
          <div className="up-train-left">
            <p className="up-eyebrow">TRAINING PARTNERS</p>
            <h2 id={headingId} className="up-train-title">
              Skills training with expert partners
            </h2>
            <div aria-hidden="true" className="up-train-bar" />
          </div>

          <div
            className="up-train-grid"
            style={{ "--up-train-cols": String(desktopCols) } as CSSProperties}
          >
            {items.map((item) => (
              <PartnerLogoTile
                key={`${item.name}-${item.logo}`}
                item={item}
                tileClassName="up-train-tile"
                imageSizes="(max-width: 1023px) 50vw, 160px"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Reusable, data-driven university sections for Recognition, Industry Partners,
 * and Training Partners. Renders nothing for any section whose array is empty.
 */
export function UniversityPartnerSections({
  university,
  profile,
  idPrefix = "",
}: UniversityPartnerSectionsProps) {
  const recognitions = cleanItems(profile.recognitions ?? university.recognitions);
  const industryPartners = cleanItems(profile.industryPartners ?? university.industryPartners);
  const trainingPartners = cleanItems(profile.trainingPartners ?? university.trainingPartners);

  if (
    recognitions.length === 0 &&
    industryPartners.length === 0 &&
    trainingPartners.length === 0
  ) {
    return null;
  }

  return (
    <div className="up-sections-stack">
      <UniversityRecognitionSection
        items={recognitions}
        headingId={`${idPrefix}university-recognition-heading`}
      />
      <UniversityIndustryPartnersSection
        items={industryPartners}
        headingId={`${idPrefix}university-industry-partners-heading`}
      />
      <UniversityTrainingPartnersSection
        items={trainingPartners}
        headingId={`${idPrefix}university-training-partners-heading`}
      />
    </div>
  );
}
