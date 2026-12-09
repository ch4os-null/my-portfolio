import { ArrowUp } from "lucide-react";
import { site } from "@/content/site";

const Footer = () => (
  <footer className="relative z-10 border-t border-white/10 bg-zinc-950/70 py-6 backdrop-blur-md">
    <div className="container flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <p className="min-w-0 break-words cursor-text select-text text-xs leading-relaxed text-muted-foreground">
        {site.owner} © 2026 · {site.role} · Cyber Security undergraduate at Ladoke Akintola University of Technology (LAUTECH)
      </p>
      <a
        href="#home"
        className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg px-2.5 text-xs text-muted-foreground transition-colors hover:text-emerald-400 sm:min-h-9"
      >
        <ArrowUp size={14} /> Back to top
      </a>
    </div>
  </footer>
);

export default Footer;
