/**
 * Contact page configuration.
 * Phone & email match the verified CollegeAll contact details used in `footer.tsx`
 * and `scholarship-page-data.ts`.
 */
export const CONTACT_INFO = {
  phoneDisplay: "+91 82205 88088",
  phoneHref: "tel:+918220588088",
  emailDisplay: "info@collegeall.com",
  emailHref: "mailto:info@collegeall.com",
  // TODO: Confirm official CollegeAll counselling hours before production release.
  workingHoursDisplay: "Mon – Sat, 10:00 AM – 6:00 PM",
  officeSummary: "Meet our counsellors in person for detailed guidance and support.",
  // TODO: Add the verified Google Maps URL for the CollegeAll office here (opens in a new tab).
  mapUrl: null as string | null,
} as const;

export const CONTACT_WHY_ITEMS = [
  "Personalised Guidance",
  "Quick & Reliable Support",
  "End-to-End Assistance",
] as const;
