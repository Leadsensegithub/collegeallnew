/**
 * Decorative inline SVG illustrations for the scholarship eligibility modal:
 * - `ScholarshipSparkleIcon`: four-point sparkle badge emblem.
 * - `ScholarshipCapBooksIllustration`: graduation cap perched on stacked red & blue books.
 * - `ScholarshipCertificateIllustration`: scholarship scroll, graduation cap, medal, and gold coins.
 */

export function ScholarshipSparkleIcon({ size = 12 }: { readonly size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="shrink-0"
    >
      <path d="M8 1L9.7 6.3L15 8L9.7 9.7L8 15L6.3 9.7L1 8L6.3 6.3L8 1Z" fill="#ffd45a" />
    </svg>
  );
}

/**
 * Decorative 3D graduation cap resting on a stacked book duo (red & blue) for the
 * Scholarship Eligibility popup (desktop ~170px, mobile 70px).
 */
export function ScholarshipCapBooksIllustration({
  className,
}: {
  readonly className?: string | undefined;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 220 136"
      width={170}
      height={105}
      fill="none"
      className={className}
    >
      <defs>
        <linearGradient
          id="cb-sch116-blue-cover"
          x1="28"
          y1="86"
          x2="188"
          y2="122"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#2573f5" />
          <stop offset="100%" stopColor="#0940a8" />
        </linearGradient>
        <linearGradient
          id="cb-sch116-red-cover"
          x1="40"
          y1="62"
          x2="180"
          y2="96"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#f25757" />
          <stop offset="100%" stopColor="#c82333" />
        </linearGradient>
        <linearGradient
          id="cb-sch116-cap-top"
          x1="58"
          y1="14"
          x2="162"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1b3a8f" />
          <stop offset="100%" stopColor="#0a1647" />
        </linearGradient>
        <linearGradient
          id="cb-sch116-cap-band"
          x1="78"
          y1="42"
          x2="142"
          y2="66"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#142d78" />
          <stop offset="100%" stopColor="#09143d" />
        </linearGradient>
        <linearGradient
          id="cb-sch116-tassel"
          x1="158"
          y1="40"
          x2="168"
          y2="76"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffe173" />
          <stop offset="100%" stopColor="#e8970e" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="110" cy="126" rx="82" ry="8" fill="#5b4ec4" fillOpacity="0.16" />

      {/* Bottom Blue Book */}
      <path d="M32 95 L112 80 L190 96 L110 112 Z" fill="#083894" />
      <path d="M32 95 V110 L110 126 V112 Z" fill="url(#cb-sch116-blue-cover)" />
      <path
        d="M110 112 V126 L190 110 V96 Z"
        fill="#f8fafc"
        stroke="#cbd5e1"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M112 117 L186 102 M112 121 L186 106"
        stroke="#dbe3f0"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path d="M32 95 L110 112 L190 96" stroke="#60a5fa" strokeWidth="2.2" strokeLinejoin="round" />

      {/* Top Red Book */}
      <path d="M44 68 L114 55 L178 70 L108 84 Z" fill="url(#cb-sch116-red-cover)" />
      <path d="M44 68 V83 L108 98 V84 Z" fill="#b91c1c" />
      <path
        d="M108 84 V98 L178 83 V70 Z"
        fill="#ffffff"
        stroke="#e2e8f0"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M111 89 L174 75 M111 93 L174 79"
        stroke="#e2e8f0"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M44 68 L108 84 L178 70"
        stroke="#fca5a5"
        strokeOpacity="0.65"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Red Bookmark Ribbon */}
      <path d="M126 92 V108 L131 104 L136 108 V90 Z" fill="#ffc22a" />

      {/* Navy Graduation Cap Band */}
      <path
        d="M78 41 V58 C78 65 92.3 70 110 70 C127.7 70 142 65 142 58 V41 H78 Z"
        fill="url(#cb-sch116-cap-band)"
      />
      <path
        d="M78 55 C78 62 92.3 67 110 67 C127.7 67 142 62 142 55"
        stroke="#ffc22a"
        strokeOpacity="0.7"
        strokeWidth="1.6"
      />

      {/* Navy Mortarboard Diamond Top */}
      <path
        d="M110 12 L172 34 L110 56 L48 34 Z"
        fill="url(#cb-sch116-cap-top)"
        stroke="#3b5ec7"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M110 16 L162 34 L110 52 L58 34 Z"
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth="1"
        strokeLinejoin="round"
      />

      {/* Gold Center Button & Tassel */}
      <circle cx="110" cy="34" r="3.6" fill="#ffc22a" />
      <path
        d="M110 34 L156 44 V65"
        stroke="#ffc22a"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M151 64 H161 L163 77 H149 L151 64 Z" fill="url(#cb-sch116-tassel)" />
    </svg>
  );
}

/**
 * Decorative inline SVG illustrations for the Talk to a Counsellor modal:
 * - `CounsellorIllustration`: 300x196 gradient circle with person + headset, chat bubbles, and sparkles.
 * - `CounsellorMobileBadgeIcon`: 50x50 compact circle + person + headset emblem for the mobile banner.
 */
export function CounsellorIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 196"
      width={300}
      height={196}
      fill="none"
      className="h-auto w-full max-w-[300px] select-none"
    >
      <defs>
        <radialGradient id="cb-counsellor-glow" cx="50%" cy="50%" r="48%">
          <stop offset="0%" stopColor="#4f8eff" stopOpacity="0.44" />
          <stop offset="65%" stopColor="#2b64e8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0a1230" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="cb-counsellor-circle-grad"
          x1="150"
          y1="42"
          x2="150"
          y2="154"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#5b97ff" />
          <stop offset="100%" stopColor="#1c5de0" />
        </linearGradient>
        <clipPath id="cb-counsellor-circle-clip">
          <circle cx="150" cy="98" r="55" />
        </clipPath>
      </defs>

      {/* Soft radial blue glow behind */}
      <circle cx="150" cy="98" r="88" fill="url(#cb-counsellor-glow)" />

      {/* Faint ellipse ground shadow */}
      <ellipse cx="150" cy="176" rx="70" ry="7.5" fill="#050b24" fillOpacity="0.45" />

      {/* Blue gradient circle (r=56, white 50% stroke) holding person + yellow headset */}
      <circle
        cx="150"
        cy="98"
        r="56"
        fill="url(#cb-counsellor-circle-grad)"
        stroke="#ffffff"
        strokeOpacity="0.5"
        strokeWidth="2"
      />

      <g clipPath="url(#cb-counsellor-circle-clip)">
        {/* Person shoulders */}
        <path d="M111 155C113 130 128 119 150 119C172 119 187 130 189 155" fill="#ffffff" />
        {/* Person head */}
        <circle cx="150" cy="91" r="20" fill="#ffffff" />

        {/* Yellow (#ffc22a) headset arc band over head */}
        <path
          d="M126 91C126 76.5 136.5 66 150 66C163.5 66 174 76.5 174 91"
          stroke="#ffc22a"
          strokeWidth="4.8"
          strokeLinecap="round"
        />
        {/* Left & right ear cups */}
        <rect x="121" y="83" width="8.5" height="17" rx="4.25" fill="#ffc22a" />
        <rect x="170.5" y="83" width="8.5" height="17" rx="4.25" fill="#ffc22a" />
        {/* Thin mic boom ending in a dot */}
        <path
          d="M174 98C173.5 107.5 166.5 112 157 112.5"
          stroke="#ffc22a"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <circle cx="155.5" cy="112.5" r="3" fill="#ffc22a" />
      </g>

      {/* Re-stroke outer circle cleanly over clip edge */}
      <circle cx="150" cy="98" r="56" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="2" />

      {/* Top-left white chat bubble with three blue dots */}
      <g>
        <rect x="56" y="36" width="60" height="36" rx="12" fill="#ffffff" />
        <path d="M98 70L106 79L107 69Z" fill="#ffffff" />
        <circle cx="74" cy="54" r="3.4" fill="#1c5de0" />
        <circle cx="86" cy="54" r="3.4" fill="#1c5de0" />
        <circle cx="98" cy="54" r="3.4" fill="#1c5de0" />
      </g>

      {/* Bottom-right yellow chat bubble with dark-blue (#0a2a7a) check mark */}
      <g>
        <rect x="194" y="112" width="52" height="38" rx="12" fill="#ffc22a" />
        <path d="M204 147L196 156L197 144Z" fill="#ffc22a" />
        <path
          d="M210 131.5L217 138.5L231 124.5"
          stroke="#0a2a7a"
          strokeWidth="3.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Three 4-point sparkles (yellow and white) */}
      <path
        d="M236 46L238.5 53.5L246 56L238.5 58.5L236 66L233.5 58.5L226 56L233.5 53.5L236 46Z"
        fill="#ffd45a"
      />
      <path
        d="M68 126L70.2 132.8L77 135L70.2 137.2L68 144L65.8 137.2L59 135L65.8 132.8L68 126Z"
        fill="#ffffff"
        fillOpacity="0.88"
      />
      <path
        d="M196 34L197.6 38.4L202 40L197.6 41.6L196 46L194.4 41.6L190 40L194.4 38.4L196 34Z"
        fill="#ffffff"
        fillOpacity="0.8"
      />
    </svg>
  );
}

export function CounsellorMobileBadgeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 50 50"
      width={50}
      height={50}
      fill="none"
      className="size-[50px] shrink-0 select-none"
    >
      <defs>
        <linearGradient
          id="cb-counsellor-mob-circle"
          x1="25"
          y1="3"
          x2="25"
          y2="47"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#5b97ff" />
          <stop offset="100%" stopColor="#1c5de0" />
        </linearGradient>
        <clipPath id="cb-counsellor-mob-clip">
          <circle cx="25" cy="25" r="21.5" />
        </clipPath>
      </defs>

      <circle
        cx="25"
        cy="25"
        r="22"
        fill="url(#cb-counsellor-mob-circle)"
        stroke="#ffffff"
        strokeOpacity="0.5"
        strokeWidth="1.5"
      />

      <g clipPath="url(#cb-counsellor-mob-clip)">
        <path d="M9.5 47C10.5 37 16.5 32.5 25 32.5C33.5 32.5 39.5 37 40.5 47" fill="#ffffff" />
        <circle cx="25" cy="22" r="8" fill="#ffffff" />

        {/* Yellow headset */}
        <path
          d="M15.4 22C15.4 16.2 19.6 12 25 12C30.4 12 34.6 16.2 34.6 22"
          stroke="#ffc22a"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect x="13" y="18.8" width="3.6" height="7" rx="1.8" fill="#ffc22a" />
        <rect x="33.4" y="18.8" width="3.6" height="7" rx="1.8" fill="#ffc22a" />
        <path
          d="M35 25C34.8 29 31.8 30.8 28 31"
          stroke="#ffc22a"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="27.3" cy="31" r="1.4" fill="#ffc22a" />
      </g>

      <circle cx="25" cy="25" r="22" stroke="#ffffff" strokeOpacity="0.5" strokeWidth="1.5" />
    </svg>
  );
}

/**
 * Decorative inline SVG illustrations for the Apply Now programme popup:
 * - `ApplicationIllustration`: 300x196 application sheet, yellow graduation cap, green verified badge, and sparkles.
 * - `ApplicationMobileBadgeIcon`: 54x48 compact application sheet + graduation cap + check badge for mobile banner.
 */
export function ApplicationIllustration() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 196"
      width={300}
      height={196}
      fill="none"
      className="h-auto w-full max-w-[300px] select-none"
    >
      <defs>
        <radialGradient id="cb-app-glow" cx="50%" cy="52%" r="48%">
          <stop offset="0%" stopColor="#4f8eff" stopOpacity="0.42" />
          <stop offset="65%" stopColor="#2b64e8" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#0a1230" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="cb-app-sheet"
          x1="150"
          y1="36"
          x2="150"
          y2="176"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#f4f8ff" />
        </linearGradient>
        <linearGradient
          id="cb-app-cap"
          x1="86"
          y1="14"
          x2="150"
          y2="54"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#ffd95a" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      {/* Soft radial blue glow behind */}
      <circle cx="150" cy="106" r="88" fill="url(#cb-app-glow)" />

      {/* Faint ground shadow */}
      <ellipse cx="150" cy="182" rx="76" ry="7.5" fill="#050b24" fillOpacity="0.45" />

      {/* White application-form sheet */}
      <rect
        x="82"
        y="40"
        width="136"
        height="136"
        rx="16"
        fill="url(#cb-app-sheet)"
        stroke="#dbeafe"
        strokeWidth="1.6"
      />

      {/* Light-blue header band */}
      <path
        d="M82 56C82 47.1634 89.1634 40 98 40H202C210.837 40 218 47.1634 218 56V76H82V56Z"
        fill="#e3eeff"
      />
      {/* Small blue avatar dot & two text lines inside header */}
      <circle cx="104" cy="58" r="9.5" fill="#1c5de0" />
      <rect x="120" y="52" width="58" height="5" rx="2.5" fill="#5b97ff" />
      <rect x="120" y="61" width="38" height="4" rx="2" fill="#9cc0ff" />

      {/* Three pale-blue (#eef3ff) field bars */}
      <rect x="96" y="88" width="108" height="13" rx="6" fill="#eef3ff" />
      <rect x="96" y="108" width="108" height="13" rx="6" fill="#eef3ff" />
      <rect x="96" y="128" width="84" height="13" rx="6" fill="#eef3ff" />

      {/* Blue (#1c5de0) CTA button bar with arrow */}
      <rect x="96" y="149" width="108" height="17" rx="7" fill="#1c5de0" />
      <rect x="116" y="155.5" width="44" height="4" rx="2" fill="#ffffff" fillOpacity="0.92" />
      <path
        d="M174 157.5H185M181.5 154L185 157.5L181.5 161"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Yellow (#ffc22a) graduation cap on top */}
      <path d="M92 31V41C92 45 104 48.2 118 48.2C132 48.2 144 45 144 41V31H92Z" fill="#e59a0c" />
      <path
        d="M118 12L155 26L118 40L81 26L118 12Z"
        fill="url(#cb-app-cap)"
        stroke="#fff3c4"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <circle cx="118" cy="26" r="2.2" fill="#fffbeb" />
      <path d="M118 26L143 34V47" stroke="#ffd45a" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="143" cy="49.5" r="3" fill="#ffd45a" />

      {/* Green (#0f9b63) verified check circle at right edge */}
      <circle cx="216" cy="128" r="21" fill="#0f9b63" stroke="#ffffff" strokeWidth="3" />
      <path
        d="M207 128.5L213.2 134.5L225.5 122"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Sparkles (yellow and white) */}
      <path
        d="M58 76L60.8 84.2L69 87L60.8 89.8L58 98L55.2 89.8L47 87L55.2 84.2L58 76Z"
        fill="#ffd45a"
      />
      <path
        d="M244 52L246.4 59.6L254 62L246.4 64.4L244 72L241.6 64.4L234 62L241.6 59.6L244 52Z"
        fill="#ffffff"
        fillOpacity="0.9"
      />
      <path
        d="M66 136L68 142L74 144L68 146L66 152L64 146L58 144L64 142L66 136Z"
        fill="#ffffff"
        fillOpacity="0.78"
      />
      <path
        d="M254 148L255.6 152.4L260 154L255.6 155.6L254 160L252.4 155.6L248 154L252.4 152.4L254 148Z"
        fill="#ffd45a"
      />
    </svg>
  );
}

export function ApplicationMobileBadgeIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 54 48"
      width={54}
      height={48}
      fill="none"
      className="h-[48px] w-[54px] shrink-0 select-none"
    >
      {/* Mini white application-form sheet */}
      <rect
        x="8"
        y="9"
        width="32"
        height="34"
        rx="5.5"
        fill="#ffffff"
        stroke="#dbeafe"
        strokeWidth="1.2"
      />
      <path
        d="M8 14.5C8 11.4624 10.4624 9 13.5 9H34.5C37.5376 9 40 11.4624 40 14.5V18H8V14.5Z"
        fill="#dbeafe"
      />
      <circle cx="14" cy="13.5" r="2.2" fill="#1c5de0" />
      <rect x="18" y="12.2" width="14" height="2.4" rx="1.2" fill="#5b97ff" />
      <rect x="12" y="21.5" width="24" height="3.5" rx="1.75" fill="#eef3ff" />
      <rect x="12" y="27.5" width="20" height="3.5" rx="1.75" fill="#eef3ff" />
      <rect x="12" y="34" width="20" height="5" rx="2.5" fill="#1c5de0" />

      {/* Yellow graduation cap at top left */}
      <path d="M18 1.5L30 6L18 10.5L6 6L18 1.5Z" fill="#ffc22a" />
      <path d="M18 6L26 8.5V12.5" stroke="#ffd45a" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="26" cy="13.3" r="1.2" fill="#ffd45a" />

      {/* Green verified check circle at right edge */}
      <circle cx="41.5" cy="31.5" r="8.5" fill="#0f9b63" stroke="#ffffff" strokeWidth="1.8" />
      <path
        d="M37.8 31.7L40.3 34.2L45.4 29"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Rolled scholarship scroll topped with a navy graduation cap, gold medal, and stacked coins
 * for the Design Board 122 gift-style success card.
 */
export function ScholarshipCertificateIllustration({
  className,
}: {
  readonly className?: string | undefined;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 116 96"
      width={104}
      height={86}
      fill="none"
      className={className}
    >
      {/* Left & right yellow 4-point sparkles */}
      <path
        d="M16 25 L17.3 29.2 L21.5 30.5 L17.3 31.8 L16 36 L14.7 31.8 L10.5 30.5 L14.7 29.2 Z"
        fill="#ffc22a"
      />
      <path
        d="M98 20 L99 23.2 L102.2 24.2 L99 25.2 L98 28.4 L97 25.2 L93.8 24.2 L97 23.2 Z"
        fill="#ffc22a"
      />

      {/* Ground shadow */}
      <ellipse cx="58" cy="87" rx="34" ry="4" fill="#0b1b4d" fillOpacity="0.1" />

      {/* Rolled scroll body */}
      <rect
        x="29"
        y="34"
        width="54"
        height="48"
        rx="4"
        fill="#fffaf0"
        stroke="#e8dcc0"
        strokeWidth="1.2"
      />
      {/* Top & bottom rolled parchment cylinders */}
      <rect
        x="25"
        y="31"
        width="62"
        height="7"
        rx="3.5"
        fill="#f6e6ba"
        stroke="#dfc78b"
        strokeWidth="1.1"
      />
      <rect
        x="25"
        y="79"
        width="62"
        height="7"
        rx="3.5"
        fill="#f1dca4"
        stroke="#d9bd78"
        strokeWidth="1.1"
      />

      {/* Tiny certificate lines */}
      <rect x="40" y="42" width="32" height="3.2" rx="1.6" fill="#0b57d0" fillOpacity="0.4" />
      <rect x="37" y="48.5" width="38" height="2.4" rx="1.2" fill="#cbd5e1" />
      <rect x="42" y="53.5" width="28" height="2.4" rx="1.2" fill="#cbd5e1" />

      {/* Red-ribbon gold star medal */}
      <path d="M51 69 L48.5 81 L54 78.2 L56 81 V69 Z" fill="#e53a3a" />
      <path d="M56 69 V81 L58 78.2 L63.5 81 L61 69 Z" fill="#c82333" />
      <circle cx="56" cy="65.5" r="8.5" fill="#ffc22a" stroke="#e8970e" strokeWidth="1.2" />
      <circle cx="56" cy="65.5" r="5.8" fill="#ffe173" />
      <polygon
        points="56,61.6 57.1,64 59.8,64.3 57.8,66 58.3,68.6 56,67.3 53.7,68.6 54.2,66 52.2,64.3 54.9,64"
        fill="#d97706"
      />

      {/* Gold stacked coins bottom right */}
      <g>
        <ellipse cx="83" cy="80" rx="10" ry="3.6" fill="#e8970e" />
        <ellipse
          cx="83"
          cy="78.2"
          rx="10"
          ry="3.6"
          fill="#ffc22a"
          stroke="#fff3c4"
          strokeWidth="0.7"
        />
        <ellipse cx="83" cy="74.6" rx="10" ry="3.6" fill="#e8970e" />
        <ellipse
          cx="83"
          cy="72.8"
          rx="10"
          ry="3.6"
          fill="#ffd45a"
          stroke="#fff3c4"
          strokeWidth="0.7"
        />
        <ellipse cx="83" cy="69.2" rx="10" ry="3.6" fill="#e8970e" />
        <ellipse
          cx="83"
          cy="67.4"
          rx="10"
          ry="3.6"
          fill="#ffe47a"
          stroke="#fff7d6"
          strokeWidth="0.7"
        />
      </g>

      {/* Navy graduation cap perched on top of scroll */}
      <path d="M41 21 V29 C41 32.5 47.7 35 56 35 C64.3 35 71 32.5 71 29 V21 H41 Z" fill="#0f256e" />
      <path
        d="M56 7 L82 17 L56 27 L30 17 Z"
        fill="#173491"
        stroke="#3b5ec7"
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <circle cx="56" cy="17" r="2" fill="#ffc22a" />
      <path d="M56 17 L74.5 22.5 V34" stroke="#ffc22a" strokeWidth="2" strokeLinecap="round" />
      <circle cx="74.5" cy="35.5" r="2.3" fill="#ffc22a" />
    </svg>
  );
}
