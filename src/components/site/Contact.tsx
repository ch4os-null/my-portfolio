import { useEffect, useRef, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, ExternalLink, FileText, Github, Mail, MessageCircle } from "lucide-react";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { focusAreas, site } from "@/content/site";
import { revealStyle, useScrollReveal } from "@/hooks/use-scroll-reveal";
import { CONTACT_PREFILL_EVENT, type ContactPrefillDetail } from "@/lib/contact-prefill";
import { toast } from "sonner";
import MagneticWrap from "./MagneticWrap";
import ScrambleLabel from "./ScrambleLabel";

const contactSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(100),
  email: z.string().trim().email("Enter a valid email address").max(255),
  topic: z.string().trim().min(1, "Choose a topic").max(120),
  message: z.string().trim().min(5, "Add a short message (at least 5 characters)").max(1000),
});

type FormState = { name: string; email: string; topic: string; message: string };
type TouchedState = Record<keyof FormState, boolean>;

const initialForm: FormState = { name: "", email: "", topic: "", message: "" };
const initialTouched: TouchedState = { name: false, email: false, topic: false, message: false };

const topicOptions = [
  ...focusAreas.map((area) => area.title),
  "Private Repo Access",
  "Architecture & Walkthrough",
  "Engineering Role / Collaboration",
];

function validateField<K extends keyof FormState>(key: K, value: string): string | null {
  const fieldSchema = contactSchema.shape[key];
  const parsed = fieldSchema.safeParse(value);
  return parsed.success ? null : parsed.error.issues[0]?.message ?? "Invalid input";
}

function buildEmailParams(data: Partial<FormState>) {
  const cleanTopic = (data.topic ?? "").trim() || "Portfolio Inquiry";
  const cleanName = (data.name ?? "").trim() || "Visitor";
  const cleanEmail = (data.email ?? "").trim();
  const cleanMessage = (data.message ?? "").trim();
  const subject = encodeURIComponent(`${cleanTopic} · Inquiry from ${cleanName}`);
  const bodyLines = [
    (data.name ?? "").trim() ? `Name: ${(data.name ?? "").trim()}` : null,
    cleanEmail ? `Email: ${cleanEmail}` : null,
    `Topic: ${cleanTopic}`,
    "",
    cleanMessage,
  ].filter((line): line is string => line !== null);

  return {
    subject,
    body: encodeURIComponent(bodyLines.join("\n")),
  };
}

const Contact = () => {
  const { ref: sectionRef, visible, reduced } = useScrollReveal<HTMLElement>(0.15);
  const [form, setForm] = useState<FormState>(initialForm);
  const [touched, setTouched] = useState<TouchedState>(initialTouched);
  const [copied, setCopied] = useState(false);
  const [highlightPulse, setHighlightPulse] = useState(false);
  const copyTimerRef = useRef<number | null>(null);
  const pulseTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const customEvent = event as CustomEvent<ContactPrefillDetail>;
      const detail = customEvent.detail;
      if (!detail) return;

      setForm((current) => ({
        ...current,
        topic: detail.topic || current.topic,
        message: detail.message || current.message,
      }));
      setTouched((current) => ({
        ...current,
        topic: Boolean(detail.topic),
        message: Boolean(detail.message),
      }));

      setHighlightPulse(true);
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
      pulseTimerRef.current = window.setTimeout(() => {
        setHighlightPulse(false);
        pulseTimerRef.current = null;
      }, 1800);
    };

    window.addEventListener(CONTACT_PREFILL_EVENT, handlePrefill);
    return () => {
      window.removeEventListener(CONTACT_PREFILL_EVENT, handlePrefill);
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      if (pulseTimerRef.current !== null) {
        window.clearTimeout(pulseTimerRef.current);
      }
    };
  }, []);

  const update = (key: keyof FormState, value: string) => {
    setForm((current) => ({ ...current, [key]: value }));
    setTouched((current) => ({ ...current, [key]: true }));
  };

  const markTouched = (key: keyof FormState) => {
    setTouched((current) => ({ ...current, [key]: true }));
  };

  const fieldStateClass = (key: keyof FormState) => {
    const baseFocus =
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:ring-emerald-400/50 focus-visible:shadow-[0_0_20px_-6px_rgba(16,185,129,0.55)]";
    if (!touched[key] && form[key].trim().length === 0) {
      return `border-white/10 focus-visible:border-emerald-400/75 ${baseFocus}`;
    }
    const err = validateField(key, form[key]);
    if (err) {
      return "border-rose-400/70 focus-visible:outline-none focus-visible:border-rose-400 focus-visible:ring-2 focus-visible:ring-offset-0 focus-visible:ring-rose-400/40";
    }
    return `border-emerald-500/65 focus-visible:border-emerald-400 ${baseFocus}`;
  };

  const getFieldError = (key: keyof FormState) => {
    if (!touched[key]) return null;
    return validateField(key, form[key]);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      toast.success("Email copied to clipboard.");
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
      copyTimerRef.current = window.setTimeout(() => {
        setCopied(false);
        copyTimerRef.current = null;
      }, 2000);
    } catch {
      toast.error(`Copy failed. Email: ${site.email}`);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTouched({ name: true, email: true, topic: true, message: true });
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Check the form details");
      return;
    }
    const { subject, body } = buildEmailParams(result.data);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast.success("Your email app is opening with your message.");
  };

  const handleOpenGmail = () => {
    setTouched({ name: true, email: true, topic: true, message: true });
    const result = contactSchema.safeParse(form);
    if (!result.success) {
      toast.error(result.error.issues[0]?.message ?? "Fill in your name, email, topic, and message first");
      return;
    }
    const { subject, body } = buildEmailParams(result.data);
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(site.email)}&su=${subject}&body=${body}`;
    window.open(gmailUrl, "_blank", "noopener,noreferrer");
    toast.success("Opening Gmail Web compose in a new tab.");
  };

  const nameError = getFieldError("name");
  const emailError = getFieldError("email");
  const topicError = getFieldError("topic");
  const messageError = getFieldError("message");

  return (
    <section ref={sectionRef} id="contact" className="section-anchor bg-transparent py-20 sm:py-24">
      <div className="container">
        <div style={revealStyle(visible, reduced, 0)} className="mb-12 max-w-3xl">
          <ScrambleLabel text="CONTACT" className="mb-4 text-[10px] uppercase text-emerald-400" />
          <h2 className="cursor-default select-none font-display text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
            Get in touch.
          </h2>
          <p className="mt-4 max-w-2xl cursor-text select-text text-sm leading-6 text-muted-foreground">
            Open to Software Engineer, Full-Stack Developer, and Security Researcher roles, collaborations, and production web builds.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-10">
          <aside
            style={revealStyle(visible, reduced, 1)}
            className="min-w-0 rounded-2xl border border-white/10 bg-zinc-950/70 p-5 backdrop-blur-md sm:p-7"
          >
            <div className="flex flex-col items-stretch justify-between gap-3 rounded-xl border border-white/10 bg-zinc-900/60 p-4 sm:flex-row sm:items-center">
              <a
                href={`mailto:${site.email}`}
                className="flex min-w-0 items-start gap-3 rounded-lg text-foreground transition-colors hover:text-emerald-400"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-emerald-500/25 bg-emerald-500/10 text-emerald-400">
                  <Mail size={16} />
                </span>
                <span className="min-w-0">
                  <span className="block select-none font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                    Email
                  </span>
                  <span className="mt-0.5 block select-text break-all text-sm sm:truncate">{site.email}</span>
                </span>
              </a>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className={`min-h-[44px] w-full shrink-0 justify-center gap-1.5 rounded-lg transition-all duration-200 sm:min-h-8 sm:w-auto ${
                  copied
                    ? "rounded-full border-emerald-400/70 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/20 hover:text-emerald-300"
                    : "border-white/15 bg-zinc-950/70 hover:border-emerald-500/45 hover:text-emerald-400"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.span
                      key="copied"
                      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0, scale: 0.9 }}
                      transition={{ duration: reduced ? 0 : 0.15 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Check size={14} aria-hidden="true" />
                      <span>Copied</span>
                    </motion.span>
                  ) : (
                    <motion.span
                      key="copy"
                      initial={reduced ? false : { opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0, scale: 0.9 }}
                      transition={{ duration: reduced ? 0 : 0.15 }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Copy size={14} aria-hidden="true" />
                      <span>Copy</span>
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="min-h-[44px] rounded-lg border-white/15 bg-zinc-900/60 sm:min-h-9"
              >
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  <Github size={14} /> GitHub
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="min-h-[44px] rounded-lg border-white/15 bg-zinc-900/60 sm:min-h-9"
              >
                <a href={site.whatsapp} target="_blank" rel="noopener noreferrer">
                  <MessageCircle size={14} /> WhatsApp
                </a>
              </Button>
              <Button
                asChild
                variant="outline"
                size="sm"
                className="min-h-[44px] rounded-lg border-white/15 bg-zinc-900/60 sm:min-h-9"
              >
                <a href={site.cv} download="Ibrahim_Atoyebi_CV.pdf">
                  <FileText size={14} /> Download CV
                </a>
              </Button>
              {site.linkedin && (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="min-h-[44px] rounded-lg border-white/15 bg-zinc-900/60 sm:min-h-9"
                >
                  <a href={site.linkedin} target="_blank" rel="noopener noreferrer">
                    LinkedIn
                  </a>
                </Button>
              )}
            </div>
            <p className="mt-5 max-w-sm cursor-text select-text text-xs leading-5 text-muted-foreground">
              WAT (GMT+1) · Remote-ready with UK, European, and US morning overlap.
            </p>
          </aside>

          <form
            onSubmit={handleSubmit}
            noValidate
            style={revealStyle(visible, reduced, 2)}
            className={`min-w-0 space-y-5 rounded-2xl border bg-zinc-950/70 p-5 backdrop-blur-md transition-all duration-300 sm:p-8 ${
              highlightPulse
                ? "border-emerald-400/80 ring-2 ring-emerald-400/60 shadow-[0_0_32px_-6px_rgba(16,185,129,0.55)]"
                : "border-white/10"
            }`}
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block cursor-default select-none font-mono text-[9px] uppercase tracking-wider text-muted-foreground"
                >
                  Name
                </label>
                <Input
                  id="contact-name"
                  value={form.name}
                  onChange={(event) => update("name", event.target.value)}
                  onBlur={() => markTouched("name")}
                  placeholder="Your name"
                  maxLength={100}
                  aria-invalid={Boolean(nameError)}
                  className={`h-11 rounded-lg bg-zinc-900/70 transition-all duration-200 ${fieldStateClass("name")}`}
                />
                {nameError && <p className="mt-1.5 font-mono text-[10px] text-rose-400">{nameError}</p>}
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block cursor-default select-none font-mono text-[9px] uppercase tracking-wider text-muted-foreground"
                >
                  Email
                </label>
                <Input
                  id="contact-email"
                  type="email"
                  value={form.email}
                  onChange={(event) => update("email", event.target.value)}
                  onBlur={() => markTouched("email")}
                  placeholder="you@domain.com"
                  maxLength={255}
                  aria-invalid={Boolean(emailError)}
                  className={`h-11 rounded-lg bg-zinc-900/70 transition-all duration-200 ${fieldStateClass("email")}`}
                />
                {emailError && <p className="mt-1.5 font-mono text-[10px] text-rose-400">{emailError}</p>}
              </div>
            </div>

            <div>
              <label className="mb-2 block cursor-default select-none font-mono text-[9px] uppercase tracking-wider text-muted-foreground">
                Focus area or inquiry type
              </label>
              <Select value={form.topic} onValueChange={(value) => update("topic", value)}>
                <SelectTrigger
                  aria-invalid={Boolean(topicError)}
                  onBlur={() => markTouched("topic")}
                  className={`h-11 rounded-lg bg-zinc-900/70 transition-all duration-200 ${fieldStateClass("topic")}`}
                >
                  <SelectValue placeholder="Choose a topic" />
                </SelectTrigger>
                <SelectContent className="rounded-xl border-white/10 bg-zinc-950/95 backdrop-blur-md">
                  {topicOptions.map((option) => (
                    <SelectItem key={option} value={option} className="rounded-lg">
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {topicError && <p className="mt-1.5 font-mono text-[10px] text-rose-400">{topicError}</p>}
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-2 block cursor-default select-none font-mono text-[9px] uppercase tracking-wider text-muted-foreground"
              >
                Message
              </label>
              <Textarea
                id="contact-message"
                value={form.message}
                onChange={(event) => update("message", event.target.value)}
                onBlur={() => markTouched("message")}
                placeholder="Share what you're working on, a role, or how we can collaborate."
                maxLength={1000}
                rows={5}
                aria-invalid={Boolean(messageError)}
                className={`resize-y rounded-lg bg-zinc-900/70 transition-all duration-200 ${fieldStateClass("message")}`}
              />
              {messageError && <p className="mt-1.5 font-mono text-[10px] text-rose-400">{messageError}</p>}
            </div>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
              <MagneticWrap strength={0.22} className="w-full sm:w-auto">
                <Button
                  type="submit"
                  size="lg"
                  variant="default"
                  className="min-h-[44px] w-full justify-center rounded-lg bg-emerald-500 text-zinc-950 hover:bg-emerald-400 sm:w-auto"
                >
                  Send message <ArrowRight size={16} />
                </Button>
              </MagneticWrap>
              <Button
                type="button"
                size="lg"
                variant="outline"
                onClick={handleOpenGmail}
                className="min-h-[44px] w-full justify-center rounded-lg border-emerald-500/30 bg-zinc-900/60 hover:border-emerald-400/60 hover:bg-emerald-500/10 sm:w-auto"
              >
                Open in Gmail (Web) <ExternalLink size={15} />
              </Button>
            </div>
            <p className="cursor-text select-text text-xs text-muted-foreground">
              Use Send message for your default mail app, or Open in Gmail (Web) directly in your browser.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
