import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container className="flex max-w-xl flex-col items-center text-center">
        <p className="text-xs font-semibold tracking-[0.16em] text-forest uppercase">
          Error 404
        </p>
        <h1 className="mt-3 font-heading text-3xl font-semibold tracking-tight text-charcoal sm:text-4xl">
          Page not found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
          The page you are looking for does not exist or may have moved. Head
          back to the homepage or browse our sample material catalogue.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "default", size: "lg" }))}
          >
            Back to Home
          </Link>
          <Link
            href="/products"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "bg-white"
            )}
          >
            Explore Products
          </Link>
        </div>
      </Container>
    </section>
  );
}
