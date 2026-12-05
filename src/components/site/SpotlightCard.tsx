import { type ReactNode } from "react";
import { useCardSpotlight } from "@/hooks/use-spotlight";
import { cn } from "@/lib/utils";

type SpotlightCardProps = {
  children: ReactNode;
  className?: string;
  tilt?: boolean;
  maxTiltDeg?: number;
  sheen?: boolean;
};

const SpotlightCard = ({
  children,
  className,
  tilt = false,
  maxTiltDeg = 3.2,
  sheen = false,
}: SpotlightCardProps) => {
  const { ref, onPointerMove, onPointerLeave } = useCardSpotlight<HTMLDivElement>({ tilt, maxTiltDeg });

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn(
        "spotlight-card group relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-950/70 backdrop-blur-md transition-[transform,border-color,background-color] duration-200 ease-out will-change-transform",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
        style={{
          opacity: "var(--spotlight-opacity, 0)",
          background: sheen
            ? "radial-gradient(380px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(52, 211, 153, 0.16), rgba(16, 185, 129, 0.06) 40%, transparent 72%)"
            : "radial-gradient(400px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(16, 185, 129, 0.12), transparent 65%)",
        }}
      />
      {sheen && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit] transition-opacity duration-300"
          style={{
            opacity: "var(--spotlight-opacity, 0)",
            background:
              "linear-gradient(125deg, transparent 18%, rgba(52, 211, 153, 0.11) 45%, rgba(16, 185, 129, 0.04) 56%, transparent 78%)",
          }}
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 rounded-[inherit] p-[1px] transition-opacity duration-300"
        style={{
          opacity: "var(--spotlight-opacity, 0)",
          background:
            "radial-gradient(300px circle at var(--card-x, 50%) var(--card-y, 50%), rgba(52, 211, 153, 0.68), transparent 65%)",
          WebkitMask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
        }}
      />
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
};

export default SpotlightCard;
