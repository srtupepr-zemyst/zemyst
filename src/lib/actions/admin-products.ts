"use server";

import crypto from "node:crypto";
import { revalidatePath } from "next/cache";
import { eq } from "drizzle-orm";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import {
  orderItems,
  productImages,
  productMaterials,
  products,
  productVariants,
} from "@/lib/db/schema";
import { productFormSchema, type ProductFormInput } from "@/lib/validations";

export type AdminProductActionResult =
  | { success: true; productId: string; slug: string }
  | { success: false; error: string };

export async function createProduct(
  input: ProductFormInput
): Promise<AdminProductActionResult> {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = productFormSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid product data.",
    };
  }

  const data = parsed.data;
  const productId = crypto.randomUUID();
  const certNumber =
    data.certificationStatus === "obtained"
      ? data.certificationNumber.trim()
      : null;

  try {
    const batchStatements = [
      db.insert(products).values({
        id: productId,
        name: data.name,
        slug: data.slug,
        short_description: data.shortDescription,
        description: data.description,
        price: data.price.toFixed(2),
        category: data.category,
        material_source: data.materialSource,
        specifications: data.specifications,
        applications: data.applications,
        certification_status: data.certificationStatus,
        certification_number: certNumber,
        availability: data.availability,
        is_sample: data.isSample,
      }),
      ...(data.images.length > 0
        ? [
            db.insert(productImages).values(
              data.images.map((img, idx) => ({
                product_id: productId,
                src: img.src,
                alt: img.alt,
                sort_order: img.sortOrder ?? idx,
              }))
            ),
          ]
        : []),
      ...(data.variants.length > 0
        ? [
            db.insert(productVariants).values(
              data.variants.map((v) => ({
                product_id: productId,
                name: v.name,
                price: v.price.toFixed(2),
              }))
            ),
          ]
        : []),
      ...(data.materials.length > 0
        ? [
            db.insert(productMaterials).values(
              data.materials.map((m) => ({
                product_id: productId,
                material_name: m.materialName,
                source_note: m.sourceNote,
              }))
            ),
          ]
        : []),
    ];

    await db.batch(batchStatements as unknown as Parameters<typeof db.batch>[0]);

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${data.slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/products");

    return { success: true, productId, slug: data.slug };
  } catch (error) {
    console.error("createProduct error:", error);
    const message =
      error instanceof Error && error.message.toLowerCase().includes("unique")
        ? "A product with this slug already exists."
        : "Unable to create product. Please check the fields and try again.";
    return { success: false, error: message };
  }
}

export async function updateProduct(
  productId: string,
  input: ProductFormInput
): Promise<AdminProductActionResult> {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  const parsed = productFormSchema.safeParse(input);
  if (!parsed.success) {
    return {
      success: false,
      error: parsed.error.issues[0]?.message ?? "Invalid product data.",
    };
  }

  const data = parsed.data;
  const certNumber =
    data.certificationStatus === "obtained"
      ? data.certificationNumber.trim()
      : null;

  try {
    const [existing] = await db
      .select({ id: products.id, slug: products.slug })
      .from(products)
      .where(eq(products.id, productId))
      .limit(1);

    if (!existing) {
      return { success: false, error: "Product not found." };
    }

    const batchStatements = [
      db
        .update(products)
        .set({
          name: data.name,
          slug: data.slug,
          short_description: data.shortDescription,
          description: data.description,
          price: data.price.toFixed(2),
          category: data.category,
          material_source: data.materialSource,
          specifications: data.specifications,
          applications: data.applications,
          certification_status: data.certificationStatus,
          certification_number: certNumber,
          availability: data.availability,
          is_sample: data.isSample,
          updated_at: new Date(),
        })
        .where(eq(products.id, productId)),
      db.delete(productImages).where(eq(productImages.product_id, productId)),
      db
        .delete(productVariants)
        .where(eq(productVariants.product_id, productId)),
      db
        .delete(productMaterials)
        .where(eq(productMaterials.product_id, productId)),
      ...(data.images.length > 0
        ? [
            db.insert(productImages).values(
              data.images.map((img, idx) => ({
                product_id: productId,
                src: img.src,
                alt: img.alt,
                sort_order: img.sortOrder ?? idx,
              }))
            ),
          ]
        : []),
      ...(data.variants.length > 0
        ? [
            db.insert(productVariants).values(
              data.variants.map((v) => ({
                product_id: productId,
                name: v.name,
                price: v.price.toFixed(2),
              }))
            ),
          ]
        : []),
      ...(data.materials.length > 0
        ? [
            db.insert(productMaterials).values(
              data.materials.map((m) => ({
                product_id: productId,
                material_name: m.materialName,
                source_note: m.sourceNote,
              }))
            ),
          ]
        : []),
    ];

    await db.batch(batchStatements as unknown as Parameters<typeof db.batch>[0]);

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${existing.slug}`);
    revalidatePath(`/products/${data.slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/products");
    revalidatePath(`/admin/products/${productId}`);

    return { success: true, productId, slug: data.slug };
  } catch (error) {
    console.error("updateProduct error:", error);
    const message =
      error instanceof Error && error.message.toLowerCase().includes("unique")
        ? "A product with this slug already exists."
        : "Unable to update product. Please try again.";
    return { success: false, error: message };
  }
}

export async function deleteProduct(
  productId: string
): Promise<{ success: true } | { success: false; error: string }> {
  const session = await getSession();
  if (!session) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    const [referenced] = await db
      .select({ id: orderItems.id })
      .from(orderItems)
      .where(eq(orderItems.product_id, productId))
      .limit(1);

    if (referenced) {
      return {
        success: false,
        error: "Cannot delete — product is referenced in orders",
      };
    }

    const [deleted] = await db
      .delete(products)
      .where(eq(products.id, productId))
      .returning({ id: products.id, slug: products.slug });

    if (!deleted) {
      return { success: false, error: "Product not found." };
    }

    revalidatePath("/");
    revalidatePath("/products");
    revalidatePath(`/products/${deleted.slug}`);
    revalidatePath("/admin");
    revalidatePath("/admin/products");

    return { success: true };
  } catch (error) {
    console.error("deleteProduct error:", error);
    return { success: false, error: "Unable to delete product." };
  }
}
