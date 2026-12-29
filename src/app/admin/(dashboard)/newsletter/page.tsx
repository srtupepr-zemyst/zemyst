import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { getAdminNewsletterSubscribers } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Admin Newsletter",
};

export default async function AdminNewsletterPage() {
  const subscribers = await getAdminNewsletterSubscribers();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-heading text-2xl font-semibold text-charcoal">
            Newsletter Subscribers
          </h1>
          <Badge variant="outline" className="border-sage/70 bg-ivory text-forest">
            Read-only
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Newsletter management coming in Stage 5.
        </p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-ivory/70 text-xs font-semibold text-charcoal">
            <tr>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Subscribed</th>
              <th className="px-4 py-3">Unsubscribed</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {subscribers.length === 0 ? (
              <tr>
                <td
                  colSpan={4}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No newsletter subscribers yet.
                </td>
              </tr>
            ) : (
              subscribers.map((sub) => (
                <tr key={sub.id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {sub.email}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-sage/70 text-forest">
                      {sub.status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {sub.created_at.toLocaleDateString("en-US")}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {sub.unsubscribed_at
                      ? sub.unsubscribed_at.toLocaleDateString("en-US")
                      : "—"}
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
