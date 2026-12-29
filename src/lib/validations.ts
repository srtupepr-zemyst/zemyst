import { z } from "zod";

export const certificationStatusSchema = z.enum([
  "pending",
  "obtained",
  "not_applicable",
]);

export const availabilitySchema = z.enum([
  "in-stock",
  "out-of-stock",
  "pre-order",
]);

export const reviewStatusSchema = z.enum(["pending", "approved", "rejected"]);

export const blogStatusSchema = z.enum(["draft", "published"]);

export const enquiryTypeSchema = z.enum([
  "general",
  "product",
  "partnership",
  "other",
]);

export const specificationItemSchema = z.object({
  key: z.string().trim().min(1),
  value: z.string().trim().min(1),
});

// Product schemas
export const productInsertSchema = z.object({
  name: z.string().trim().min(1, "Product name is required"),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
  short_description: z.string().trim().default(""),
  description: z.string().trim().default(""),
  price: z.coerce.number().min(0, "Price must be zero or greater"),
  category: z.string().trim().min(1).default("General"),
  material_source: z.string().trim().default(""),
  specifications: z.array(specificationItemSchema).default([]),
  applications: z.array(z.string().trim().min(1)).default([]),
  certification_status: certificationStatusSchema.default("pending"),
  certification_number: z.string().trim().nullable().optional(),
  availability: availabilitySchema.default("in-stock"),
  is_sample: z.boolean().default(false),
});

export const productSelectSchema = productInsertSchema.extend({
  id: z.string().uuid(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

// Review schema
export const reviewInsertSchema = z.object({
  product_id: z.string().uuid("Valid product ID is required"),
  author_name: z.string().trim().min(1, "Name is required").max(120),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().max(2000).optional().default(""),
});

// Blog post schema
export const blogPostInsertSchema = z.object({
  title: z.string().trim().min(1, "Title is required").max(200),
  slug: z
    .string()
    .trim()
    .min(1, "Slug is required")
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
  excerpt: z.string().trim().max(500).default(""),
  content: z.string().trim().default(""),
  featured_image: z.string().trim().default(""),
  featured_image_alt: z.string().trim().default(""),
  author: z.string().trim().min(1).default("Zemyst Team"),
  category: z.string().trim().min(1).default("General"),
  tags: z.array(z.string().trim().min(1)).default([]),
  seo_title: z.string().trim().max(160).default(""),
  seo_description: z.string().trim().max(320).default(""),
  status: blogStatusSchema.default("draft"),
  published_at: z.coerce.date().nullable().optional(),
  reading_time: z.coerce.number().int().min(0).default(0),
  is_sample: z.boolean().default(false),
});

// Contact message schema
export const contactMessageInsertSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  company: z.string().trim().max(160).optional().default(""),
  subject: z.string().trim().max(200).optional().default(""),
  enquiry_type: enquiryTypeSchema.default("general"),
  message: z.string().trim().min(10, "Message must be at least 10 characters").max(5000),
});

// Newsletter subscribe schema
export const newsletterSubscribeSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  consent: z.literal(true, {
    error: "Consent is required to subscribe",
  }),
});

// Quotation schema
export const ANNUAL_USAGE_OPTIONS = [
  "Less than 1 ton",
  "1–10 tons",
  "10–100 tons",
  "Over 100 tons",
] as const;

export const quotationInsertSchema = z.object({
  company_name: z.string().trim().min(1, "Company name is required").max(200),
  contact_name: z.string().trim().min(1, "Contact name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().max(40).optional().default(""),
  product_id: z.string().uuid().nullable().optional(),
  application_scenario: z
    .string()
    .trim()
    .min(1, "Please describe the intended application")
    .max(1000),
  annual_usage: z
    .string()
    .trim()
    .min(1, "Please select estimated annual usage")
    .max(200),
  sample_requested: z.boolean().default(false),
  message: z.string().trim().max(4000).optional().default(""),
});

export const quotationFormSchema = z.object({
  companyName: z.string().trim().min(1, "Company name is required").max(200),
  contactName: z.string().trim().min(1, "Contact name is required").max(120),
  email: z.string().trim().email("Please enter a valid email address"),
  phone: z.string().trim().max(40).optional().default(""),
  productId: z.string().uuid().nullable().optional(),
  applicationScenario: z
    .string()
    .trim()
    .min(1, "Please describe the intended application")
    .max(1000),
  annualUsage: z
    .string()
    .trim()
    .min(1, "Please select estimated annual usage")
    .max(200),
  sampleRequested: z.boolean().default(false),
  message: z.string().trim().max(4000).optional().default(""),
});

// Checkout & order schemas
export const checkoutSchema = z.object({
  customerName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters")
    .max(120),
  customerEmail: z.string().trim().email("Please enter a valid email address"),
  customerPhone: z
    .string()
    .trim()
    .min(7, "Phone number must be at least 7 characters")
    .max(30)
    .regex(
      /^[0-9+\-\s()]+$/,
      "Phone number can only include digits, spaces, +, -, and parentheses"
    ),
  shippingAddress: z
    .string()
    .trim()
    .min(10, "Shipping address must be at least 10 characters")
    .max(1000),
});

export const orderItemInputSchema = z.object({
  productId: z.string().uuid("Invalid product ID"),
  variantName: z.string().trim().max(160).default("Standard"),
  quantity: z.coerce.number().int().min(1).max(1000),
});

export const createOrderSchema = checkoutSchema.extend({
  items: z
    .array(orderItemInputSchema)
    .min(1, "At least one item is required to place an order"),
});

// Stage 4 — Auth & Admin schemas
export const loginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export const productImageInputSchema = z.object({
  src: z.string().trim().min(1, "Image URL or path is required"),
  alt: z.string().trim().default(""),
  sortOrder: z.coerce.number().int().min(0).default(0),
});

export const productVariantInputSchema = z.object({
  name: z.string().trim().min(1, "Variant name is required"),
  price: z.coerce.number().min(0, "Variant price must be zero or greater"),
});

export const productMaterialInputSchema = z.object({
  materialName: z.string().trim().min(1, "Material name is required"),
  sourceNote: z.string().trim().default(""),
});

export const productFormSchema = z
  .object({
    name: z.string().trim().min(1, "Product name is required").max(200),
    slug: z
      .string()
      .trim()
      .min(1, "Slug is required")
      .max(200)
      .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case"),
    shortDescription: z.string().trim().max(500).default(""),
    description: z.string().trim().max(5000).default(""),
    price: z.coerce.number().min(0, "Price must be zero or greater"),
    category: z.string().trim().min(1, "Category is required").max(120),
    materialSource: z.string().trim().max(300).default(""),
    certificationStatus: certificationStatusSchema.default("pending"),
    certificationNumber: z.string().trim().max(120).optional().default(""),
    availability: availabilitySchema.default("in-stock"),
    isSample: z.boolean().default(false),
    specifications: z.array(specificationItemSchema).default([]),
    applications: z.array(z.string().trim().min(1)).default([]),
    images: z.array(productImageInputSchema).default([]),
    variants: z.array(productVariantInputSchema).default([]),
    materials: z.array(productMaterialInputSchema).default([]),
  })
  .superRefine((data, ctx) => {
    const trimmedNumber = data.certificationNumber.trim();
    if (data.certificationStatus === "obtained" && !trimmedNumber) {
      ctx.addIssue({
        code: "custom",
        path: ["certificationNumber"],
        message:
          "Certification number is required when status is Obtained.",
      });
    }
    if (data.certificationStatus !== "obtained" && trimmedNumber) {
      ctx.addIssue({
        code: "custom",
        path: ["certificationNumber"],
        message:
          "Certification number must be empty unless status is Obtained.",
      });
    }
  });

export const orderStatusSchema = z.enum([
  "pending",
  "confirmed",
  "fulfilled",
  "cancelled",
]);

export const paymentStatusSchema = z.enum([
  "pending",
  "paid",
  "failed",
  "refunded",
]);

export const quotationStatusSchema = z.enum([
  "new",
  "contacted",
  "quoted",
  "won",
  "lost",
  "archived",
]);

export const orderStatusUpdateSchema = z.object({
  orderId: z.string().uuid("Invalid order ID"),
  status: orderStatusSchema,
});

export const paymentStatusUpdateSchema = z
  .object({
    orderId: z.string().uuid("Invalid order ID"),
    paymentStatus: paymentStatusSchema,
    note: z.string().trim().max(1000).optional().default(""),
  })
  .superRefine((data, ctx) => {
    if (
      data.paymentStatus !== "pending" &&
      data.note.trim().length < 3
    ) {
      ctx.addIssue({
        code: "custom",
        path: ["note"],
        message:
          "A manual note is required when changing payment status to paid, failed, or refunded.",
      });
    }
  });

export const quotationStatusUpdateSchema = z.object({
  quotationId: z.string().uuid("Invalid quotation ID"),
  status: quotationStatusSchema,
});

export const reviewStatusUpdateSchema = z.object({
  reviewId: z.string().uuid("Invalid review ID"),
  status: z.enum(["approved", "rejected"]),
});

// Stage 4.5 — Consumer auth schemas
export const signupSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters")
      .max(120),
    email: z.string().trim().email("Please enter a valid email address"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .max(128),
    confirmPassword: z.string().min(1, "Please confirm your password"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

export const consumerLoginSchema = z.object({
  email: z.string().trim().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type ProductInsertInput = z.infer<typeof productInsertSchema>;
export type ProductSelectOutput = z.infer<typeof productSelectSchema>;
export type ReviewInsertInput = z.infer<typeof reviewInsertSchema>;
export type BlogPostInsertInput = z.infer<typeof blogPostInsertSchema>;
export type ContactMessageInsertInput = z.infer<typeof contactMessageInsertSchema>;
export type NewsletterSubscribeInput = z.infer<typeof newsletterSubscribeSchema>;
export type QuotationInsertInput = z.infer<typeof quotationInsertSchema>;
export type QuotationFormInput = z.infer<typeof quotationFormSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
export type CreateOrderInput = z.infer<typeof createOrderSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type ProductFormInput = z.infer<typeof productFormSchema>;
export type OrderStatusUpdateInput = z.infer<typeof orderStatusUpdateSchema>;
export type PaymentStatusUpdateInput = z.infer<typeof paymentStatusUpdateSchema>;
export type QuotationStatusUpdateInput = z.infer<typeof quotationStatusUpdateSchema>;
export type ReviewStatusUpdateInput = z.infer<typeof reviewStatusUpdateSchema>;
export type SignupInput = z.infer<typeof signupSchema>;
export type ConsumerLoginInput = z.infer<typeof consumerLoginSchema>;
