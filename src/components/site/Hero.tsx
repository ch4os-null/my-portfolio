import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowRight, Database, Download, Globe, Lock, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { heroSecurityProfile, site } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { useTextScramble } from "@/hooks/use-text-scramble";
import { triggerContactPrefill } from "@/lib/contact-prefill";
import MagneticWrap from "./MagneticWrap";
import SpotlightCard from "./SpotlightCard";

const phrases = ["security-first", "production ready", "hardened", "resilient"];
const nodeIcons = [Globe, Lock, ShieldCheck, Database] as const;
const STAGE_DURATION_MS = 5000;
const NODE_X = [60, 180, 300, 420] as const;

const RotatingPhrase = ({ reduced }: { reduced: boolean }) => {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => setIndex((current) => (current + 1) % phrases.length), 3000);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return (
    <span className="inline align-baseline text-emerald-400 sm:relative sm:inline-block">
      <span className="hidden sm:invisible sm:inline" aria-hidden="true">
        {phrases.reduce((longest, phrase) => (phrase.length > longest.length ? phrase : longest))}
      </span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={phrases[index]}
          initial={reduced ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: reduced ? 0 : 0.22, ease: "easeOut" }}
          className="inline sm:absolute sm:inset-0 sm:whitespace-nowrap"
        >
          {phrases[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
};

const SecurityArchitectureVisualizer = ({ reduced }: { reduced: boolean }) => {
  const controls = heroSecurityProfile.controls;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (reduced) {
      setActiveIndex(0);
      return;
    }
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % controls.length);
    }, STAGE_DURATION_MS);
    return () => window.clearInterval(timer);
  }, [controls.length, reduced]);

  const activeNode = controls[activeIndex] ?? controls[0];
  const ActiveIcon = nodeIcons[activeIndex] ?? ShieldCheck;
  const prevX = activeIndex === 0 ? NODE_X[0] : NODE_X[activeIndex - 1];
  const targetX = NODE_X[activeIndex] ?? NODE_X[0];

  return (
    <SpotlightCard className="w-full max-w-[560px] cursor-default select-none rounded-2xl border-emerald-500/25 bg-zinc-950/70 shadow-elevated backdrop-blur-md">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-4 py-3 sm:min-h-12 sm:flex-nowrap sm:px-5 sm:py-0">
        <div className="flex min-w-0 items-center gap-2.5">
          <ShieldCheck size={14} className="shrink-0 text-emerald-400" aria-hidden="true" />
          <span className="truncate font-mono text-[10px] text-muted-foreground">{heroSecurityProfile.label}</span>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
          <span className="status-pulse h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {heroSecurityProfile.status}
        </span>
      </div>

      <div className="border-b border-white/10 bg-zinc-900/40 px-4 py-3.5 sm:px-5 sm:py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="font-display text-sm font-semibold text-foreground">{heroSecurityProfile.title}</div>
          <span className="shrink-0 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
            Stage {activeNode.code} / 0{controls.length}
          </span>
        </div>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">{heroSecurityProfile.subtitle}</p>
      </div>

      <div className="p-4 sm:p-5">
        <div className="relative" aria-label="StudentHive autonomous request lifecycle stages">
          <svg
            aria-hidden="true"
            viewBox="0 0 480 28"
            preserveAspectRatio="none"
            className="mb-3 hidden h-7 w-full sm:block"
          >
            <line x1={NODE_X[0]} y1="14" x2={NODE_X[3]} y2="14" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
            <line
              x1={NODE_X[0]}
              y1="14"
              x2={NODE_X[3]}
              y2="14"
              stroke="rgba(16,185,129,0.32)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />
            <line
              x1={NODE_X[0]}
              y1="14"
              x2={targetX}
              y2="14"
              stroke="rgba(52,211,153,0.75)"
              strokeWidth="2"
            />
            {!reduced && activeIndex > 0 && (
              <motion.circle
                key={`pulse-${activeIndex}`}
                r="4"
                cy="14"
                fill="#34D399"
                initial={{ cx: prevX, opacity: 0.4 }}
                animate={{ cx: [prevX, targetX], opacity: [0.6, 1, 0.9] }}
                transition={{ duration: 0.85, ease: "easeOut" }}
              />
            )}
            {!reduced && activeIndex === 0 && (
              <motion.circle
                key="pulse-entry"
                r="4"
                cy="14"
                fill="#34D399"
                initial={{ cx: 20, opacity: 0.3 }}
                animate={{ cx: [20, NODE_X[0]], opacity: [0.4, 1, 0.9] }}
                transition={{ duration: 0.75, ease: "easeOut" }}
              />
            )}
            {NODE_X.map((x, idx) => {
              const isPassed = idx <= activeIndex;
              const isCurrent = idx === activeIndex;
              return (
                <g key={x}>
                  {isCurrent && !reduced && (
                    <motion.circle
                      cx={x}
                      cy="14"
                      r="9"
                      fill="none"
                      stroke="rgba(52, 211, 153, 0.45)"
                      strokeWidth="1.5"
                      initial={{ scale: 0.75, opacity: 0.9 }}
                      animate={{ scale: [0.75, 1.25, 0.75], opacity: [0.9, 0.2, 0.9] }}
                      transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                    />
                  )}
                  <circle
                    cx={x}
                    cy="14"
                    r={isCurrent ? 4.5 : 3.2}
                    fill={isCurrent ? "#10B981" : isPassed ? "#059669" : "#18181B"}
                    stroke={isPassed ? "#34D399" : "rgba(16,185,129,0.4)"}
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>

          <div className="relative pl-6 sm:pl-0">
            {/* Mobile vertical stage pipeline connector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-6 left-2 top-6 w-px bg-emerald-500/30 sm:hidden"
            />
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-4">
              {controls.map((control, index) => {
                const Icon = nodeIcons[index] ?? ShieldCheck;
                const isActive = activeIndex === index;
                const isPassed = index <= activeIndex;
                return (
                  <div key={control.code} className="relative min-w-0">
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[21px] top-4 z-10 h-2.5 w-2.5 rounded-full border transition-colors duration-200 sm:hidden ${
                        isActive
                          ? "border-emerald-300 bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.75)]"
                          : isPassed
                          ? "border-emerald-400/70 bg-emerald-600"
                          : "border-emerald-500/40 bg-zinc-900"
                      }`}
                    />
                    <div
                      className={`relative flex w-full min-w-0 flex-col items-start overflow-hidden rounded-xl border p-3 text-left transition-all duration-200 ${
                        isActive
                          ? "border-emerald-400/75 bg-emerald-500/12 shadow-[0_0_18px_-6px_rgba(16,185,129,0.45)]"
                          : "border-white/10 bg-zinc-900/60 opacity-80"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-1.5">
                        <span className={`font-mono text-[9px] ${isActive ? "text-emerald-400" : "text-muted-foreground"}`}>
                          {control.code}
                        </span>
                        <Icon size={13} className={isActive ? "text-emerald-400" : "text-muted-foreground"} aria-hidden="true" />
                      </div>
                      <span className="mt-2 break-words text-xs font-medium leading-4 text-foreground sm:text-[11px]">
                        {control.title}
                      </span>
                      <span className="mt-1 font-mono text-[9px] text-muted-foreground">{control.layer}</span>

                      <div className="mt-3 h-[2px] w-full max-w-full overflow-hidden rounded-full bg-white/10">
                        {isActive && (
                          <motion.div
                            key={`progress-${activeIndex}`}
                            className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 to-emerald-300"
                            initial={{ scaleX: reduced ? 1 : 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: reduced ? 0 : STAGE_DURATION_MS / 1000, ease: "linear" }}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="mt-4 rounded-xl border border-emerald-500/25 bg-zinc-900/60 p-4 backdrop-blur-sm">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activeNode.code}
              initial={reduced ? false : { opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduced ? undefined : { opacity: 0, y: -4 }}
              transition={{ duration: reduced ? 0 : 0.18, ease: "easeOut" }}
              className="min-w-0"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex min-w-0 items-center gap-2">
                  <ActiveIcon size={14} className="shrink-0 text-emerald-400" aria-hidden="true" />
                  <span className="font-display text-sm font-semibold text-foreground">{activeNode.title}</span>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400">
                  {activeNode.layer}
                </span>
              </div>
              <div className="mt-2 break-words font-mono text-[11px] text-emerald-400/95">{activeNode.control}</div>
              <p className="mt-1.5 text-xs leading-5 text-muted-foreground">{activeNode.detail}</p>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-2.5 font-mono text-[10px] text-muted-foreground">
                <span>Verified posture</span>
                <span className="text-foreground">{activeNode.posture}</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2 border-t border-white/10 bg-zinc-900/50 p-3 sm:grid-cols-3 sm:px-4">
        {heroSecurityProfile.metrics.map((item) => (
          <div
            key={item.label}
            className="flex min-w-0 items-center justify-between gap-3 rounded-xl border border-white/10 bg-zinc-950/60 px-3 py-2.5 sm:block"
          >
            <div className="truncate font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
              {item.label}
            </div>
            <div className="truncate font-mono text-[11px] text-emerald-400 sm:mt-1">{item.value}</div>
          </div>
        ))}
      </div>
    </SpotlightCard>
  );
};

const Hero = () => {
  const reduced = useReducedMotion();
  const statusText = `${site.availability} · ${site.location}`;
  const { displayText: scrambledStatus, trigger: triggerStatusScramble } = useTextScramble(statusText, 300);

  const entrance = reduced
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: "easeOut" as const },
      };

  return (
    <section id="home" className="section-anchor relative border-b border-white/10 bg-transparent">
      <div className="container relative grid min-h-[calc(100svh-4rem)] items-center gap-10 pt-24 pb-14 sm:pt-28 sm:pb-16 lg:grid-cols-[1.03fr_0.97fr] lg:gap-12 lg:py-20">
        <div className="min-w-0">
          <motion.div
            {...entrance}
            onMouseEnter={triggerStatusScramble}
            className="mb-6 inline-flex max-w-full cursor-default select-none items-start gap-2.5 rounded-2xl border border-emerald-500/30 bg-zinc-950/70 px-3.5 py-1.5 backdrop-blur-md transition-colors hover:border-emerald-400/55 sm:mb-8 sm:items-center sm:rounded-full sm:py-2"
          >
            <span className="status-pulse mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500 sm:mt-0" />
            <span className="min-w-0 whitespace-normal break-words font-mono text-[9px] uppercase leading-snug tracking-wider text-muted-foreground sm:text-[10px]">
              {scrambledStatus}
            </span>
          </motion.div>

          <motion.h1
            {...entrance}
            transition={{ ...entrance.transition, delay: reduced ? 0 : 0.06 }}
            className="max-w-[740px] cursor-default select-none font-display text-3xl font-semibold leading-[1.08] text-foreground sm:text-5xl sm:leading-[1.04] md:text-6xl lg:text-7xl"
          >
            Engineering{" "}
            <br className="hidden sm:inline" />
            <RotatingPhrase reduced={reduced} />{" "}
            <br className="hidden sm:inline" />
            web systems and APIs.
          </motion.h1>

          <motion.p
            {...entrance}
            transition={{ ...entrance.transition, delay: reduced ? 0 : 0.12 }}
            className="mt-6 max-w-[620px] cursor-text select-text text-sm leading-6 text-muted-foreground sm:mt-7 sm:text-lg sm:leading-8"
          >
            I’m <span className="text-foreground">{site.owner}</span>, a{" "}
            <span className="text-emerald-400">{site.role}</span>, and a Cyber Security undergraduate at Ladoke Akintola University of Technology (LAUTECH). I build production FastAPI backends, Next.js interfaces, and hardened systems designed from the threat model onward.
          </motion.p>

          <motion.div
            {...entrance}
            transition={{ ...entrance.transition, delay: reduced ? 0 : 0.18 }}
            className="mt-7 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center"
          >
            <MagneticWrap className="w-full sm:w-auto">
              <Button
                asChild
                size="lg"
                variant="default"
                className="min-h-[44px] w-full justify-center rounded-lg bg-emerald-500 text-zinc-950 hover:bg-emerald-400 sm:w-auto"
              >
                <a href="#systems">
                  Explore selected systems <ArrowRight size={16} />
                </a>
              </Button>
            </MagneticWrap>
            <div className="grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:items-center">
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={() =>
                  triggerContactPrefill({
                    topic: "Engineering Role / Collaboration",
                    message: "Hi Ibrahim, I'd like to get in touch regarding a software engineering role or collaboration.",
                  })
                }
                className="min-h-[44px] w-full justify-center rounded-lg border-emerald-500/30 bg-zinc-950/60 px-3 backdrop-blur-md hover:border-emerald-400/60 hover:bg-emerald-500/10 sm:w-auto sm:px-6"
              >
                <Mail size={15} /> Get in touch
              </Button>
              <a
                href={site.cv}
                download="Ibrahim_Atoyebi_CV.pdf"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-white/10 px-3 text-sm text-muted-foreground transition-colors hover:border-emerald-500/35 hover:text-emerald-400 sm:w-auto sm:justify-start sm:border-transparent sm:px-2.5"
              >
                <Download size={15} /> Download CV
              </a>
            </div>
          </motion.div>

          <motion.div
            {...entrance}
            transition={{ ...entrance.transition, delay: reduced ? 0 : 0.24 }}
            className="mt-10 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-[1fr_1fr_1.4fr]"
          >
            {[
              { label: "Core stack", value: "Python · FastAPI · Next.js · TypeScript" },
              { label: "Security posture", value: "BFF httpOnly · Input Hardening" },
              { label: "Education", value: "B.Tech Cyber Security · Ladoke Akintola University of Technology (LAUTECH)" },
            ].map((item) => (
              <div
                key={item.label}
                className="min-w-0 rounded-xl border border-white/10 bg-zinc-950/70 p-4 backdrop-blur-md"
              >
                <div className="cursor-default select-none font-mono text-[9px] uppercase tracking-wider text-emerald-400/90">
                  {item.label}
                </div>
                <div className="mt-2 cursor-text select-text break-words text-xs leading-5 text-foreground sm:text-[13px]">
                  {item.value}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        <motion.div
          {...entrance}
          transition={{ ...entrance.transition, delay: reduced ? 0 : 0.12 }}
          className="relative min-w-0"
        >
          <SecurityArchitectureVisualizer reduced={reduced} />
          <a
            href="#systems"
            className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg text-xs text-muted-foreground transition-colors hover:text-emerald-400 sm:mt-8 lg:hidden"
          >
            Explore selected systems <ArrowDownRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
