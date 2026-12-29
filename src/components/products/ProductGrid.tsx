"use client";

import { useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Search01Icon, AlertCircleIcon } from "@hugeicons/core-free-icons";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailModal } from "@/components/products/ProductDetailModal";
import type { ProductView } from "@/lib/types";

type ProductGridProps = {
  products: ProductView[];
  isLoading?: boolean;
  error?: string | null;
};

type SortOption = "default" | "price-asc" | "price-desc";

function ProductCardSkeleton() {
  return (
    <div className="overflow-hidden rounded-3xl border border-border bg-white">
      <Skeleton className="aspect-[4/3] w-full rounded-none bg-ivory" />
      <div className="space-y-3 p-5">
        <Skeleton className="h-5 w-44 rounded-full bg-leaf/35" />
        <Skeleton className="h-5 w-3/4 bg-ivory" />
        <Skeleton className="h-4 w-full bg-ivory" />
        <Skeleton className="h-4 w-2/3 bg-ivory" />
        <div className="border-t border-border/70 pt-4">
          <Skeleton className="h-6 w-20 bg-ivory" />
          <Skeleton className="mt-3 h-9 w-full rounded-full bg-leaf/30" />
        </div>
      </div>
    </div>
  );
}

export function ProductGrid({
  products,
  isLoading = false,
  error = null,
}: ProductGridProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("default");
  const [activeProduct, setActiveProduct] = useState<ProductView | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const categories = useMemo(
    () => Array.from(new Set(products.map((product) => product.category))).sort(),
    [products]
  );

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matches = products.filter((product) => {
      const matchesCategory =
        selectedCategory === "all" || product.category === selectedCategory;
      const matchesQuery =
        query.length === 0 ||
        product.name.toLowerCase().includes(query) ||
        product.shortDescription.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.materialSource.toLowerCase().includes(query);

      return matchesCategory && matchesQuery;
    });

    if (sortBy === "price-asc") {
      return [...matches].sort((a, b) => a.price - b.price);
    }

    if (sortBy === "price-desc") {
      return [...matches].sort((a, b) => b.price - a.price);
    }

    return matches;
  }, [products, searchQuery, selectedCategory, sortBy]);

  const handleSelectProduct = (
    product: ProductView,
    triggerElement: HTMLElement | null
  ) => {
    triggerRef.current = triggerElement;
    setActiveProduct(product);
    setModalOpen(true);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("all");
    setSortBy("default");
  };

  if (error) {
    return (
      <div
        role="alert"
        className="flex flex-col items-center justify-center rounded-3xl border border-destructive/30 bg-white px-6 py-12 text-center"
      >
        <HugeiconsIcon
          icon={AlertCircleIcon}
          strokeWidth={2}
          className="size-8 text-destructive"
          aria-hidden="true"
        />
        <h2 className="mt-3 font-heading text-lg font-semibold text-charcoal">
          Unable to load products
        </h2>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Filters */}
      <div className="grid gap-3 rounded-3xl border border-border bg-white p-4 sm:grid-cols-2 lg:grid-cols-12">
        <div className="relative sm:col-span-2 lg:col-span-6">
          <label htmlFor="product-search" className="sr-only">
            Search products
          </label>
          <HugeiconsIcon
            icon={Search01Icon}
            strokeWidth={2}
            className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <Input
            id="product-search"
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by product name, material, or description..."
            className="bg-ivory/60 pl-10"
          />
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="category-filter" className="sr-only">
            Filter by category
          </label>
          <Select
            value={selectedCategory}
            onValueChange={(value) => setSelectedCategory(value ?? "all")}
          >
            <SelectTrigger id="category-filter" className="w-full bg-ivory/60">
              <SelectValue placeholder="All categories" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All categories</SelectItem>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="lg:col-span-3">
          <label htmlFor="price-sort" className="sr-only">
            Sort products by price
          </label>
          <Select
            value={sortBy}
            onValueChange={(value) => setSortBy((value as SortOption) ?? "default")}
          >
            <SelectTrigger id="price-sort" className="w-full bg-ivory/60">
              <SelectValue placeholder="Sort: Featured" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="default">Sort: Featured</SelectItem>
              <SelectItem value="price-asc">Price: Low to High</SelectItem>
              <SelectItem value="price-desc">Price: High to Low</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Loading state */}
      {isLoading ? (
        <div
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
          aria-busy="true"
          aria-label="Loading products"
        >
          {Array.from({ length: 3 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredProducts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-border bg-white px-6 py-14 text-center">
          <p className="font-heading text-lg font-semibold text-charcoal">
            No products match your filters
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Try clearing your search term or selecting a different category.
          </p>
          <Button
            type="button"
            variant="outline"
            onClick={handleResetFilters}
            className="mt-5"
          >
            Reset filters
          </Button>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Showing {filteredProducts.length} of {products.length} sample{" "}
              {products.length === 1 ? "product" : "products"}
            </span>
            {(searchQuery || selectedCategory !== "all" || sortBy !== "default") && (
              <button
                type="button"
                onClick={handleResetFilters}
                className="font-medium text-forest underline-offset-4 hover:underline"
              >
                Clear filters
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelect={handleSelectProduct}
              />
            ))}
          </div>
        </>
      )}

      <ProductDetailModal
        product={activeProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
        returnFocusRef={triggerRef}
      />
    </div>
  );
}
