import { useCallback, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

const GLYPHS = "01ABCDEF#$%&*+/<>[]";

export function useTextScramble(targetText: string, durationMs = 320) {
  const reduced = useReducedMotion();
  const [displayText, setDisplayText] = useState(targetText);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    setDisplayText(targetText);
  }, [targetText]);

  const stop = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
  }, []);

  useEffect(() => stop, [stop]);

  const trigger = useCallback(() => {
    if (reduced || typeof window === "undefined") {
      setDisplayText(targetText);
      return;
    }

    stop();
    const start = performance.now();
    const length = targetText.length;

    const step = (now: number) => {
      const progress = Math.min(1, (now - start) / durationMs);
      const revealedCount = Math.floor(progress * length);

      let next = "";
      for (let i = 0; i < length; i += 1) {
        const ch = targetText[i];
        if (ch === " " || ch === "/" || ch === "·") {
          next += ch;
        } else if (i < revealedCount) {
          next += ch;
        } else {
          next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
      }

      setDisplayText(next);

      if (progress < 1) {
        frameRef.current = window.requestAnimationFrame(step);
      } else {
        setDisplayText(targetText);
        frameRef.current = null;
      }
    };

    frameRef.current = window.requestAnimationFrame(step);
  }, [durationMs, reduced, stop, targetText]);

  return { displayText, trigger };
}
