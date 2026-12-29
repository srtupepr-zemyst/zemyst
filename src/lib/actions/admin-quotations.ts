"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { quotations } from "@/lib/db/schema";
import {
  quotationStatusUpdateSchema,
  type QuotationStatusUpdateInput,
} from "@/lib/validations";

export async function updateQuotationStatus(
  input: QuotationStatusUpdateInput
): Promise<{ success: true; message: string } | { success: false; error: string }> {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = quotationStatusUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error:
        parsed.error.issues[0]?.message ?? "Invalid quotation status update.",
    };
  }

  try {
    const [updated] = await db
      .update(quotations)
      .set({
        status: parsed.data.status,
        updated_at: new Date(),
      })
      .where(eq(quotations.id, parsed.data.quotationId))
      .returning({ id: quotations.id });

    if (!updated) {
      return { success: false, error: "Quotation not found." };
    }

    revalidatePath("/admin");
    revalidatePath("/admin/quotations");
    revalidatePath(`/admin/quotations/${parsed.data.quotationId}`);

    return {
      success: true,
      message: `Quotation status updated to ${parsed.data.status}.`,
    };
  } catch (error) {
    console.error("updateQuotationStatus error:", error);
    return { success: false, error: "Unable to update quotation status." };
  }
}
