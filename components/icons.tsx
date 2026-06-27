import type { SVGProps } from "react";
import type { ProductCategory } from "@/lib/types";

/* Minimal, consistent line icons. All inherit `currentColor`. */

type IconProps = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

export function CrescentMoon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export function Menu(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function Close(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export function Check(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Quote(props: IconProps) {
  return (
    <svg {...base} {...props} strokeWidth={1.25}>
      <path d="M9.5 7C6.5 8 5 10.5 5 14v3h4v-4H7c0-2 .8-3.4 2.5-4.2L9.5 7Zm9 0c-3 1-4.5 3.5-4.5 7v3h4v-4h-2c0-2 .8-3.4 2.5-4.2L18.5 7Z" />
    </svg>
  );
}

/* Feature icons */

export function HandmadeIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20s-6-3.6-6-8a3.4 3.4 0 0 1 6-2.2A3.4 3.4 0 0 1 18 12c0 4.4-6 8-6 8Z" />
      <path d="M9.5 4.5 12 7l2.5-2.5" />
    </svg>
  );
}

export function GentleIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M11 21c-4 0-7-3-7-7 0-5 4-9 9-11 0 6-1 10-5 12" />
      <path d="M11 21c0-4 2-8 6-10" />
    </svg>
  );
}

export function ShipsIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

/* Footer / contact */

export function Mail(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m4 7 8 6 8-6" />
    </svg>
  );
}

export function Instagram(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Facebook(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M14 8.5h2V5.5h-2.2C12 5.5 11 6.8 11 8.6V10H9v3h2v6h3v-6h2.2l.3-3H14V9c0-.4.2-.5.6-.5Z" />
    </svg>
  );
}

/* Jewelry category glyphs, used inside placeholder images */

function Necklace(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M5 5c0 5 3.1 8.5 7 8.5S19 10 19 5" />
      <circle cx="12" cy="16.5" r="2.4" />
    </svg>
  );
}

function Earring(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4a3 3 0 0 0-3 3" />
      <circle cx="12" cy="9" r="2" />
      <path d="M12 11v3" />
      <path d="M12 14c-2 0-3.2 1.6-3.2 3.4S10 21 12 21s3.2-1.8 3.2-3.6S14 14 12 14Z" />
    </svg>
  );
}

function Bracelet(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <ellipse cx="12" cy="12" rx="8" ry="5.5" />
      <path d="M9.5 7.2 12 9.7l2.5-2.5" />
    </svg>
  );
}

function Ring(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="14" r="6" />
      <path d="m9.5 7 2.5 3 2.5-3-1.4-2h-2.2L9.5 7Z" />
    </svg>
  );
}

export function categoryGlyph(category: ProductCategory) {
  switch (category) {
    case "Necklaces":
      return Necklace;
    case "Earrings":
      return Earring;
    case "Bracelets":
      return Bracelet;
    case "Rings":
      return Ring;
  }
}
