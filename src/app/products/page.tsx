import { Suspense } from "react";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { ProductGrid } from "@/components/products/ProductGrid";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProducts } from "@/lib/db/queries";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Browse sustainable plant-fiber products and biodegradable packaging concepts from the Zemyst database. Sample entries are labeled as sample data.",
  alternates: {
    canonical: "/products",
  },
};

const breadcrumbJsonLd = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: SITE_URL,
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Products",
      item: `${SITE_URL}/products`,
    },
  ],
};

async function ProductsListSection() {
  const products = await getProducts();
  return <ProductGrid products={products} />;
}

export default function ProductsPage() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <JsonLd data={breadcrumbJsonLd} />
      <Container className="space-y-10">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
              Material Catalogue
            </span>
            <Badge
              variant="outline"
              className="border-sage/70 bg-leaf/40 text-forest"
            >
              Sample data
            </Badge>
          </div>
          <SectionHeading
            headingAs="h1"
            heading="Products"
            description="Search, filter by category, or select any product card to view specifications, certification status, and disposal guidance."
          />
        </div>

        <Suspense fallback={<ProductGrid products={[]} isLoading />}>
          <ProductsListSection />
        </Suspense>
      </Container>
    </div>
  );
}
