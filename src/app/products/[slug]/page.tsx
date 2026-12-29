import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { MaterialSourceTag } from "@/components/trust/MaterialSourceTag";
import { CertificationStatus } from "@/components/trust/CertificationStatus";
import { DisposalGuidance } from "@/components/trust/DisposalGuidance";
import { ClaimsBoundary } from "@/components/trust/ClaimsBoundary";
import { ProductPageActions } from "@/components/products/ProductPageActions";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProductBySlug } from "@/lib/db/queries";
import { formatCurrency, SITE_URL } from "@/lib/site";

type ProductPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: product.name,
    description: product.shortDescription,
    alternates: {
      canonical: `/products/${product.slug}`,
    },
  };
}

async function ProductDetailContent({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const primaryImage = product.images[0] ?? {
    src: "/images/product-1.jpg",
    alt: product.name,
  };

  const approvedReviews = product.approvedReviews ?? [];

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
      {
        "@type": "ListItem",
        position: 3,
        name: product.name,
        item: `${SITE_URL}/products/${product.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <Container className="space-y-10">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-forest">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/products" className="hover:text-forest">
                Products
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-charcoal">{product.name}</li>
          </ol>
        </nav>

        <div>
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:underline"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
            Back to Products
          </Link>
        </div>

        <article className="grid gap-10 rounded-3xl border border-border bg-white p-6 sm:p-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-ivory">
              <Image
                src={primaryImage.src}
                alt={primaryImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
            </div>
            {product.images.length > 1 ? (
              <div className="grid grid-cols-3 gap-3">
                {product.images.map((image, idx) => (
                  <div
                    key={image.id ?? `${image.src}-${idx}`}
                    className="relative aspect-[4/3] overflow-hidden rounded-xl border border-border bg-ivory"
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            ) : null}
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="bg-leaf/60 text-forest">
                  {product.category}
                </Badge>
                {product.isSample ? (
                  <Badge variant="outline" className="border-sage text-forest">
                    Sample data
                  </Badge>
                ) : null}
              </div>

              <h1 className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
                {product.name}
              </h1>

              {/* Material-first hierarchy: above price */}
              <div className="rounded-2xl border border-sage/50 bg-leaf/30 p-4">
                <p className="text-[11px] font-semibold tracking-[0.1em] text-forest uppercase">
                  Raw Material Source
                </p>
                <div className="mt-1.5">
                  <MaterialSourceTag source={product.materialSource} />
                </div>
              </div>

              <div className="flex items-baseline gap-3 pt-1">
                <span className="text-3xl font-semibold text-forest">
                  {formatCurrency(product.price)}
                </span>
                {product.isSample ? (
                  <span className="text-xs text-muted-foreground">
                    Sample placeholder pricing
                  </span>
                ) : null}
              </div>

              <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {product.description}
              </p>
            </div>

            <ProductPageActions product={product} />

            <div className="grid gap-6 border-t border-border pt-6 sm:grid-cols-2">
              <div>
                <h2 className="font-heading text-sm font-semibold text-charcoal">
                  Specifications
                </h2>
                <dl className="mt-3 divide-y divide-border/70 rounded-2xl border border-border bg-ivory/60 px-4">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.key}
                      className="flex items-start justify-between gap-4 py-2.5 text-xs"
                    >
                      <dt className="font-medium text-muted-foreground">
                        {spec.key}
                      </dt>
                      <dd className="text-right font-medium text-charcoal">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div>
                <h2 className="font-heading text-sm font-semibold text-charcoal">
                  Applications
                </h2>
                <ul className="mt-3 space-y-2 rounded-2xl border border-border bg-ivory/60 p-4 text-xs text-charcoal">
                  {product.applications.map((app) => (
                    <li key={app} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 size-1.5 shrink-0 rounded-full bg-forest"
                        aria-hidden="true"
                      />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-3 border-t border-border pt-6">
              <CertificationStatus
                status={product.certificationStatus}
                number={product.certificationNumber ?? undefined}
              />
              <DisposalGuidance />
              <ClaimsBoundary />
            </div>

            <div className="border-t border-border pt-6">
              <h2 className="font-heading text-sm font-semibold text-charcoal">
                Reviews
              </h2>
              {approvedReviews.length > 0 ? (
                <ul className="mt-3 space-y-3">
                  {approvedReviews.map((review) => (
                    <li
                      key={review.id}
                      className="rounded-2xl border border-border bg-ivory/50 p-4"
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-charcoal">
                          {review.authorName}
                        </span>
                        <span className="text-xs font-medium text-forest">
                          {review.rating}/5
                        </span>
                      </div>
                      {review.comment ? (
                        <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                          {review.comment}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-2 rounded-2xl border border-dashed border-border bg-ivory/50 px-4 py-6 text-center text-sm text-muted-foreground">
                  No reviews yet
                </div>
              )}
            </div>
          </div>
        </article>
      </Container>
    </>
  );
}

function ProductDetailFallback() {
  return (
    <Container className="space-y-6">
      <Skeleton className="h-4 w-48 bg-ivory" />
      <div className="grid gap-10 rounded-3xl border border-border bg-white p-8 lg:grid-cols-12">
        <Skeleton className="aspect-[4/3] w-full rounded-2xl bg-ivory lg:col-span-5" />
        <div className="space-y-4 lg:col-span-7">
          <Skeleton className="h-6 w-32 rounded-full bg-leaf/35" />
          <Skeleton className="h-9 w-3/4 bg-ivory" />
          <Skeleton className="h-16 w-full rounded-2xl bg-leaf/25" />
          <Skeleton className="h-24 w-full bg-ivory" />
        </div>
      </div>
    </Container>
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <div className="py-10 sm:py-14 lg:py-16">
      <Suspense fallback={<ProductDetailFallback />}>
        <ProductDetailContent params={params} />
      </Suspense>
    </div>
  );
}
