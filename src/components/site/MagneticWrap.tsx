import { type ReactNode } from "react";
import { useMagnetic } from "@/hooks/use-magnetic";
import { cn } from "@/lib/utils";

type MagneticWrapProps = {
  children: ReactNode;
  className?: string;
  strength?: number;
};

const MagneticWrap = ({ children, className, strength = 0.22 }: MagneticWrapProps) => {
  const { ref, onPointerMove, onPointerLeave } = useMagnetic<HTMLDivElement>(strength, 6);

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className={cn("inline-flex transition-transform duration-200 ease-out will-change-transform", className)}
    >
      {children}
    </div>
  );
};

export default MagneticWrap;
