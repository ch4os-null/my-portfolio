import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Compass, ExternalLink, GitBranch, Github, Layers, Lock, Scale, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { site, type Project } from "@/content/site";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { triggerContactPrefill } from "@/lib/contact-prefill";
import TechIcon from "./TechIcon";

type Props = { project: Project | null; open: boolean; onOpenChange: (open: boolean) => void };

const ProjectDialog = ({ project, open, onOpenChange }: Props) => {
  const reduced = useReducedMotion();
  if (!project) return null;

  const liveHref = project.liveUrl?.trim();
  const isPrivate = project.repoVisibility === "private";
  const publicRepoHref = project.repoUrl?.trim() || site.github;
  const shortName = project.slug === "studenthive" ? "StudentHive" : project.title;

  const handlePrefillFromModal = (topic: string, message: string) => {
    onOpenChange(false);
    triggerContactPrefill({ topic, message }, 120);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto rounded-2xl border-emerald-500/25 bg-zinc-950/90 p-0 backdrop-blur-md sm:rounded-2xl">
        <div className="blueprint-grid border-b border-white/10 px-6 py-7 sm:px-8">
          <div className="mb-3 flex cursor-default select-none flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-400">
              {project.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span>{project.role}</span>
            {isPrivate && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-zinc-900/70 px-2.5 py-0.5 text-muted-foreground">
                  <Lock size={10} className="text-emerald-400" aria-hidden="true" />
                  Private Repo · Available on Request
                </span>
              </>
            )}
          </div>
          <DialogHeader className="text-left">
            <DialogTitle className="cursor-default select-none font-display text-2xl font-semibold sm:text-3xl">
              {project.title}
            </DialogTitle>
            <DialogDescription className="max-w-2xl cursor-text select-text text-sm leading-6 text-muted-foreground">
              {project.summary}
            </DialogDescription>
          </DialogHeader>
        </div>

        <div className="px-6 py-6 sm:px-8">
          <Tabs key={project.slug} defaultValue="overview" className="w-full">
            <TabsList className="grid h-auto w-full select-none grid-cols-2 gap-1 rounded-xl border border-white/10 bg-zinc-900/70 p-1 sm:grid-cols-4">
              <TabsTrigger
                value="overview"
                className="gap-1.5 rounded-lg py-2 text-xs data-[state=active]:border data-[state=active]:border-emerald-500/35 data-[state=active]:bg-emerald-500/12 data-[state=active]:text-emerald-400"
              >
                <Compass size={13} className="hidden sm:inline" /> Overview
              </TabsTrigger>
              <TabsTrigger
                value="architecture"
                className="gap-1.5 rounded-lg py-2 text-xs data-[state=active]:border data-[state=active]:border-emerald-500/35 data-[state=active]:bg-emerald-500/12 data-[state=active]:text-emerald-400"
              >
                <Layers size={13} className="hidden sm:inline" /> Architecture
              </TabsTrigger>
              <TabsTrigger
                value="security"
                className="gap-1.5 rounded-lg py-2 text-xs data-[state=active]:border data-[state=active]:border-emerald-500/35 data-[state=active]:bg-emerald-500/12 data-[state=active]:text-emerald-400"
              >
                <ShieldCheck size={13} className="hidden sm:inline" /> Security
              </TabsTrigger>
              <TabsTrigger
                value="tradeoffs"
                className="gap-1.5 rounded-lg py-2 text-xs data-[state=active]:border data-[state=active]:border-emerald-500/35 data-[state=active]:bg-emerald-500/12 data-[state=active]:text-emerald-400"
              >
                <Scale size={13} className="hidden sm:inline" /> Trade-offs
              </TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="mt-6 space-y-5">
              <section className="rounded-xl border border-white/10 bg-zinc-900/50 p-4">
                <h3 className="mb-2 cursor-default select-none font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Problem statement
                </h3>
                <p className="cursor-text select-text text-sm leading-6 text-foreground/85">{project.problem}</p>
              </section>

              <section className="rounded-xl border border-white/10 bg-zinc-900/50 p-4">
                <h3 className="mb-3 cursor-default select-none font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Production stack
                </h3>
                <div className="flex cursor-default select-none flex-wrap gap-2">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-zinc-950/75 px-3 py-1.5 font-mono text-xs text-foreground"
                    >
                      <TechIcon name={item} />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </section>

              <div className="cursor-default select-none rounded-xl border border-white/10 bg-zinc-900/50 p-4 font-mono text-xs text-muted-foreground">
                Role: <span className="text-foreground">{project.role}</span> · Year:{" "}
                <span className="text-foreground">{project.year}</span>
              </div>
            </TabsContent>

            <TabsContent value="architecture" className="mt-6 space-y-6">
              <section className="rounded-xl border border-white/10 bg-zinc-900/50 p-4">
                <h3 className="mb-2 cursor-default select-none font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  System architecture
                </h3>
                <p className="cursor-text select-text text-sm leading-6 text-foreground/85">{project.architecture}</p>
                <div className="mt-4 flex cursor-default select-none flex-wrap items-center gap-2">
                  {project.flow.map((node, index) => (
                    <div key={node} className="flex items-center gap-2">
                      <span className="rounded-xl border border-emerald-500/25 bg-zinc-950/80 px-3 py-2 font-mono text-xs text-foreground">
                        <span className="mr-1.5 text-[10px] text-emerald-400">0{index + 1}</span>
                        {node}
                      </span>
                      {index < project.flow.length - 1 && (
                        <span aria-hidden="true" className="font-mono text-xs text-emerald-400">
                          -&gt;
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <h3 className="mb-3 cursor-default select-none font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                  Architecture &amp; engineering decisions
                </h3>
                <ul className="cursor-text select-text space-y-2.5">
                  {project.decisions.map((item, index) => (
                    <motion.li
                      key={item}
                      initial={reduced ? false : { opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: reduced ? 0 : 0.16, delay: reduced ? 0 : index * 0.03 }}
                      className="flex gap-2.5 rounded-xl border border-white/10 bg-zinc-900/50 px-3.5 py-2.5 text-sm leading-5 text-foreground/85"
                    >
                      <span className="select-none font-mono text-[10px] text-emerald-400">0{index + 1}</span>
                      <span>{item}</span>
                    </motion.li>
                  ))}
                </ul>
              </section>
            </TabsContent>

            <TabsContent value="security" className="mt-6 space-y-4">
              <h3 className="cursor-default select-none font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                Security controls &amp; production reliability
              </h3>
              <ul className="cursor-text select-text space-y-2.5">
                {project.reliability.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={reduced ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: reduced ? 0 : 0.16, delay: reduced ? 0 : index * 0.03 }}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm leading-6 text-foreground/85"
                  >
                    <CheckCircle2 size={15} className="mt-1 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </TabsContent>

            <TabsContent value="tradeoffs" className="mt-6 space-y-4">
              <h3 className="cursor-default select-none font-mono text-[10px] uppercase tracking-wider text-emerald-400">
                Architectural trade-offs &amp; rationale
              </h3>
              <ul className="cursor-text select-text space-y-2.5">
                {project.tradeoffs.map((item, index) => (
                  <motion.li
                    key={item}
                    initial={reduced ? false : { opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: reduced ? 0 : 0.16, delay: reduced ? 0 : index * 0.03 }}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-zinc-900/50 px-4 py-3 text-sm leading-6 text-foreground/85"
                  >
                    <GitBranch size={15} className="mt-1 shrink-0 text-emerald-400" aria-hidden="true" />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>

          <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6">
            {liveHref ? (
              <Button asChild variant="default" size="sm" className="rounded-lg bg-emerald-500 text-zinc-950 hover:bg-emerald-400">
                <a href={liveHref} target="_blank" rel="noopener noreferrer">
                  Visit live site <ExternalLink size={14} />
                </a>
              </Button>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled
                className="rounded-full border-white/10 bg-zinc-900/50 text-muted-foreground"
              >
                Storefront coming soon
              </Button>
            )}

            {isPrivate ? (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  handlePrefillFromModal(
                    "Private Repo Access",
                    `Hi Ibrahim, I'd like to request access to the private ${shortName} repository.`,
                  )
                }
                className="rounded-lg border-white/15 bg-zinc-900/60 hover:border-emerald-500/40"
              >
                <Lock size={14} /> Request Repo Access
              </Button>
            ) : (
              <Button asChild variant="outline" size="sm" className="rounded-lg border-white/15 bg-zinc-900/60">
                <a href={publicRepoHref} target="_blank" rel="noopener noreferrer">
                  <Github size={14} /> View GitHub Repo
                </a>
              </Button>
            )}

            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() =>
                handlePrefillFromModal(
                  "Architecture & Walkthrough",
                  `Hi Ibrahim, I'd like to discuss the architecture of ${project.title}.`,
                )
              }
              className="rounded-lg border-emerald-500/30 bg-zinc-900/60 hover:border-emerald-400/60"
            >
              Discuss this architecture <ArrowUpRight size={14} />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default ProjectDialog;
