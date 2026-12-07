import { useTextScramble } from "@/hooks/use-text-scramble";
import { cn } from "@/lib/utils";

type ScrambleLabelProps = {
  text: string;
  prefix?: string;
  className?: string;
};

const ScrambleLabel = ({ text, prefix = "// ", className }: ScrambleLabelProps) => {
  const { displayText, trigger } = useTextScramble(text);

  return (
    <span
      onMouseEnter={trigger}
      onFocus={trigger}
      className={cn("inline-block cursor-default select-none font-mono tracking-wider", className)}
    >
      {prefix}
      {displayText}
    </span>
  );
};

export default ScrambleLabel;
