export const site = {
  brand: "Ibrahim Atoyebi",
  owner: "Ibrahim Atoyebi Khalilullah",
  role: "Software Engineer, Full-Stack Developer & Security Researcher",
  tagline: "Security-first web applications, FastAPI backends, and Next.js interfaces built for production.",
  email: "ch4osnull@gmail.com",
  whatsapp: "https://wa.me/2347073234234?text=Hi%20Ibrahim%2C%20I%27d%20like%20to%20connect%20about%20a%20role%20or%20project.",
  github: "https://github.com/ch4os-null",
  linkedin: "",
  cv: "/Ibrahim_Atoyebi_CV.pdf",
  location: "Nigeria · Remote worldwide",
  availability: "Open to Software Engineer, Full-Stack & Security roles",
} as const;

export const heroSecurityProfile = {
  label: "studenthive · request-lifecycle",
  status: "Production Posture",
  title: "Security & Architecture Visualizer",
  subtitle: "Autonomous telemetry of StudentHive's live 4-stage request defense path.",
  controls: [
    {
      code: "01",
      title: "Next.js BFF",
      layer: "Edge Proxy",
      control: "Server-side request mediation",
      detail: "Proxies client traffic through a Backend-for-Frontend boundary so internal API routes and secrets stay off the browser.",
      posture: "No exposed backend credentials",
    },
    {
      code: "02",
      title: "httpOnly Cookie Auth",
      layer: "Session Security",
      control: "httpOnly + SameSite cookie isolation",
      detail: "Locks session tokens inside httpOnly cookies instead of localStorage, neutralizing client-side XSS token exfiltration.",
      posture: "XSS token theft mitigated",
    },
    {
      code: "03",
      title: "FastAPI Input Hardening",
      layer: "API & AppSec",
      control: "Strict Pydantic bounds & payload caps",
      detail: "Enforces strict input-length limits, schema validation, and object-level permission checks on every FastAPI route.",
      posture: "Hardened against malformed payloads",
    },
    {
      code: "04",
      title: "PostgreSQL",
      layer: "Data Integrity",
      control: "SQLAlchemy + Alembic on QServers VPS",
      detail: "Executes parameterized queries and versioned migrations on a dedicated QServers Linux VPS with persistent storage.",
      posture: "Zero cold starts · Relational integrity",
    },
  ],
  metrics: [
    { label: "Session model", value: "httpOnly BFF" },
    { label: "API core", value: "FastAPI + PG" },
    { label: "Hosting", value: "QServers VPS" },
  ],
} as const;

export type Project = {
  slug: string;
  title: string;
  category: string;
  year: string;
  role: string;
  liveUrl?: string;
  repoVisibility: "public" | "private";
  repoUrl?: string;
  summary: string;
  problem: string;
  architecture: string;
  flow: string[];
  decisions: string[];
  reliability: string[];
  tradeoffs: string[];
  tech: string[];
};

export function getPrivateRepoRequestHref(project: Project): string {
  const shortName = project.slug === "studenthive" ? "StudentHive" : project.title;
  const subject = encodeURIComponent(`Private Repo Access Request - ${shortName}`);
  const body = encodeURIComponent(`Hi Ibrahim, I would like to request access to the ${shortName} repository.`);
  return `mailto:${site.email}?subject=${subject}&body=${body}`;
}

export const projects: Project[] = [
  {
    slug: "studenthive",
    title: "StudentHive Campus Marketplace",
    category: "Multi-campus e-commerce & messaging",
    year: "2026",
    role: "Founder & Software Engineer",
    liveUrl: "https://studenthive.com.ng",
    repoVisibility: "private",
    summary: "A live multi-campus university marketplace launched at Ladoke Akintola University of Technology (LAUTECH) across Ogbomoso & Iseyin with real-time chat, service offers, and onboarded local vendors.",
    problem: "Campus buyers and student vendors needed a trusted, university-verified marketplace with real-time negotiation and reliable media uploads on mobile networks.",
    architecture: "A Next.js and TypeScript frontend communicates with a FastAPI backend through a BFF layer using httpOnly cookies, backed by PostgreSQL with SQLAlchemy and Alembic migrations.",
    flow: ["Next.js BFF", "FastAPI + Auth", "PostgreSQL", "Cloudinary + Chat"],
    decisions: [
      "Enforce BFF httpOnly cookie authentication to eliminate client-side token exposure",
      "Restrict 'Make an offer' negotiation flows strictly to services inside active chat rooms",
      "Require university email verification for campus trust and multi-campus scaling",
      "Handle 4K mobile vendor uploads cleanly via Cloudinary optimization pipelines",
    ],
    reliability: [
      "Hardened API endpoints with strict input-length and payload validation",
      "Conducted hands-on web application penetration testing before launch",
      "Onboarded 7-8 active Under G vendors and resolved real-world upload bottlenecks",
      "Structured schema and routing for expansion to OAU, UI, FUTA, UNILAG, and UNILORIN",
    ],
    tradeoffs: [
      "BFF httpOnly cookies over browser-stored JWTs: adds a Next.js proxy hop in exchange for eliminating XSS token exfiltration.",
      "Relational PostgreSQL with Alembic over schemaless stores: enforces strict order and chat-room integrity across campuses.",
      "Cloudinary media transformation over raw VPS disk uploads: keeps 4K mobile vendor photos fast on low-bandwidth campus networks.",
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "SQLAlchemy", "Alembic", "Tailwind CSS"],
  },
  {
    slug: "devmanuals",
    title: "DevManuals (Digital Storefront for Technical Books)",
    category: "Server-rendered Go commerce platform",
    year: "2026",
    role: "Founder & Software Engineer",
    liveUrl: " ",
    repoVisibility: "public",
    repoUrl: "https://github.com/ch4os-null",
    summary: "A lightweight digital storefront engineered as a single compiled Go binary with SQLite in WAL mode, server-rendered Templ + HTMX views, and signed download delivery on a Hostinger VPS.",
    problem: "Selling digital technical books reliably without bloated SPA bundles, third-party SaaS fees, or fragile multi-container setups required a fast, self-hosted commerce engine with minimal RAM overhead.",
    architecture: "A single compiled Go binary paired with SQLite (WAL mode) runs under systemd behind Caddy (automatic HTTPS) on a single Hostinger VPS, maintaining an ultra-lightweight ~20 to 30 MB RAM footprint while serving Templ + HTMX + Tailwind CSS pages.",
    flow: ["Caddy HTTPS Proxy", "Go + Templ/HTMX Server", "Payment Webhook & Token Engine", "SQLite (WAL Mode)"],
    decisions: [
      "Compile the entire storefront into a single Go binary managed by systemd behind Caddy automatic HTTPS",
      "Run SQLite in WAL mode for concurrent read performance with zero external database server overhead",
      "Render HTML server-side with Templ, HTMX, and Tailwind CSS for instant page loads and minimal client-side JS",
      "Issue time-limited signed download tokens only after server-side payment webhook verification",
    ],
    reliability: [
      "Store private digital book assets completely outside the public web root to block direct URL scraping",
      "Verify cryptographic payment webhook signatures server-side before unlocking asset fulfillment",
      "Expire and scope download tokens per purchase to prevent unauthorized link sharing",
      "Maintain ~20 to 30 MB total RAM usage under load on a single Hostinger VPS",
    ],
    tradeoffs: [
      "Single Go binary + SQLite (WAL) over microservices + managed Postgres: trades multi-node horizontal writes for zero-ops simplicity and a ~20 to 30 MB memory footprint.",
      "Server-rendered Templ + HTMX over a full React SPA: eliminates client bundle bloat and hydration delay for catalog and checkout flows.",
      "Signed expiring download tokens + out-of-web-root storage over static CDN links: adds per-request token verification to protect paid digital files.",
    ],
    tech: ["Go", "SQLite (WAL)", "Templ", "HTMX", "Tailwind CSS", "Caddy", "systemd", "Hostinger VPS"],
  },
];

export const engineeringStandards = [
  {
    number: "01",
    title: "Security built into the architecture",
    description: "Cyber Security studies at Ladoke Akintola University of Technology (LAUTECH) shape every system I build, from BFF httpOnly cookie auth to strict input-length hardening and penetration testing.",
  },
  {
    number: "02",
    title: "Schema-first FastAPI & PostgreSQL",
    description: "Clean relational models with SQLAlchemy and Alembic migrations keep API contracts predictable as features and campuses scale.",
  },
  {
    number: "03",
    title: "Production-grade deployment",
    description: "No free-tier shortcuts for live systems. Applications are built to run reliably on Linux VPS infrastructure with predictable performance.",
  },
  {
    number: "04",
    title: "Real-world user feedback loops",
    description: "From onboarding local vendors in person to fixing 4K mobile upload bottlenecks, I ship software that holds up outside localhost.",
  },
];

export const technicalStack = [
  { label: "Backend & Data", items: ["Go", "Python", "FastAPI", "PostgreSQL", "SQLite (WAL)", "SQLAlchemy", "Alembic"] },
  { label: "Frontend & UI", items: ["Next.js", "TypeScript", "React", "Templ", "HTMX", "Tailwind CSS", "HTML5 / CSS3"] },
  { label: "Security & Infrastructure", items: ["Caddy", "systemd", "Linux VPS", "BFF httpOnly Auth", "OWASP / AppSec", "Git & GitHub"] },
];

export type FocusArea = {
  title: string;
  description: string;
  deliverables: string[];
};

export const focusAreas: FocusArea[] = [
  {
    title: "Full-Stack Web Applications",
    description: "End-to-end platforms built with Next.js, TypeScript, FastAPI, and PostgreSQL, designed for real users and clean scaling.",
    deliverables: ["Relational schema & Alembic migrations", "BFF httpOnly cookie authentication", "Responsive Next.js + Tailwind UI", "Production Linux VPS deployment"],
  },
  {
    title: "Security Auditing & AppSec Hardening",
    description: "Practical vulnerability assessments and code-level hardening for web applications, APIs, and authentication flows.",
    deliverables: ["Auth & session boundary review", "Input validation & payload hardening", "OWASP vulnerability testing", "Actionable remediation patches"],
  },
  {
    title: "Backend APIs & Real-Time Systems",
    description: "Fast, well-structured Python and FastAPI services with real-time messaging, media pipelines, and clean API contracts.",
    deliverables: ["FastAPI REST & WebSocket endpoints", "Role-based access control", "Media upload optimization", "Database indexing & query tuning"],
  },
];

export const about = {
  eyebrow: "About Ibrahim Atoyebi",
  heading: "Software Engineer, Full-Stack Developer, and Security Researcher.",
  paragraphs: [
    "I’m Ibrahim Atoyebi Khalilullah, a Software Engineer, Full-Stack Developer, Security Researcher, and Cyber Security undergraduate at Ladoke Akintola University of Technology (LAUTECH).",
    "I specialize in Python, FastAPI, PostgreSQL, Next.js, and TypeScript, building live products like StudentHive while performing hands-on web application penetration testing, BFF httpOnly session hardening, and input-length validation.",
    "Outside shipping production software on Linux VPS infrastructure, I’m the author of beginner programming books designed to give new developers clear foundations across HTML, CSS, JavaScript, Node.js, TypeScript, and Python.",
  ],
  credentials: [
    "Cyber Security undergraduate at Ladoke Akintola University of Technology (LAUTECH)",
    "Author of beginner programming books",
  ],
  summary: [
    { label: "Backend", value: "FastAPI" },
    { label: "Frontend", value: "Next.js" },
    { label: "Study", value: "Ladoke Akintola University of Technology (LAUTECH)" },
    { label: "Focus", value: "AppSec" },
  ],
} as const;

export type SecurityNote = {
  code: string;
  tag: string;
  title: string;
  threat: string;
  defense: string;
};

export const securityNotes: SecurityNote[] = [
  {
    code: "01",
    tag: "Session Boundary",
    title: "BFF httpOnly Cookie Auth vs. localStorage Tokens",
    threat: "XSS token exfiltration and browser script session hijacking when JWTs sit in localStorage.",
    defense: "Next.js BFF proxy issuing httpOnly, SameSite cookies to FastAPI so auth tokens stay inaccessible to client JS.",
  },
  {
    code: "02",
    tag: "API Validation",
    title: "Strict Input-Length & Payload Hardening",
    threat: "Oversized payload abuse, memory pressure, and malformed schema injection against unguarded endpoints.",
    defense: "Server-side Pydantic length caps, strict field bounds, and FastAPI boundary validation before any database write.",
  },
  {
    code: "03",
    tag: "Offensive Audit",
    title: "Pre-Launch Web App Penetration Testing",
    threat: "Broken object-level authorization (IDOR), privilege escalation, and session edge cases in live workflows.",
    defense: "Systematic OWASP Top 10 auditing and reproducible patch verification before QServers Linux VPS launch.",
  },
];

export type ProcessStep = {
  step: string;
  title: string;
  description: string;
};

export const process: ProcessStep[] = [
  {
    step: "01",
    title: "Scope & threat model",
    description: "Define core user flows, data boundaries, and security requirements before writing the first line of code.",
  },
  {
    step: "02",
    title: "Schema & API contracts",
    description: "Design PostgreSQL tables, SQLAlchemy models, and FastAPI endpoints so the backend foundation stays clean.",
  },
  {
    step: "03",
    title: "Iterative full-stack builds",
    description: "Ship working vertical slices across Next.js and FastAPI, testing against real mobile and network constraints.",
  },
  {
    step: "04",
    title: "Hardening & VPS launch",
    description: "Run security checks, lock down input validation and auth cookies, and deploy cleanly to production infrastructure.",
  },
];
