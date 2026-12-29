import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSanitize from "rehype-sanitize";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  Calendar01Icon,
  Clock01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { JsonLd } from "@/components/seo/JsonLd";
import { getBlogPostBySlug, getRelatedBlogPosts } from "@/lib/db/queries";
import { SITE_URL } from "@/lib/site";

type BlogArticlePageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: BlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
  };
}

function formatDate(isoDate: string | null): string {
  if (!isoDate) return "";
  return new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

async function BlogArticleContent({ params }: BlogArticlePageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const relatedPosts = await getRelatedBlogPosts(slug, 2);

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
      {
        "@type": "ListItem",
        position: 3,
        name: post.title,
        item: `${SITE_URL}/blog/${post.slug}`,
      },
    ],
  };

  return (
    <>
      <JsonLd data={breadcrumbJsonLd} />
      <Container className="max-w-3xl space-y-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
            <li>
              <Link href="/" className="hover:text-forest">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/blog" className="hover:text-forest">
                Blog
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li className="font-medium text-charcoal">{post.title}</li>
          </ol>
        </nav>

        <div>
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:underline"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
            Back to Blog
          </Link>
        </div>

        <article className="space-y-8 rounded-3xl border border-border bg-white p-6 sm:p-10">
          <header className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-leaf/60 text-forest">{post.category}</Badge>
              {post.isSample ? (
                <Badge variant="outline" className="border-sage text-forest">
                  Sample data
                </Badge>
              ) : null}
            </div>

            <h1 className="font-heading text-2xl font-semibold leading-tight tracking-tight text-charcoal sm:text-4xl">
              {post.title}
            </h1>

            <p className="text-base leading-relaxed text-muted-foreground">
              {post.excerpt}
            </p>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-border/80 py-3 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <HugeiconsIcon
                  icon={UserIcon}
                  strokeWidth={2}
                  className="size-3.5 text-forest"
                  aria-hidden="true"
                />
                {post.author}
              </span>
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

            <div className="flex flex-wrap gap-1.5">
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
          </header>

          {post.featuredImage ? (
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border bg-ivory">
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt || post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 720px"
                className="object-cover"
              />
            </div>
          ) : null}

          <div className="space-y-4 text-sm leading-relaxed text-charcoal sm:text-base [&_blockquote]:rounded-2xl [&_blockquote]:border-l-4 [&_blockquote]:border-forest [&_blockquote]:bg-ivory [&_blockquote]:px-4 [&_blockquote]:py-3 [&_blockquote]:text-sm [&_blockquote]:text-charcoal [&_h2]:mt-8 [&_h2]:mb-3 [&_h2]:font-heading [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-charcoal [&_h3]:mt-6 [&_h3]:mb-2 [&_h3]:font-heading [&_h3]:text-lg [&_h3]:font-semibold [&_li]:my-1.5 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:text-charcoal/90 [&_strong]:font-semibold [&_strong]:text-charcoal [&_table]:w-full [&_table]:border-collapse [&_table]:overflow-hidden [&_table]:rounded-xl [&_table]:border [&_table]:border-border [&_table]:text-xs [&_table]:sm:text-sm [&_td]:border [&_td]:border-border [&_td]:px-3 [&_td]:py-2 [&_th]:border [&_th]:border-border [&_th]:bg-ivory [&_th]:px-3 [&_th]:py-2 [&_th]:text-left [&_th]:font-semibold [&_ul]:list-disc [&_ul]:pl-6">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              rehypePlugins={[rehypeSanitize]}
            >
              {post.content}
            </ReactMarkdown>
          </div>
        </article>

        {relatedPosts.length > 0 ? (
          <section className="space-y-4">
            <h2 className="font-heading text-lg font-semibold text-charcoal">
              Related Articles
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {relatedPosts.map((related) => (
                <Link
                  key={related.id}
                  href={`/blog/${related.slug}`}
                  className="group rounded-2xl border border-border bg-white p-5 transition-shadow hover:shadow-sm"
                >
                  <p className="text-xs font-medium text-forest">
                    {related.category}
                  </p>
                  <h3 className="mt-1.5 font-heading text-base font-semibold text-charcoal group-hover:text-forest">
                    {related.title}
                  </h3>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-forest">
                    Read article
                    <HugeiconsIcon
                      icon={ArrowRight01Icon}
                      strokeWidth={2}
                      className="size-3.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        ) : null}
      </Container>
    </>
  );
}

function BlogArticleFallback() {
  return (
    <Container className="max-w-3xl space-y-6">
      <Skeleton className="h-4 w-48 bg-ivory" />
      <div className="space-y-4 rounded-3xl border border-border bg-white p-8">
        <Skeleton className="h-6 w-28 rounded-full bg-leaf/35" />
        <Skeleton className="h-10 w-3/4 bg-ivory" />
        <Skeleton className="aspect-[16/10] w-full rounded-2xl bg-ivory" />
        <Skeleton className="h-28 w-full bg-ivory" />
      </div>
    </Container>
  );
}

export default function BlogArticlePage({ params }: BlogArticlePageProps) {
  return (
    <div className="py-10 sm:py-14 lg:py-16">
      <Suspense fallback={<BlogArticleFallback />}>
        <BlogArticleContent params={params} />
      </Suspense>
    </div>
  );
}
