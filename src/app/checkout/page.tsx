import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Skeleton } from "@/components/ui/skeleton";
import { CheckoutForm } from "@/components/checkout/CheckoutForm";
import { getCustomerSession } from "@/lib/customer-auth";

export const metadata: Metadata = {
  title: "Checkout",
  description:
    "Submit your Zemyst order. Payment integration is pending; orders are recorded with payment status pending.",
  alternates: {
    canonical: "/checkout",
  },
};

async function CheckoutContent() {
  const session = await getCustomerSession();
  const initialCustomer = session?.user
    ? {
        name: session.user.name ?? "",
        email: session.user.email ?? "",
      }
    : null;

  return <CheckoutForm initialCustomer={initialCustomer} />;
}

function CheckoutFallback() {
  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <Skeleton className="h-96 w-full rounded-3xl bg-white lg:col-span-7" />
      <Skeleton className="h-72 w-full rounded-3xl bg-white lg:col-span-5" />
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <Suspense fallback={<CheckoutFallback />}>
          <CheckoutContent />
        </Suspense>
      </Container>
    </section>
  );
}
