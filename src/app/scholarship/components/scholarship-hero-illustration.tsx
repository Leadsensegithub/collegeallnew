export function ScholarshipHeroSvg() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 280"
      width={360}
      height={280}
      fill="none"
      className="sp-hero-svg"
    >
      <defs>
        <linearGradient id="sp-cert-paper" x1="100" y1="62" x2="255" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#eef4ff" />
        </linearGradient>
        <linearGradient id="sp-cap-top" x1="120" y1="20" x2="240" y2="75" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1e44b5" />
          <stop offset="100%" stopColor="#081a54" />
        </linearGradient>
        <linearGradient id="sp-medal-gold" x1="164" y1="152" x2="196" y2="188" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffe37a" />
          <stop offset="100%" stopColor="#e59a0b" />
        </linearGradient>
      </defs>

      {/* Soft Aura */}
      <circle cx="182" cy="146" r="108" fill="#ffffff" fillOpacity="0.08" />
      <circle cx="182" cy="146" r="78" fill="#ffffff" fillOpacity="0.08" />

      {/* Ground Shadow */}
      <ellipse cx="182" cy="246" rx="108" ry="12" fill="#041038" fillOpacity="0.42" />

      {/* Certificate Scroll / Card */}
      <rect
        x="96"
        y="66"
        width="168"
        height="160"
        rx="16"
        fill="url(#sp-cert-paper)"
        stroke="#dbe7ff"
        strokeWidth="2"
      />
      <rect
        x="108"
        y="78"
        width="144"
        height="136"
        rx="10"
        stroke="#bfd3fb"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Header Banner inside Certificate */}
      <rect x="122" y="92" width="116" height="24" rx="12" fill="#0b57d0" />
      <text
        x="180"
        y="108"
        textAnchor="middle"
        fill="#ffffff"
        fontSize="10.5"
        fontWeight="800"
        letterSpacing="1.6"
        fontFamily="Poppins, sans-serif"
      >
        SCHOLARSHIP
      </text>

      {/* Certificate Lines */}
      <rect x="128" y="128" width="104" height="6" rx="3" fill="#c7d8fa" />
      <rect x="140" y="140" width="80" height="5" rx="2.5" fill="#dde8fe" />

      {/* Red Ribbon + Gold Medal */}
      <path d="M170 180 L163 206 L176 199 L180 206 V180 Z" fill="#e53a3a" />
      <path d="M180 180 V206 L184 199 L197 206 L190 180 Z" fill="#c42424" />
      <circle
        cx="180"
        cy="170"
        r="19"
        fill="url(#sp-medal-gold)"
        stroke="#ffffff"
        strokeWidth="2.5"
      />
      <circle cx="180" cy="170" r="13.5" fill="#ffd84a" />
      <polygon
        points="180,161 182.6,166.6 188.8,167.4 184.2,171.6 185.4,177.8 180,174.7 174.6,177.8 175.8,171.6 171.2,167.4 177.4,166.6"
        fill="#c27803"
      />

      {/* Graduation Cap Perched Above */}
      <path
        d="M144 49 V68 C144 76 160 82 180 82 C200 82 216 76 216 68 V49 H144 Z"
        fill="#0b1f66"
        stroke="#3b6ce0"
        strokeWidth="1.5"
      />
      <path
        d="M180 18 L244 42 L180 66 L116 42 Z"
        fill="url(#sp-cap-top)"
        stroke="#73a4ff"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="180" cy="42" r="4" fill="#ffc22a" />
      <path
        d="M180 42 L228 53 V74"
        stroke="#ffc22a"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M223 73 H233 L235 85 H221 L223 73 Z" fill="#ffc22a" />

      {/* Stacked Rupee Coins Left */}
      <g>
        <ellipse cx="78" cy="214" rx="22" ry="7.5" fill="#d97706" />
        <ellipse cx="78" cy="209" rx="22" ry="7.5" fill="#ffc22a" stroke="#fff5cc" strokeWidth="1" />
        <ellipse cx="78" cy="201" rx="22" ry="7.5" fill="#d97706" />
        <ellipse cx="78" cy="196" rx="22" ry="7.5" fill="#ffd45a" stroke="#fff5cc" strokeWidth="1" />
        <circle cx="78" cy="176" r="18" fill="#ffc22a" stroke="#fff3c4" strokeWidth="2" />
        <circle cx="78" cy="176" r="13" fill="#ffdf6b" />
        <text
          x="78"
          y="181.5"
          textAnchor="middle"
          fill="#92400e"
          fontSize="16"
          fontWeight="800"
          fontFamily="Poppins, sans-serif"
        >
          ₹
        </text>
      </g>

      {/* Stacked Rupee Coins Right */}
      <g>
        <ellipse cx="282" cy="216" rx="20" ry="7" fill="#d97706" />
        <ellipse cx="282" cy="211" rx="20" ry="7" fill="#ffc22a" stroke="#fff5cc" strokeWidth="1" />
        <circle cx="282" cy="190" r="16" fill="#ffc22a" stroke="#fff3c4" strokeWidth="2" />
        <circle cx="282" cy="190" r="11.5" fill="#ffdf6b" />
        <text
          x="282"
          y="195"
          textAnchor="middle"
          fill="#92400e"
          fontSize="14"
          fontWeight="800"
          fontFamily="Poppins, sans-serif"
        >
          ₹
        </text>
      </g>

      {/* Sparkles */}
      <path
        d="M66 96 L70 108 L82 112 L70 116 L66 128 L62 116 L50 112 L62 108 Z"
        fill="#ffd45a"
      />
      <path
        d="M294 84 L297 93 L306 96 L297 99 L294 108 L291 99 L282 96 L291 93 Z"
        fill="#ffffff"
        fillOpacity="0.92"
      />
      <path
        d="M292 140 L294 146 L300 148 L294 150 L292 156 L290 150 L284 148 L290 146 Z"
        fill="#ffd45a"
      />
      <path
        d="M72 142 L74 147 L79 149 L74 151 L72 156 L70 151 L65 149 L70 147 Z"
        fill="#ffffff"
        fillOpacity="0.82"
      />
    </svg>
  );
}
