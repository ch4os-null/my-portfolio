import { motion } from "framer-motion";
import { process } from "@/content/site";
import { revealStyle, useScrollReveal } from "@/hooks/use-scroll-reveal";
import ScrambleLabel from "./ScrambleLabel";
import SpotlightCard from "./SpotlightCard";

const Process = () => {
  const { ref: sectionRef, visible, reduced } = useScrollReveal<HTMLElement>(0.15);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="section-anchor border-b border-white/10 bg-transparent py-20 sm:py-24"
    >
      <div className="container">
        <div
          style={revealStyle(visible, reduced, 0)}
          className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end"
        >
          <div>
            <ScrambleLabel
              text="EXECUTION PROCESS"
              className="mb-4 text-[10px] uppercase text-emerald-400"
            />
            <h2 className="max-w-3xl cursor-default select-none font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Predictable engineering, clear checkpoints.
            </h2>
          </div>
          <p className="max-w-lg cursor-text select-text text-sm leading-6 text-muted-foreground">
            From threat modeling and relational schemas to iterative full-stack delivery and hardened VPS launch.
          </p>
        </div>

        <div className="relative pl-7 lg:pl-0">
          {/* Desktop horizontal emerald progress connector line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-8 right-8 top-9 z-0 hidden h-[2px] overflow-hidden rounded-full bg-white/10 lg:block"
          >
            <motion.div
              className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-emerald-500 shadow-[0_0_12px_rgba(52,211,153,0.75)]"
              initial={{ scaleX: reduced ? 1 : 0 }}
              animate={{ scaleX: visible || reduced ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 1.05, delay: reduced ? 0 : 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Mobile / tablet vertical stepper connector line (< lg) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-8 left-2.5 top-8 z-0 w-[2px] overflow-hidden rounded-full bg-white/10 lg:hidden"
          >
            <motion.div
              className="h-full w-full origin-top bg-gradient-to-b from-emerald-500 via-emerald-400 to-emerald-500/40 shadow-[0_0_10px_rgba(52,211,153,0.7)]"
              initial={{ scaleY: reduced ? 1 : 0 }}
              animate={{ scaleY: visible || reduced ? 1 : 0 }}
              transition={{ duration: reduced ? 0 : 0.9, delay: reduced ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-5 lg:grid-cols-4">
            {process.map((item, index) => (
              <article key={item.step} style={revealStyle(visible, reduced, index + 1)} className="relative flex min-w-0">
                <span
                  aria-hidden="true"
                  className="absolute -left-[23px] top-6 z-20 h-3 w-3 rounded-full border border-emerald-300/70 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)] lg:hidden"
                />
                <SpotlightCard className="flex min-h-0 w-full flex-col rounded-2xl p-5 transition-transform duration-300 hover:-translate-y-1 sm:p-6 lg:min-h-[235px]">
                  <div className="mb-6 flex cursor-default select-none items-center justify-between gap-3 sm:mb-8">
                    <motion.span
                      initial={reduced ? false : { borderColor: "rgba(255,255,255,0.12)", backgroundColor: "rgba(24,24,27,0.7)" }}
                      animate={
                        visible || reduced
                          ? {
                              borderColor: "rgba(52, 211, 153, 0.55)",
                              backgroundColor: "rgba(16, 185, 129, 0.14)",
                            }
                          : undefined
                      }
                      transition={{ duration: reduced ? 0 : 0.35, delay: reduced ? 0 : 0.15 + index * 0.22 }}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border font-mono text-[10px] font-semibold tracking-wider text-emerald-400"
                    >
                      {item.step}
                    </motion.span>
                    <motion.span
                      initial={reduced ? false : { opacity: 0.3, scale: 0.85 }}
                      animate={visible || reduced ? { opacity: 1, scale: 1 } : undefined}
                      transition={{ duration: reduced ? 0 : 0.3, delay: reduced ? 0 : 0.2 + index * 0.22 }}
                      className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.85)]"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="cursor-default select-none font-display text-lg font-semibold text-foreground transition-colors group-hover:text-emerald-400">
                    {item.title}
                  </h3>
                  <p className="mt-3 cursor-text select-text text-sm leading-6 text-muted-foreground">
                    {item.description}
                  </p>
                </SpotlightCard>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Process;
