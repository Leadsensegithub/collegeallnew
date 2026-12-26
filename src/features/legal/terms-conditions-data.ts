import type { LegalSection } from "./legal-document-page";

export const TERMS_CONDITIONS_META = {
  title: "Terms & Conditions",
  introductionParagraphs: [
    "Please read these Terms and Conditions carefully before using CollegeAll.",
  ],
  closingNote:
    "If you do not agree with any part of these terms, please discontinue use of our website immediately.",
} as const;

export const TERMS_CONDITIONS_SECTIONS: readonly LegalSection[] = [
  {
    id: "introduction",
    number: 1,
    title: "Introduction",
    paragraphs: [
      "Welcome to CollegeAll. By accessing or using our platform, you agree to be bound by the following terms and conditions. Please read them carefully.",
    ],
  },
  {
    id: "website-ownership-and-operation",
    number: 2,
    title: "Website Ownership and Operation",
    paragraphs: [
      "CollegeAll.com is owned and operated by LeadSense Media India Pvt. Ltd. (“LeadSense Media,” “we,” “us,” or “our”).",
      "LeadSense Media is responsible for the operation, management and maintenance of the CollegeAll platform, which provides information about educational programs, universities, admissions and related services.",
      "Unless otherwise stated, the website’s original content, including its text, graphics, design elements, software and other materials created or commissioned by LeadSense Media, is owned by LeadSense Media and protected by applicable intellectual property laws.",
      "Certain university names, logos, trademarks, program information, images and other materials displayed on CollegeAll may belong to their respective universities, institutions, partners or third-party owners. Such materials remain the property of their respective owners and are used subject to applicable permissions, licences or other lawful rights.",
      "The CollegeAll name, website, branding and original platform materials may not be copied, reproduced, distributed or used commercially without prior written authorization from LeadSense Media, except where permitted by applicable law.",
      "The operation of CollegeAll as an educational information and discovery platform does not, by itself, imply that LeadSense Media owns, operates or represents every university or educational institution featured on the website.",
    ],
  },
  {
    id: "use-of-service",
    number: 3,
    title: "Use of Service",
    paragraphs: [
      "CollegeAll is for personal and non-commercial use only unless expressly authorized by us. Any other use requires prior written permission.",
    ],
  },
  {
    id: "user-conduct",
    number: 4,
    title: "User Conduct",
    paragraphs: ["You agree not to:"],
    items: [
      {
        text: "Upload, post, or transmit any material that is harmful, offensive, or violates any law or regulation.",
      },
      {
        text: "Attempt to gain unauthorized access to our systems or another user's account.",
      },
      {
        text: "Use automated means to access or scrape our content without permission.",
      },
    ],
  },
  {
    id: "content-ownership",
    number: 5,
    title: "Content Ownership",
    paragraphs: [
      "All content, including but not limited to text, images, software, and graphics, is the property of CollegeAll or its licensors and protected by intellectual property laws. You may not use, copy, or distribute our content without explicit permission, unless clearly stated otherwise. (See also the Website Ownership and Operation section above.)",
    ],
  },
  {
    id: "privacy-policy",
    number: 6,
    title: "Privacy Policy",
    paragraphs: [
      {
        prefix:
          "We are committed to protecting your privacy. Any personal information you provide is collected, used, and disclosed according to our ",
        link: { label: "Privacy Policy", href: "/privacy-policy/" },
        suffix: ".",
      },
    ],
  },
  {
    id: "account-responsibility",
    number: 7,
    title: "Account Responsibility",
    paragraphs: [
      "You are responsible for maintaining the confidentiality of your login credentials and for any activity under your account. Notify us immediately of any unauthorized use.",
    ],
  },
  {
    id: "third-party-links",
    number: 8,
    title: "Third-Party Links",
    paragraphs: [
      "Our platform may contain links to third-party websites or services. We are not responsible for the content or practices of those sites. Access them at your own risk.",
    ],
  },
  {
    id: "termination",
    number: 9,
    title: "Termination",
    paragraphs: [
      "We reserve the right to suspend or terminate your access to the platform at our discretion, especially if you violate these terms.",
    ],
  },
  {
    id: "disclaimer-of-warranties",
    number: 10,
    title: "Disclaimer of Warranties",
    paragraphs: [
      'CollegeAll is provided "as is" without warranties of any kind. We do not guarantee uninterrupted or error-free service.',
    ],
  },
  {
    id: "limitation-of-liability",
    number: 11,
    title: "Limitation of Liability",
    paragraphs: [
      "To the fullest extent permitted by law, CollegeAll shall not be liable for any damages resulting from your use of or inability to use the platform.",
    ],
  },
  {
    id: "changes",
    number: 12,
    title: "Changes",
    paragraphs: [
      "We reserve the right to update or modify these Terms and Conditions at any time without prior notice. Continued use of the platform after such changes constitutes your acceptance of the new terms.",
    ],
  },
];
