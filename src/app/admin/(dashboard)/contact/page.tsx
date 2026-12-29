import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { getAdminContactMessages } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Admin Contact Messages",
};

export default async function AdminContactPage() {
  const messages = await getAdminContactMessages();

  return (
    <div className="space-y-6">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <h1 className="font-heading text-2xl font-semibold text-charcoal">
            Contact Messages
          </h1>
          <Badge variant="outline" className="border-sage/70 bg-ivory text-forest">
            Read-only
          </Badge>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          Contact management coming in Stage 5.
        </p>
      </div>

      <div className="overflow-x-auto rounded-3xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-ivory/70 text-xs font-semibold text-charcoal">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">Company</th>
              <th className="px-4 py-3">Subject</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {messages.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No contact messages yet.
                </td>
              </tr>
            ) : (
              messages.map((msg) => (
                <tr key={msg.id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3 font-medium text-charcoal">
                    {msg.name}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {msg.email}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {msg.company || "—"}
                  </td>
                  <td className="px-4 py-3 text-xs text-charcoal">
                    {msg.subject || "—"}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-border text-charcoal">
                      {msg.enquiry_type}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {msg.status}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {msg.created_at.toLocaleDateString("en-US")}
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
