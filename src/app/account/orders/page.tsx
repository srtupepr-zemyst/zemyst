import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, ArrowRight01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { buttonVariants } from "@/components/ui/button";
import { getCustomerSession } from "@/lib/customer-auth";
import { getCustomerOrders } from "@/lib/db/queries/customer-orders";
import { formatCurrency } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Order History",
  description: "Your complete Zemyst order history.",
};

async function OrdersContent({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const session = await getCustomerSession();

  if (!session?.user) {
    redirect("/login?from=/account/orders");
  }

  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? 1) || 1);
  const { items: orders, totalPages, total } = await getCustomerOrders(
    session.user.id,
    page,
    10
  );

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/account"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:underline"
        >
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            strokeWidth={2}
            className="size-3.5"
            aria-hidden="true"
          />
          Back to Account
        </Link>
        <h1 className="mt-2 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
          Order History
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {total} {total === 1 ? "order" : "orders"} recorded under your account.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-14 text-center">
          <p className="font-heading text-base font-semibold text-charcoal">
            You haven&apos;t placed any orders yet
          </p>
          <Link
            href="/products"
            className={cn(buttonVariants({ variant: "default" }), "mt-5")}
          >
            Browse Products
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
          </Link>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-3xl border border-border bg-white">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-border bg-ivory/70 text-xs font-semibold text-charcoal">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Total</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Payment</th>
                  <th className="px-4 py-3 text-right">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/70">
                {orders.map((order) => (
                  <tr key={order.id} className="hover:bg-ivory/40">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-charcoal">
                      #{order.shortReference}
                    </td>
                    <td className="px-4 py-3 text-xs text-muted-foreground">
                      {new Date(order.createdAt).toLocaleDateString("en-US")}
                    </td>
                    <td className="px-4 py-3 font-medium text-forest">
                      {formatCurrency(order.total)}
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className="border-sage/70 text-forest"
                      >
                        {order.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3">
                      <Badge
                        variant="outline"
                        className="border-border text-charcoal"
                      >
                        {order.paymentStatus}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Link
                        href={`/checkout/success?orderId=${encodeURIComponent(order.id)}`}
                        className="text-xs font-medium text-forest hover:underline"
                      >
                        View
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {totalPages > 1 ? (
            <nav
              aria-label="Orders pagination"
              className="flex items-center justify-center gap-3 pt-2"
            >
              {page > 1 ? (
                <Link
                  href={`/account/orders?page=${page - 1}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "bg-white"
                  )}
                >
                  <HugeiconsIcon
                    icon={ArrowLeft01Icon}
                    strokeWidth={2}
                    className="size-4"
                    aria-hidden="true"
                  />
                  Previous
                </Link>
              ) : null}
              <span className="text-xs text-muted-foreground">
                Page {page} of {totalPages}
              </span>
              {page < totalPages ? (
                <Link
                  href={`/account/orders?page=${page + 1}`}
                  className={cn(
                    buttonVariants({ variant: "outline", size: "sm" }),
                    "bg-white"
                  )}
                >
                  Next
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    strokeWidth={2}
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
              ) : null}
            </nav>
          ) : null}
        </>
      )}
    </div>
  );
}

export default function AccountOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container className="max-w-4xl">
        <Suspense
          fallback={<Skeleton className="h-72 w-full rounded-3xl bg-white" />}
        >
          <OrdersContent searchParams={searchParams} />
        </Suspense>
      </Container>
    </section>
  );
}
