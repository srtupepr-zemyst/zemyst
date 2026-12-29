"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { orders } from "@/lib/db/schema";
import {
  orderStatusUpdateSchema,
  paymentStatusUpdateSchema,
  type OrderStatusUpdateInput,
  type PaymentStatusUpdateInput,
} from "@/lib/validations";

export type AdminOrderActionResult =
  | { success: true; message: string }
  | { success: false; error: string };

export async function updateOrderStatus(
  input: OrderStatusUpdateInput
): Promise<AdminOrderActionResult> {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = orderStatusUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid order status update.",
    };
  }

  try {
    const [updated] = await db
      .update(orders)
      .set({
        status: parsed.data.status,
        updated_at: new Date(),
      })
      .where(eq(orders.id, parsed.data.orderId))
      .returning({ id: orders.id });

    if (!updated) {
      return { success: false, error: "Order not found." };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${parsed.data.orderId}`);

    return {
      success: true,
      message: `Order status updated to ${parsed.data.status}.`,
    };
  } catch (error) {
    console.error("updateOrderStatus error:", error);
    return { success: false, error: "Unable to update order status." };
  }
}

export async function updatePaymentStatus(
  input: PaymentStatusUpdateInput
): Promise<AdminOrderActionResult> {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = paymentStatusUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message ?? "Invalid payment status update.",
    };
  }

  try {
    const [updated] = await db
      .update(orders)
      .set({
        payment_status: parsed.data.paymentStatus,
        updated_at: new Date(),
      })
      .where(eq(orders.id, parsed.data.orderId))
      .returning({ id: orders.id });

    if (!updated) {
      return { success: false, error: "Order not found." };
    }

    // Note: orders table does not yet have an admin_note column in Stage 4.
    // The manual note is logged server-side; persistence is noted as a known gap.
    if (parsed.data.note.trim()) {
      console.info(
        `[ADMIN PAYMENT NOTE] order=${parsed.data.orderId} by=${session.user.email} status=${parsed.data.paymentStatus} note="${parsed.data.note.trim()}"`
      );
    }

    revalidatePath("/admin");
    revalidatePath("/admin/orders");
    revalidatePath(`/admin/orders/${parsed.data.orderId}`);

    return {
      success: true,
      message: `Payment status updated to ${parsed.data.paymentStatus}.`,
    };
  } catch (error) {
    console.error("updatePaymentStatus error:", error);
    return { success: false, error: "Unable to update payment status." };
  }
}
