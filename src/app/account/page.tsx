import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowRight01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { buttonVariants } from "@/components/ui/button";
import { CustomerSignOutButton } from "@/components/account/CustomerSignOutButton";
import { getCustomerSession } from "@/lib/customer-auth";
import { getCustomerOrders } from "@/lib/db/queries/customer-orders";
import { formatCurrency } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "My Account",
  description: "View your Zemyst profile and recent order history.",
};

async function AccountContent() {
  const session = await getCustomerSession();

  if (!session?.user) {
    redirect("/login?from=/account");
  }

  const user = session.user;
  const { items: recentOrders, total } = await getCustomerOrders(user.id, 1, 5);
  const memberSince = user.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
            My Account
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Your profile details and recent orders.
          </p>
        </div>
        <CustomerSignOutButton className="bg-white" />
      </div>

      {/* Profile Card */}
      <section className="rounded-3xl border border-border bg-white p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-leaf/50 text-forest">
              <HugeiconsIcon
                icon={UserIcon}
                strokeWidth={2}
                className="size-6"
                aria-hidden="true"
              />
            </div>
            <div>
              <h2 className="font-heading text-lg font-semibold text-charcoal">
                {user.name || "Customer"}
              </h2>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>
          </div>

          <div className="text-xs text-muted-foreground sm:text-right">
            <p className="font-medium text-charcoal">Member since</p>
            <p>{memberSince}</p>
          </div>
        </div>
      </section>

      {/* Order History */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-heading text-xl font-semibold text-charcoal">
            Recent Orders
          </h2>
          {total > 0 ? (
            <Link
              href="/account/orders"
              className="inline-flex items-center gap-1 text-sm font-medium text-forest hover:underline"
            >
              View all orders
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                strokeWidth={2}
                className="size-4"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </div>

        {recentOrders.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-12 text-center">
            <p className="font-heading text-base font-semibold text-charcoal">
              You haven&apos;t placed any orders yet
            </p>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore our sustainable materials catalogue to get started.
            </p>
            <Link
              href="/products"
              className={cn(
                buttonVariants({ variant: "default" }),
                "mt-5"
              )}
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
                {recentOrders.map((order) => (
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
        )}
      </section>
    </div>
  );
}

export default function AccountPage() {
  return (
    <section className="py-12 sm:py-16 lg:py-20">
      <Container className="max-w-4xl">
        <Suspense
          fallback={<Skeleton className="h-72 w-full rounded-3xl bg-white" />}
        >
          <AccountContent />
        </Suspense>
      </Container>
    </section>
  );
}
