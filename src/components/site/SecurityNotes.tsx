import { ArrowDown, ShieldAlert, ShieldCheck } from "lucide-react";
import { securityNotes } from "@/content/site";
import { revealStyle, useScrollReveal } from "@/hooks/use-scroll-reveal";
import ScrambleLabel from "./ScrambleLabel";
import SpotlightCard from "./SpotlightCard";

const SecurityNotes = () => {
  const { ref: sectionRef, visible, reduced } = useScrollReveal<HTMLElement>(0.15);

  return (
    <section
      ref={sectionRef}
      id="security"
      className="section-anchor border-b border-white/10 bg-transparent py-20 sm:py-24"
    >
      <div className="container">
        <div
          style={revealStyle(visible, reduced, 0)}
          className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end"
        >
          <div>
            <ScrambleLabel
              text="APPSEC & RESEARCH NOTES"
              className="mb-4 text-[10px] uppercase text-emerald-400"
            />
            <h2 className="max-w-3xl cursor-default select-none font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Defensive architecture patterns from live systems.
            </h2>
          </div>
          <p className="max-w-lg cursor-text select-text text-sm leading-6 text-muted-foreground">
            Practical threat models and hardening controls applied across StudentHive and production API builds.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {securityNotes.map((note, index) => (
            <article key={note.code} style={revealStyle(visible, reduced, index + 1)} className="flex min-w-0">
              <SpotlightCard className="flex w-full flex-col rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6">
                <div className="mb-5 flex cursor-default select-none flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-[10px] text-emerald-400">
                    {note.code}
                  </span>
                  <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                    {note.tag}
                  </span>
                </div>

                <h3 className="cursor-default select-none font-display text-lg font-semibold leading-snug text-foreground transition-colors group-hover:text-emerald-400 sm:text-xl">
                  {note.title}
                </h3>

                <div className="mt-5 flex flex-1 flex-col justify-between gap-2.5">
                  <div className="rounded-xl border border-rose-500/20 bg-rose-950/15 p-3.5">
                    <div className="flex cursor-default select-none items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-rose-400">
                      <ShieldAlert size={12} aria-hidden="true" /> Threat
                    </div>
                    <p className="mt-1.5 cursor-text select-text text-xs leading-5 text-foreground/85">{note.threat}</p>
                  </div>

                  <div className="flex cursor-default select-none items-center justify-center py-0.5" aria-hidden="true">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-emerald-500/25 bg-zinc-900/80 text-emerald-400">
                      <ArrowDown size={12} />
                    </span>
                  </div>

                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-950/20 p-3.5">
                    <div className="flex cursor-default select-none items-center gap-1.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                      <ShieldCheck size={12} aria-hidden="true" /> Defense
                    </div>
                    <p className="mt-1.5 cursor-text select-text text-xs leading-5 text-foreground/90">{note.defense}</p>
                  </div>
                </div>
              </SpotlightCard>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SecurityNotes;
