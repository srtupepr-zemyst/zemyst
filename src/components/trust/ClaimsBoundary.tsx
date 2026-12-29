import { cn } from "cn";

type ClaimsBoundaryProps = {
  standardName?: string;
  className?: string;
};

export function ClaimsBoundary({
  standardName = "the applicable testing standard",
  className,
}: ClaimsBoundaryProps) {
  return (
    <p
      className={cn(
        "text-[11px] leading-relaxed text-muted-foreground",
        className
      )}
    >
      Claims are based on {standardName} where stated. Zemyst does not claim
      degradation in landfill or marine environments unless separately certified.
    </p>
  );
}
