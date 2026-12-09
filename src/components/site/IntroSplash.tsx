import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const SESSION_KEY = "portfolio_intro_seen";
const DRAW_DURATION_SEC = 2.4;
const HOLD_AFTER_DRAW_MS = 900;
const EXIT_DURATION_SEC = 0.6;
const EASE_IN_OUT_SINE = [0.37, 0, 0.63, 1] as const;
const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

const HELLO_PATH =
  "M 28 112 C 56 92 86 44 74 26 C 64 14 50 32 48 64 L 44 122 C 44 96 62 72 80 74 C 94 76 92 104 94 116 C 96 122 108 118 122 104 C 138 94 152 84 146 74 C 140 66 122 72 120 92 C 118 112 134 122 154 114 C 174 104 206 46 196 26 C 186 12 172 30 172 64 C 172 96 176 118 192 118 C 210 118 242 46 232 26 C 222 12 208 30 208 64 C 208 96 212 118 228 118 C 244 118 258 96 270 84 C 284 70 308 70 316 88 C 324 108 306 124 286 120 C 268 116 264 92 276 78 C 288 66 310 74 316 92 C 320 102 332 96 346 86";

function getInitialShouldShow(): boolean {
  if (typeof window === "undefined") return false;
  try {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return false;
    }
    if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

const IntroSplash = () => {
  const reduced = useReducedMotion();
  const [mounted, setMounted] = useState<boolean>(() => getInitialShouldShow());
  const [visible, setVisible] = useState<boolean>(() => getInitialShouldShow());

  useEffect(() => {
    if (!reduced) return;
    setVisible(false);
    setMounted(false);
  }, [reduced]);

  useEffect(() => {
    if (!mounted || !visible || reduced) return;

    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage access errors in restricted browsing contexts.
    }

    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";

    const exitTimer = window.setTimeout(
      () => {
        setVisible(false);
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
      },
      DRAW_DURATION_SEC * 1000 + HOLD_AFTER_DRAW_MS,
    );

    return () => {
      window.clearTimeout(exitTimer);
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [mounted, visible, reduced]);

  if (!mounted || reduced) return null;

  return (
    <AnimatePresence onExitComplete={() => setMounted(false)}>
      {visible && (
        <motion.div
          role="presentation"
          aria-hidden="true"
          initial={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -32, scale: 0.985 }}
          transition={{ duration: EXIT_DURATION_SEC, ease: EASE_OUT_EXPO }}
          className="fixed inset-0 z-[70] flex cursor-default select-none items-center justify-center overflow-hidden bg-[#07090b] px-4 sm:px-6"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute h-[min(60vh,460px)] w-[min(92vw,880px)] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(16, 185, 129, 0.13) 0%, transparent 70%)",
            }}
          />

          <svg
            viewBox="0 0 420 160"
            fill="none"
            className="relative w-[88vw] max-w-[820px] overflow-visible"
            style={{
              filter: "drop-shadow(0 0 22px rgba(16, 185, 129, 0.28))",
            }}
          >
            <motion.path
              d={HELLO_PATH}
              pathLength={1}
              stroke="#FFFFFF"
              strokeWidth={14}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1"
              initial={{ strokeDashoffset: 1 }}
              animate={{ strokeDashoffset: 0 }}
              transition={{ duration: DRAW_DURATION_SEC, ease: EASE_IN_OUT_SINE }}
            />
            <motion.circle
              cx={366}
              cy={116}
              r={8.5}
              fill="#10B981"
              initial={{ opacity: 0, scale: 0.2 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25, delay: 2.25, ease: EASE_OUT_EXPO }}
            />
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroSplash;
