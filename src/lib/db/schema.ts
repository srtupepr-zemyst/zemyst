import {
  pgEnum,
  pgTable,
  uuid,
  text,
  boolean,
  integer,
  numeric,
  timestamp,
  jsonb,
  uniqueIndex,
} from "drizzle-orm/pg-core";
import type { InferInsertModel, InferSelectModel } from "drizzle-orm";

/**
 * Enum definitions for domain values.
 * Note: The applied Neon SQL schema stores these columns as `TEXT` (with
 * application-level/Zod enum validation) rather than PostgreSQL ENUM types.
 * Column definitions below use `text(...).$type<...>()` to match the live
 * database schema exactly and prevent drizzle-kit drift.
 */
export const certificationStatusEnum = pgEnum("certification_status", [
  "pending",
  "obtained",
  "not_applicable",
]);

export const availabilityEnum = pgEnum("availability", [
  "in-stock",
  "out-of-stock",
  "pre-order",
]);

export const reviewStatusEnum = pgEnum("review_status", [
  "pending",
  "approved",
  "rejected",
]);

export const blogStatusEnum = pgEnum("blog_status", ["draft", "published"]);

export const newsletterStatusEnum = pgEnum("newsletter_status", [
  "subscribed",
  "unsubscribed",
]);

export const enquiryTypeEnum = pgEnum("enquiry_type", [
  "general",
  "product",
  "partnership",
  "other",
]);

export const contactStatusEnum = pgEnum("contact_status", [
  "new",
  "read",
  "replied",
  "archived",
]);

export const orderStatusEnum = pgEnum("order_status", [
  "pending",
  "confirmed",
  "fulfilled",
  "cancelled",
]);

export const paymentStatusEnum = pgEnum("payment_status", [
  "pending",
  "paid",
  "failed",
  "refunded",
]);

export const quotationStatusEnum = pgEnum("quotation_status", [
  "new",
  "contacted",
  "quoted",
  "won",
  "lost",
  "archived",
]);

export const userRoleEnum = pgEnum("user_role", ["admin", "editor"]);

export type CertificationStatusValue = "pending" | "obtained" | "not_applicable";
export type AvailabilityValue = "in-stock" | "out-of-stock" | "pre-order";
export type ReviewStatusValue = "pending" | "approved" | "rejected";
export type BlogStatusValue = "draft" | "published";
export type NewsletterStatusValue = "subscribed" | "unsubscribed";
export type EnquiryTypeValue = "general" | "product" | "partnership" | "other";
export type ContactStatusValue = "new" | "read" | "replied" | "archived";
export type OrderStatusValue = "pending" | "confirmed" | "fulfilled" | "cancelled";
export type PaymentStatusValue = "pending" | "paid" | "failed" | "refunded";
export type QuotationStatusValue =
  | "new"
  | "contacted"
  | "quoted"
  | "won"
  | "lost"
  | "archived";
export type UserRoleValue = "admin" | "editor";

export type ProductSpecification = { key: string; value: string };

// 1. products
export const products = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  short_description: text("short_description").notNull().default(""),
  description: text("description").notNull().default(""),
  price: numeric("price").notNull().default("0"),
  category: text("category").notNull().default("General"),
  material_source: text("material_source").notNull().default(""),
  specifications: jsonb("specifications")
    .$type<ProductSpecification[]>()
    .notNull()
    .default([]),
  applications: jsonb("applications").$type<string[]>().notNull().default([]),
  certification_status: text("certification_status")
    .$type<CertificationStatusValue>()
    .notNull()
    .default("pending"),
  certification_number: text("certification_number"),
  availability: text("availability")
    .$type<AvailabilityValue>()
    .notNull()
    .default("in-stock"),
  is_sample: boolean("is_sample").notNull().default(false),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 2. product_images
export const productImages = pgTable("product_images", {
  id: uuid("id").primaryKey().defaultRandom(),
  product_id: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  src: text("src").notNull(),
  alt: text("alt").notNull().default(""),
  sort_order: integer("sort_order").notNull().default(0),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 3. product_materials
export const productMaterials = pgTable("product_materials", {
  id: uuid("id").primaryKey().defaultRandom(),
  product_id: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  material_name: text("material_name").notNull(),
  source_note: text("source_note").notNull().default(""),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 4. product_variants
export const productVariants = pgTable("product_variants", {
  id: uuid("id").primaryKey().defaultRandom(),
  product_id: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  price: numeric("price").notNull().default("0"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 5. reviews
export const reviews = pgTable("reviews", {
  id: uuid("id").primaryKey().defaultRandom(),
  product_id: uuid("product_id")
    .notNull()
    .references(() => products.id, { onDelete: "cascade" }),
  author_name: text("author_name").notNull(),
  rating: integer("rating").notNull(),
  comment: text("comment").notNull().default(""),
  status: text("status").$type<ReviewStatusValue>().notNull().default("pending"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 6. blog_categories
export const blogCategories = pgTable("blog_categories", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  slug: text("slug").notNull().unique(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 7. blog_posts
export const blogPosts = pgTable("blog_posts", {
  id: uuid("id").primaryKey().defaultRandom(),
  title: text("title").notNull(),
  slug: text("slug").notNull().unique(),
  excerpt: text("excerpt").notNull().default(""),
  content: text("content").notNull().default(""),
  featured_image: text("featured_image").notNull().default(""),
  featured_image_alt: text("featured_image_alt").notNull().default(""),
  author: text("author").notNull().default("Zemyst Team"),
  category: text("category").notNull().default("General"),
  tags: jsonb("tags").$type<string[]>().notNull().default([]),
  seo_title: text("seo_title").notNull().default(""),
  seo_description: text("seo_description").notNull().default(""),
  status: text("status").$type<BlogStatusValue>().notNull().default("draft"),
  published_at: timestamp("published_at", { withTimezone: true }),
  reading_time: integer("reading_time").notNull().default(0),
  is_sample: boolean("is_sample").notNull().default(false),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 8. newsletter_subscribers
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").notNull().unique(),
  consent: boolean("consent").notNull().default(true),
  status: text("status")
    .$type<NewsletterStatusValue>()
    .notNull()
    .default("subscribed"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  unsubscribed_at: timestamp("unsubscribed_at", { withTimezone: true }),
});

// 9. contact_messages
export const contactMessages = pgTable("contact_messages", {
  id: uuid("id").primaryKey().defaultRandom(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull().default(""),
  subject: text("subject").notNull().default(""),
  enquiry_type: text("enquiry_type")
    .$type<EnquiryTypeValue>()
    .notNull()
    .default("general"),
  message: text("message").notNull(),
  status: text("status").$type<ContactStatusValue>().notNull().default("new"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 10. orders
export const orders = pgTable("orders", {
  id: uuid("id").primaryKey().defaultRandom(),
  customer_id: text("customer_id").references(() => customers.id, {
    onDelete: "set null",
  }),
  customer_name: text("customer_name").notNull(),
  customer_email: text("customer_email").notNull(),
  customer_phone: text("customer_phone").notNull().default(""),
  shipping_address: text("shipping_address").notNull().default(""),
  subtotal: numeric("subtotal").notNull().default("0"),
  total: numeric("total").notNull().default("0"),
  status: text("status").$type<OrderStatusValue>().notNull().default("pending"),
  payment_status: text("payment_status")
    .$type<PaymentStatusValue>()
    .notNull()
    .default("pending"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 11. order_items
export const orderItems = pgTable("order_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  order_id: uuid("order_id")
    .notNull()
    .references(() => orders.id, { onDelete: "cascade" }),
  product_id: uuid("product_id").references(() => products.id, {
    onDelete: "set null",
  }),
  product_name: text("product_name").notNull(),
  variant_name: text("variant_name").notNull().default(""),
  quantity: integer("quantity").notNull(),
  unit_price: numeric("unit_price").notNull().default("0"),
  line_total: numeric("line_total").notNull().default("0"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 12. quotations
export const quotations = pgTable("quotations", {
  id: uuid("id").primaryKey().defaultRandom(),
  company_name: text("company_name").notNull(),
  contact_name: text("contact_name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  product_id: uuid("product_id").references(() => products.id, {
    onDelete: "set null",
  }),
  application_scenario: text("application_scenario").notNull().default(""),
  annual_usage: text("annual_usage").notNull().default(""),
  sample_requested: boolean("sample_requested").notNull().default(false),
  message: text("message").notNull().default(""),
  status: text("status")
    .$type<QuotationStatusValue>()
    .notNull()
    .default("new"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 13. users (better-auth)
export const users = pgTable("users", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull().default(""),
  email_verified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  role: text("role").$type<UserRoleValue>().notNull().default("admin"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 14. sessions (better-auth)
export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  user_id: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  expires_at: timestamp("expires_at", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  ip_address: text("ip_address"),
  user_agent: text("user_agent"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 15. accounts (better-auth)
export const accounts = pgTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    user_id: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    provider_id: text("provider_id").notNull(),
    account_id: text("account_id").notNull(),
    access_token: text("access_token"),
    refresh_token: text("refresh_token"),
    id_token: text("id_token"),
    access_token_expires_at: timestamp("access_token_expires_at", {
      withTimezone: true,
    }),
    refresh_token_expires_at: timestamp("refresh_token_expires_at", {
      withTimezone: true,
    }),
    scope: text("scope"),
    password: text("password"),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("accounts_provider_account_unique").on(
      table.provider_id,
      table.account_id
    ),
  ]
);

// 16. verifications (better-auth)
export const verifications = pgTable("verifications", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expires_at: timestamp("expires_at", { withTimezone: true }).notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 17. customers (Stage 4.5 — separate consumer better-auth instance)
export const customers = pgTable("customers", {
  id: text("id").primaryKey(),
  email: text("email").notNull().unique(),
  name: text("name").notNull().default(""),
  email_verified: boolean("email_verified").notNull().default(false),
  image: text("image"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 18. customer_sessions (Stage 4.5 — consumer better-auth sessions)
export const customerSessions = pgTable("customer_sessions", {
  id: text("id").primaryKey(),
  customer_id: text("customer_id")
    .notNull()
    .references(() => customers.id, { onDelete: "cascade" }),
  expires_at: timestamp("expires_at", { withTimezone: true }).notNull(),
  token: text("token").notNull().unique(),
  ip_address: text("ip_address"),
  user_agent: text("user_agent"),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// 19. customer_accounts (Stage 4.5 — consumer better-auth accounts)
export const customerAccounts = pgTable(
  "customer_accounts",
  {
    id: text("id").primaryKey(),
    customer_id: text("customer_id")
      .notNull()
      .references(() => customers.id, { onDelete: "cascade" }),
    provider_id: text("provider_id").notNull(),
    account_id: text("account_id").notNull(),
    access_token: text("access_token"),
    refresh_token: text("refresh_token"),
    id_token: text("id_token"),
    access_token_expires_at: timestamp("access_token_expires_at", {
      withTimezone: true,
    }),
    refresh_token_expires_at: timestamp("refresh_token_expires_at", {
      withTimezone: true,
    }),
    scope: text("scope"),
    password: text("password"),
    created_at: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updated_at: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    uniqueIndex("customer_accounts_provider_account_unique").on(
      table.provider_id,
      table.account_id
    ),
  ]
);

// 20. customer_verifications (Stage 4.5 — consumer better-auth verifications)
export const customerVerifications = pgTable("customer_verifications", {
  id: text("id").primaryKey(),
  identifier: text("identifier").notNull(),
  value: text("value").notNull(),
  expires_at: timestamp("expires_at", { withTimezone: true }).notNull(),
  created_at: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  updated_at: timestamp("updated_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
});

// Exported inferred select/insert types for all 16 tables
export type DbProduct = InferSelectModel<typeof products>;
export type NewDbProduct = InferInsertModel<typeof products>;

export type DbProductImage = InferSelectModel<typeof productImages>;
export type NewDbProductImage = InferInsertModel<typeof productImages>;

export type DbProductMaterial = InferSelectModel<typeof productMaterials>;
export type NewDbProductMaterial = InferInsertModel<typeof productMaterials>;

export type DbProductVariant = InferSelectModel<typeof productVariants>;
export type NewDbProductVariant = InferInsertModel<typeof productVariants>;

export type DbReview = InferSelectModel<typeof reviews>;
export type NewDbReview = InferInsertModel<typeof reviews>;

export type DbBlogCategory = InferSelectModel<typeof blogCategories>;
export type NewDbBlogCategory = InferInsertModel<typeof blogCategories>;

export type DbBlogPost = InferSelectModel<typeof blogPosts>;
export type NewDbBlogPost = InferInsertModel<typeof blogPosts>;

export type DbNewsletterSubscriber = InferSelectModel<typeof newsletterSubscribers>;
export type NewDbNewsletterSubscriber = InferInsertModel<typeof newsletterSubscribers>;

export type DbContactMessage = InferSelectModel<typeof contactMessages>;
export type NewDbContactMessage = InferInsertModel<typeof contactMessages>;

export type DbOrder = InferSelectModel<typeof orders>;
export type NewDbOrder = InferInsertModel<typeof orders>;

export type DbOrderItem = InferSelectModel<typeof orderItems>;
export type NewDbOrderItem = InferInsertModel<typeof orderItems>;

export type DbQuotation = InferSelectModel<typeof quotations>;
export type NewDbQuotation = InferInsertModel<typeof quotations>;

export type DbUser = InferSelectModel<typeof users>;
export type NewDbUser = InferInsertModel<typeof users>;

export type DbSession = InferSelectModel<typeof sessions>;
export type NewDbSession = InferInsertModel<typeof sessions>;

export type DbAccount = InferSelectModel<typeof accounts>;
export type NewDbAccount = InferInsertModel<typeof accounts>;

export type DbVerification = InferSelectModel<typeof verifications>;
export type NewDbVerification = InferInsertModel<typeof verifications>;

export type DbCustomer = InferSelectModel<typeof customers>;
export type NewDbCustomer = InferInsertModel<typeof customers>;

export type DbCustomerSession = InferSelectModel<typeof customerSessions>;
export type NewDbCustomerSession = InferInsertModel<typeof customerSessions>;

export type DbCustomerAccount = InferSelectModel<typeof customerAccounts>;
export type NewDbCustomerAccount = InferInsertModel<typeof customerAccounts>;

export type DbCustomerVerification = InferSelectModel<
  typeof customerVerifications
>;
export type NewDbCustomerVerification = InferInsertModel<
  typeof customerVerifications
>;
