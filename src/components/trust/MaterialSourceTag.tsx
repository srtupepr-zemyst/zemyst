import { cn } from "cn";
import { HugeiconsIcon } from "@hugeicons/react";
import { Leaf01Icon } from "@hugeicons/core-free-icons";

type MaterialSourceTagProps = {
  source: string;
  className?: string;
};

export function MaterialSourceTag({
  source,
  className,
}: MaterialSourceTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-leaf/45 px-2.5 py-1 text-xs font-medium text-forest",
        className
      )}
    >
      <HugeiconsIcon
        icon={Leaf01Icon}
        strokeWidth={2}
        className="size-3.5 shrink-0 text-forest"
        aria-hidden="true"
      />
      <span>{source}</span>
    </span>
  );
}
