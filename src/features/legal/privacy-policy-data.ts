export interface PrivacyPolicyListItem {
  readonly label?: string;
  readonly text: string;
}

export interface PrivacyPolicyContactLink {
  readonly label: string;
  readonly email: string;
}

export interface PrivacyPolicySection {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly items?: readonly PrivacyPolicyListItem[];
  readonly contact?: PrivacyPolicyContactLink;
}

export const PRIVACY_POLICY_META = {
  title: "Privacy Policy",
  lastUpdatedLabel: "December 24, 2025",
  lastUpdatedIso: "2025-12-24",
  introductionParagraphs: [
    "CollegeAll.com offers online MBA, MCA, and BBA programmes from universities in India. We are committed to protecting user privacy. This policy explains how we collect, use, and safeguard information when visitors use our website.",
    "By using CollegeAll.com, you consent to the practices described in this policy.",
  ],
} as const;

export const PRIVACY_POLICY_SECTIONS: readonly PrivacyPolicySection[] = [
  {
    id: "information-we-collect",
    number: 1,
    title: "Information We Collect",
    paragraphs: ["We may collect the following information when you visit or use CollegeAll.com:"],
    items: [
      {
        label: "Personal information",
        text: "Name, email, phone number, educational history, programme interests, and uploaded documents.",
      },
      {
        label: "Automatically collected information",
        text: "IP address, device type, browser information, pages visited, and cookies.",
      },
    ],
  },
  {
    id: "how-we-use-your-information",
    number: 2,
    title: "How We Use Your Information",
    paragraphs: ["Your information is used to:"],
    items: [
      { text: "Help students explore and apply for online programmes." },
      { text: "Manage accounts and communications." },
      { text: "Improve and personalise services." },
      { text: "Send important updates." },
    ],
  },
  {
    id: "cookies-and-tracking",
    number: 3,
    title: "Cookies & Tracking",
    paragraphs: [
      "We use cookies and similar technologies to improve user experience, remember preferences, and improve website functionality.",
      "You can disable cookies through your browser settings, though some features of the website may not function properly.",
    ],
  },
  {
    id: "how-we-share-information",
    number: 4,
    title: "How We Share Information",
    paragraphs: ["We share information only with:"],
    items: [
      {
        text: "Service providers supporting website operations, hosting, and email delivery.",
      },
      {
        text: "Legal and compliance requirements, where disclosure is required by law.",
      },
      {
        text: "Aggregated information for analysis and insights.",
      },
    ],
  },
  {
    id: "data-security-and-storage",
    number: 5,
    title: "Data Security & Storage",
    paragraphs: [
      "We store information on secure servers with SSL encryption and maintain reasonable security measures to help protect your data. While we work to safeguard personal information, no online transmission or storage system is 100% secure.",
    ],
  },
  {
    id: "your-rights",
    number: 6,
    title: "Your Rights",
    paragraphs: [
      "You can request access to, correction of, or deletion of your personal information.",
    ],
    contact: {
      label: "Contact",
      email: "privacy@collegeall.com",
    },
  },
  {
    id: "third-party-links",
    number: 7,
    title: "Third-Party Links",
    paragraphs: [
      "Our website may contain links to external websites. Those websites operate under their own privacy practices, and CollegeAll is not responsible for their content or privacy policies.",
    ],
  },
  {
    id: "changes-to-this-policy",
    number: 8,
    title: "Changes to This Policy",
    paragraphs: [
      "We may update this Privacy Policy periodically. Any changes will be posted on this page with the revised update date.",
    ],
  },
  {
    id: "contact-us",
    number: 9,
    title: "Contact Us",
    paragraphs: ["If you have any questions about this Privacy Policy, please reach out to us:"],
    contact: {
      label: "Email",
      email: "contact@collegeall.com",
    },
  },
];
