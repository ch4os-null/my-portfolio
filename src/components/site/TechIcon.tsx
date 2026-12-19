import type { SVGProps } from "react";
import { cn } from "@/lib/utils";

type IconRenderer = (props: SVGProps<SVGSVGElement>) => JSX.Element;

const ICON_MAP: Record<string, { color: string; render: IconRenderer }> = {
  Go: {
    color: "text-cyan-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M11 8.5A4.5 4.5 0 0 0 3.5 12a4.5 4.5 0 0 0 7.5 3.3V12H7.5" />
        <ellipse cx="17.2" cy="12" rx="3.8" ry="4.2" />
      </svg>
    ),
  },
  Python: {
    color: "text-emerald-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3c-2.8 0-4.5 1.1-4.5 3.2V9h5v1.2H6.2C4.3 10.2 3 11.6 3 14c0 2.3 1.2 3.8 3.2 3.8H8v-2.4c0-1.9 1.5-3.2 3.5-3.2h4c1.7 0 3-1.2 3-2.9V6.2C18.5 4.1 16 3 12 3Z" />
        <path d="M12 21c2.8 0 4.5-1.1 4.5-3.2V15h-5v-1.2h6.3c1.9 0 3.2-1.4 3.2-3.8 0-2.3-1.2-3.8-3.2-3.8H16v2.4c0 1.9-1.5 3.2-3.5 3.2h-4c-1.7 0-3 1.2-3 2.9v3.1C5.5 19.9 8 21 12 21Z" />
        <circle cx="9.5" cy="6" r="0.8" fill="currentColor" stroke="none" />
        <circle cx="14.5" cy="18" r="0.8" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  FastAPI: {
    color: "text-emerald-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="9" />
        <path d="M13 6.5 8.5 13h3.8l-1.3 4.5L15.5 11h-3.8L13 6.5Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  PostgreSQL: {
    color: "text-sky-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <ellipse cx="12" cy="6.5" rx="7" ry="3" />
        <path d="M5 6.5v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V6.5" />
        <path d="M5 12v5.5c0 1.66 3.13 3 7 3s7-1.34 7-3V12" />
      </svg>
    ),
  },
  "SQLite (WAL)": {
    color: "text-teal-300",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="4" y="4" width="16" height="16" rx="3" />
        <path d="M8 9h8M8 12.5h5M8 16h8" />
        <circle cx="16.5" cy="12.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  SQLAlchemy: {
    color: "text-emerald-300",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M6 19 18 5" />
        <path d="M6 7h5v5" />
        <path d="M13 17h5v-5" />
      </svg>
    ),
  },
  Alembic: {
    color: "text-emerald-300",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M9 3h6" />
        <path d="M10 3v5l-5.2 9.2A2 2 0 0 0 6.5 20h11a2 2 0 0 0 1.7-2.8L14 8V3" />
        <path d="M7.5 15h9" />
      </svg>
    ),
  },
  "Next.js": {
    color: "text-zinc-100",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="9" />
        <path d="M9 15.5v-7l8 9" />
        <path d="M15 8.5v4.5" />
      </svg>
    ),
  },
  TypeScript: {
    color: "text-blue-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
        <path d="M7.5 11.5h4.5M9.75 11.5v6" />
        <path d="M17 12c-.5-.5-1.2-.7-2-.6-.9.1-1.6.7-1.6 1.5 0 .9.7 1.3 1.8 1.6 1.1.3 1.9.7 1.9 1.7 0 1-.8 1.6-2 1.6-1 0-1.8-.3-2.3-.9" />
      </svg>
    ),
  },
  React: {
    color: "text-cyan-300",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...props}>
        <circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
      </svg>
    ),
  },
  Templ: {
    color: "text-emerald-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M7 8 3.5 12 7 16" />
        <path d="M17 8 20.5 12 17 16" />
        <path d="M9.5 8.5h5M12 8.5v7" />
      </svg>
    ),
  },
  HTMX: {
    color: "text-sky-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M6.5 7 2.5 12l4 5" />
        <path d="M17.5 7 21.5 12l-4 5" />
        <path d="M13.5 6.5 10.5 17.5" />
      </svg>
    ),
  },
  "Tailwind CSS": {
    color: "text-cyan-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M6 10c1-2.5 2.8-3.5 5-3.5 2.7 0 3.3 2 4.7 2.4 1.1.3 2-.1 2.8-1.4-1 2.5-2.8 3.5-5 3.5-2.7 0-3.3-2-4.7-2.4-1.1-.3-2 .1-2.8 1.4Z" />
        <path d="M4 16c1-2.5 2.8-3.5 5-3.5 2.7 0 3.3 2 4.7 2.4 1.1.3 2-.1 2.8-1.4-1 2.5-2.8 3.5-5 3.5-2.7 0-3.3-2-4.7-2.4-1.1-.3-2 .1-2.8 1.4Z" />
      </svg>
    ),
  },
  "HTML5 / CSS3": {
    color: "text-emerald-300",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4.5 4h15l-1.4 13.5L12 20l-6.1-2.5L4.5 4Z" />
        <path d="M8.5 8.5h7l-.3 3h-6.4l.4 3.2 2.8.8 2.8-.8.2-1.7" />
      </svg>
    ),
  },
  Caddy: {
    color: "text-emerald-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="5" y="11" width="14" height="9" rx="2.5" />
        <path d="M8 11V7.5a4 4 0 0 1 8 0V11" />
        <circle cx="12" cy="15.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  systemd: {
    color: "text-emerald-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M6.5 6.5h-2v11h2" />
        <path d="M17.5 6.5h2v11h-2" />
        <circle cx="9.5" cy="12" r="2" fill="currentColor" stroke="none" />
        <path d="M13.5 9.5 16.5 12l-3 2.5v-5Z" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  "Linux VPS": {
    color: "text-emerald-300",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3.5" y="4.5" width="17" height="6" rx="1.5" />
        <rect x="3.5" y="13.5" width="17" height="6" rx="1.5" />
        <circle cx="7" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="7" cy="16.5" r="0.9" fill="currentColor" stroke="none" />
        <path d="M12 7.5h5M12 16.5h5" />
      </svg>
    ),
  },
  "Hostinger VPS": {
    color: "text-emerald-300",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect x="3.5" y="4.5" width="17" height="6" rx="1.5" />
        <rect x="3.5" y="13.5" width="17" height="6" rx="1.5" />
        <circle cx="7" cy="7.5" r="0.9" fill="currentColor" stroke="none" />
        <circle cx="7" cy="16.5" r="0.9" fill="currentColor" stroke="none" />
        <path d="M12 7.5h5M12 16.5h5" />
      </svg>
    ),
  },
  "BFF httpOnly Auth": {
    color: "text-emerald-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 3 5 6v5.5c0 4.6 3 8.5 7 9.5 4-1 7-4.9 7-9.5V6l-7-3Z" />
        <path d="M9.5 12.2 11.3 14l3.5-3.8" />
      </svg>
    ),
  },
  "OWASP / AppSec": {
    color: "text-emerald-400",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4" />
        <path d="M12 3.5V8M12 16v4.5M3.5 12H8M16 12h4.5" />
      </svg>
    ),
  },
  "Git & GitHub": {
    color: "text-zinc-200",
    render: (props) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="7" cy="6.5" r="2" />
        <circle cx="17" cy="8.5" r="2" />
        <circle cx="7" cy="17.5" r="2" />
        <path d="M7 8.5v7" />
        <path d="M17 10.5c0 3-3 3.5-10 3.5" />
      </svg>
    ),
  },
};

type TechIconProps = {
  name: string;
  className?: string;
};

const TechIcon = ({ name, className }: TechIconProps) => {
  const entry = ICON_MAP[name];
  if (!entry) {
    return (
      <span
        aria-hidden="true"
        className={cn("inline-block h-2 w-2 shrink-0 rounded-full bg-emerald-400/80", className)}
      />
    );
  }
  return entry.render({
    className: cn("h-4 w-4 shrink-0", entry.color, className),
    "aria-hidden": true,
  });
};

export default TechIcon;
