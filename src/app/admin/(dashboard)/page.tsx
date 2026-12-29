import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  getAdminDashboardStats,
  getPendingReviews,
  getRecentOrders,
  getRecentQuotations,
} from "@/lib/db/queries/admin";
import { formatCurrency } from "@/lib/site";

export const metadata: Metadata = {
  title: "Admin Dashboard",
};

export default async function AdminDashboardPage() {
  const [stats, recentOrders, recentQuotations, pendingReviews] =
    await Promise.all([
      getAdminDashboardStats(),
      getRecentOrders(5),
      getRecentQuotations(5),
      getPendingReviews(5),
    ]);

  const cards = [
    { label: "Total Products", value: stats.totalProducts, href: "/admin/products" },
    {
      label: "Orders (Pending)",
      value: `${stats.totalOrders} (${stats.pendingOrders})`,
      href: "/admin/orders",
    },
    {
      label: "New Quotations",
      value: stats.pendingQuotations,
      href: "/admin/quotations",
    },
    {
      label: "Pending Reviews",
      value: stats.pendingReviews,
      href: "/admin/reviews",
    },
    {
      label: "Published Blog Posts",
      value: stats.publishedBlogPosts,
      href: "/admin/blog",
    },
    {
      label: "Newsletter Subscribers",
      value: stats.newsletterSubscribers,
      href: "/admin/newsletter",
    },
    {
      label: "Contact Messages",
      value: stats.contactMessages,
      href: "/admin/contact",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Live operational snapshot across products, orders, quotations, and
          moderation queues.
        </p>
      </div>

      {/* Summary cards (no charts per Deferred Decisions) */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="rounded-3xl border border-border bg-white p-5 transition-shadow hover:shadow-sm"
          >
            <p className="text-xs font-medium text-muted-foreground">
              {card.label}
            </p>
            <p className="mt-2 font-heading text-2xl font-semibold text-forest">
              {card.value}
            </p>
          </Link>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Recent orders */}
        <section className="rounded-3xl border border-border bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-base font-semibold text-charcoal">
              Recent Orders
            </h2>
            <Link
              href="/admin/orders"
              className="text-xs font-medium text-forest hover:underline"
            >
              View all
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="mt-4 text-xs text-muted-foreground">No orders yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border/70">
              {recentOrders.map((order) => (
                <li key={order.id} className="py-2.5 text-xs">
                  <Link
                    href={`/admin/orders/${order.id}`}
                    className="flex items-center justify-between gap-2 hover:text-forest"
                  >
                    <div>
                      <p className="font-medium text-charcoal">
                        {order.customer_name}
                      </p>
                      <p className="text-muted-foreground">
                        #{order.id.slice(0, 8).toUpperCase()} ·{" "}
                        {formatCurrency(Number(order.total))}
                      </p>
                    </div>
                    <Badge variant="outline" className="border-sage/70 text-forest">
                      {order.status}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Recent quotations */}
        <section className="rounded-3xl border border-border bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-base font-semibold text-charcoal">
              Recent Quotations
            </h2>
            <Link
              href="/admin/quotations"
              className="text-xs font-medium text-forest hover:underline"
            >
              View all
            </Link>
          </div>
          {recentQuotations.length === 0 ? (
            <p className="mt-4 text-xs text-muted-foreground">
              No quote requests yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border/70">
              {recentQuotations.map((quote) => (
                <li key={quote.id} className="py-2.5 text-xs">
                  <Link
                    href={`/admin/quotations/${quote.id}`}
                    className="flex items-center justify-between gap-2 hover:text-forest"
                  >
                    <div>
                      <p className="font-medium text-charcoal">
                        {quote.company_name}
                      </p>
                      <p className="text-muted-foreground">
                        {quote.contact_name}
                      </p>
                    </div>
                    <Badge variant="outline" className="border-sage/70 text-forest">
                      {quote.status}
                    </Badge>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Pending reviews */}
        <section className="rounded-3xl border border-border bg-white p-5">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-heading text-base font-semibold text-charcoal">
              Pending Reviews
            </h2>
            <Link
              href="/admin/reviews"
              className="text-xs font-medium text-forest hover:underline"
            >
              View all
            </Link>
          </div>
          {pendingReviews.length === 0 ? (
            <p className="mt-4 text-xs text-muted-foreground">
              No pending reviews.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-border/70">
              {pendingReviews.map((review) => (
                <li key={review.id} className="py-2.5 text-xs">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-medium text-charcoal">
                        {review.authorName} · {review.rating}/5
                      </p>
                      <p className="text-muted-foreground">
                        {review.productName}
                      </p>
                    </div>
                    <Badge variant="outline" className="border-border text-charcoal">
                      pending
                    </Badge>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
