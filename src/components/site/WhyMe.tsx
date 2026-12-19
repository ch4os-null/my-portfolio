import { useState } from "react";
import { engineeringStandards, technicalStack } from "@/content/site";
import { revealStyle, useScrollReveal } from "@/hooks/use-scroll-reveal";
import ScrambleLabel from "./ScrambleLabel";
import SpotlightCard from "./SpotlightCard";
import TechIcon from "./TechIcon";

const WhyMe = () => {
  const { ref: sectionRef, visible, reduced } = useScrollReveal<HTMLElement>(0.15);
  const { ref: stackRef, visible: stackVisible } = useScrollReveal<HTMLDivElement>(0.15);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  return (
    <section
      ref={sectionRef}
      id="standards"
      className="section-anchor border-b border-white/10 bg-transparent py-20 sm:py-24"
    >
      <div className="container">
        <div
          style={revealStyle(visible, reduced, 0)}
          className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end"
        >
          <div>
            <ScrambleLabel
              text="ENGINEERING STANDARDS & STACK"
              className="mb-4 text-[10px] uppercase text-emerald-400"
            />
            <h2 className="max-w-3xl cursor-default select-none font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Built for maintainability, not demo day.
            </h2>
          </div>
          <p className="max-w-lg cursor-text select-text text-sm leading-6 text-muted-foreground">
            A small set of practices keeps each build understandable, reviewable, and ready for its next change.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {engineeringStandards.map((item, index) => (
            <article key={item.number} style={revealStyle(visible, reduced, index + 1)} className="flex min-w-0">
              <SpotlightCard className="min-h-0 w-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/45 sm:min-h-[195px] sm:p-8">
                {/* Animated emerald top-edge accent beam on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[2px] origin-center scale-x-0 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_14px_rgba(52,211,153,0.85)] transition-transform duration-300 ease-out group-hover:scale-x-100"
                />
                <div className="mb-8 flex cursor-default select-none items-center justify-between">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-[10px] tracking-wider text-emerald-400">
                    {item.number}
                  </span>
                  <span className="h-px w-10 bg-emerald-500/35 transition-all duration-300 group-hover:w-16 group-hover:bg-emerald-400" />
                </div>
                <h3 className="cursor-default select-none font-display text-xl font-semibold transition-colors group-hover:text-emerald-400">
                  {item.title}
                </h3>
                <p className="mt-3 max-w-xl cursor-text select-text text-sm leading-6 text-muted-foreground">
                  {item.description}
                </p>
              </SpotlightCard>
            </article>
          ))}
        </div>

        <div
          ref={stackRef}
          style={revealStyle(stackVisible, reduced, 0)}
          className="mt-14 rounded-2xl border border-white/10 bg-zinc-950/70 p-5 backdrop-blur-md sm:p-8"
        >
          <div className="flex flex-col gap-2 border-b border-white/10 pb-5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="cursor-default select-none font-display text-xl font-semibold">Technical stack</h3>
            <p className="cursor-text select-text text-sm text-muted-foreground">
              Tools selected to fit the system, not a checklist.
            </p>
          </div>
          <div onMouseLeave={() => setHoveredRow(null)} className="mt-2 space-y-2">
            {technicalStack.map((row, rowIndex) => {
              const isHighlighted = hoveredRow === row.label;
              const isDimmed = hoveredRow !== null && !isHighlighted;
              return (
                <div
                  key={row.label}
                  onMouseEnter={() => setHoveredRow(row.label)}
                  style={revealStyle(stackVisible, reduced, rowIndex + 1)}
                  className={`grid min-w-0 cursor-default select-none gap-3 rounded-xl border px-3 py-4 transition-all duration-200 sm:grid-cols-[220px_1fr] sm:items-center sm:gap-6 sm:px-4 ${
                    isHighlighted
                      ? "scale-[1.01] border-emerald-500/45 bg-emerald-500/[0.06] shadow-[0_0_24px_-12px_rgba(16,185,129,0.5)]"
                      : "border-transparent bg-transparent"
                  } ${isDimmed ? "opacity-40" : "opacity-100"}`}
                >
                  <div
                    className={`min-w-0 break-words font-mono text-[10px] uppercase tracking-wider transition-colors duration-200 ${
                      isHighlighted ? "text-emerald-300" : "text-emerald-400/90"
                    }`}
                  >
                    {row.label}
                  </div>
                  <div className="flex min-w-0 flex-wrap gap-2 text-sm text-foreground/85">
                    {row.items.map((item) => (
                      <span
                        key={item}
                        className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs transition-all duration-200 ${
                          isHighlighted
                            ? "border-emerald-400/65 bg-emerald-500/15 text-emerald-300"
                            : "border-white/10 bg-zinc-900/70 text-foreground/85"
                        }`}
                      >
                        <TechIcon name={item} />
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyMe;
