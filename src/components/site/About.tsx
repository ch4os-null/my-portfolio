import { useEffect, useState } from "react";
import { BookOpen, Clock, GraduationCap, MapPin, Shield } from "lucide-react";
import { about, site } from "@/content/site";
import { revealStyle, useScrollReveal } from "@/hooks/use-scroll-reveal";
import ScrambleLabel from "./ScrambleLabel";
import SpotlightCard from "./SpotlightCard";

const formatWatTime = () =>
  new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Lagos",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());

const About = () => {
  const { ref: sectionRef, visible, reduced } = useScrollReveal<HTMLElement>(0.15);
  const [watTime, setWatTime] = useState<string>(() => formatWatTime());

  useEffect(() => {
    setWatTime(formatWatTime());
    const timer = window.setInterval(() => {
      setWatTime(formatWatTime());
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-anchor border-b border-white/10 bg-transparent py-20 sm:py-24"
    >
      <div className="container grid grid-cols-1 items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
        <aside style={revealStyle(visible, reduced, 0)} className="w-full min-w-0 max-w-md">
          <SpotlightCard tilt maxTiltDeg={4} sheen className="rounded-2xl">
            <div className="blueprint-grid border-b border-white/10 p-5 sm:p-7">
              <div className="flex cursor-default select-none flex-wrap items-center justify-between gap-3">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/10 font-mono text-base font-semibold tracking-wider text-emerald-400">
                  IA
                </span>
                <span className="inline-flex min-w-0 max-w-full items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[9px] uppercase leading-snug tracking-wider text-emerald-400">
                  <Shield size={11} className="shrink-0" aria-hidden="true" />
                  <span className="min-w-0 break-words">Ladoke Akintola University of Technology (LAUTECH) · Cyber Security</span>
                </span>
              </div>
              <div className="mt-6 cursor-text select-text font-display text-2xl font-semibold tracking-tight text-foreground sm:mt-7">
                {site.owner}
              </div>
              <div className="mt-1.5 cursor-text select-text text-sm text-emerald-400">{site.role}</div>
              <p className="mt-4 cursor-text select-text font-mono text-[11px] leading-5 text-muted-foreground">
                Python · FastAPI · Next.js · TypeScript · PostgreSQL
              </p>
            </div>

            <div className="cursor-text select-text space-y-3.5 p-5 sm:p-6">
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <GraduationCap size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                <span className="min-w-0 break-words">{about.credentials[0]}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <BookOpen size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                <span className="min-w-0 break-words">{about.credentials[1]}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-muted-foreground">
                <MapPin size={15} className="mt-0.5 shrink-0 text-emerald-400" />
                <span className="min-w-0 break-words">{site.location}</span>
              </div>

              <div className="mt-2 flex cursor-default select-none flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/25 bg-zinc-900/70 px-4 py-3 font-mono">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                    <span className="status-pulse absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-[9px] uppercase tracking-wider text-emerald-400">Live Local Time</div>
                    <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                      <Clock size={11} className="shrink-0 text-emerald-400/80" aria-hidden="true" />
                      <span>WAT (GMT+1)</span>
                    </div>
                  </div>
                </div>
                <time
                  dateTime={watTime}
                  className="text-base font-semibold tracking-wider tabular-nums text-emerald-400"
                >
                  {watTime}
                </time>
              </div>
            </div>
          </SpotlightCard>
        </aside>

        <div style={revealStyle(visible, reduced, 1)} className="min-w-0">
          <ScrambleLabel text={about.eyebrow.toUpperCase()} className="mb-4 text-[10px] uppercase text-emerald-400" />
          <h2 className="max-w-3xl cursor-default select-none font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            {about.heading}
          </h2>
          <div className="mt-7 max-w-3xl cursor-text select-text space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[0.8fr_0.8fr_1.85fr_0.8fr]">
            {about.summary.map((item, idx) => (
              <div
                key={item.label}
                style={revealStyle(visible, reduced, idx + 2)}
                className="min-w-0 rounded-xl border border-white/10 bg-zinc-950/70 p-4 backdrop-blur-md transition-colors hover:border-emerald-500/35"
              >
                <div className="cursor-default select-none font-mono text-[9px] uppercase tracking-wider text-emerald-400/90">
                  {item.label}
                </div>
                <div className="mt-2 cursor-text select-text break-words text-xs font-medium leading-5 text-foreground sm:text-sm">
                  {item.value}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
