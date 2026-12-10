const base = {
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export const CartIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 4h2l2.2 10.2a1.5 1.5 0 0 0 1.5 1.2h8.4a1.5 1.5 0 0 0 1.5-1.2L20 7H6" />
    <circle cx="9.5" cy="19.5" r="1.3" />
    <circle cx="17" cy="19.5" r="1.3" />
  </svg>
);
export const MenuIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const CloseIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const ArrowIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const CheckIcon = (p) => (
  <svg {...base} {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const ShieldIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 3 5 6v5.5c0 4.3 2.9 7.7 7 9.5 4.1-1.8 7-5.2 7-9.5V6l-7-3Z" />
    <path d="m9 12 2.2 2.2L15.2 10" />
  </svg>
);
export const TruckIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M3 6h11v10H3zM14 9h4l3 3.5V16h-7z" />
    <circle cx="7.5" cy="17.5" r="1.7" />
    <circle cx="17" cy="17.5" r="1.7" />
  </svg>
);
export const LeafIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5 19c0-8 5-13 15-14-1 10-6 15-14 15" />
    <path d="M5 19c2-4 5-7 9-9" />
  </svg>
);
export const HandIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M8 12V6.5a1.5 1.5 0 0 1 3 0V11m0-1V5a1.5 1.5 0 0 1 3 0v6m0-4.5a1.5 1.5 0 0 1 3 0V14c0 3.9-2.6 7-6.5 7-2.6 0-4.3-1.200-5.600-3.300L3.500 15a1.500 1.500 0 0 1 2.400-1.800L8 15" />
  </svg>
);
export const BoxIcon = (p) => (
  <svg {...base} {...p}>
    <path d="m12 3 8 4.5v9L12 21l-8-4.500v-9L12 3Z" />
    <path d="m4 7.500 8 4.500 8-4.500M12 12v9" />
  </svg>
);
export const PhoneIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M6.500 3h3l1.500 4.500-2 1.500a12 12 0 0 0 6 6l1.500-2 4.500 1.500v3A2.500 2.500 0 0 1 18.500 20 15.500 15.500 0 0 1 4 5.500 2.500 2.500 0 0 1 6.500 3Z" />
  </svg>
);
export const PlusIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M12 5v14M5 12h14" />
  </svg>
);
export const MinusIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M5 12h14" />
  </svg>
);
export const LockIcon = (p) => (
  <svg {...base} {...p}>
    <rect x="5" y="10.500" width="14" height="10" rx="2.500" />
    <path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" />
  </svg>
);
export const TrashIcon = (p) => (
  <svg {...base} {...p}>
    <path d="M4 7h16M9 7V4.500h6V7m-8.500 0 1 12.500h9l1-12.500" />
  </svg>
);

export function Logo({ light = false, className = "" }) {
  const main = light ? "#FAF5EA" : "#0F3B2E";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="38" height="38" viewBox="0 0 40 40" aria-hidden="true">
        <circle cx="20" cy="20" r="19" fill={light ? "rgba(250,245,234,0.12)" : "#0F3B2E"} />
        {/* lotus */}
        <path d="M20 9c3.200 3.600 4.200 7.800 0 13.500C15.800 16.800 16.800 12.600 20 9Z" fill="#E3A72F" />
        <path d="M9.500 16c4.600.300 8 2.600 9.500 7.500-5.200.600-8.600-2-9.500-7.500Z" fill="#F6E3B0" />
        <path d="M30.500 16c-4.600.300-8 2.600-9.500 7.500 5.200.600 8.600-2 9.500-7.500Z" fill="#F6E3B0" />
        <path d="M8 25.500c4.500 3.400 19.500 3.400 24 0-1.500 4.200-6.200 6.500-12 6.500s-10.500-2.300-12-6.500Z" fill="#FAF5EA" />
      </svg>
      <span className="leading-none">
        <span className="font-display block text-[1.28rem] font-semibold" style={{ color: main }}>
          Pokharwala
        </span>
        <span
          className="mt-1 block text-[0.6rem] font-bold uppercase tracking-[0.2em]"
          style={{ color: light ? "#E3A72F" : "#2F7D5B" }}
        >
          Phool Makhana · Bihar
        </span>
      </span>
    </span>
  );
}
