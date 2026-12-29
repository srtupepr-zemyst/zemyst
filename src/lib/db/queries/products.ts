// Do NOT import this file in client components — server-only
import { and, asc, desc, eq, ilike, inArray, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  productImages,
  productMaterials,
  products,
  productVariants,
  reviews,
} from "@/lib/db/schema";
import type { ProductView } from "@/lib/types";

export type ProductFilters = {
  search?: string;
  category?: string;
  sort?: "price-asc" | "price-desc";
};

export async function getProducts(
  filters?: ProductFilters
): Promise<ProductView[]> {
  try {
    const conditions = [];

    if (filters?.category && filters.category !== "all") {
      conditions.push(eq(products.category, filters.category));
    }

    const trimmedSearch = filters?.search?.trim();
    if (trimmedSearch) {
      const pattern = `%${trimmedSearch}%`;
      conditions.push(
        or(
          ilike(products.name, pattern),
          ilike(products.short_description, pattern),
          ilike(products.description, pattern),
          ilike(products.material_source, pattern)
        )
      );
    }

    const orderBy =
      filters?.sort === "price-asc"
        ? [asc(products.price), asc(products.created_at)]
        : filters?.sort === "price-desc"
          ? [desc(products.price), asc(products.created_at)]
          : [asc(products.created_at)];

    const productRows = await db
      .select()
      .from(products)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(...orderBy);

    if (productRows.length === 0) {
      return [];
    }

    const productIds = productRows.map((p) => p.id);

    const [imageRows, materialRows, variantRows, reviewCountRows] =
      await Promise.all([
        db
          .select()
          .from(productImages)
          .where(inArray(productImages.product_id, productIds))
          .orderBy(asc(productImages.sort_order), asc(productImages.created_at)),
        db
          .select()
          .from(productMaterials)
          .where(inArray(productMaterials.product_id, productIds))
          .orderBy(asc(productMaterials.created_at)),
        db
          .select()
          .from(productVariants)
          .where(inArray(productVariants.product_id, productIds))
          .orderBy(asc(productVariants.created_at)),
        db
          .select({
            product_id: reviews.product_id,
            count: sql<number>`count(*)::int`,
          })
          .from(reviews)
          .where(
            and(
              inArray(reviews.product_id, productIds),
              eq(reviews.status, "approved")
            )
          )
          .groupBy(reviews.product_id),
      ]);

    const imagesByProduct = new Map<string, ProductView["images"]>();
    for (const img of imageRows) {
      const list = imagesByProduct.get(img.product_id) ?? [];
      list.push({
        id: img.id,
        src: img.src,
        alt: img.alt,
        sortOrder: img.sort_order,
      });
      imagesByProduct.set(img.product_id, list);
    }

    const materialsByProduct = new Map<string, ProductView["materials"]>();
    for (const mat of materialRows) {
      const list = materialsByProduct.get(mat.product_id) ?? [];
      list.push({
        id: mat.id,
        materialName: mat.material_name,
        sourceNote: mat.source_note,
      });
      materialsByProduct.set(mat.product_id, list);
    }

    const variantsByProduct = new Map<string, ProductView["variants"]>();
    for (const variant of variantRows) {
      const list = variantsByProduct.get(variant.product_id) ?? [];
      list.push({
        id: variant.id,
        name: variant.name,
        price: Number(variant.price),
      });
      variantsByProduct.set(variant.product_id, list);
    }

    const reviewCountByProduct = new Map<string, number>();
    for (const row of reviewCountRows) {
      reviewCountByProduct.set(row.product_id, row.count);
    }

    return productRows.map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      shortDescription: p.short_description,
      description: p.description,
      price: Number(p.price),
      category: p.category,
      materialSource: p.material_source,
      specifications: Array.isArray(p.specifications) ? p.specifications : [],
      applications: Array.isArray(p.applications) ? p.applications : [],
      images: imagesByProduct.get(p.id) ?? [],
      materials: materialsByProduct.get(p.id) ?? [],
      variants: variantsByProduct.get(p.id) ?? [],
      certificationStatus: p.certification_status,
      certificationNumber: p.certification_number,
      availability: p.availability,
      isSample: p.is_sample,
      approvedReviewCount: reviewCountByProduct.get(p.id) ?? 0,
    }));
  } catch (error) {
    console.error("getProducts error:", error);
    return [];
  }
}

export async function getProductBySlug(
  slug: string
): Promise<ProductView | null> {
  try {
    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.slug, slug))
      .limit(1);

    if (!product) {
      return null;
    }

    const [imageRows, materialRows, variantRows, approvedReviewRows] =
      await Promise.all([
        db
          .select()
          .from(productImages)
          .where(eq(productImages.product_id, product.id))
          .orderBy(asc(productImages.sort_order), asc(productImages.created_at)),
        db
          .select()
          .from(productMaterials)
          .where(eq(productMaterials.product_id, product.id))
          .orderBy(asc(productMaterials.created_at)),
        db
          .select()
          .from(productVariants)
          .where(eq(productVariants.product_id, product.id))
          .orderBy(asc(productVariants.created_at)),
        db
          .select({
            id: reviews.id,
            author_name: reviews.author_name,
            rating: reviews.rating,
            comment: reviews.comment,
            created_at: reviews.created_at,
          })
          .from(reviews)
          .where(
            and(
              eq(reviews.product_id, product.id),
              eq(reviews.status, "approved")
            )
          )
          .orderBy(desc(reviews.created_at)),
      ]);

    return {
      id: product.id,
      slug: product.slug,
      name: product.name,
      shortDescription: product.short_description,
      description: product.description,
      price: Number(product.price),
      category: product.category,
      materialSource: product.material_source,
      specifications: Array.isArray(product.specifications)
        ? product.specifications
        : [],
      applications: Array.isArray(product.applications)
        ? product.applications
        : [],
      images: imageRows.map((img) => ({
        id: img.id,
        src: img.src,
        alt: img.alt,
        sortOrder: img.sort_order,
      })),
      materials: materialRows.map((mat) => ({
        id: mat.id,
        materialName: mat.material_name,
        sourceNote: mat.source_note,
      })),
      variants: variantRows.map((variant) => ({
        id: variant.id,
        name: variant.name,
        price: Number(variant.price),
      })),
      certificationStatus: product.certification_status,
      certificationNumber: product.certification_number,
      availability: product.availability,
      isSample: product.is_sample,
      approvedReviewCount: approvedReviewRows.length,
      approvedReviews: approvedReviewRows.map((r) => ({
        id: r.id,
        authorName: r.author_name,
        rating: r.rating,
        comment: r.comment,
        createdAt: r.created_at.toISOString(),
      })),
    };
  } catch (error) {
    console.error("getProductBySlug error:", error);
    return null;
  }
}

export async function getCategories(): Promise<string[]> {
  try {
    const rows = await db
      .selectDistinct({ category: products.category })
      .from(products)
      .orderBy(asc(products.category));

    return rows.map((row) => row.category);
  } catch (error) {
    console.error("getCategories error:", error);
    return [];
  }
}
