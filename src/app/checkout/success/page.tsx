import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Clock01Icon,
  PackageIcon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { buttonVariants } from "@/components/ui/button";
import { getOrderById } from "@/lib/db/queries";
import { formatCurrency } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Order Confirmation",
  description: "Your Zemyst order details and pending payment status.",
};

type SuccessPageProps = {
  searchParams: Promise<{ orderId?: string }>;
};

async function OrderSuccessContent({ searchParams }: SuccessPageProps) {
  const params = await searchParams;
  const orderId = params.orderId?.trim();

  const order = orderId ? await getOrderById(orderId) : null;

  if (!order) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border bg-white px-6 py-14 text-center sm:px-10">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-leaf/45 text-forest">
          <HugeiconsIcon
            icon={PackageIcon}
            strokeWidth={2}
            className="size-7"
            aria-hidden="true"
          />
        </div>
        <h1 className="mt-5 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
          Order not found
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          We could not find an order matching that reference. Please check your
          link or browse our products.
        </p>
        <Link
          href="/products"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "mt-7"
          )}
        >
          Continue Shopping
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-border bg-white p-6 sm:p-10">
      <div className="flex flex-col items-start gap-4 border-b border-border/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
            Order Recorded
          </p>
          <h1 className="mt-1 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
            Thank you, {order.customerName}
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Reference:{" "}
            <span className="font-mono font-semibold text-charcoal">
              {order.shortReference}
            </span>
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="border-sage text-forest">
            Order Status: {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
          </Badge>
          <Badge className="bg-ivory text-charcoal ring-1 ring-sage/60">
            Payment Status:{" "}
            {order.paymentStatus.charAt(0).toUpperCase() +
              order.paymentStatus.slice(1)}
          </Badge>
        </div>
      </div>

      {/* Honest payment pending banner — NO fake payment success */}
      <div className="rounded-2xl border border-sage/50 bg-ivory p-4 text-sm text-charcoal">
        <div className="flex items-start gap-2.5">
          <HugeiconsIcon
            icon={Clock01Icon}
            strokeWidth={2}
            className="mt-0.5 size-4 shrink-0 text-forest"
            aria-hidden="true"
          />
          <p>
            Payment pending — our team will contact you to complete payment.
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="font-heading text-base font-semibold text-charcoal">
          Order Items
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-border">
          <table className="w-full text-left text-sm">
            <thead className="bg-ivory/70 text-xs font-semibold text-charcoal">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Variant</th>
                <th className="px-4 py-3 text-right">Qty</th>
                <th className="px-4 py-3 text-right">Unit Price</th>
                <th className="px-4 py-3 text-right">Line Total</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/70">
              {order.items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {item.productName}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {item.variantName}
                  </td>
                  <td className="px-4 py-3 text-right text-charcoal">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">
                    {formatCurrency(item.unitPrice)}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-forest">
                    {formatCurrency(item.lineTotal)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <dl className="ml-auto max-w-xs space-y-2 border-t border-border/80 pt-4 text-sm">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted-foreground">Subtotal</dt>
          <dd className="font-medium text-charcoal">
            {formatCurrency(order.subtotal)}
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-border/60 pt-2 text-base">
          <dt className="font-semibold text-charcoal">Total</dt>
          <dd className="font-semibold text-forest">
            {formatCurrency(order.total)}
          </dd>
        </div>
      </dl>

      <div className="flex flex-wrap items-center justify-end gap-3 border-t border-border/80 pt-6">
        <Link
          href="/products"
          className={cn(buttonVariants({ variant: "default", size: "lg" }))}
        >
          Continue Shopping
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </div>
    </div>
  );
}

function SuccessFallback() {
  return (
    <div className="mx-auto max-w-3xl space-y-6 rounded-3xl border border-border bg-white p-8">
      <Skeleton className="h-8 w-64 bg-ivory" />
      <Skeleton className="h-16 w-full rounded-2xl bg-ivory" />
      <Skeleton className="h-40 w-full rounded-2xl bg-ivory" />
    </div>
  );
}

export default function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container>
        <Suspense fallback={<SuccessFallback />}>
          <OrderSuccessContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </section>
  );
}
