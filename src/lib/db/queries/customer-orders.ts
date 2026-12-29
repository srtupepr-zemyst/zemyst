// Do NOT import this file in client components — server-only
import { and, asc, desc, eq, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { orderItems, orders } from "@/lib/db/schema";
import type { OrderView } from "@/lib/types";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type PaginatedCustomerOrders = {
  items: OrderView[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export async function getCustomerOrders(
  customerId: string,
  page = 1,
  pageSize = 10
): Promise<PaginatedCustomerOrders> {
  const safePage = Math.max(1, Math.floor(page));
  const safePageSize = Math.min(50, Math.max(1, Math.floor(pageSize)));

  try {
    const [[countRow], orderRows] = await Promise.all([
      db
        .select({ total: sql<number>`count(*)::int` })
        .from(orders)
        .where(eq(orders.customer_id, customerId)),
      db
        .select()
        .from(orders)
        .where(eq(orders.customer_id, customerId))
        .orderBy(desc(orders.created_at))
        .limit(safePageSize)
        .offset((safePage - 1) * safePageSize),
    ]);

    const total = countRow?.total ?? 0;

    return {
      items: orderRows.map((order) => ({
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
        items: [],
        itemCount: 0,
      })),
      total,
      page: safePage,
      pageSize: safePageSize,
      totalPages: Math.max(1, Math.ceil(total / safePageSize)),
    };
  } catch (error) {
    console.error("getCustomerOrders error:", error);
    return {
      items: [],
      total: 0,
      page: safePage,
      pageSize: safePageSize,
      totalPages: 1,
    };
  }
}

export async function getCustomerOrderById(
  customerId: string,
  orderId: string
): Promise<OrderView | null> {
  const trimmedId = orderId.trim();
  if (!UUID_REGEX.test(trimmedId)) {
    return null;
  }

  try {
    const [order] = await db
      .select()
      .from(orders)
      .where(and(eq(orders.id, trimmedId), eq(orders.customer_id, customerId)))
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
    console.error("getCustomerOrderById error:", error);
    return null;
  }
}
