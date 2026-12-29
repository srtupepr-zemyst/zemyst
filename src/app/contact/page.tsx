import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Preview the Zemyst contact enquiry form for general, product, or partnership questions. Form submission launches in Stage 5.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <Container className="max-w-4xl space-y-10">
        <div className="space-y-3">
          <Badge
            variant="outline"
            className="border-sage/70 bg-leaf/40 text-forest"
          >
            UI Preview — Stage 5 submission
          </Badge>
          <SectionHeading
            headingAs="h1"
            eyebrow="Contact"
            heading="Contact Us"
            description="Reach out with general, product, or partnership enquiries. Server-side validation and email delivery will be connected in Stage 5."
          />
        </div>

        <ContactForm />
      </Container>
    </div>
  );
}
