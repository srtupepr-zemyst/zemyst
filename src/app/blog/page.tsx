import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Calendar01Icon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/layout/SectionHeading";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { buttonVariants } from "@/components/ui/button";
import { JsonLd } from "@/components/seo/JsonLd";
import { getPublishedBlogPosts } from "@/lib/db/queries";
import { cn } from "@/lib/utils";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Read articles on biodegradable materials, agricultural residues, and transparent material standards.",
  alternates: {
    canonical: "/blog",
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
      name: "Blog",
      item: `${SITE_URL}/blog`,
    },
  ],
};

function formatDate(isoDate: string | null): string {
  if (!isoDate) return "Unpublished";
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

type BlogPageProps = {
  searchParams: Promise<{ page?: string; category?: string; tag?: string }>;
};

async function BlogListSection({
  searchParams,
}: {
  searchParams: BlogPageProps["searchParams"];
}) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page ?? 1) || 1);

  const { items: posts, totalPages } = await getPublishedBlogPosts({
    page,
    pageSize: 6,
    category: params.category,
    tag: params.tag,
  });

  if (posts.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-14 text-center">
        <p className="font-heading text-lg font-semibold text-charcoal">
          No published articles found
        </p>
        <p className="mt-2 text-sm text-muted-foreground">
          Check back soon for new material guides and updates.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="grid gap-8 md:grid-cols-2">
        {posts.map((post) => (
          <article
            key={post.id}
            className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-white transition-shadow hover:shadow-md motion-reduce:transition-none"
          >
            {post.featuredImage ? (
              <Link
                href={`/blog/${post.slug}`}
                className="relative block aspect-[16/10] w-full overflow-hidden bg-ivory"
              >
                <Image
                  src={post.featuredImage}
                  alt={post.featuredImageAlt || post.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
                  <Badge className="bg-white/95 text-charcoal ring-1 ring-border">
                    {post.category}
                  </Badge>
                  {post.isSample ? (
                    <Badge
                      variant="outline"
                      className="border-sage/70 bg-ivory/95 text-forest"
                    >
                      Sample data
                    </Badge>
                  ) : null}
                </div>
              </Link>
            ) : null}

            <div className="flex flex-1 flex-col p-6">
              <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
                {post.publishedAt ? (
                  <span className="inline-flex items-center gap-1.5">
                    <HugeiconsIcon
                      icon={Calendar01Icon}
                      strokeWidth={2}
                      className="size-3.5 text-forest"
                      aria-hidden="true"
                    />
                    <time dateTime={post.publishedAt}>
                      {formatDate(post.publishedAt)}
                    </time>
                  </span>
                ) : null}
                <span className="inline-flex items-center gap-1.5">
                  <HugeiconsIcon
                    icon={Clock01Icon}
                    strokeWidth={2}
                    className="size-3.5 text-forest"
                    aria-hidden="true"
                  />
                  {post.readingTime} min read
                </span>
              </div>

              <h2 className="mt-3 font-heading text-xl font-semibold leading-snug text-charcoal">
                <Link
                  href={`/blog/${post.slug}`}
                  className="hover:text-forest focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {post.title}
                </Link>
              </h2>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {post.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {post.tags.map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="border-border bg-ivory text-muted-foreground"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-border/80 pt-5 text-xs">
                <span className="text-muted-foreground">{post.author}</span>
                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1 font-semibold text-forest hover:underline"
                >
                  Read article
                  <HugeiconsIcon
                    icon={ArrowRight01Icon}
                    strokeWidth={2}
                    className="size-3.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {totalPages > 1 ? (
        <nav
          aria-label="Blog pagination"
          className="flex items-center justify-center gap-3 pt-2"
        >
          {page > 1 ? (
            <Link
              href={`/blog?page=${page - 1}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "bg-white"
              )}
            >
              <HugeiconsIcon
                icon={ArrowLeft01Icon}
                strokeWidth={2}
                className="size-4"
                aria-hidden="true"
              />
              Previous
            </Link>
          ) : null}
          <span className="text-xs text-muted-foreground">
            Page {page} of {totalPages}
          </span>
          {page < totalPages ? (
            <Link
              href={`/blog?page=${page + 1}`}
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "bg-white"
              )}
            >
              Next
              <HugeiconsIcon
                icon={ArrowRight01Icon}
                strokeWidth={2}
                className="size-4"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </nav>
      ) : null}
    </div>
  );
}

function BlogListFallback() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {Array.from({ length: 2 }).map((_, idx) => (
        <div
          key={idx}
          className="overflow-hidden rounded-3xl border border-border bg-white"
        >
          <Skeleton className="aspect-[16/10] w-full rounded-none bg-ivory" />
          <div className="space-y-3 p-6">
            <Skeleton className="h-4 w-40 bg-ivory" />
            <Skeleton className="h-6 w-3/4 bg-ivory" />
            <Skeleton className="h-4 w-full bg-ivory" />
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BlogPage({ searchParams }: BlogPageProps) {
  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <JsonLd data={breadcrumbJsonLd} />
      <Container className="space-y-10">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
              Journal &amp; Guides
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
            heading="Blog"
            description="Educational articles on biodegradable materials and agricultural residues. Live publishing and CMS features arrive in Stage 5."
          />
        </div>

        <Suspense fallback={<BlogListFallback />}>
          <BlogListSection searchParams={searchParams} />
        </Suspense>
      </Container>
    </div>
  );
}
