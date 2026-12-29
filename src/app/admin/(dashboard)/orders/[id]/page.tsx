import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { OrderStatusControls } from "@/components/admin/OrderStatusControls";
import { getAdminOrderById } from "@/lib/db/queries/admin";
import { formatCurrency } from "@/lib/site";

export const metadata: Metadata = {
  title: "Order Details — Admin",
};

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = await getAdminOrderById(id);

  if (!record) {
    notFound();
  }

  const { order, items } = record;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/orders"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:underline"
        >
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            strokeWidth={2}
            className="size-3.5"
            aria-hidden="true"
          />
          Back to Orders
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-2xl font-semibold text-charcoal">
            Order #{order.id.slice(0, 8).toUpperCase()}
          </h1>
          <Badge variant="outline" className="border-sage text-forest">
            {order.status}
          </Badge>
          <Badge variant="outline" className="border-border text-charcoal">
            payment: {order.payment_status}
          </Badge>
        </div>
      </div>

      <div className="space-y-6 rounded-3xl border border-border bg-white p-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <div>
            <h2 className="text-xs font-semibold tracking-wide text-forest uppercase">
              Customer
            </h2>
            <p className="mt-2 text-sm font-medium text-charcoal">
              {order.customer_name}
            </p>
            <p className="text-xs text-muted-foreground">
              {order.customer_email}
            </p>
            <p className="text-xs text-muted-foreground">
              {order.customer_phone}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-wide text-forest uppercase">
              Shipping Address
            </h2>
            <p className="mt-2 whitespace-pre-line text-sm text-charcoal">
              {order.shipping_address}
            </p>
          </div>
        </div>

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
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {item.product_name}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {item.variant_name}
                  </td>
                  <td className="px-4 py-3 text-right text-charcoal">
                    {item.quantity}
                  </td>
                  <td className="px-4 py-3 text-right text-muted-foreground">
                    {formatCurrency(Number(item.unit_price))}
                  </td>
                  <td className="px-4 py-3 text-right font-medium text-forest">
                    {formatCurrency(Number(item.line_total))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="ml-auto max-w-xs space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="font-medium text-charcoal">
              {formatCurrency(Number(order.subtotal))}
            </dd>
          </div>
          <div className="flex justify-between border-t border-border/70 pt-2 text-base">
            <dt className="font-semibold text-charcoal">Total</dt>
            <dd className="font-semibold text-forest">
              {formatCurrency(Number(order.total))}
            </dd>
          </div>
        </dl>

        <div className="border-t border-border pt-6">
          <OrderStatusControls
            orderId={order.id}
            initialStatus={order.status}
            initialPaymentStatus={order.payment_status}
          />
        </div>
      </div>
    </div>
  );
}
