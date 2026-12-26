import type { SVGProps } from "react";

/**
 * Simplified social network glyphs, drawn for this project (lucide-react 1.x
 * no longer ships brand icons). Each is a 24×24, single-colour glyph meant to
 * sit on its network's brand colour. Swap for official brand assets if
 * marketing requires exact marks.
 */
type IconProps = SVGProps<SVGSVGElement>;

const base = { viewBox: "0 0 24 24", "aria-hidden": true, focusable: false } as const;

export function FacebookGlyph(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M13.5 21v-7.2h2.4l.4-2.9h-2.8V9.1c0-.8.3-1.4 1.4-1.4h1.5V5.1c-.3 0-1.2-.1-2.2-.1-2.2 0-3.6 1.3-3.6 3.7v2.2H8.2v2.9h2.4V21h2.9Z" />
    </svg>
  );
}

export function YoutubeGlyph({
  triangleFill,
  ...props
}: IconProps & { triangleFill?: string | undefined }) {
  if (triangleFill) {
    return (
      <svg {...base} {...props}>
        <path
          d="M21.2 8.2a2.5 2.5 0 0 0-1.8-1.8C17.8 6 12 6 12 6s-5.8 0-7.4.4a2.5 2.5 0 0 0-1.8 1.8C2.4 9.8 2.4 12 2.4 12s0 2.2.4 3.8a2.5 2.5 0 0 0 1.8 1.8C6.2 18 12 18 12 18s5.8 0 7.4-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-3.8.4-3.8s0-2.2-.4-3.8Z"
          fill="currentColor"
        />
        <path d="M10.1 14.9V9.1l4.9 2.9-4.9 2.9Z" fill={triangleFill} />
      </svg>
    );
  }

  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M21.2 8.2a2.5 2.5 0 0 0-1.8-1.8C17.8 6 12 6 12 6s-5.8 0-7.4.4a2.5 2.5 0 0 0-1.8 1.8C2.4 9.8 2.4 12 2.4 12s0 2.2.4 3.8a2.5 2.5 0 0 0 1.8 1.8C6.2 18 12 18 12 18s5.8 0 7.4-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-3.8.4-3.8s0-2.2-.4-3.8ZM10.1 14.9V9.1l4.9 2.9-4.9 2.9Z" />
    </svg>
  );
}

export function LinkedinGlyph(props: IconProps) {
  return (
    <svg {...base} fill="currentColor" {...props}>
      <path d="M6.9 8.9H4.1V19h2.8V8.9ZM5.5 4.5a1.6 1.6 0 1 0 0 3.2 1.6 1.6 0 0 0 0-3.2ZM19.9 13.4c0-2.9-1.5-4.7-4-4.7-1.3 0-2.3.7-2.7 1.4V8.9h-2.7V19h2.8v-5.2c0-1.4.6-2.4 1.8-2.4 1.1 0 1.9.8 1.9 2.4V19h2.9v-5.6Z" />
    </svg>
  );
}

export function InstagramGlyph(props: IconProps) {
  return (
    <svg {...base} fill="none" stroke="currentColor" strokeWidth={2} {...props}>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.9" cy="7.1" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export const SOCIAL_NETWORKS = {
  facebook: { label: "Facebook", Glyph: FacebookGlyph, className: "bg-social-facebook" },
  youtube: { label: "YouTube", Glyph: YoutubeGlyph, className: "bg-social-youtube" },
  linkedin: { label: "LinkedIn", Glyph: LinkedinGlyph, className: "bg-social-linkedin" },
  instagram: { label: "Instagram", Glyph: InstagramGlyph, className: "bg-social-instagram" },
} as const;

export type SocialNetwork = keyof typeof SOCIAL_NETWORKS;
