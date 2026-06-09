import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;

const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  viewBox: "0 0 24 24",
};

/* ---------- Logo: uña almendra + destello ---------- */
export function NailLogo(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.4c3 0 4.9 4.4 4.9 9.6S15 21.2 12 21.6C9 21.2 7.1 17.2 7.1 12 7.1 6.8 9 2.4 12 2.4z" />
      <path d="M18.6 3.1l.7 1.9 1.9.7-1.9.7-.7 1.9-.7-1.9-1.9-.7 1.9-.7z" />
    </svg>
  );
}
// Alias de compatibilidad (los componentes importan LotusLogo).
export const LotusLogo = NailLogo;

/* ---------- Servicios ---------- */
export function IconSemi(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="8.4" y="9.4" width="7.2" height="10.6" rx="1.8" />
      <path d="M10.1 9.4V7.1h3.8V9.4" />
      <rect x="10.3" y="3.5" width="3.4" height="3.6" rx="0.6" />
      <path d="M8.8 13h6.4" />
    </svg>
  );
}

export function IconSculpt(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3c2.9 0 4.8 4.2 4.8 9.2S15 20.6 12 21.2C9 20.6 7.2 17.2 7.2 12.2S9.1 3 12 3z" />
      <path d="M8.5 7.4c2.3-1.1 4.7-1.1 7 0" />
    </svg>
  );
}

export function IconKapping(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M4 12.5a8 8 0 0 1 16 0" />
      <path d="M4 12.5v1.9a1.6 1.6 0 0 0 1.6 1.6h12.8a1.6 1.6 0 0 0 1.6-1.6v-1.9" />
      <path d="M8 8.7v1.3M12 8.1v1.5M16 8.7v1.3" />
      <path d="M8.4 19.4h7.2" />
    </svg>
  );
}

export function IconMani(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M7 11.5V6.6a1.3 1.3 0 0 1 2.6 0v3.6" />
      <path d="M9.6 10.2V5.2a1.3 1.3 0 0 1 2.6 0v4.8" />
      <path d="M12.2 10.5V6.2a1.3 1.3 0 0 1 2.6 0v4.5" />
      <path d="M14.8 10.7V7.6a1.3 1.3 0 0 1 2.6 0v6.2c0 3.6-2.3 6.4-5.9 6.4-2.4 0-3.9-1-5.2-2.8l-2.1-3.6a1.4 1.4 0 0 1 2.2-1.7l1.4 1.7" />
    </svg>
  );
}

export function IconPedi(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M8.6 21c-2 0-3.3-1.4-3.3-3.4 0-2 .9-3.2.9-5.1 0-2-.7-3.2-.7-5C5.5 5.7 6.7 4 8.7 4c1.9 0 2.8 1.6 2.8 4 0 4.6 1 6.4 1 9.4 0 2.2-1.6 3.6-3.9 3.6z" />
      <circle cx="14.7" cy="6.4" r="1" />
      <circle cx="16.5" cy="8.4" r="0.85" />
      <circle cx="16.8" cy="10.7" r="0.8" />
      <circle cx="16.1" cy="12.9" r="0.75" />
    </svg>
  );
}

export function IconArt(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M3.6 20.4l3.8-1 8.8-8.8-2.8-2.8-8.8 8.8z" />
      <path d="M15.6 6.9l2.2-2.2a1.6 1.6 0 0 1 2.3 2.3l-2.2 2.2z" />
      <path d="M4.6 16.6l2.8 2.8" />
      <path d="M19.2 13.4l.45 1.3 1.3.45-1.3.45-.45 1.3-.45-1.3-1.3-.45 1.3-.45z" />
    </svg>
  );
}

export function IconSpa(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5 16.2c2.2 1.6 4.5 2.4 7 2.4s4.8-.8 7-2.4" />
      <path d="M9 11.6c0-1.7 1.2-3.4 1.2-3.4s1.2 1.7 1.2 3.4a1.2 1.2 0 0 1-2.4 0z" />
      <path d="M13.2 9.2c0-1.5 1-3 1-3s1 1.5 1 3a1 1 0 0 1-2 0z" />
    </svg>
  );
}

export function IconRepair(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="4.6" y="8" width="6" height="11.6" rx="1.6" />
      <path d="M6.2 8V5.8h2.8V8" />
      <path d="M4.6 12.4h6" />
      <circle cx="16.4" cy="14.6" r="3.3" />
      <path d="M16.4 11.3v6.6M13.1 14.6h6.6" />
    </svg>
  );
}

/* ---------- Por qué elegirnos ---------- */
export function IconSteril(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3l7 3v5c0 4.4-3 8-7 10-4-2-7-5.6-7-10V6z" />
      <path d="M9.5 12l1.8 1.8 3.4-3.6" />
    </svg>
  );
}

export function IconPremium(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M6 4h12l3 5-9 11L3 9z" />
      <path d="M3 9h18M9 4l-3 5 6 11 6-11-3-5" />
    </svg>
  );
}

export function IconArtist(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.1 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5C21 6.2 17 3 12 3z" />
      <circle cx="8" cy="9.2" r="1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.4" r="1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="9.2" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconLasting(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="10.8" cy="12.4" r="7.4" />
      <path d="M10.8 8.4v4l2.6 1.6" />
      <path d="M18.8 3.4l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5z" />
    </svg>
  );
}

export function IconBooking(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M4.5 4.5h15A1.5 1.5 0 0 1 21 6v8a1.5 1.5 0 0 1-1.5 1.5H10l-4 3.3V15.5H4.5A1.5 1.5 0 0 1 3 14V6a1.5 1.5 0 0 1 1.5-1.5z" />
      <path d="M8 9.6l2 2 4.2-4.2" />
    </svg>
  );
}

export function IconGift(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="3.6" y="9" width="16.8" height="11" rx="1.6" />
      <path d="M3.6 13h16.8M12 9v11" />
      <path d="M12 9c-1.4 0-3.4-.3-4.2-1.4-.6-.9-.2-2.1.9-2.4C10.4 4.7 12 9 12 9z" />
      <path d="M12 9c1.4 0 3.4-.3 4.2-1.4.6-.9.2-2.1-.9-2.4C13.6 4.7 12 9 12 9z" />
    </svg>
  );
}

/* ---------- Combos & experiencias ---------- */
export function IconCombo(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M3.6 12.6l8-8a2 2 0 0 1 1.4-.6H19A1.5 1.5 0 0 1 20.5 5.5v6a2 2 0 0 1-.6 1.4l-8 8a1.6 1.6 0 0 1-2.3 0l-6-6a1.6 1.6 0 0 1 0-2.3z" />
      <circle cx="16" cy="8" r="1.3" />
    </svg>
  );
}

export function IconParty(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3a4.5 4.5 0 0 1 4.5 4.5c0 3-2.5 5.5-4.5 5.5S7.5 10.5 7.5 7.5A4.5 4.5 0 0 1 12 3z" />
      <path d="M12 13v3.6" />
      <path d="M5.5 19.5l1-2M18.5 19.5l-1-2M9 20.5l.5-2M15 20.5l-.5-2" />
    </svg>
  );
}

export function IconBride(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M9 7l1.6-2.4h2.8L15 7" />
      <path d="M9 7h6l-3 3.4z" />
      <circle cx="12" cy="15.6" r="4.4" />
    </svg>
  );
}

export function IconGiftCard(props: P) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3 9.8h18" />
      <path d="M12 16.3s2.6-1.5 2.6-3.2a1.3 1.3 0 0 0-2.6-.5 1.3 1.3 0 0 0-2.6.5c0 1.7 2.6 3.2 2.6 3.2z" />
    </svg>
  );
}

export function IconMembership(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M4 8a8 8 0 0 1 13.9-2.2" />
      <path d="M20 16a8 8 0 0 1-13.9 2.2" />
      <path d="M18 3.2v3.2h-3.2M6 20.8v-3.2h3.2" />
    </svg>
  );
}

export function IconCourse(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 4L2.5 8.5 12 13l9.5-4.5z" />
      <path d="M6 10.6V15c0 1.4 2.7 2.8 6 2.8s6-1.4 6-2.8v-4.4" />
      <path d="M21.5 8.5V13" />
    </svg>
  );
}

/* ---------- Genéricos ---------- */
export function IconSparkle(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2l1.8 5.6L19.5 9.4 13.8 11.2 12 16.8l-1.8-5.6L4.5 9.4l5.7-1.8z" />
    </svg>
  );
}

export function IconPhone(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5 4h3l1.5 4-2 1.5a11 11 0 0 0 5 5l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A16 16 0 0 1 3 6.2 2 2 0 0 1 5 4z" />
    </svg>
  );
}

export function IconWhatsApp(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.97L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23 2.2 0 4.27.86 5.82 2.42a8.16 8.16 0 0 1 2.41 5.82c0 4.54-3.7 8.23-8.25 8.23zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.51.11-.11.25-.29.37-.43.13-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.14-1.18-.06-.1-.22-.16-.47-.28z" />
    </svg>
  );
}

export function IconArrow(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12h14" />
      <path d="M13 6l6 6-6 6" />
    </svg>
  );
}

export function IconCheck(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M5 12.5l4.5 4.5L19 7" />
    </svg>
  );
}

export function IconStar(props: P) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2.5l2.9 5.9 6.5.95-4.7 4.6 1.1 6.5L12 17.9 6.2 20.95l1.1-6.5-4.7-4.6 6.5-.95z" />
    </svg>
  );
}

export function IconClock(props: P) {
  return (
    <svg {...base} {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2" />
    </svg>
  );
}

export function IconMap(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 21s7-5.6 7-11a7 7 0 1 0-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.4" />
    </svg>
  );
}

export function IconHeart(props: P) {
  return (
    <svg {...base} {...props}>
      <path d="M12 20.5s-7-4.5-7-10A4.2 4.2 0 0 1 12 7.8 4.2 4.2 0 0 1 19 10.5c0 5.5-7 10-7 10z" />
    </svg>
  );
}

export const iconMap = {
  // servicios
  mani: IconMani,
  pedi: IconPedi,
  semi: IconSemi,
  sculpt: IconSculpt,
  kapping: IconKapping,
  art: IconArt,
  spa: IconSpa,
  repair: IconRepair,
  // por qué elegirnos
  steril: IconSteril,
  premium: IconPremium,
  artist: IconArtist,
  lasting: IconLasting,
  booking: IconBooking,
  gift: IconGift,
  // combos & experiencias
  combo: IconCombo,
  party: IconParty,
  bride: IconBride,
  giftcard: IconGiftCard,
  membership: IconMembership,
  course: IconCourse,
} as const;
