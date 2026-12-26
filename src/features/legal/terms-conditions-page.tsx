import { LegalDocumentPage } from "./legal-document-page";
import { TERMS_CONDITIONS_META, TERMS_CONDITIONS_SECTIONS } from "./terms-conditions-data";

export function TermsConditionsPage() {
  return (
    <LegalDocumentPage
      currentPath="/terms-condition/"
      headingId="terms-conditions-title"
      title={TERMS_CONDITIONS_META.title}
      badgeLabel="Terms & Platform Usage"
      badgeIcon="file-text"
      introductionParagraphs={TERMS_CONDITIONS_META.introductionParagraphs}
      tocAriaLabel="Terms and Conditions sections"
      tocHeading="Terms Contents"
      sections={TERMS_CONDITIONS_SECTIONS}
      closingNote={TERMS_CONDITIONS_META.closingNote}
    />
  );
}
