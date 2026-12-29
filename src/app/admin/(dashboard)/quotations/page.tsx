import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { getAdminQuotations } from "@/lib/db/queries/admin";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Quotations",
};

export default async function AdminQuotationsPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const params = await searchParams;
  const quotations = await getAdminQuotations({ status: params.status });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-charcoal">
          Quotations (B2B)
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Review incoming quote requests and track follow-up status.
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
          <option value="new">new</option>
          <option value="contacted">contacted</option>
          <option value="quoted">quoted</option>
          <option value="won">won</option>
          <option value="lost">lost</option>
          <option value="archived">archived</option>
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
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Contact</th>
              <th className="px-4 py-3">Application</th>
              <th className="px-4 py-3">Annual Usage</th>
              <th className="px-4 py-3">Sample</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {quotations.length === 0 ? (
              <tr>
                <td
                  colSpan={8}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No quote requests found.
                </td>
              </tr>
            ) : (
              quotations.map((quote) => (
                <tr key={quote.id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {quote.company_name}
                  </td>
                  <td className="px-4 py-3 text-xs">
                    <div className="text-charcoal">{quote.contact_name}</div>
                    <div className="text-muted-foreground">{quote.email}</div>
                  </td>
                  <td className="max-w-xs truncate px-4 py-3 text-xs text-muted-foreground">
                    {quote.application_scenario}
                  </td>
                  <td className="px-4 py-3 text-xs text-charcoal">
                    {quote.annual_usage}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {quote.sample_requested ? "Yes" : "No"}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-sage/70 text-forest">
                      {quote.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {quote.created_at.toLocaleDateString("en-US")}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <Link
                      href={`/admin/quotations/${quote.id}`}
                      className={cn(
                        buttonVariants({ variant: "ghost", size: "sm" })
                      )}
                    >
                      View
                    </Link>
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
