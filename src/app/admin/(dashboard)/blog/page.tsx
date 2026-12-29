import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { getAdminBlogPosts } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Admin Blog",
};

export default async function AdminBlogPage() {
  const posts = await getAdminBlogPosts();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-heading text-2xl font-semibold text-charcoal">
            Blog
          </h1>
          <Badge variant="outline" className="border-sage/70 bg-ivory text-forest">
            Read-only
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Full blog CRUD coming in Stage 5.
        </p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-ivory/70 text-xs font-semibold text-charcoal">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Slug</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Published</th>
              <th className="px-4 py-3">Sample</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {posts.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No blog posts found.
                </td>
              </tr>
            ) : (
              posts.map((post) => (
                <tr key={post.id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {post.status === "published" ? (
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-forest hover:underline"
                      >
                        {post.title}
                      </Link>
                    ) : (
                      post.title
                    )}
                  </td>
                  <td className="px-4 py-3 font-mono text-xs text-muted-foreground">
                    {post.slug}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-sage/70 text-charcoal">
                      {post.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {post.category}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {post.author}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {post.published_at
                      ? post.published_at.toLocaleDateString("en-US")
                      : "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {post.is_sample ? "Yes" : "No"}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
