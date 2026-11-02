import type { SVGProps } from "react";

/* Line icons reconstructed from the Sfeermakers icon set: 1.6 stroke, rounded caps. */
type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const TentIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 3v2.5" />
    <path d="M12 3l3 1.2-3 1.1" />
    <path d="M12 5.5 3 13h18l-9-7.5Z" />
    <path d="M12 5.5c-1.5 3-3.5 5.6-6 7.5M12 5.5c1.5 3 3.5 5.6 6 7.5M12 5.5V13" />
    <path d="M3 13c1 1.4 2 1.4 3 0 1 1.4 2 1.4 3 0 1 1.4 2 1.4 3 0 1 1.4 2 1.4 3 0 1 1.4 2 1.4 3 0 1 1.4 2 1.4 3 0" />
    <path d="M4 14v6M20 14v6" />
  </svg>
);

export const RingsIcon = (p: P) => (
  <svg {...base(p)}>
    <circle cx="8.5" cy="14.5" r="5" />
    <circle cx="15.5" cy="14.5" r="5" />
    <path d="M13.5 4.5h4l1.2 1.5-3.2 3-3.2-3 1.2-1.5Z" />
  </svg>
);

export const ToastIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M5 7.5 9.4 6l1.3 4.5a2.6 2.6 0 0 1-4 2.6L5 7.5Z" />
    <path d="M8 13.4 9.2 18M7 18.6l4.3-1.2" />
    <path d="M19 7.5 14.6 6l-1.3 4.5a2.6 2.6 0 0 0 4 2.6L19 7.5Z" />
    <path d="M16 13.4 14.8 18M17 18.6l-4.3-1.2" />
    <path d="M12 2.5v1.6M9.5 3.3l.6 1M14.5 3.3l-.6 1" />
  </svg>
);

export const FireworkIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M12 12V21" />
    <path d="M12 3v3M12 12 7 7M12 12l5-5M12 12H4.5M12 12h7.5M12 12l-5 4M12 12l5 4" />
    <circle cx="12" cy="12" r="0.6" fill="currentColor" />
  </svg>
);

export const FoodtruckIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2.5 16V7.5A1.5 1.5 0 0 1 4 6h10.5v10" />
    <path d="M14.5 9.5h3.6l3.4 3.5V16h-1.5" />
    <path d="M5 9.5h7v3H5z" />
    <path d="M2 6c2.5-1.8 10-1.8 13 0" />
    <circle cx="6.5" cy="17" r="1.8" />
    <circle cx="17" cy="17" r="1.8" />
    <path d="M8.3 17h6.9" />
  </svg>
);

export const BuntingIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M2 5c6.5 3 13.5 3 20 0" />
    <path d="M4.5 6.2 6 11l2.2-4M10 7.2l2 4.8 2-4.8M15.8 7l2.2 4 1.5-4.8" />
  </svg>
);

export const StageIcon = (p: P) => (
  <svg {...base(p)}>
    <path d="M3 4h18M3 4v16M21 4v16" />
    <path d="M3 4l3 3-3 3M21 4l-3 3 3 3" />
    <path d="M8 7l1.2 2.2M12 7v2.5M16 7l-1.2 2.2" />
    <path d="M6 15h12v5H6z" />
  </svg>
);

export const SpeakerIcon = (p: P) => (
  <svg {...base(p)}>
    <rect x="7" y="3" width="10" height="18" rx="2" />
    <circle cx="12" cy="14.5" r="3" />
    <circle cx="12" cy="7.3" r="1.2" />
    <path d="M4 9c-1 2-1 4 0 6M20 9c1 2 1 4 0 6" />
  </svg>
);
