export function ScholarshipHeroJarSvg({ className }: { readonly className?: string }) {
  return (
    <svg
      role="img"
      aria-label="Scholarship opportunities 2026-27 jar with graduation cap"
      viewBox="0 0 320 464"
      width={300}
      height={464}
      fill="none"
      className={className}
    >
      <defs>
        <radialGradient
          id="sp-jar-aura"
          cx="50%"
          cy="48%"
          r="50%"
          fx="50%"
          fy="48%"
        >
          <stop offset="0%" stopColor="#3fa9ff" stopOpacity="0.45" />
          <stop offset="55%" stopColor="#0a78cc" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#012044" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="sp-jar-glass"
          x1="78"
          y1="176"
          x2="242"
          y2="412"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#dff1ff" stopOpacity="0.58" />
          <stop offset="32%" stopColor="#7cc4ff" stopOpacity="0.24" />
          <stop offset="72%" stopColor="#bfe2ff" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0.46" />
        </linearGradient>
        <linearGradient
          id="sp-jar-cap-top"
          x1="68"
          y1="62"
          x2="252"
          y2="146"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1e3f98" />
          <stop offset="100%" stopColor="#07153d" />
        </linearGradient>
        <linearGradient
          id="sp-jar-cap-band"
          x1="106"
          y1="120"
          x2="214"
          y2="174"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#132c73" />
          <stop offset="100%" stopColor="#050e2b" />
        </linearGradient>
        <linearGradient
          id="sp-jar-gold"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop offset="0%" stopColor="#ffe878" />
          <stop offset="100%" stopColor="#df9208" />
        </linearGradient>
        <linearGradient
          id="sp-jar-label"
          x1="88"
          y1="268"
          x2="232"
          y2="348"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#fffdf6" />
          <stop offset="100%" stopColor="#f0ead6" />
        </linearGradient>
        <linearGradient
          id="sp-jar-note"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#6ee7b7" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient
          id="sp-jar-note-alt"
          x1="0"
          y1="0"
          x2="0"
          y2="1"
        >
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>

      {/* Soft ambient glow */}
      <ellipse cx="160" cy="252" rx="146" ry="164" fill="url(#sp-jar-aura)" />

      {/* Ground contact shadow on warm surface */}
      <ellipse cx="160" cy="432" rx="126" ry="16" fill="#0a0602" fillOpacity="0.52" />
      <ellipse cx="160" cy="429" rx="92" ry="10" fill="#1e0f04" fillOpacity="0.45" />

      {/* Stacked academic books behind/left of base */}
      <g>
        <path
          d="M28 400 L118 388 L142 406 L52 422 Z"
          fill="#1b4ed8"
          stroke="#60a5fa"
          strokeWidth="1"
        />
        <path d="M28 400 V419 L52 436 V422 Z" fill="#0f2f8a" />
        <path d="M52 422 V436 L142 420 V406 Z" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1" />
        <path d="M55 426 L138 411 M55 430 L138 415" stroke="#cbd5e1" strokeWidth="1" />

        <path
          d="M36 382 L114 371 L134 388 L56 401 Z"
          fill="#dc2626"
          stroke="#fca5a5"
          strokeWidth="1"
        />
        <path d="M36 382 V399 L56 414 V401 Z" fill="#991b1b" />
        <path d="M56 401 V414 L134 400 V388 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
        <path d="M59 405 L130 392 M59 409 L130 396" stroke="#e2e8f0" strokeWidth="1" />
      </g>

      {/* Glass jar back body */}
      <path
        d="M94 176 H226 C244 176 254 194 254 218 V390 C254 414 236 426 206 426 H114 C84 426 66 414 66 390 V218 C66 194 76 176 94 176 Z"
        fill="#08326e"
        fillOpacity="0.62"
      />

      {/* Rolled banknotes inside jar */}
      <g>
        <rect
          x="84"
          y="222"
          width="36"
          height="168"
          rx="12"
          transform="rotate(-9 102 306)"
          fill="url(#sp-jar-note)"
          stroke="#a7f3d0"
          strokeWidth="1.2"
        />
        <rect
          x="114"
          y="206"
          width="42"
          height="196"
          rx="13"
          transform="rotate(-2 135 304)"
          fill="url(#sp-jar-note-alt)"
          stroke="#bfdbfe"
          strokeWidth="1.2"
        />
        <rect
          x="148"
          y="214"
          width="40"
          height="188"
          rx="12"
          transform="rotate(5 168 308)"
          fill="url(#sp-jar-note)"
          stroke="#a7f3d0"
          strokeWidth="1.2"
        />
        <rect
          x="184"
          y="228"
          width="38"
          height="164"
          rx="12"
          transform="rotate(11 203 310)"
          fill="url(#sp-jar-note-alt)"
          stroke="#bfdbfe"
          strokeWidth="1.2"
        />
        {/* Rolled note top ovals */}
        <ellipse
          cx="91"
          cy="226"
          rx="17"
          ry="6"
          transform="rotate(-9 91 226)"
          fill="#d1fae5"
          stroke="#047857"
          strokeWidth="1.4"
        />
        <ellipse
          cx="132"
          cy="210"
          rx="19"
          ry="6.5"
          transform="rotate(-2 132 210)"
          fill="#dbeafe"
          stroke="#1e40af"
          strokeWidth="1.4"
        />
        <ellipse
          cx="176"
          cy="218"
          rx="18"
          ry="6"
          transform="rotate(5 176 218)"
          fill="#d1fae5"
          stroke="#047857"
          strokeWidth="1.4"
        />
        <ellipse
          cx="216"
          cy="232"
          rx="17"
          ry="6"
          transform="rotate(11 216 232)"
          fill="#dbeafe"
          stroke="#1e40af"
          strokeWidth="1.4"
        />
      </g>

      {/* Gold coins heaped inside jar bottom */}
      <g>
        <ellipse cx="96" cy="402" rx="22" ry="9" fill="#d97706" />
        <ellipse cx="96" cy="396" rx="22" ry="9" fill="url(#sp-jar-gold)" />
        <ellipse cx="136" cy="408" rx="24" ry="9.5" fill="#b45309" />
        <ellipse cx="136" cy="402" rx="24" ry="9.5" fill="url(#sp-jar-gold)" />
        <ellipse cx="178" cy="408" rx="24" ry="9.5" fill="#b45309" />
        <ellipse cx="178" cy="402" rx="24" ry="9.5" fill="url(#sp-jar-gold)" />
        <ellipse cx="218" cy="401" rx="22" ry="9" fill="#d97706" />
        <ellipse cx="218" cy="395" rx="22" ry="9" fill="url(#sp-jar-gold)" />
        <circle cx="114" cy="378" r="18" fill="url(#sp-jar-gold)" stroke="#fff5cc" strokeWidth="1.6" />
        <circle cx="158" cy="372" r="20" fill="url(#sp-jar-gold)" stroke="#fff5cc" strokeWidth="1.6" />
        <circle cx="204" cy="380" r="18" fill="url(#sp-jar-gold)" stroke="#fff5cc" strokeWidth="1.6" />
        <text
          x="158"
          y="379"
          textAnchor="middle"
          fill="#78350f"
          fontSize="19"
          fontWeight="800"
          fontFamily="Poppins, sans-serif"
        >
          ₹
        </text>
      </g>

      {/* Glass jar front sheen & rim */}
      <path
        d="M94 176 H226 C244 176 254 194 254 218 V390 C254 414 236 426 206 426 H114 C84 426 66 414 66 390 V218 C66 194 76 176 94 176 Z"
        fill="url(#sp-jar-glass)"
        stroke="#bfe4ff"
        strokeOpacity="0.82"
        strokeWidth="2.4"
      />
      {/* Jar highlight streak */}
      <path
        d="M84 216 C82 270 82 326 84 378"
        stroke="#ffffff"
        strokeOpacity="0.58"
        strokeWidth="7"
        strokeLinecap="round"
      />
      <path
        d="M236 226 C238 274 238 322 236 368"
        stroke="#93c5fd"
        strokeOpacity="0.34"
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* Jar collar / neck */}
      <rect
        x="104"
        y="156"
        width="112"
        height="24"
        rx="8"
        fill="#d8edff"
        fillOpacity="0.85"
        stroke="#93c5fd"
        strokeWidth="2"
      />
      <path d="M108 164 H212 M108 172 H212" stroke="#60a5fa" strokeOpacity="0.65" strokeWidth="1.6" />

      {/* Cream label on jar */}
      <g>
        <rect
          x="84"
          y="264"
          width="152"
          height="84"
          rx="12"
          fill="url(#sp-jar-label)"
          stroke="#d4af37"
          strokeWidth="2"
        />
        <rect
          x="91"
          y="271"
          width="138"
          height="70"
          rx="8"
          stroke="#0b3fb0"
          strokeOpacity="0.24"
          strokeWidth="1.2"
          strokeDasharray="3 3"
        />
        <text
          x="160"
          y="293"
          textAnchor="middle"
          fill="#0b3fb0"
          fontSize="12"
          fontWeight="800"
          letterSpacing="0.4"
          fontFamily="Poppins, sans-serif"
        >
          SCHOLARSHIP
        </text>
        <text
          x="160"
          y="310"
          textAnchor="middle"
          fill="#0b1b4d"
          fontSize="11.5"
          fontWeight="700"
          fontFamily="Poppins, sans-serif"
        >
          Opportunities
        </text>
        <rect x="122" y="319" width="76" height="17" rx="8.5" fill="#0b3fb0" />
        <text
          x="160"
          y="331"
          textAnchor="middle"
          fill="#ffd21f"
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="0.6"
          fontFamily="Poppins, sans-serif"
        >
          2026–27
        </text>
      </g>

      {/* Rolled diploma tied with gold ribbon on right base */}
      <g transform="rotate(-14 236 402)">
        <rect
          x="178"
          y="386"
          width="112"
          height="28"
          rx="14"
          fill="#fffdf7"
          stroke="#e2e8f0"
          strokeWidth="1.5"
        />
        <ellipse cx="186" cy="400" rx="8" ry="14" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1" />
        <ellipse cx="186" cy="400" rx="3.5" ry="7" fill="#94a3b8" />
        <rect x="228" y="385" width="12" height="30" fill="#ffd21f" />
        <path d="M234 415 L224 434 L234 429 L244 434 Z" fill="#f59e0b" />
        <circle cx="234" cy="400" r="6" fill="#f59e0b" stroke="#fff3c4" strokeWidth="1.2" />
      </g>

      {/* Foreground gold coin stack right */}
      <g>
        <ellipse cx="268" cy="422" rx="18" ry="6.5" fill="#b45309" />
        <ellipse cx="268" cy="417" rx="18" ry="6.5" fill="url(#sp-jar-gold)" />
        <ellipse cx="268" cy="411" rx="18" ry="6.5" fill="#b45309" />
        <ellipse cx="268" cy="406" rx="18" ry="6.5" fill="url(#sp-jar-gold)" />
      </g>

      {/* Graduation mortarboard cap perched on top of jar */}
      <g transform="rotate(-6 160 120)">
        <path
          d="M106 116 V152 C106 166 130 176 160 176 C190 176 214 166 214 152 V116 H106 Z"
          fill="url(#sp-jar-cap-band)"
          stroke="#3b6ce0"
          strokeWidth="1.5"
        />
        <path
          d="M106 146 C106 159 130 169 160 169 C190 169 214 159 214 146"
          stroke="#ffd21f"
          strokeOpacity="0.65"
          strokeWidth="2"
        />
        <path
          d="M160 54 L268 100 L160 144 L52 100 Z"
          fill="url(#sp-jar-cap-top)"
          stroke="#6ca8ff"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M160 66 L246 100 L160 133 L74 100 Z"
          stroke="#ffffff"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <circle cx="160" cy="100" r="6" fill="#ffd21f" />
        <path
          d="M160 100 L236 116 V158"
          stroke="#ffd21f"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M229 156 H243 L247 178 H225 L229 156 Z" fill="url(#sp-jar-gold)" />
      </g>

      {/* Soft sparkles */}
      <path
        d="M52 158 L56 170 L68 174 L56 178 L52 190 L48 178 L36 174 L48 170 Z"
        fill="#ffd21f"
      />
      <path
        d="M276 168 L279 177 L288 180 L279 183 L276 192 L273 183 L264 180 L273 177 Z"
        fill="#ffffff"
        fillOpacity="0.92"
      />
      <path
        d="M270 250 L273 257 L280 260 L273 263 L270 270 L267 263 L260 260 L267 257 Z"
        fill="#ffd21f"
        fillOpacity="0.9"
      />
      <path
        d="M52 276 L54 282 L60 284 L54 286 L52 292 L50 286 L44 284 L50 282 Z"
        fill="#ffffff"
        fillOpacity="0.78"
      />
    </svg>
  );
}
