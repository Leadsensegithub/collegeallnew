import { useId } from "react";

interface CareerIconProps {
  className?: string;
}

/**
 * Custom decorative inline SVG icons (`viewBox="0 0 120 120"`) for the Career Upgrade section:
 * - `BriefcaseUpgradeIcon`: Orange leather briefcase with gold clasp.
 * - `GraduationCapUpgradeIcon`: Navy graduation cap with gold tassel.
 * - `GrowthUpgradeIcon`: Green bar chart with gold rising arrow.
 * - `SparkleFourPointIcon`: 14px 4-point corner sparkle.
 */

export function BriefcaseUpgradeIcon({ className }: CareerIconProps) {
  const uid = useId();

  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-gO`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffc063" />
          <stop offset="100%" stopColor="#e8790c" />
        </linearGradient>
        <linearGradient id={`${uid}-gOd`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(122, 50, 0, 0)" />
          <stop offset="100%" stopColor="rgba(122, 50, 0, 0.28)" />
        </linearGradient>
        <linearGradient id={`${uid}-gGold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0b0" />
          <stop offset="100%" stopColor="#e0a014" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="108" rx="44" ry="6" fill="#0a2a7a" opacity={0.16} />

      {/* Handle */}
      <path
        d="M42 38 v-8 a9 9 0 0 1 9-9 h18 a9 9 0 0 1 9 9 v8"
        fill="none"
        stroke="#8a3f08"
        strokeWidth={7}
        strokeLinecap="round"
      />
      <path
        d="M42 38 v-8 a9 9 0 0 1 9-9 h18 a9 9 0 0 1 9 9 v8"
        fill="none"
        stroke="#f2891a"
        strokeWidth={3}
        opacity={0.8}
        strokeLinecap="round"
      />

      {/* Body */}
      <rect x={12} y={34} width={96} height={70} rx={15} fill={`url(#${uid}-gO)`} />
      <rect x={12} y={34} width={96} height={70} rx={15} fill={`url(#${uid}-gOd)`} />

      {/* Flap line */}
      <path d="M12 64 H108" stroke="#b85606" opacity={0.55} strokeWidth={2.4} />
      <path d="M12 66.6 H108" stroke="#ffffff" opacity={0.28} strokeWidth={1.4} />

      {/* Stitching */}
      <rect
        x={20}
        y={41}
        width={80}
        height={56}
        rx={9}
        fill="none"
        stroke="#ffffff"
        opacity={0.38}
        strokeWidth={1.4}
        strokeDasharray="3 3.6"
      />

      {/* Clasp */}
      <rect
        x={49}
        y={57}
        width={22}
        height={18}
        rx={5}
        fill={`url(#${uid}-gGold)`}
        stroke="#b9800c"
        strokeWidth={1.4}
      />
      <circle cx={60} cy={65} r={3} fill="#8a5a00" />
      <rect x={58.8} y={65} width={2.4} height={6} rx={1.2} fill="#8a5a00" />

      {/* Shine */}
      <path d="M20 41 q20 -9 48 -6 q-26 2 -48 14 z" fill="#ffffff" opacity={0.28} />
    </svg>
  );
}

export function GraduationCapUpgradeIcon({ className }: CareerIconProps) {
  const uid = useId();

  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-gN`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c63e0" />
          <stop offset="100%" stopColor="#0a2a7a" />
        </linearGradient>
        <linearGradient id={`${uid}-gNd`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a45a8" />
          <stop offset="100%" stopColor="#081d5a" />
        </linearGradient>
        <linearGradient id={`${uid}-gGold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0b0" />
          <stop offset="100%" stopColor="#e0a014" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="108" rx="44" ry="6" fill="#0a2a7a" opacity={0.16} />

      {/* Under-cap */}
      <path d="M30 58 v24 c0 12 60 12 60 0 v-24 z" fill={`url(#${uid}-gNd)`} />
      <path
        d="M30 70 c0 12 60 12 60 0"
        stroke="#ffffff"
        opacity={0.12}
        strokeWidth={2}
        fill="none"
      />

      {/* Mortarboard */}
      <polygon points="60,18 114,42 60,66 6,42" fill={`url(#${uid}-gN)`} />
      <polygon points="60,18 114,42 60,42" fill="#ffffff" opacity={0.16} />
      <polygon points="6,42 60,66 60,42" fill="#000000" opacity={0.12} />
      <polygon
        points="60,18 114,42 60,66 6,42"
        fill="none"
        stroke="#ffffff"
        opacity={0.25}
        strokeWidth={1.4}
        strokeLinejoin="round"
      />

      {/* Tassel cord & button */}
      <path
        d="M60 42 L98 50 V80"
        stroke="#e0a014"
        strokeWidth={3.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <circle
        cx={60}
        cy={42}
        r={5.5}
        fill={`url(#${uid}-gGold)`}
        stroke="#b9800c"
        strokeWidth={1.2}
      />

      {/* Tassel end */}
      <rect
        x={93}
        y={78}
        width={10}
        height={20}
        rx={4}
        fill={`url(#${uid}-gGold)`}
        stroke="#b9800c"
        strokeWidth={1.2}
      />
      <path
        d="M95.5 82 V95 M98 82 V95 M100.5 82 V95"
        stroke="#b9800c"
        strokeWidth={0.9}
        opacity={0.7}
      />
    </svg>
  );
}

export function GrowthUpgradeIcon({ className }: CareerIconProps) {
  const uid = useId();

  return (
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id={`${uid}-gG`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5ff0b0" />
          <stop offset="100%" stopColor="#0f9b63" />
        </linearGradient>
        <linearGradient id={`${uid}-gGs`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(4, 71, 43, 0)" />
          <stop offset="100%" stopColor="rgba(4, 71, 43, 0.3)" />
        </linearGradient>
        <linearGradient id={`${uid}-gGold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff0b0" />
          <stop offset="100%" stopColor="#e0a014" />
        </linearGradient>
      </defs>

      <ellipse cx="60" cy="108" rx="44" ry="6" fill="#0a2a7a" opacity={0.16} />

      {/* Three ascending bars */}
      <rect x={16} y={68} width={24} height={34} rx={6} fill={`url(#${uid}-gG)`} />
      <rect x={16} y={68} width={24} height={34} rx={6} fill={`url(#${uid}-gGs)`} />

      <rect x={48} y={50} width={24} height={52} rx={6} fill={`url(#${uid}-gG)`} />
      <rect x={48} y={50} width={24} height={52} rx={6} fill={`url(#${uid}-gGs)`} />

      <rect x={80} y={30} width={24} height={72} rx={6} fill={`url(#${uid}-gG)`} />
      <rect x={80} y={30} width={24} height={72} rx={6} fill={`url(#${uid}-gGs)`} />

      {/* Bar shine */}
      <rect x={19} y={71} width={6} height={26} rx={3} fill="#ffffff" opacity={0.32} />
      <rect x={51} y={53} width={6} height={44} rx={3} fill="#ffffff" opacity={0.32} />
      <rect x={83} y={33} width={6} height={64} rx={3} fill="#ffffff" opacity={0.32} />

      {/* Arrow shadow */}
      <g transform="translate(0 2)">
        <path
          d="M12 62 L42 40 L60 46 L98 12"
          stroke="#b9800c"
          strokeWidth={8}
          opacity={0.35}
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </g>

      {/* Gold rising arrow */}
      <path
        d="M12 62 L42 40 L60 46 L98 12"
        stroke={`url(#${uid}-gGold)`}
        strokeWidth={6.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M82 10 H102 V30"
        stroke={`url(#${uid}-gGold)`}
        strokeWidth={6.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

export function SparkleFourPointIcon({
  color,
  className,
}: {
  color: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 16 16"
      width={14}
      height={14}
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path d="M8 1L9.7 6.3L15 8L9.7 9.7L8 15L6.3 9.7L1 8L6.3 6.3L8 1Z" fill={color} />
    </svg>
  );
}
