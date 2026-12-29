"use server";

import crypto from "node:crypto";
import { inArray } from "drizzle-orm";
import { db } from "@/lib/db";
import { orderItems, orders, products, productVariants } from "@/lib/db/schema";
import { createOrderSchema, type CreateOrderInput } from "@/lib/validations";
import { getCustomerSession } from "@/lib/customer-auth";

export type CreateOrderResult =
  | { success: true; orderId: string }
  | { success: false; error: string };

export async function createOrder(
  input: CreateOrderInput
): Promise<CreateOrderResult> {
  const parsed = createOrderSchema.safeParse(input);

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      success: false,
      error: firstIssue?.message ?? "Please check your checkout details.",
    };
  }

  const { customerName, customerEmail, customerPhone, shippingAddress, items } =
    parsed.data;

  try {
    const productIds = Array.from(new Set(items.map((item) => item.productId)));

    const [productRows, variantRows] = await Promise.all([
      db.select().from(products).where(inArray(products.id, productIds)),
      db
        .select()
        .from(productVariants)
        .where(inArray(productVariants.product_id, productIds)),
    ]);

    const productMap = new Map(productRows.map((p) => [p.id, p]));
    const variantsByProduct = new Map<string, typeof variantRows>();
    for (const variant of variantRows) {
      const list = variantsByProduct.get(variant.product_id) ?? [];
      list.push(variant);
      variantsByProduct.set(variant.product_id, list);
    }

    const orderId = crypto.randomUUID();
    const resolvedItems: {
      order_id: string;
      product_id: string;
      product_name: string;
      variant_name: string;
      quantity: number;
      unit_price: string;
      line_total: string;
    }[] = [];

    let subtotal = 0;

    for (const requested of items) {
      const product = productMap.get(requested.productId);
      if (!product) {
        return {
          success: false,
          error: "One or more products in your cart could not be found.",
        };
      }

      if (product.availability === "out-of-stock") {
        return {
          success: false,
          error: `${product.name} is currently out of stock.`,
        };
      }

      const productVariantList = variantsByProduct.get(product.id) ?? [];
      const matchedVariant = productVariantList.find(
        (v) => v.name === requested.variantName
      );

      // Re-fetch authoritative price from DB — never trust client-supplied prices
      const authoritativeUnitPrice = matchedVariant
        ? Number(matchedVariant.price)
        : Number(product.price);
      const authoritativeVariantName = matchedVariant
        ? matchedVariant.name
        : productVariantList.length > 0
          ? productVariantList[0].name
          : "Standard";

      const lineTotal =
        Math.round(authoritativeUnitPrice * requested.quantity * 100) / 100;
      subtotal = Math.round((subtotal + lineTotal) * 100) / 100;

      resolvedItems.push({
        order_id: orderId,
        product_id: product.id,
        product_name: product.name,
        variant_name: authoritativeVariantName,
        quantity: requested.quantity,
        unit_price: authoritativeUnitPrice.toFixed(2),
        line_total: lineTotal.toFixed(2),
      });
    }

    const total = subtotal;
    const customerSession = await getCustomerSession();
    const customerId = customerSession?.user?.id ?? null;

    // Atomic batch execution over neon-http driver
    await db.batch([
      db.insert(orders).values({
        id: orderId,
        customer_id: customerId,
        customer_name: customerName,
        customer_email: customerEmail,
        customer_phone: customerPhone,
        shipping_address: shippingAddress,
        subtotal: subtotal.toFixed(2),
        total: total.toFixed(2),
        status: "pending",
        payment_status: "pending",
      }),
      db.insert(orderItems).values(resolvedItems),
    ]);

    return { success: true, orderId };
  } catch (error) {
    console.error("createOrder error:", error);
    return {
      success: false,
      error: "Unable to place your order right now. Please try again.",
    };
  }
}
