import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

type SpotlightOptions = {
  tilt?: boolean;
  maxTiltDeg?: number;
};

export function useCardSpotlight<T extends HTMLElement>({ tilt = false, maxTiltDeg = 2.4 }: SpotlightOptions = {}) {
  const reduced = useReducedMotion();
  const ref = useRef<T | null>(null);
  const frameRef = useRef<number | null>(null);

  const reset = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--spotlight-opacity", "0");
    if (tilt) {
      el.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
    }
  }, [tilt]);

  useEffect(() => reset, [reset]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<T>) => {
      if (reduced || event.pointerType !== "mouse" || !ref.current) return;
      const el = ref.current;
      const rect = el.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }

      frameRef.current = window.requestAnimationFrame(() => {
        el.style.setProperty("--card-x", `${x.toFixed(1)}px`);
        el.style.setProperty("--card-y", `${y.toFixed(1)}px`);
        el.style.setProperty("--spotlight-opacity", "1");

        if (tilt && rect.width > 0 && rect.height > 0) {
          const normX = (x / rect.width - 0.5) * 2;
          const normY = (y / rect.height - 0.5) * 2;
          const rotateY = (normX * maxTiltDeg).toFixed(2);
          const rotateX = (-normY * maxTiltDeg).toFixed(2);
          el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        }
      });
    },
    [maxTiltDeg, reduced, tilt],
  );

  const onPointerLeave = useCallback(() => {
    reset();
  }, [reset]);

  return { ref, onPointerMove, onPointerLeave };
}
