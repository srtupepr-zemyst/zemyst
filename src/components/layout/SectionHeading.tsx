import { cn } from "cn";

type SectionHeadingProps = {
  eyebrow?: string;
  heading: string;
  description?: string;
  align?: "left" | "center";
  headingAs?: "h1" | "h2" | "h3";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  heading,
  description,
  align = "left",
  headingAs: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className
      )}
    >
      {eyebrow ? (
        <p className="mb-2.5 text-xs font-semibold tracking-[0.14em] text-forest uppercase">
          {eyebrow}
        </p>
      ) : null}
      <Heading
        className={cn(
          "font-heading font-semibold tracking-tight text-charcoal",
          Heading === "h1"
            ? "text-3xl leading-[1.15] sm:text-4xl lg:text-5xl"
            : Heading === "h2"
              ? "text-2xl leading-[1.2] sm:text-3xl"
              : "text-xl leading-[1.25] sm:text-2xl"
        )}
      >
        {heading}
      </Heading>
      {description ? (
        <p className="mt-3 text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </div>
  );
}
