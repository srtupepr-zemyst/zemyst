import fs from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "./schema";
import { sampleBlogPosts, sampleProducts } from "../sample-data";

function loadEnvLocal() {
  if (process.env.DATABASE_URL) return;
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

function toSlug(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

async function seed() {
  loadEnvLocal();

  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set. Check .env.local.");
  }

  const sql = neon(databaseUrl);
  const db = drizzle(sql, { schema });

  let seededProducts = 0;
  let seededImages = 0;
  let seededMaterials = 0;
  let seededVariants = 0;
  let seededBlogPosts = 0;

  for (const item of sampleProducts) {
    const [insertedProduct] = await db
      .insert(schema.products)
      .values({
        name: item.name,
        slug: item.slug,
        short_description: item.shortDescription,
        description: item.description,
        price: item.price.toFixed(2),
        category: item.category,
        material_source: item.materialSource,
        specifications: item.specifications,
        applications: item.applications,
        certification_status: "pending",
        certification_number: null,
        availability: item.availability,
        is_sample: true,
      })
      .onConflictDoNothing({ target: schema.products.slug })
      .returning({ id: schema.products.id });

    if (!insertedProduct) {
      continue;
    }

    seededProducts += 1;

    if (item.images.length > 0) {
      await db.insert(schema.productImages).values(
        item.images.map((image, idx) => ({
          product_id: insertedProduct.id,
          src: image.src,
          alt: image.alt,
          sort_order: idx,
        }))
      );
      seededImages += item.images.length;
    }

    await db.insert(schema.productMaterials).values({
      product_id: insertedProduct.id,
      material_name: item.materialSource,
      source_note: "Sample feedstock placeholder — pending verification",
    });
    seededMaterials += 1;

    if (item.variants.length > 0) {
      await db.insert(schema.productVariants).values(
        item.variants.map((variant) => ({
          product_id: insertedProduct.id,
          name: variant.name,
          price: variant.price.toFixed(2),
        }))
      );
      seededVariants += item.variants.length;
    }
  }

  // Derive unique blog categories from sample blog posts
  const uniqueCategories = Array.from(
    new Set(sampleBlogPosts.map((post) => post.category))
  );

  for (const categoryName of uniqueCategories) {
    await db
      .insert(schema.blogCategories)
      .values({
        name: categoryName,
        slug: toSlug(categoryName),
      })
      .onConflictDoNothing({ target: schema.blogCategories.slug });
  }

  for (const post of sampleBlogPosts) {
    const [insertedPost] = await db
      .insert(schema.blogPosts)
      .values({
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        content: post.content,
        featured_image: post.featuredImage ?? "",
        featured_image_alt: post.featuredImageAlt ?? "",
        author: post.author,
        category: post.category,
        tags: post.tags,
        seo_title: post.title,
        seo_description: post.excerpt,
        status: post.status,
        published_at:
          post.status === "published" ? new Date(post.date) : null,
        reading_time: post.readingTime,
        is_sample: true,
      })
      .onConflictDoNothing({ target: schema.blogPosts.slug })
      .returning({ id: schema.blogPosts.id });

    if (insertedPost) {
      seededBlogPosts += 1;
    }
  }

  console.log(
    `Seeded ${seededProducts} products, ${seededImages} images, ${seededMaterials} materials, ${seededVariants} variants, ${seededBlogPosts} blog posts`
  );
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
