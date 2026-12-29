import type { Metadata } from "next";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Edit02Icon, PlusSignIcon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { buttonVariants } from "@/components/ui/button";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { getAdminProducts } from "@/lib/db/queries/admin";
import { getCategories } from "@/lib/db/queries";
import { formatCurrency } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Admin Products",
};

export default async function AdminProductsPage({
  searchParams,
}: {
  searchParams: Promise<{
    search?: string;
    category?: string;
    availability?: string;
  }>;
}) {
  const params = await searchParams;
  const [products, categories] = await Promise.all([
    getAdminProducts({
      search: params.search,
      category: params.category,
      availability: params.availability,
    }),
    getCategories(),
  ]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-heading text-2xl font-semibold text-charcoal">
            Products
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage catalogue items, specifications, variants, and certification
            status.
          </p>
        </div>

        <Link
          href="/admin/products/new"
          className={cn(buttonVariants({ variant: "default" }))}
        >
          <HugeiconsIcon
            icon={PlusSignIcon}
            strokeWidth={2}
            className="size-4"
            aria-hidden="true"
          />
          New Product
        </Link>
      </div>

      {/* Filters */}
      <form
        method="GET"
        className="grid gap-3 rounded-3xl border border-border bg-white p-4 sm:grid-cols-4"
      >
        <Input
          name="search"
          defaultValue={params.search ?? ""}
          placeholder="Search name or slug..."
          className="bg-ivory/60 sm:col-span-2"
        />
        <select
          name="category"
          defaultValue={params.category ?? "all"}
          className="h-9 rounded-4xl border border-input bg-ivory/60 px-3 text-sm text-charcoal outline-none focus-visible:border-ring"
        >
          <option value="all">All categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>
        <div className="flex gap-2">
          <select
            name="availability"
            defaultValue={params.availability ?? "all"}
            className="h-9 flex-1 rounded-4xl border border-input bg-ivory/60 px-3 text-sm text-charcoal outline-none focus-visible:border-ring"
          >
            <option value="all">All statuses</option>
            <option value="in-stock">In Stock</option>
            <option value="out-of-stock">Out of Stock</option>
            <option value="pre-order">Pre-order</option>
          </select>
          <button
            type="submit"
            className={cn(buttonVariants({ variant: "outline", size: "default" }))}
          >
            Filter
          </button>
        </div>
      </form>

      <div className="overflow-x-auto rounded-3xl border border-border bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border bg-ivory/70 text-xs font-semibold text-charcoal">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Certification</th>
              <th className="px-4 py-3">Availability</th>
              <th className="px-4 py-3">Updated</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/70">
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="px-4 py-10 text-center text-sm text-muted-foreground"
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id} className="hover:bg-ivory/40">
                  <td className="px-4 py-3">
                    <div className="font-medium text-charcoal">
                      {product.name}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <span className="font-mono">{product.slug}</span>
                      {product.is_sample ? (
                        <Badge
                          variant="outline"
                          className="border-sage/70 text-forest"
                        >
                          sample
                        </Badge>
                      ) : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {product.category}
                  </td>
                  <td className="px-4 py-3 font-medium text-forest">
                    {formatCurrency(Number(product.price))}
                  </td>
                  <td className="px-4 py-3">
                    <Badge variant="outline" className="border-sage/60 text-charcoal">
                      {product.certification_status}
                    </Badge>
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {product.availability}
                  </td>
                  <td className="px-4 py-3 text-xs text-muted-foreground">
                    {product.updated_at.toLocaleDateString("en-US")}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/admin/products/${product.id}`}
                        className={cn(
                          buttonVariants({ variant: "ghost", size: "sm" })
                        )}
                      >
                        <HugeiconsIcon
                          icon={Edit02Icon}
                          strokeWidth={2}
                          className="size-3.5"
                          aria-hidden="true"
                        />
                        Edit
                      </Link>
                      <DeleteProductButton
                        productId={product.id}
                        productName={product.name}
                      />
                    </div>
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
