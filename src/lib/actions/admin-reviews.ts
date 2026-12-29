"use server";

import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { products, reviews } from "@/lib/db/schema";
import {
  reviewStatusUpdateSchema,
  type ReviewStatusUpdateInput,
} from "@/lib/validations";

export async function updateReviewStatus(
  input: ReviewStatusUpdateInput
): Promise<{ success: true; message: string } | { success: false; error: string }> {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = reviewStatusUpdateSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid review status update.",
    };
  }

  try {
    const [updated] = await db
      .update(reviews)
      .set({
        status: parsed.data.status,
      })
      .where(eq(reviews.id, parsed.data.reviewId))
      .returning({ id: reviews.id, product_id: reviews.product_id });

    if (!updated) {
      return { success: false, error: "Review not found." };
    }

    const [product] = await db
      .select({ slug: products.slug })
      .from(products)
      .where(eq(products.id, updated.product_id))
      .limit(1);

    revalidatePath("/admin");
    revalidatePath("/admin/reviews");
    revalidatePath("/products");
    if (product?.slug) {
      revalidatePath(`/products/${product.slug}`);
    }

    return {
      success: true,
      message: `Review ${parsed.data.status}.`,
    };
  } catch (error) {
    console.error("updateReviewStatus error:", error);
    return { success: false, error: "Unable to update review status." };
  }
}
