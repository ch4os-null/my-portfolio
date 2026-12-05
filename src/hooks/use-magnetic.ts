import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function useMagnetic<T extends HTMLElement>(strength = 0.22, maxOffset = 6) {
  const reduced = useReducedMotion();
  const ref = useRef<T | null>(null);
  const frameRef = useRef<number | null>(null);

  const reset = useCallback(() => {
    if (frameRef.current !== null) {
      window.cancelAnimationFrame(frameRef.current);
      frameRef.current = null;
    }
    if (ref.current) {
      ref.current.style.transform = "translate3d(0px, 0px, 0px)";
    }
  }, []);

  useEffect(() => reset, [reset]);

  const onPointerMove = useCallback(
    (event: ReactPointerEvent<T>) => {
      if (reduced || event.pointerType !== "mouse" || !ref.current) return;
      const rect = ref.current.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * strength;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * strength;
      const x = Math.max(-maxOffset, Math.min(maxOffset, dx));
      const y = Math.max(-maxOffset, Math.min(maxOffset, dy));

      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current);
      }
      frameRef.current = window.requestAnimationFrame(() => {
        if (ref.current) {
          ref.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0px)`;
        }
      });
    },
    [maxOffset, reduced, strength],
  );

  const onPointerLeave = useCallback(() => {
    reset();
  }, [reset]);

  return { ref, onPointerMove, onPointerLeave };
}
