// Do NOT import this file in client components — server-only
import { asc, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { orderItems, orders } from "@/lib/db/schema";
import type { OrderView } from "@/lib/types";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export async function getOrderById(orderId: string): Promise<OrderView | null> {
  const trimmedId = orderId.trim();
  if (!UUID_REGEX.test(trimmedId)) {
    return null;
  }

  try {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, trimmedId))
      .limit(1);

    if (!order) {
      return null;
    }

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.order_id, order.id))
      .orderBy(asc(orderItems.created_at));

    const mappedItems = items.map((item) => ({
      id: item.id,
      productId: item.product_id,
      productName: item.product_name,
      variantName: item.variant_name,
      quantity: item.quantity,
      unitPrice: Number(item.unit_price),
      lineTotal: Number(item.line_total),
    }));

    return {
      id: order.id,
      shortReference: order.id.slice(0, 8).toUpperCase(),
      customerName: order.customer_name,
      customerEmail: order.customer_email,
      customerPhone: order.customer_phone,
      shippingAddress: order.shipping_address,
      subtotal: Number(order.subtotal),
      total: Number(order.total),
      status: order.status,
      paymentStatus: order.payment_status,
      createdAt: order.created_at.toISOString(),
      items: mappedItems,
      itemCount: mappedItems.reduce((sum, item) => sum + item.quantity, 0),
    };
  } catch (error) {
    console.error("getOrderById error:", error);
    return null;
  }
}
