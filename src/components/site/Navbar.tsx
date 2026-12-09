import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Download, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { triggerContactPrefill } from "@/lib/contact-prefill";
import MagneticWrap from "./MagneticWrap";

const links = [
  { href: "#systems", label: "Systems" },
  { href: "#security", label: "Security" },
  { href: "#focus-areas", label: "Focus" },
  { href: "#process", label: "Process" },
  { href: "#standards", label: "Standards" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];

const GET_IN_TOUCH_PREFILL = {
  topic: "Engineering Role / Collaboration",
  message: "Hi Ibrahim, I'd like to get in touch regarding a software engineering role or collaboration.",
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  return (
    <header className="sticky top-0 z-50 h-16 border-b border-white/10 bg-zinc-950/75 backdrop-blur-md">
      <div className="container flex h-full items-center justify-between gap-3 sm:gap-5">
        <a href="#home" className="flex min-w-0 shrink-0 select-none items-center gap-2.5 rounded-lg" aria-label={`${site.brand} home`}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 font-mono text-[11px] font-semibold tracking-wider text-emerald-400">
            IA
          </span>
          <span className="truncate font-display text-sm font-semibold text-foreground">{site.brand}</span>
        </a>

        <nav aria-label="Main navigation" className="hidden select-none items-center gap-0.5 lg:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-lg px-2.5 py-2 text-sm text-muted-foreground transition-colors hover:text-emerald-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden shrink-0 select-none items-center gap-3 md:flex">
          <a
            href={site.cv}
            download="Ibrahim_Atoyebi_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg px-2 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <Download size={14} /> CV
          </a>
          <MagneticWrap strength={0.18}>
            <Button
              type="button"
              size="sm"
              variant="default"
              onClick={() => triggerContactPrefill(GET_IN_TOUCH_PREFILL)}
              className="rounded-lg bg-emerald-500 text-zinc-950 hover:bg-emerald-400"
            >
              Get in touch
            </Button>
          </MagneticWrap>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="min-h-[44px] min-w-[44px] shrink-0 rounded-lg lg:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
        >
          {open ? <X /> : <Menu />}
        </Button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={reduced ? undefined : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.18, ease: "easeOut" }}
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] select-none overflow-y-auto rounded-b-2xl border-b border-white/10 bg-zinc-950/95 px-4 py-4 shadow-elevated backdrop-blur-md sm:px-6 lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-[44px] items-center rounded-lg px-2 text-sm text-muted-foreground hover:text-emerald-400"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-1 flex flex-wrap items-center gap-3 border-t border-white/10 pt-3">
                <a
                  href={site.cv}
                  download="Ibrahim_Atoyebi_CV.pdf"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg px-2 text-sm text-muted-foreground hover:text-foreground"
                >
                  <Download size={14} /> Download CV
                </a>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => {
                    setOpen(false);
                    triggerContactPrefill(GET_IN_TOUCH_PREFILL, 60);
                  }}
                  className="ml-auto min-h-[44px] rounded-lg bg-emerald-500 px-4 text-zinc-950 hover:bg-emerald-400"
                >
                  Get in touch
                </Button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
