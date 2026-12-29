import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAdminOrders } from "@/lib/db/queries/admin";
import { formatCurrency } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Orders",
};

export default async function AdminOrdersPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; paymentStatus?: string }>;
}) {
  const params = await searchParams;
  const orders = await getAdminOrders({
    status: params.status,
    paymentStatus: params.paymentStatus,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-charcoal">
          Orders
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review customer orders and manually update fulfillment and payment
          status.
        </p>
      </div>

      <form
        method="GET"
        className="flex flex-wrap items-center gap-3 rounded-3xl border border-border bg-white p-4"
      >
        <select
          name="status"
          defaultValue={params.status ?? "all"}
          className="h-9 rounded-4xl border border-input bg-ivory/60 px-3 text-sm text-charcoal outline-none focus-visible:border-ring"
        >
          <option value="all">All order statuses</option>
          <option value="pending">pending</option>
          <option value="confirmed">confirmed</option>
          <option value="fulfilled">fulfilled</option>
          <option value="cancelled">cancelled</option>
        </select>

        <select
          name="paymentStatus"
          defaultValue={params.paymentStatus ?? "all"}
          className="h-9 rounded-4xl border border-input bg-ivory/60 px-3 text-sm text-charcoal outline-none focus-visible:border-ring"
        >
          <option value="all">All payment statuses</option>
          <option value="pending">pending</option>
          <option value="paid">paid</option>
          <option value="failed">failed</option>
          <option value="refunded">refunded</option>
        </select>

        <button
          type="submit"
          className={cn(buttonVariants({ variant: "outline", size: "default" }))}
        >
          Filter
        </button>
      </form>

      <div className="overflow-x-auto rounded-3xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-ivory/70 text-xs font-semibold text-charcoal">
            <tr>
              <th className="px-4 py-3">Order ID</th>
              <th className="px-4 py-3">Customer</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Total</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Payment</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {orders.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No orders found.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-mono text-xs font-semibold text-charcoal">
                    #{order.id.slice(0, 8).toUpperCase()}
                  </td>
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {order.customer_name}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {order.customer_email}
                  </td>
                  <td className="px-4 py-3 font-medium text-forest">
                    {formatCurrency(Number(order.total))}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-sage/70 text-forest">
                      {order.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-border text-charcoal">
                      {order.payment_status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {order.created_at.toLocaleDateString("en-US")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" })
                      )}
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
