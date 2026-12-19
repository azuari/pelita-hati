type P = { size?: number; className?: string };
const base = (size = 22) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const Logo = ({ size = 40 }: P) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
    <rect width="40" height="40" rx="12" fill="#0b6b4f" />
    <path d="M20 8c3 4.2 4.6 7 4.6 9.4A4.6 4.6 0 0 1 20 22a4.6 4.6 0 0 1-4.6-4.6C15.4 15 17 12.2 20 8z" fill="#f2d48a" />
    <path d="M20 13.5c1.3 1.9 2 3.1 2 4.1a2 2 0 0 1-4 0c0-1 .7-2.2 2-4.1z" fill="#fff7e0" />
    <path d="M11 25h18l-2.2 5.2a2 2 0 0 1-1.8 1.3H15a2 2 0 0 1-1.8-1.3L11 25z" fill="#e3f5ec" />
    <path d="M28.6 25.6c2 .1 3.4 1 3.4 2.2s-1.6 2.2-3.6 2.2" stroke="#e3f5ec" strokeWidth="1.6" fill="none" strokeLinecap="round" />
  </svg>
);

export const IconBook = ({ size }: P) => (
  <svg {...base(size)}><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5v-15z" /><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20v3H6.5A2.5 2.5 0 0 1 4 20.5z" /><path d="M9 7.5h7M9 11h5" /></svg>
);
export const IconChat = ({ size }: P) => (
  <svg {...base(size)}><path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z" /><path d="M8.5 11h7M8.5 14h4" /></svg>
);
export const IconChip = ({ size }: P) => (
  <svg {...base(size)}><rect x="6" y="6" width="12" height="12" rx="2.5" /><path d="M9.5 9.5h5v5h-5zM9 2.5v3M15 2.5v3M9 18.5v3M15 18.5v3M2.5 9h3M2.5 15h3M18.5 9h3M18.5 15h3" /></svg>
);
export const IconBriefcase = ({ size }: P) => (
  <svg {...base(size)}><rect x="3" y="7" width="18" height="13" rx="2.5" /><path d="M8.5 7V5.5A1.5 1.5 0 0 1 10 4h4a1.5 1.5 0 0 1 1.5 1.5V7M3 12.5h18M11 12.5v2h2v-2" /></svg>
);
export const IconShield = ({ size }: P) => (
  <svg {...base(size)}><path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.3-7.5 9.5-4.3-1.2-7.5-4.9-7.5-9.5V6L12 3z" /><path d="M8.8 12.2l2.2 2.2 4.3-4.4" /></svg>
);
export const IconQuote = ({ size }: P) => (
  <svg {...base(size)}><path d="M7 7h4v4c0 3-1.5 5-4 6M14 7h4v4c0 3-1.5 5-4 6" /></svg>
);
export const IconLink = ({ size = 15 }: P) => (
  <svg {...base(size)} strokeWidth={2}><path d="M14 4h6v6M20 4l-9 9M18 14v4.5A1.5 1.5 0 0 1 16.5 20h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10" /></svg>
);
export const IconArrow = ({ size = 16 }: P) => (
  <svg {...base(size)} strokeWidth={2}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const IconSearch = ({ size = 18 }: P) => (
  <svg {...base(size)}><circle cx="11" cy="11" r="6.5" /><path d="M20 20l-4.2-4.2" /></svg>
);
export const IconSend = ({ size = 18 }: P) => (
  <svg {...base(size)} strokeWidth={2}><path d="M4 12l16-8-6 16-2.5-6.5L4 12z" /></svg>
);
export const IconMenu = ({ size = 22 }: P) => (
  <svg {...base(size)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const IconInfo = ({ size = 20 }: P) => (
  <svg {...base(size)}><circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" /></svg>
);
export const IconRefresh = ({ size = 16 }: P) => (
  <svg {...base(size)} strokeWidth={2}><path d="M20 11a8 8 0 1 0-2.3 5.7M20 4v7h-7" /></svg>
);
