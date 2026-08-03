import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.25,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
};

export const IconSearch = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <circle cx="11" cy="11" r="6.5" />
    <path d="m16 16 4.5 4.5" />
  </svg>
);

export const IconUser = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <circle cx="12" cy="8" r="3.75" />
    <path d="M4.5 20c.9-3.9 3.9-6 7.5-6s6.6 2.1 7.5 6" />
  </svg>
);

export const IconBag = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M4.8 7.5h14.4l-1 12.2a1.4 1.4 0 0 1-1.4 1.3H7.2a1.4 1.4 0 0 1-1.4-1.3Z" />
    <path d="M9 9.5V6.6a3 3 0 0 1 6 0v2.9" />
  </svg>
);

export const IconHeart = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg
    {...base}
    width="20"
    height="20"
    fill={filled ? "currentColor" : "none"}
    {...p}
  >
    <path d="M12 20.2s-7.5-4.6-7.5-9.6A4.1 4.1 0 0 1 12 8.1a4.1 4.1 0 0 1 7.5 2.5c0 5-7.5 9.6-7.5 9.6Z" />
  </svg>
);

export const IconClose = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const IconArrowRight = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const IconArrowLeft = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);

export const IconChevron = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="m8 5 7 7-7 7" />
  </svg>
);

export const IconPlus = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);

export const IconMinus = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M5 12h14" />
  </svg>
);

export const IconCheck = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="m4.5 12.5 5 5 10-11" />
  </svg>
);

export const IconStar = ({ filled, ...p }: P & { filled?: boolean }) => (
  <svg
    {...base}
    width="16"
    height="16"
    strokeWidth={1}
    fill={filled ? "currentColor" : "none"}
    {...p}
  >
    <path d="m12 3.6 2.5 5.3 5.6.8-4.1 4.1 1 5.8-5-2.7-5 2.7 1-5.8L3.9 9.7l5.6-.8Z" />
  </svg>
);

export const IconScale = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M12 4v16M7 20h10M4 9l3.5-4L11 9M13 9l3.5-4L20 9" />
    <path d="M4 9a3.5 3.5 0 0 0 7 0M13 9a3.5 3.5 0 0 0 7 0" />
  </svg>
);

export const IconEye = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12Z" />
    <circle cx="12" cy="12" r="2.8" />
  </svg>
);

export const IconMenu = (p: P) => (
  <svg {...base} width="22" height="22" {...p}>
    <path d="M3 7h18M3 12h18M3 17h18" />
  </svg>
);

export const IconFilter = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M3 6h18M6.5 12h11M10 18h4" />
  </svg>
);

export const IconGrid = (p: P) => (
  <svg {...base} width="18" height="18" {...p}>
    <rect x="3.5" y="3.5" width="7" height="7" />
    <rect x="13.5" y="3.5" width="7" height="7" />
    <rect x="3.5" y="13.5" width="7" height="7" />
    <rect x="13.5" y="13.5" width="7" height="7" />
  </svg>
);

export const IconList = (p: P) => (
  <svg {...base} width="18" height="18" {...p}>
    <path d="M3.5 6h17M3.5 12h17M3.5 18h17" />
  </svg>
);

export const IconTruck = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3v3h-7z" />
    <circle cx="6.5" cy="17.5" r="1.8" />
    <circle cx="17" cy="17.5" r="1.8" />
  </svg>
);

export const IconShield = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M12 3.2 19 6v5.4c0 4.3-2.9 7.6-7 9.4-4.1-1.8-7-5.1-7-9.4V6Z" />
    <path d="m9 12 2 2 4-4.2" />
  </svg>
);

export const IconGift = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M3.5 9.5h17v3h-17zM5 12.5h14v8H5zM12 9.5v11" />
    <path d="M12 9.5S10.6 4 8.2 4a2 2 0 0 0 0 4M12 9.5S13.4 4 15.8 4a2 2 0 0 1 0 4" />
  </svg>
);

export const IconLeaf = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M4 20c0-8 5-14 16-15 0 9-5 14-12 14H4Z" />
    <path d="M6.5 17.5C10 14 13 11.5 17 9.5" />
  </svg>
);

export const IconDroplet = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M12 3.2c3.4 4 5.5 6.7 5.5 9.5A5.5 5.5 0 0 1 6.5 12.7c0-2.8 2.1-5.5 5.5-9.5Z" />
  </svg>
);

export const IconClock = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.2V12l3.2 2" />
  </svg>
);

export const IconWaves = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M2.5 8.5c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0M2.5 13c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0M2.5 17.5c2-2 3.5-2 5.5 0s3.5 2 5.5 0 3.5-2 5.5 0" />
  </svg>
);

export const IconWhatsapp = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden {...p}>
    <path d="M12.04 2C6.6 2 2.2 6.4 2.2 11.84c0 1.9.54 3.68 1.48 5.2L2 22l5.1-1.63a9.8 9.8 0 0 0 4.94 1.32c5.44 0 9.84-4.4 9.84-9.84C21.88 6.4 17.48 2 12.04 2Zm0 17.86c-1.6 0-3.1-.44-4.38-1.2l-.32-.18-3.02.96.98-2.94-.2-.32a8.02 8.02 0 0 1-1.24-4.34c0-4.42 3.6-8.02 8.02-8.02s8.02 3.6 8.02 8.02-3.6 8.02-8.02 8.02Zm4.5-5.9c-.24-.12-1.44-.72-1.66-.8-.22-.08-.38-.12-.54.12s-.62.8-.76.96c-.14.16-.28.18-.52.06a6.5 6.5 0 0 1-1.92-1.18 7.2 7.2 0 0 1-1.32-1.66c-.14-.24 0-.36.1-.48.1-.1.24-.28.36-.42s.16-.24.24-.4a.44.44 0 0 0-.02-.42c-.06-.12-.54-1.32-.74-1.8-.2-.46-.4-.4-.54-.42h-.46a.9.9 0 0 0-.64.3c-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.7 2.6 4.12 3.64.58.24 1.02.4 1.36.52.58.18 1.1.16 1.52.1.46-.08 1.44-.6 1.64-1.16.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
  </svg>
);

export const IconInstagram = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
  </svg>
);

export const IconTiktok = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden {...p}>
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.1v12.4a2.6 2.6 0 1 1-1.86-2.5V9.72a5.72 5.72 0 1 0 4.96 5.66V9.01a7.35 7.35 0 0 0 4.3 1.38V7.28a4.3 4.3 0 0 1-3.24-1.46Z" />
  </svg>
);

export const IconFacebook = (p: P) => (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden {...p}>
    <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V7.9c0-.9.25-1.5 1.55-1.5h1.65V3.63A22 22 0 0 0 14.3 3.5c-2.4 0-4 1.46-4 4.15V9.9H7.6V13h2.7v8Z" />
  </svg>
);

export const IconPin = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M12 21s6.5-5.7 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.3 12 21 12 21Z" />
    <circle cx="12" cy="10.5" r="2.4" />
  </svg>
);

export const IconMail = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
    <path d="m3.6 6.6 8.4 6 8.4-6" />
  </svg>
);

export const IconPhone = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M6.2 3.5h3l1.4 3.6-2 1.4a11 11 0 0 0 5 5l1.4-2 3.6 1.4v3a1.6 1.6 0 0 1-1.8 1.6C10.6 17 6.9 13.3 4.6 5.3A1.6 1.6 0 0 1 6.2 3.5Z" />
  </svg>
);

export const IconSpark = (p: P) => (
  <svg {...base} width="20" height="20" {...p}>
    <path d="M12 3.5 13.6 9 19 10.6 13.6 12.2 12 17.7 10.4 12.2 5 10.6 10.4 9Z" />
    <path d="M18.4 16.2 19 18l1.8.6-1.8.6-.6 1.8-.6-1.8-1.8-.6 1.8-.6Z" />
  </svg>
);

export const IconCrown = (p: P) => (
  <svg viewBox="0 0 32 20" width="32" height="20" fill="currentColor" aria-hidden {...p}>
    <path d="M2 5.4 7.4 11 16 1.6 24.6 11 30 5.4v11.2c0 .6-.5 1.1-1.1 1.1H3.1c-.6 0-1.1-.5-1.1-1.1Z" />
    <circle cx="2" cy="4" r="2" />
    <circle cx="30" cy="4" r="2" />
    <circle cx="16" cy="1.4" r="1.6" />
  </svg>
);
