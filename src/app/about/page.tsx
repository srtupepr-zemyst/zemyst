import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { DisposalGuidance } from "@/components/trust/DisposalGuidance";
import { ClaimsBoundary } from "@/components/trust/ClaimsBoundary";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Zemyst's mission, sustainability philosophy, and transparent approach to plant-fiber materials. Sample content placeholders used in Stage 1.",
  alternates: {
    canonical: "/about",
  },
};

const journeyPlaceholders = [
  { year: "[Year]", milestone: "[Milestone to be added]" },
  { year: "[Year]", milestone: "[Milestone to be added]" },
  { year: "[Year]", milestone: "[Milestone to be added]" },
];

const teamPlaceholders = [
  {
    name: "Team Member Name (Placeholder)",
    role: "Role to be added",
    note: "Sample profile — verified bio will be added prior to launch.",
  },
  {
    name: "Team Member Name (Placeholder)",
    role: "Role to be added",
    note: "Sample profile — verified bio will be added prior to launch.",
  },
  {
    name: "Team Member Name (Placeholder)",
    role: "Role to be added",
    note: "Sample profile — verified bio will be added prior to launch.",
  },
];

export default function AboutPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container className="space-y-16 lg:space-y-20">
        {/* Header / Company Introduction */}
        <section className="space-y-4">
          <Badge
            variant="outline"
            className="border-sage/70 bg-leaf/40 text-forest"
          >
            SAMPLE CONTENT
          </Badge>
          <SectionHeading
            headingAs="h1"
            eyebrow="About Zemyst"
            heading="Building practical materials with honest boundaries."
            description="This page uses clearly marked placeholder sections for Stage 1 layout review. Verified company history, milestones, and team biographies will replace these entries once supplied."
          />
        </section>

        {/* Our Story */}
        <section className="rounded-3xl border border-border bg-white p-8 sm:p-10">
          <div className="mb-3 flex items-center gap-2">
            <span className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
              Our Story
            </span>
            <Badge variant="outline" className="border-sage/60 bg-ivory text-forest">
              SAMPLE CONTENT
            </Badge>
          </div>
          <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            Company story placeholder. Zemyst focuses on exploring
            agricultural-residue and plant-fiber alternatives for packaging and
            everyday applications. Founding details, operational locations, and
            verified historical milestones will be published here once approved
            for release.
          </p>
        </section>

        {/* Mission & Vision */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-sage/40 bg-leaf/30 p-8">
            <Badge variant="outline" className="mb-3 border-sage/60 bg-white/80 text-forest">
              SAMPLE CONTENT
            </Badge>
            <h2 className="font-heading text-2xl font-semibold text-charcoal">
              Mission
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-charcoal/85 sm:text-base">
              To develop and document sustainable material alternatives sourced
              from renewable fibers while communicating feedstock origins,
              testing progress, and disposal conditions plainly.
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-white p-8">
            <Badge variant="outline" className="mb-3 border-sage/60 bg-ivory text-forest">
              SAMPLE CONTENT
            </Badge>
            <h2 className="font-heading text-2xl font-semibold text-charcoal">
              Vision
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              To support a transition toward responsible material choices
              grounded in verifiable data rather than unsubstantiated
              environmental claims.
            </p>
          </div>
        </section>

        {/* Our Journey */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <SectionHeading eyebrow="Timeline" heading="Our Journey" />
            <Badge variant="outline" className="border-sage/70 bg-leaf/35 text-forest">
              SAMPLE CONTENT
            </Badge>
          </div>
          <div className="divide-y divide-border rounded-3xl border border-border bg-white">
            {journeyPlaceholders.map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:gap-6"
              >
                <span className="min-w-24 text-sm font-semibold text-forest">
                  {item.year}
                </span>
                <span className="text-sm text-muted-foreground">
                  — {item.milestone}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Sustainability Philosophy */}
        <section className="space-y-6 rounded-3xl border border-sage/40 bg-white p-8 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <SectionHeading
              eyebrow="Principles"
              heading="Sustainability Philosophy"
              description="Transparency is central to how every product and article on Zemyst is presented."
            />
            <Badge variant="outline" className="border-sage/70 bg-ivory text-forest">
              SAMPLE CONTENT
            </Badge>
          </div>
          <DisposalGuidance />
          <ClaimsBoundary />
        </section>

        {/* Team Profiles */}
        <section className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <SectionHeading
              eyebrow="People"
              heading="Team Profiles"
              description="Placeholder cards awaiting approved team names, roles, and biographies."
            />
            <Badge variant="outline" className="border-sage/70 bg-leaf/35 text-forest">
              SAMPLE CONTENT
            </Badge>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {teamPlaceholders.map((member, idx) => (
              <div
                key={idx}
                className="rounded-3xl border border-border bg-white p-6"
              >
                <div className="flex size-12 items-center justify-center rounded-2xl bg-ivory text-forest">
                  <HugeiconsIcon
                    icon={UserIcon}
                    strokeWidth={2}
                    className="size-6"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-heading text-base font-semibold text-charcoal">
                  {member.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-forest">
                  {member.role}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                  {member.note}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="flex flex-col items-start justify-between gap-6 rounded-3xl border border-sage/40 bg-forest p-8 text-ivory sm:flex-row sm:items-center sm:p-10">
          <div className="max-w-xl">
            <h2 className="font-heading text-2xl font-semibold">
              Have questions about our materials?
            </h2>
            <p className="mt-2 text-sm text-ivory/80">
              Visit our contact page to preview the enquiry form. Live message
              submissions launch in Stage 5.
            </p>
          </div>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "secondary", size: "lg" }),
              "shrink-0 bg-ivory text-forest hover:bg-leaf"
            )}
          >
            Contact Us
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
          </Link>
        </section>
      </Container>
    </div>
  );
}
