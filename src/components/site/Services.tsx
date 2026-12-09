import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { Check } from "lucide-react";
import { focusAreas } from "@/content/site";
import { revealStyle, useScrollReveal } from "@/hooks/use-scroll-reveal";
import ScrambleLabel from "./ScrambleLabel";

const Services = () => {
  const { ref: sectionRef, visible, reduced } = useScrollReveal<HTMLElement>(0.15);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const frameRef = useRef<number | null>(null);

  const clearSpotlight = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    cardRefs.current.forEach((card) => {
      card?.style.setProperty("--spotlight-opacity", "0");
    });
  }, []);

  useEffect(() => clearSpotlight, [clearSpotlight]);

  const handlePointerMove = useCallback(
    (event: ReactPointerEvent<HTMLDivElement>) => {
      if (reduced || event.pointerType !== "mouse") return;
      const { clientX, clientY } = event;
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = window.requestAnimationFrame(() => {
        cardRefs.current.forEach((card) => {
          if (!card) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--card-x", `${(clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--card-y", `${(clientY - rect.top).toFixed(1)}px`);
          card.style.setProperty("--spotlight-opacity", "1");
        });
      });
    },
    [reduced],
  );

  return (
    <section
      ref={sectionRef}
      id="focus-areas"
      className="section-anchor border-b border-white/10 bg-transparent py-20 sm:py-24"
    >
      <div className="container">
        <div
          style={revealStyle(visible, reduced, 0)}
          className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end"
        >
          <div>
            <ScrambleLabel text="FOCUS AREAS" className="mb-4 text-[10px] uppercase text-emerald-400" />
            <h2 className="max-w-3xl cursor-default select-none font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Full-stack engineering and application security capabilities.
            </h2>
          </div>
          <p className="max-w-lg cursor-text select-text text-sm leading-6 text-muted-foreground">
            Three core engineering disciplines spanning production APIs, modern web interfaces, and defensive hardening.
          </p>
        </div>

        <div
          onPointerMove={handlePointerMove}
          onPointerLeave={clearSpotlight}
          className="grid grid-cols-1 gap-5"
        >
          {focusAreas.map((area, index) => (
            <article
              key={area.title}
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              style={revealStyle(visible, reduced, index + 1)}
              className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 p-5 backdrop-blur-md transition-[transform,border-color,background-color] duration-300 ease-out hover:-translate-y-1 hover:border-emerald-500/40 sm:p-6 md:p-8"
            >
              {/* Clearly visible cursor-following emerald spotlight glow across surface and border */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300"
                style={{
                  opacity: "var(--spotlight-opacity, 0)",
                  background:
                    "radial-gradient(460px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(16, 185, 129, 0.14), transparent 65%)",
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[inherit] p-[1px] transition-opacity duration-300"
                style={{
                  opacity: "var(--spotlight-opacity, 0)",
                  background:
                    "radial-gradient(340px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(52, 211, 153, 0.75), transparent 62%)",
                  WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />

              <div className="relative z-10 grid grid-cols-1 gap-5 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.4fr)] md:gap-10">
                <div className="flex min-w-0 cursor-default select-none items-start gap-4">
                  <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-500/10 font-mono text-[10px] tracking-wider text-emerald-400">
                    0{index + 1}
                  </span>
                  <h3 className="font-display text-lg font-semibold leading-snug transition-colors group-hover:text-emerald-400 sm:text-xl">
                    {area.title}
                  </h3>
                </div>
                <div className="min-w-0">
                  <p className="max-w-2xl cursor-text select-text text-sm leading-6 text-muted-foreground">
                    {area.description}
                  </p>
                  <ul className="mt-4 grid cursor-text select-text grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {area.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 rounded-xl border border-white/5 bg-zinc-900/50 px-3 py-2 text-xs leading-5 text-foreground/85"
                      >
                        <Check size={13} className="mt-1 shrink-0 text-emerald-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
