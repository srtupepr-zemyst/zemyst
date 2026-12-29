import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Leaf01Icon,
  Recycle03Icon,
  SparklesIcon,
  Layers01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FeaturedProductsPreview } from "@/components/home/FeaturedProductsPreview";
import { NewsletterSection } from "@/components/home/NewsletterSection";
import { Suspense } from "react";
import { DisposalGuidance } from "@/components/trust/DisposalGuidance";
import { Skeleton } from "@/components/ui/skeleton";
import { getProducts } from "@/lib/db/queries";

export const metadata: Metadata = {
  title: {
    absolute: "Zemyst — Redefining Materials. Rethinking Tomorrow.",
  },
  description:
    "Explore Zemyst's sustainable materials and biodegradable alternatives built on honest feedstock sourcing, clear testing status, and practical applications.",
  alternates: {
    canonical: "/",
  },
};

const approachSteps = [
  {
    step: "01",
    title: "Innovation",
    description:
      "Evaluating agricultural residues and natural fiber formulations with practical performance requirements in mind.",
    icon: SparklesIcon,
  },
  {
    step: "02",
    title: "Sustainable Materials",
    description:
      "Prioritizing feedstock transparency, clear material boundaries, and honest documentation of certification status.",
    icon: Leaf01Icon,
  },
  {
    step: "03",
    title: "Practical Applications",
    description:
      "Translating fiber sheets and molded forms into usable packaging, tableware, and prototyping formats.",
    icon: Layers01Icon,
  },
];

async function FeaturedProductsSection() {
  const products = await getProducts({ sort: "price-asc" });
  const featuredProducts = products.slice(0, 4);

  if (featuredProducts.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-12 text-center text-sm text-muted-foreground">
        No products available yet.
      </div>
    );
  }

  return <FeaturedProductsPreview products={featuredProducts} />;
}

function FeaturedProductsFallback() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 3 }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-3xl border border-border bg-white"
        >
          <Skeleton className="aspect-[4/3] w-full rounded-none bg-ivory" />
          <div className="space-y-3 p-5">
            <Skeleton className="h-5 w-44 rounded-full bg-leaf/35" />
            <Skeleton className="h-5 w-3/4 bg-ivory" />
            <Skeleton className="h-4 w-full bg-ivory" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="space-y-20 pb-20 lg:space-y-28 lg:pb-28">
      {/* 1. Hero */}
      <section className="border-b border-border/70 bg-ivory pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <Badge
                variant="outline"
                className="mb-5 border-sage/60 bg-leaf/40 px-3 py-1 text-forest"
              >
                Sustainable Materials &amp; Biodegradable Alternatives
              </Badge>
              <h1 className="font-heading text-4xl font-semibold leading-[1.12] tracking-tight text-charcoal sm:text-5xl lg:text-[3.4rem]">
                Redefining Materials. Rethinking Tomorrow.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
                Zemyst focuses on plant-fiber and agricultural-residue materials
                designed as practical alternatives to conventional single-use
                substrates — communicated with clear sourcing and honest testing
                status.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/products"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "h-11 px-6"
                  )}
                >
                  Explore Products
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    strokeWidth={2}
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
                <Link
                  href="/about"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "h-11 bg-white px-6"
                  )}
                >
                  Discover Our Mission
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-3xl border border-sage/40 bg-white p-3 shadow-sm">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-ivory">
                  <Image
                    src="/images/product-1.jpg"
                    alt="Sample pressed natural rice stubble fiber packaging trays on a warm ivory background"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-xs text-muted-foreground">
                  <span className="font-medium text-charcoal">
                    Material-first preview
                  </span>
                  <Badge
                    variant="outline"
                    className="border-sage/60 bg-ivory text-forest"
                  >
                    Sample imagery
                  </Badge>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. What is Zemyst? */}
      <section>
        <Container>
          <div className="grid gap-8 rounded-3xl border border-border bg-white p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <SectionHeading
                eyebrow="What is Zemyst?"
                heading="Grounded material exploration, without the guesswork."
              />
            </div>
            <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base lg:col-span-7">
              <p>
                Zemyst is built around a straightforward premise: sustainable
                materials should be evaluated by what they are made from, how
                they perform in real applications, and what conditions are
                required at end of life.
              </p>
              <p>
                Rather than making broad environmental promises, we document
                raw material origins, surface certification status honestly, and
                outline practical boundaries around every product listing.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Our Mission and Vision */}
      <section>
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-3xl border border-sage/40 bg-leaf/30 p-8 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
                Our Mission
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-charcoal">
                Advance practical, traceable material alternatives.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-charcoal/80 sm:text-base">
                To develop and present biodegradable material options sourced
                from agricultural residues and plant fibers, paired with clear
                specifications and honest communication about testing status.
              </p>
            </div>

            <div className="rounded-3xl border border-border bg-white p-8 sm:p-10">
              <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
                Our Vision
              </p>
              <h2 className="mt-3 font-heading text-2xl font-semibold text-charcoal">
                A material landscape built on transparency.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                A future where businesses and everyday users can select
                sustainable materials based on verifiable documentation,
                realistic end-of-life guidance, and durable functional design.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Our Approach */}
      <section>
        <Container>
          <SectionHeading
            eyebrow="Our Approach"
            heading="From feedstock innovation to everyday utility"
            description="A three-step framework connecting raw material research with honest, real-world packaging and product applications."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {approachSteps.map((item, idx) => (
              <div
                key={item.step}
                className="relative flex flex-col rounded-3xl border border-border bg-white p-7"
              >
                <div className="flex items-center justify-between">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-leaf/55 text-forest">
                    <HugeiconsIcon
                      icon={item.icon}
                      strokeWidth={2}
                      className="size-5"
                      aria-hidden="true"
                    />
                  </span>
                  <span className="text-xs font-semibold tracking-[0.14em] text-sage">
                    STEP {item.step}
                  </span>
                </div>
                <h3 className="mt-5 font-heading text-lg font-semibold text-charcoal">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
                {idx < approachSteps.length - 1 ? (
                  <span
                    className="pointer-events-none hidden text-sage md:absolute md:top-1/2 md:-right-5 md:block md:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      strokeWidth={2}
                      className="size-4"
                    />
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 5. Featured Products Preview */}
      <section>
        <Container>
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-2.5 flex items-center gap-2">
                <span className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
                  Featured Preview
                </span>
                <Badge
                  variant="outline"
                  className="border-sage/70 bg-leaf/35 text-forest"
                >
                  Sample data
                </Badge>
              </div>
              <h2 className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                Sample sustainable materials
              </h2>
              <p className="mt-2 max-w-xl text-sm text-muted-foreground sm:text-base">
                Preview entries illustrating our material-first product cards
                and detail modal. Select any card to inspect specifications and
                disposal guidance.
              </p>
            </div>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "outline" }),
                "bg-white"
              )}
            >
              View All Products
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                strokeWidth={2}
                className="size-4"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="mt-8">
            <Suspense fallback={<FeaturedProductsFallback />}>
              <FeaturedProductsSection />
            </Suspense>
          </div>
        </Container>
      </section>

      {/* 6. Sustainability Philosophy */}
      <section>
        <Container>
          <div className="grid gap-8 rounded-3xl border border-sage/40 bg-white p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-6">
              <div className="flex size-10 items-center justify-center rounded-2xl bg-forest text-ivory">
                <HugeiconsIcon
                  icon={Recycle03Icon}
                  strokeWidth={2}
                  className="size-5"
                  aria-hidden="true"
                />
              </div>
              <SectionHeading
                eyebrow="Sustainability Philosophy"
                heading="Honest claims are part of sustainable design."
                description="We avoid vague eco-labels. Every material entry states its feedstock, shows whether certification is pending or verified, and explains the composting conditions required for biodegradation."
              />
            </div>

            <div className="space-y-4 lg:col-span-6">
              <DisposalGuidance />
              <div className="rounded-2xl border border-border bg-ivory/60 p-4 text-xs leading-relaxed text-muted-foreground">
                <p className="font-semibold text-charcoal">
                  No fabricated metrics or reviews
                </p>
                <p className="mt-1">
                  Environmental performance claims and certification badges are
                  displayed only when supported by verified documentation and
                  traceable standard numbers.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 7. Newsletter Subscription */}
      <section>
        <Container>
          <NewsletterSection />
        </Container>
      </section>
    </div>
  );
}
