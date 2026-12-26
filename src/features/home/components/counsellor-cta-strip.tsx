import { notoSansTamil } from "@/app/fonts";
import { cn } from "@/utils/cn";

import { CounsellorAvatar, CounsellorCtaButton } from "./counsellor-cta-strip-client";
import "./counsellor-cta-strip.css";

const COUNSELLORS: readonly { src: string }[] = [
  { src: "/images/counsellors/counsellor-1.jpg" },
  { src: "/images/counsellors/counsellor-2.jpg" },
  { src: "/images/counsellors/counsellor-3.jpg" },
] as const;

const CTA_COPY = {
  beforeHighlight: "மேலும் பல்கலைக்கழகங்கள் மற்றும் கல்வி உதவித்தொகை (",
  highlight: "Scholarship",
  afterHighlight: ") விவரங்களைப் பெற, எங்கள் கல்வி ஆலோசகரைத் தயங்காமல் தொடர்புகொள்ளுங்கள்!",
  buttonLabel: "தொடர்பு கொள்ளுங்கள்",
} as const;

/**
 * Slim homepage banner encouraging students in Tamil to reach out to CollegeAll's
 * admission counsellors, rendered directly after the Admission Journey section.
 */
export function CounsellorCtaStrip() {
  return (
    <section
      aria-label="Contact a counsellor"
      className={cn("ccs-section", notoSansTamil.variable)}
    >
      <div className="ccs-container">
        <div className="ccs-strip">
          <div className="ccs-avatars" aria-hidden="true">
            {COUNSELLORS.map((counsellor, index) => (
              <div key={counsellor.src} className="ccs-avatar-slot">
                <div className="ccs-avatar-circle">
                  <CounsellorAvatar src={counsellor.src} />
                </div>
                {index === COUNSELLORS.length - 1 ? <span className="ccs-online-dot" /> : null}
              </div>
            ))}
          </div>

          <p lang="ta" className="ccs-text">
            {CTA_COPY.beforeHighlight}
            <span lang="en" className="ccs-highlight">
              {CTA_COPY.highlight}
            </span>
            {CTA_COPY.afterHighlight}
          </p>

          <CounsellorCtaButton label={CTA_COPY.buttonLabel} />
        </div>
      </div>
    </section>
  );
}
