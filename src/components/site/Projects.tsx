import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, ExternalLink, GitBranch, Github, Layers, Lock } from "lucide-react";
import { projects, site, type Project } from "@/content/site";
import { Button } from "@/components/ui/button";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { triggerContactPrefill } from "@/lib/contact-prefill";
import MagneticWrap from "./MagneticWrap";
import ProjectDialog from "./ProjectDialog";
import ScrambleLabel from "./ScrambleLabel";
import SpotlightCard from "./SpotlightCard";
import TechIcon from "./TechIcon";

const ArchitectureSketch = ({
  flow,
  index,
  reduced,
}: {
  flow: string[];
  index: number;
  reduced: boolean;
}) => {
  const [pulseStep, setPulseStep] = useState(0);

  useEffect(() => {
    if (reduced || flow.length === 0) return;
    const initialOffset = index * 450;
    let intervalId: number | null = null;
    const timeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        setPulseStep((current) => (current + 1) % flow.length);
      }, 1500);
    }, initialOffset);

    return () => {
      window.clearTimeout(timeoutId);
      if (intervalId !== null) window.clearInterval(intervalId);
    };
  }, [flow.length, index, reduced]);

  return (
    <div className="blueprint-grid flex min-h-[210px] flex-col justify-between border-b border-white/10 p-4 sm:p-6">
      <div className="flex cursor-default select-none flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        <span className="inline-flex items-center gap-2 text-emerald-400">
          <GitBranch size={12} /> System 0{index + 1} · Architecture map
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-400">
          <Layers size={10} /> {flow.length} Stages
        </span>
      </div>

      <div className="my-4 grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:grid-cols-4 sm:gap-3">
        {flow.map((node, nodeIndex) => {
          const isPulsing = !reduced && pulseStep === nodeIndex;
          return (
            <div key={node} className="relative min-w-0 cursor-default select-none">
              <div
                className={`flex min-h-[68px] flex-col justify-center rounded-xl border px-3 py-2 transition-all duration-300 ${
                  isPulsing
                    ? "border-emerald-400/70 bg-emerald-500/12 shadow-[0_0_16px_-6px_rgba(16,185,129,0.5)]"
                    : "border-white/10 bg-zinc-950/80 group-hover:border-emerald-500/30"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span className="font-mono text-[8px] text-emerald-400">0{nodeIndex + 1}</span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full transition-opacity duration-300 ${
                      isPulsing ? "bg-emerald-400 opacity-100" : "bg-emerald-500/30 opacity-40"
                    }`}
                  />
                </div>
                <span className="mt-1 break-words text-[11px] font-medium leading-4 text-foreground">{node}</span>
              </div>
              {nodeIndex < flow.length - 1 && (
                <span
                  aria-hidden="true"
                  className={`absolute -right-2.5 top-1/2 z-10 hidden h-px w-2.5 transition-colors duration-300 sm:block ${
                    isPulsing ? "bg-emerald-400" : "bg-emerald-500/40"
                  }`}
                />
              )}
            </div>
          );
        })}
      </div>

      <div className="flex cursor-default select-none flex-wrap items-center justify-between gap-2 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
        <span>Production &amp; engineering build</span>
        <span className="text-emerald-400/80">Architecture &amp; defense flow</span>
      </div>
    </div>
  );
};

const Projects = () => {
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();

  const inspect = (project: Project) => {
    setActive(project);
    setOpen(true);
  };

  return (
    <section id="systems" className="section-anchor relative border-b border-white/10 bg-transparent py-20 sm:py-24">
      <div className="container">
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: reduced ? 0 : 0.4, ease: "easeOut" }}
          className="mb-12 grid gap-5 md:grid-cols-[1fr_0.7fr] md:items-end"
        >
          <div>
            <ScrambleLabel text="SELECTED SYSTEMS" className="mb-4 text-[10px] uppercase text-emerald-400" />
            <h2 className="max-w-3xl cursor-default select-none font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
              Featured systems and technical publications.
            </h2>
          </div>
          <p className="max-w-lg cursor-text select-text text-sm leading-6 text-muted-foreground">
            Two flagship works: a live multi-campus marketplace engineered for security and scale, and a lightweight Go digital storefront for technical books.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {projects.map((project, index) => {
            const liveHref = project.liveUrl?.trim();
            const isPrivate = project.repoVisibility === "private";
            const publicRepoHref = project.repoUrl?.trim() || site.github;
            const shortName = project.slug === "studenthive" ? "StudentHive" : project.title;

            return (
              <motion.article
                key={project.slug}
                initial={reduced ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: reduced ? 0 : 0.42, delay: reduced ? 0 : index * 0.1, ease: "easeOut" }}
                className="flex min-w-0"
              >
                <SpotlightCard tilt maxTiltDeg={3.5} className="flex w-full flex-col rounded-2xl">
                  <ArchitectureSketch flow={project.flow} index={index} reduced={reduced} />

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="mb-3 flex cursor-default select-none flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                      <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-400">
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.year}</span>
                      <span aria-hidden="true">·</span>
                      <span>{project.role}</span>
                    </div>

                    <h3 className="cursor-default select-none font-display text-2xl font-semibold tracking-tight">
                      {project.title}
                    </h3>
                    <p className="mt-2.5 cursor-text select-text text-sm leading-6 text-muted-foreground">
                      {project.summary}
                    </p>

                    <ul className="mt-5 cursor-text select-text space-y-2 border-t border-white/10 pt-4">
                      {project.reliability.slice(0, 2).map((point) => (
                        <li key={point} className="flex items-start gap-2 text-xs leading-5 text-foreground/85">
                          <CheckCircle2 size={13} className="mt-1 shrink-0 text-emerald-400" aria-hidden="true" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex cursor-default select-none flex-wrap gap-2 border-t border-white/10 pt-4">
                      {project.tech.map((item) => (
                        <span
                          key={item}
                          className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-zinc-900/70 px-3 py-1 font-mono text-[10px] text-muted-foreground transition-colors group-hover:border-emerald-500/30 group-hover:text-foreground/90"
                        >
                          <TechIcon name={item} className="h-3.5 w-3.5" />
                          <span>{item}</span>
                        </span>
                      ))}
                    </div>

                    <div className="mt-auto flex flex-col gap-2.5 border-t border-white/10 pt-5 sm:flex-row sm:flex-wrap sm:items-center">
                      {liveHref ? (
                        <MagneticWrap strength={0.18} className="w-full sm:w-auto">
                          <Button
                            asChild
                            size="sm"
                            variant="default"
                            className="min-h-[44px] w-full justify-center rounded-lg bg-emerald-500 text-zinc-950 hover:bg-emerald-400 sm:min-h-9 sm:w-auto"
                          >
                            <a href={liveHref} target="_blank" rel="noopener noreferrer">
                              Visit live site <ExternalLink size={14} />
                            </a>
                          </Button>
                        </MagneticWrap>
                      ) : (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          disabled
                          className="min-h-[44px] w-full justify-center rounded-full border-white/10 bg-zinc-900/50 text-muted-foreground sm:min-h-9 sm:w-auto"
                        >
                          Storefront coming soon
                        </Button>
                      )}

                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() => inspect(project)}
                        className="min-h-[44px] w-full justify-center rounded-lg border-emerald-500/30 bg-zinc-900/60 hover:border-emerald-400/60 hover:bg-emerald-500/10 sm:min-h-9 sm:w-auto"
                      >
                        Inspect breakdown <ArrowUpRight size={14} />
                      </Button>

                      {isPrivate ? (
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            triggerContactPrefill({
                              topic: "Private Repo Access",
                              message: `Hi Ibrahim, I'd like to request access to the private ${shortName} repository.`,
                            })
                          }
                          className="min-h-[44px] w-full justify-center rounded-lg border-white/15 bg-zinc-900/60 hover:border-emerald-500/40 sm:min-h-9 sm:w-auto"
                        >
                          <Lock size={13} /> Request Repo Access
                        </Button>
                      ) : (
                        <Button
                          asChild
                          size="sm"
                          variant="outline"
                          className="min-h-[44px] w-full justify-center rounded-lg border-white/15 bg-zinc-900/60 sm:min-h-9 sm:w-auto"
                        >
                          <a
                            href={publicRepoHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View GitHub Repo for ${project.title}`}
                          >
                            <Github size={13} /> View GitHub Repo
                          </a>
                        </Button>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
          <p className="max-w-xl cursor-text select-text text-sm leading-6 text-muted-foreground">
            Want to review a specific implementation or discuss a similar system?
          </p>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              triggerContactPrefill({
                topic: "Architecture & Walkthrough",
                message: "Hi Ibrahim, I'd like to request a walkthrough of your systems and engineering architecture.",
              })
            }
            className="min-h-[44px] w-full justify-center rounded-lg border-emerald-500/30 bg-zinc-950/60 backdrop-blur-md hover:border-emerald-400/60 sm:min-h-9 sm:w-auto"
          >
            Request a walkthrough <ArrowUpRight size={14} />
          </Button>
        </div>
      </div>

      <ProjectDialog project={active} open={open} onOpenChange={setOpen} />
    </section>
  );
};

export default Projects;
