// Do NOT import this file in client components — server-only
import { and, asc, desc, eq, ilike, ne, or, sql } from "drizzle-orm";
import { db } from "@/lib/db";
import { blogCategories, blogPosts, type DbBlogCategory, type DbBlogPost } from "@/lib/db/schema";
import type { BlogPostView, PaginatedBlogPosts } from "@/lib/types";

export type BlogPostFilters = {
  search?: string;
  category?: string;
  tag?: string;
  page?: number;
  pageSize?: number;
};

function mapBlogPost(row: DbBlogPost): BlogPostView {
  return {
    id: row.id,
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    content: row.content,
    featuredImage: row.featured_image,
    featuredImageAlt: row.featured_image_alt,
    author: row.author,
    category: row.category,
    tags: Array.isArray(row.tags) ? row.tags : [],
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    status: row.status,
    publishedAt: row.published_at ? row.published_at.toISOString() : null,
    readingTime: row.reading_time,
    isSample: row.is_sample,
  };
}

export async function getPublishedBlogPosts(
  filters?: BlogPostFilters
): Promise<PaginatedBlogPosts> {
  const page = Math.max(1, filters?.page ?? 1);
  const pageSize = Math.min(50, Math.max(1, filters?.pageSize ?? 6));

  try {
    const conditions = [eq(blogPosts.status, "published")];

    if (filters?.category && filters.category !== "all") {
      conditions.push(eq(blogPosts.category, filters.category));
    }

    const trimmedTag = filters?.tag?.trim();
    if (trimmedTag) {
      conditions.push(sql`${blogPosts.tags} @> ${JSON.stringify([trimmedTag])}::jsonb`);
    }

    const trimmedSearch = filters?.search?.trim();
    if (trimmedSearch) {
      const pattern = `%${trimmedSearch}%`;
      conditions.push(
        or(
          ilike(blogPosts.title, pattern),
          ilike(blogPosts.excerpt, pattern),
          ilike(blogPosts.content, pattern)
        )!
      );
    }

    const whereClause = and(...conditions);

    const [[countRow], rows] = await Promise.all([
      db
        .select({ total: sql<number>`count(*)::int` })
        .from(blogPosts)
        .where(whereClause),
      db
        .select()
        .from(blogPosts)
        .where(whereClause)
        .orderBy(desc(blogPosts.published_at), desc(blogPosts.created_at))
        .limit(pageSize)
        .offset((page - 1) * pageSize),
    ]);

    const total = countRow?.total ?? 0;

    return {
      items: rows.map(mapBlogPost),
      total,
      page,
      pageSize,
      totalPages: Math.max(1, Math.ceil(total / pageSize)),
    };
  } catch (error) {
    console.error("getPublishedBlogPosts error:", error);
    return {
      items: [],
      total: 0,
      page,
      pageSize,
      totalPages: 1,
    };
  }
}

export async function getBlogPostBySlug(
  slug: string
): Promise<BlogPostView | null> {
  try {
    const [row] = await db
      .select()
      .from(blogPosts)
      .where(and(eq(blogPosts.slug, slug), eq(blogPosts.status, "published")))
      .limit(1);

    if (!row) {
      return null;
    }

    return mapBlogPost(row);
  } catch (error) {
    console.error("getBlogPostBySlug error:", error);
    return null;
  }
}

export async function getRelatedBlogPosts(
  slug: string,
  limit = 3
): Promise<BlogPostView[]> {
  try {
    const current = await getBlogPostBySlug(slug);
    if (!current) {
      return [];
    }

    const candidates = await db
      .select()
      .from(blogPosts)
      .where(and(eq(blogPosts.status, "published"), ne(blogPosts.slug, slug)))
      .orderBy(desc(blogPosts.published_at), desc(blogPosts.created_at));

    const currentTagSet = new Set(current.tags.map((t) => t.toLowerCase()));

    const scored = candidates
      .map((row) => {
        const tags = Array.isArray(row.tags) ? row.tags : [];
        const sharedCategory = row.category === current.category ? 2 : 0;
        const sharedTags = tags.filter((t) =>
          currentTagSet.has(t.toLowerCase())
        ).length;
        return { row, score: sharedCategory + sharedTags };
      })
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit);

    return scored.map((entry) => mapBlogPost(entry.row));
  } catch (error) {
    console.error("getRelatedBlogPosts error:", error);
    return [];
  }
}

export async function getBlogCategories(): Promise<DbBlogCategory[]> {
  try {
    return await db
      .select()
      .from(blogCategories)
      .orderBy(asc(blogCategories.name));
  } catch (error) {
    console.error("getBlogCategories error:", error);
    return [];
  }
}
