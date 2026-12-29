export type CertificationState = "pending" | "obtained" | "not_applicable";
export type AvailabilityState = "in-stock" | "out-of-stock" | "pre-order";

export type ProductImageView = {
  id?: string;
  src: string;
  alt: string;
  sortOrder?: number;
};

export type ProductMaterialView = {
  id?: string;
  materialName: string;
  sourceNote: string;
};

export type ProductVariantView = {
  id?: string;
  name: string;
  price: number;
};

export type ApprovedReviewView = {
  id: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type ProductView = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  category: string;
  materialSource: string;
  specifications: { key: string; value: string }[];
  applications: string[];
  images: ProductImageView[];
  materials: ProductMaterialView[];
  variants: ProductVariantView[];
  certificationStatus: CertificationState;
  certificationNumber?: string | null;
  availability: AvailabilityState;
  isSample: boolean;
  approvedReviewCount: number;
  approvedReviews?: ApprovedReviewView[];
};

export type BlogPostView = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  featuredImageAlt: string;
  author: string;
  category: string;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  status: "draft" | "published";
  publishedAt: string | null;
  readingTime: number;
  isSample: boolean;
};

export type PaginatedBlogPosts = {
  items: BlogPostView[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
};

export type OrderItemView = {
  id: string;
  productId: string | null;
  productName: string;
  variantName: string;
  quantity: number;
  unitPrice: number;
  lineTotal: number;
};

export type OrderView = {
  id: string;
  shortReference: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  shippingAddress: string;
  subtotal: number;
  total: number;
  status: "pending" | "confirmed" | "fulfilled" | "cancelled";
  paymentStatus: "pending" | "paid" | "failed" | "refunded";
  createdAt: string;
  items: OrderItemView[];
  itemCount: number;
};
