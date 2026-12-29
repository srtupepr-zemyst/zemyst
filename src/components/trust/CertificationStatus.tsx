import { cn } from "cn";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Clock01Icon,
  ShieldCheckIcon,
  InformationCircleIcon,
} from "@hugeicons/core-free-icons";
import type { CertificationState } from "@/lib/sample-data";

type CertificationStatusProps = {
  status: CertificationState;
  number?: string;
  className?: string;
};

export function CertificationStatus({
  status,
  number,
  className,
}: CertificationStatusProps) {
  const trimmedNumber = number?.trim();
  const isVerifiedObtained = status === "obtained" && Boolean(trimmedNumber);

  if (isVerifiedObtained) {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-forest/25 bg-leaf/50 px-3 py-1 text-xs font-medium text-forest",
          className
        )}
      >
        <HugeiconsIcon
          icon={ShieldCheckIcon}
          strokeWidth={2}
          className="size-3.5 shrink-0"
          aria-hidden="true"
        />
        <span>Certification: Obtained — {trimmedNumber}</span>
      </div>
    );
  }

  if (status === "not_applicable") {
    return (
      <div
        className={cn(
          "inline-flex items-center gap-2 rounded-full border border-border bg-ivory px-3 py-1 text-xs font-medium text-muted-foreground",
          className
        )}
      >
        <HugeiconsIcon
          icon={InformationCircleIcon}
          strokeWidth={2}
          className="size-3.5 shrink-0"
          aria-hidden="true"
        />
        <span>Certification: Not Applicable</span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "inline-flex items-center gap-2 rounded-full border border-sage/50 bg-ivory px-3 py-1 text-xs font-medium text-charcoal",
        className
      )}
    >
      <HugeiconsIcon
        icon={Clock01Icon}
        strokeWidth={2}
        className="size-3.5 shrink-0 text-forest"
        aria-hidden="true"
      />
      <span>Certification: Pending</span>
    </div>
  );
}
