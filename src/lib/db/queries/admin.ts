// Do NOT import this file in client components — server-only
import { and, asc, desc, eq, ilike, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import {
  blogPosts,
  contactMessages,
  newsletterSubscribers,
  orderItems,
  orders,
  productImages,
  productMaterials,
  products,
  productVariants,
  quotations,
  reviews,
  type DbBlogPost,
  type DbContactMessage,
  type DbNewsletterSubscriber,
  type DbOrder,
  type DbOrderItem,
  type DbProduct,
  type DbQuotation,
} from "@/lib/db/schema";

const UUID_REGEX =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type AdminDashboardStats = {
  totalProducts: number;
  totalOrders: number;
  pendingOrders: number;
  pendingQuotations: number;
  pendingReviews: number;
  publishedBlogPosts: number;
  newsletterSubscribers: number;
  contactMessages: number;
};

export async function getAdminDashboardStats(): Promise<AdminDashboardStats> {
  try {
    const [
      [prodCount],
      [orderCount],
      [pendingOrderCount],
      [pendingQuoteCount],
      [pendingReviewCount],
      [publishedBlogCount],
      [subscriberCount],
      [contactCount],
    ] = await Promise.all([
      db.select({ count: sql<number>`count(*)::int` }).from(products),
      db.select({ count: sql<number>`count(*)::int` }).from(orders),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(orders)
        .where(eq(orders.status, "pending")),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(quotations)
        .where(eq(quotations.status, "new")),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(reviews)
        .where(eq(reviews.status, "pending")),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(blogPosts)
        .where(eq(blogPosts.status, "published")),
      db
        .select({ count: sql<number>`count(*)::int` })
        .from(newsletterSubscribers),
      db.select({ count: sql<number>`count(*)::int` }).from(contactMessages),
    ]);

    return {
      totalProducts: prodCount?.count ?? 0,
      totalOrders: orderCount?.count ?? 0,
      pendingOrders: pendingOrderCount?.count ?? 0,
      pendingQuotations: pendingQuoteCount?.count ?? 0,
      pendingReviews: pendingReviewCount?.count ?? 0,
      publishedBlogPosts: publishedBlogCount?.count ?? 0,
      newsletterSubscribers: subscriberCount?.count ?? 0,
      contactMessages: contactCount?.count ?? 0,
    };
  } catch (error) {
    console.error("getAdminDashboardStats error:", error);
    return {
      totalProducts: 0,
      totalOrders: 0,
      pendingOrders: 0,
      pendingQuotations: 0,
      pendingReviews: 0,
      publishedBlogPosts: 0,
      newsletterSubscribers: 0,
      contactMessages: 0,
    };
  }
}

export async function getRecentOrders(limit = 5): Promise<DbOrder[]> {
  try {
    return await db
      .select()
      .from(orders)
      .orderBy(desc(orders.created_at))
      .limit(limit);
  } catch (error) {
    console.error("getRecentOrders error:", error);
    return [];
  }
}

export async function getRecentQuotations(limit = 5): Promise<DbQuotation[]> {
  try {
    return await db
      .select()
      .from(quotations)
      .orderBy(desc(quotations.created_at))
      .limit(limit);
  } catch (error) {
    console.error("getRecentQuotations error:", error);
    return [];
  }
}

export type AdminReviewRow = {
  id: string;
  productId: string;
  productName: string;
  productSlug: string;
  authorName: string;
  rating: number;
  comment: string;
  status: "pending" | "approved" | "rejected";
  createdAt: Date;
};

export async function getPendingReviews(limit = 5): Promise<AdminReviewRow[]> {
  try {
    const rows = await db
      .select({
        id: reviews.id,
        productId: reviews.product_id,
        productName: products.name,
        productSlug: products.slug,
        authorName: reviews.author_name,
        rating: reviews.rating,
        comment: reviews.comment,
        status: reviews.status,
        createdAt: reviews.created_at,
      })
      .from(reviews)
      .innerJoin(products, eq(reviews.product_id, products.id))
      .where(eq(reviews.status, "pending"))
      .orderBy(desc(reviews.created_at))
      .limit(limit);

    return rows;
  } catch (error) {
    console.error("getPendingReviews error:", error);
    return [];
  }
}

export async function getAdminProducts(filters?: {
  search?: string;
  category?: string;
  availability?: string;
}): Promise<DbProduct[]> {
  try {
    const conditions = [];

    if (filters?.category && filters.category !== "all") {
      conditions.push(eq(products.category, filters.category));
    }
    if (filters?.availability && filters.availability !== "all") {
      conditions.push(
        eq(
          products.availability,
          filters.availability as DbProduct["availability"]
        )
      );
    }
    const q = filters?.search?.trim();
    if (q) {
      const pattern = `%${q}%`;
      conditions.push(
        or(ilike(products.name, pattern), ilike(products.slug, pattern))!
      );
    }

    return await db
      .select()
      .from(products)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(products.updated_at));
  } catch (error) {
    console.error("getAdminProducts error:", error);
    return [];
  }
}

export async function getAdminProductById(id: string) {
  if (!UUID_REGEX.test(id)) return null;
  try {
    const [product] = await db
      .select()
      .from(products)
      .where(eq(products.id, id))
      .limit(1);

    if (!product) return null;

    const [images, variants, materials] = await Promise.all([
      db
        .select()
        .from(productImages)
        .where(eq(productImages.product_id, product.id))
        .orderBy(asc(productImages.sort_order), asc(productImages.created_at)),
      db
        .select()
        .from(productVariants)
        .where(eq(productVariants.product_id, product.id))
        .orderBy(asc(productVariants.created_at)),
      db
        .select()
        .from(productMaterials)
        .where(eq(productMaterials.product_id, product.id))
        .orderBy(asc(productMaterials.created_at)),
    ]);

    return {
      product,
      images,
      variants,
      materials,
    };
  } catch (error) {
    console.error("getAdminProductById error:", error);
    return null;
  }
}

export async function getAdminOrders(filters?: {
  status?: string;
  paymentStatus?: string;
}): Promise<DbOrder[]> {
  try {
    const conditions = [];

    if (filters?.status && filters.status !== "all") {
      conditions.push(eq(orders.status, filters.status as DbOrder["status"]));
    }
    if (filters?.paymentStatus && filters.paymentStatus !== "all") {
      conditions.push(
        eq(
          orders.payment_status,
          filters.paymentStatus as DbOrder["payment_status"]
        )
      );
    }

    return await db
      .select()
      .from(orders)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(orders.created_at));
  } catch (error) {
    console.error("getAdminOrders error:", error);
    return [];
  }
}

export async function getAdminOrderById(
  id: string
): Promise<{ order: DbOrder; items: DbOrderItem[] } | null> {
  if (!UUID_REGEX.test(id)) return null;
  try {
    const [order] = await db
      .select()
      .from(orders)
      .where(eq(orders.id, id))
      .limit(1);

    if (!order) return null;

    const items = await db
      .select()
      .from(orderItems)
      .where(eq(orderItems.order_id, order.id))
      .orderBy(asc(orderItems.created_at));

    return { order, items };
  } catch (error) {
    console.error("getAdminOrderById error:", error);
    return null;
  }
}

export async function getAdminQuotations(filters?: {
  status?: string;
}): Promise<DbQuotation[]> {
  try {
    const conditions = [];
    if (filters?.status && filters.status !== "all") {
      conditions.push(
        eq(quotations.status, filters.status as DbQuotation["status"])
      );
    }

    return await db
      .select()
      .from(quotations)
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(quotations.created_at));
  } catch (error) {
    console.error("getAdminQuotations error:", error);
    return [];
  }
}

export async function getAdminQuotationById(id: string) {
  if (!UUID_REGEX.test(id)) return null;
  try {
    const [quotation] = await db
      .select()
      .from(quotations)
      .where(eq(quotations.id, id))
      .limit(1);

    if (!quotation) return null;

    let linkedProduct: { id: string; name: string; slug: string } | null = null;
    if (quotation.product_id) {
      const [prod] = await db
        .select({ id: products.id, name: products.name, slug: products.slug })
        .from(products)
        .where(eq(products.id, quotation.product_id))
        .limit(1);
      linkedProduct = prod ?? null;
    }

    return { quotation, linkedProduct };
  } catch (error) {
    console.error("getAdminQuotationById error:", error);
    return null;
  }
}

export async function getAdminReviews(filters?: {
  status?: string;
}): Promise<AdminReviewRow[]> {
  try {
    const conditions = [];
    if (filters?.status && filters.status !== "all") {
      conditions.push(
        eq(
          reviews.status,
          filters.status as "pending" | "approved" | "rejected"
        )
      );
    }

    return await db
      .select({
        id: reviews.id,
        productId: reviews.product_id,
        productName: products.name,
        productSlug: products.slug,
        authorName: reviews.author_name,
        rating: reviews.rating,
        comment: reviews.comment,
        status: reviews.status,
        createdAt: reviews.created_at,
      })
      .from(reviews)
      .innerJoin(products, eq(reviews.product_id, products.id))
      .where(conditions.length > 0 ? and(...conditions) : undefined)
      .orderBy(desc(reviews.created_at));
  } catch (error) {
    console.error("getAdminReviews error:", error);
    return [];
  }
}

export async function getAdminBlogPosts(): Promise<DbBlogPost[]> {
  try {
    return await db
      .select()
      .from(blogPosts)
      .orderBy(desc(blogPosts.created_at));
  } catch (error) {
    console.error("getAdminBlogPosts error:", error);
    return [];
  }
}

export async function getAdminContactMessages(): Promise<DbContactMessage[]> {
  try {
    return await db
      .select()
      .from(contactMessages)
      .orderBy(desc(contactMessages.created_at));
  } catch (error) {
    console.error("getAdminContactMessages error:", error);
    return [];
  }
}

export async function getAdminNewsletterSubscribers(): Promise<
  DbNewsletterSubscriber[]
> {
  try {
    return await db
      .select()
      .from(newsletterSubscribers)
      .orderBy(desc(newsletterSubscribers.created_at));
  } catch (error) {
    console.error("getAdminNewsletterSubscribers error:", error);
    return [];
  }
}
