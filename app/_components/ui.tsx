import Image from "next/image";
import type { ReactNode } from "react";
import type { Msg } from "../_i18n/translate";
import logo from "../../public/logo.webp";

export const SITE_URL = "https://chombo.simamia.co.tz";
export const APP_URL = "https://chombo-app.simamia.co.tz";
export const REGISTER_URL = `${APP_URL}/register`;
export const LOGIN_URL = `${APP_URL}/login`;

export const CONTACT_EMAIL = "huduma@simamia.co.tz";
export const CONTACT_PHONE = "+255 798 700 900";
export const CONTACT_PHONE_TEL = "+255798700900";
export const WHATSAPP_URL = "https://wa.me/255798700900";

/** Feature pages, in the order a contract uses them. */
export const FEATURE_LINKS = [
  { href: "/huduma/vyombo", label: "Vyombo", hint: "Pikipiki, bajaji na guta zako zote" },
  { href: "/huduma/wateja", label: "Wateja na wadhamini", hint: "Jina, simu na mdhamini mahali pamoja" },
  { href: "/huduma/mikataba", label: "Mikataba", hint: "Malipo ya siku, wiki au mwezi" },
  { href: "/huduma/malipo", label: "Malipo", hint: "Rekodi, toa risiti, deni linapungua" },
  { href: "/huduma/madeni", label: "Madeni", hint: "Nani amechelewa, na kwa kiasi gani" },
  { href: "/huduma/ukumbusho", label: "Ukumbusho wa SMS", hint: "Ujumbe ulioandikwa tayari" },
] as const;

export const NAV_LINKS = [
  { href: "/onyesho", label: "Jaribu demo" },
  { href: "/jinsi-ya-kuanza", label: "Jinsi ya kuanza" },
  { href: "/bei", label: "Bei" },
  { href: "/maswali", label: "Maswali" },
] as const;

/** Pages kept out of the menu: linked from the footer and the sitemap. */
export const MORE_LINKS = [
  { href: "/hali", label: "Hali za wateja" },
  { href: "/wafanyakazi", label: "Wafanyakazi" },
] as const;

export function Logo({ tone = "dark", size = "md" }: { tone?: "dark" | "light"; size?: "md" | "lg" }) {
  return (
    <span className="flex items-center gap-2.5">
      <Image src={logo} alt="" width={48} height={48} className={size === "lg" ? "size-11 rounded-xl lg:size-12" : "size-9 rounded-[10px]"} priority />
      <span className={`font-display text-[17px] max-[419px]:sr-only ${tone === "light" ? "text-white" : "text-ink"}`}>
        Simamia <span className={tone === "light" ? "text-brand-mint" : "text-brand"}>Chombo</span>
      </span>
    </span>
  );
}

export type Status = "ok" | "late" | "none" | "risk" | "done";

export const STATUS: Record<Status, { label: Msg; className: string; dot: string }> = {
  ok: { label: "Analipa kwa wakati", className: "bg-ok-bg text-ok", dot: "bg-ok" },
  late: { label: "Amechelewa", className: "bg-late-bg text-late", dot: "bg-late" },
  none: { label: "Hajalipa kabisa", className: "bg-unpaid-bg text-unpaid", dot: "bg-unpaid" },
  risk: { label: "Hatari", className: "bg-risk text-white", dot: "bg-risk" },
  done: { label: "Amemaliza deni", className: "bg-brand-light text-brand-dark", dot: "bg-brand" },
};

export function StatusBadge({ status, short, className = "" }: { status: Status; short?: string; className?: string }) {
  const s = STATUS[status];
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] font-semibold ${s.className} ${className}`}>
      {short ?? s.label}
    </span>
  );
}

export function SectionHeading({
  title,
  lead,
  tone = "dark",
  center,
}: {
  title: ReactNode;
  lead?: ReactNode;
  tone?: "dark" | "light";
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""}`}>
      <h2
        data-split
        className={`font-display text-[2rem] leading-[1.1] text-balance sm:text-[2.6rem] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`mt-4 text-[17px] leading-relaxed text-pretty ${tone === "light" ? "text-white/65" : "text-muted"}`}>{lead}</p>
      )}
    </div>
  );
}

/** Small "demo data" note for product mockups. */
export function DemoNote({ className = "" }: { className?: string }) {
  return <p className={`text-xs text-muted ${className}`}>Mfano wa skrini · takwimu ni za maonyesho tu</p>;
}

type IconProps = { className?: string };
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export const Icon = {
  Check: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2.4} className={className}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  ),
  X: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2.2} className={className}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  ),
  Arrow: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2} className={className}>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  ),
  Home: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M4 11l8-7 8 7v8a1 1 0 01-1 1h-4v-6H9v6H5a1 1 0 01-1-1z" />
    </svg>
  ),
  Bike: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <circle cx="5.5" cy="16" r="3.5" />
      <circle cx="18.5" cy="16" r="3.5" />
      <path d="M5.5 16l4-7h5l4 7M13 9l-1.2-3H15" />
    </svg>
  ),
  Users: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <circle cx="9" cy="8" r="3.5" />
      <path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M18 14.2a6.5 6.5 0 013.5 5.8" />
    </svg>
  ),
  Doc: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M7 3h7l5 5v12a1 1 0 01-1 1H7a1 1 0 01-1-1V4a1 1 0 011-1z" />
      <path d="M14 3v5h5M9 13h6M9 17h4" />
    </svg>
  ),
  Wallet: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <rect x="3" y="6" width="18" height="14" rx="2" />
      <path d="M3 10h18M16 15h2" />
    </svg>
  ),
  Alert: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M12 4l9 16H3z" />
      <path d="M12 10v4M12 17h.01" />
    </svg>
  ),
  Chat: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M4 5h16v11H9l-5 4z" />
      <path d="M8 9.5h8M8 12.5h5" />
    </svg>
  ),
  Phone: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a1 1 0 01-1 1A16 16 0 014 5a1 1 0 011-1z" />
    </svg>
  ),
  Lock: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d="M8 11V8a4 4 0 018 0v3" />
    </svg>
  ),
  Globe: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18" />
    </svg>
  ),
  Android: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M5 10h14v8a1 1 0 01-1 1H6a1 1 0 01-1-1zM7 10a5 5 0 0110 0M8 4.5l1.3 2M16 4.5l-1.3 2" />
      <path d="M9.5 7.6h.01M14.5 7.6h.01" />
    </svg>
  ),
  Back: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2.2} className={className}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  ),
  Down: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2} className={className}>
      <path d="M6 9l6 6 6-6" />
    </svg>
  ),
  Menu: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  ),
  Play: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <path d="M8 5.5v13l10.5-6.5z" />
    </svg>
  ),
  Pause: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2.4} className={className}>
      <path d="M9 6v12M15 6v12" />
    </svg>
  ),
  Reset: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2} className={className}>
      <path d="M4.5 12a7.5 7.5 0 107.5-7.5c-2.6 0-4.7 1.200-6.200 3.100M5 4v4h4" />
    </svg>
  ),
  Search: ({ className = "size-4" }: IconProps) => (
    <svg {...base} strokeWidth={2} className={className}>
      <circle cx="11" cy="11" r="6.500" />
      <path d="M16 16l4 4" />
    </svg>
  ),
  Mail: ({ className = "size-4" }: IconProps) => (
    <svg {...base} className={className}>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3.500 7l8.500 6 8.500-6" />
    </svg>
  ),
};
