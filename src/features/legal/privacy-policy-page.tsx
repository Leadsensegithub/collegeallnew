import { LegalDocumentPage } from "./legal-document-page";
import { PRIVACY_POLICY_META, PRIVACY_POLICY_SECTIONS } from "./privacy-policy-data";

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      currentPath="/privacy-policy/"
      headingId="privacy-policy-title"
      title={PRIVACY_POLICY_META.title}
      badgeLabel="Legal & Privacy"
      badgeIcon="shield"
      lastUpdatedLabel={PRIVACY_POLICY_META.lastUpdatedLabel}
      lastUpdatedIso={PRIVACY_POLICY_META.lastUpdatedIso}
      introductionParagraphs={PRIVACY_POLICY_META.introductionParagraphs}
      highlightSecondIntro
      tocAriaLabel="Privacy policy sections"
      tocHeading="Policy Contents"
      sections={PRIVACY_POLICY_SECTIONS}
    />
  );
}
