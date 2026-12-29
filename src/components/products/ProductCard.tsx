"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { ShoppingBag01Icon } from "@hugeicons/core-free-icons";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MaterialSourceTag } from "@/components/trust/MaterialSourceTag";
import { useCartStore } from "@/lib/store/cart";
import { formatCurrency } from "@/lib/site";
import type { ProductView } from "@/lib/types";

type ProductCardProps = {
  product: ProductView;
  onSelect: (product: ProductView, triggerElement: HTMLElement | null) => void;
};

export function ProductCard({ product, onSelect }: ProductCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const primaryImage = product.images[0] ?? {
    src: "/images/product-1.jpg",
    alt: product.name,
  };
  const firstVariant = product.variants[0];
  const isOutOfStock = product.availability === "out-of-stock";

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      variantName: firstVariant ? firstVariant.name : "Standard",
      unitPrice: firstVariant ? firstVariant.price : product.price,
      quantity: 1,
      imageSrc: primaryImage.src,
      imageAlt: primaryImage.alt,
    });
    toast.success("Added to cart");
  };

  const handleCardClick = (e: React.MouseEvent<HTMLDivElement>) => {
    onSelect(product, e.currentTarget);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onSelect(product, e.currentTarget);
    }
  };

  return (
    <Card
      role="button"
      tabIndex={0}
      aria-label={`View details for ${product.name}`}
      onClick={handleCardClick}
      onKeyDown={handleKeyDown}
      className="group/product flex h-full cursor-pointer flex-col gap-0 overflow-hidden rounded-3xl border border-border bg-card py-0 ring-0 transition-shadow hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-ivory">
        <Image
          src={primaryImage.src}
          alt={primaryImage.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover/product:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover/product:scale-100"
        />
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <Badge className="bg-white/95 text-charcoal ring-1 ring-border backdrop-blur-xs">
            {product.category}
          </Badge>
          {product.isSample ? (
            <Badge
              variant="outline"
              className="border-sage/70 bg-ivory/95 text-forest backdrop-blur-xs"
            >
              Sample data
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3">
          <MaterialSourceTag source={product.materialSource} />
        </div>

        <h3 className="font-heading text-base font-semibold leading-snug text-charcoal">
          {product.name}
        </h3>

        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
          {product.shortDescription}
        </p>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline justify-between gap-2 border-t border-border/80 pt-4">
            <span className="text-lg font-semibold text-forest">
              {formatCurrency(product.price)}
            </span>
            <Link
              href={`/products/${product.slug}`}
              onClick={(e) => e.stopPropagation()}
              className="text-xs font-medium text-forest underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              Full specs
            </Link>
          </div>

          <div
            className="mt-3 flex flex-col items-stretch gap-1"
            onClick={(e) => e.stopPropagation()}
          >
            <Button
              type="button"
              disabled={isOutOfStock}
              aria-label={`Add ${product.name} to cart`}
              className="w-full"
              onClick={handleAddToCart}
            >
              <HugeiconsIcon
                icon={ShoppingBag01Icon}
                strokeWidth={2}
                className="size-4"
                aria-hidden="true"
              />
              {isOutOfStock ? "Out of Stock" : "Add to Cart"}
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
