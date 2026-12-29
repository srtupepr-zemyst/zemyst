import { cn } from "cn";
import { HugeiconsIcon } from "@hugeicons/react";
import { InformationCircleIcon } from "@hugeicons/core-free-icons";

type DisposalGuidanceProps = {
  className?: string;
};

export function DisposalGuidance({ className }: DisposalGuidanceProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-sage/35 bg-ivory p-4 text-xs leading-relaxed text-charcoal",
        className
      )}
    >
      <div className="flex items-start gap-2.5">
        <HugeiconsIcon
          icon={InformationCircleIcon}
          strokeWidth={2}
          className="mt-0.5 size-4 shrink-0 text-forest"
          aria-hidden="true"
        />
        <div>
          <p className="font-semibold text-forest">Disposal Guidance</p>
          <p className="mt-1 text-muted-foreground">
            Biodegradability depends on specific composting conditions
            (industrial composting typically requires 55–60°C and 50–65%
            humidity). Actual degradation varies by environment.
          </p>
        </div>
      </div>
    </div>
  );
}
