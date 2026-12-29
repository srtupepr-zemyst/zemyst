import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { ReviewModerationButtons } from "@/components/admin/ReviewModerationButtons";
import { getAdminReviews } from "@/lib/db/queries/admin";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Reviews",
};

export default async function AdminReviewsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const reviews = await getAdminReviews({ status: params.status });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-charcoal">
          Review Moderation
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Approve or reject customer reviews. Only approved reviews appear on
          public product pages. Review deletion is deferred beyond Stage 4.
        </p>
      </div>

      <form
        method="GET"
        className="flex flex-wrap items-center gap-3 rounded-3xl border border-border bg-white p-4"
      >
        <select
          name="status"
          defaultValue={params.status ?? "all"}
          className="h-9 rounded-4xl border border-input bg-ivory/60 px-3 text-sm text-charcoal outline-none focus-visible:border-ring"
        >
          <option value="all">All statuses</option>
          <option value="pending">pending</option>
          <option value="approved">approved</option>
          <option value="rejected">rejected</option>
        </select>
        <button
          type="submit"
          className={cn(buttonVariants({ variant: "outline", size: "default" }))}
        >
          Filter
        </button>
      </form>

      <div className="overflow-x-auto rounded-3xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-ivory/70 text-xs font-semibold text-charcoal">
            <tr>
              <th className="px-4 py-3">Product</th>
              <th className="px-4 py-3">Author</th>
              <th className="px-4 py-3">Rating</th>
              <th className="px-4 py-3">Comment</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {reviews.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No reviews found.
                </td>
              </tr>
            ) : (
              reviews.map((review) => (
                <tr key={review.id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3">
                    <Link
                      href={`/products/${review.productSlug}`}
                      className="font-medium text-forest hover:underline"
                    >
                      {review.productName}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-charcoal">
                    {review.authorName}
                  </td>
                  <td className="px-4 py-3 font-medium text-forest">
                    {review.rating}/5
                  </td>
                  <td className="max-w-xs truncate px-4 py-3 text-xs text-muted-foreground">
                    {review.comment || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-sage/70 text-charcoal">
                      {review.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {review.createdAt.toLocaleDateString("en-US")}
                  </td>
                  <td className="px-4 py-3">
                    <ReviewModerationButtons
                      reviewId={review.id}
                      currentStatus={review.status}
                    />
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
