"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MinusSignIcon,
  PlusSignIcon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { RequestQuoteModal } from "@/components/products/RequestQuoteModal";
import { useCartStore } from "@/lib/store/cart";
import { formatCurrency } from "@/lib/site";
import type { ProductView } from "@/lib/types";

export function ProductPageActions({ product }: { product: ProductView }) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [quoteOpen, setQuoteOpen] = useState(false);

  const primaryImage = product.images[0] ?? {
    src: "/images/product-1.jpg",
    alt: product.name,
  };
  const selectedVariant = product.variants[selectedVariantIndex];
  const displayPrice = selectedVariant ? selectedVariant.price : product.price;
  const variantName = selectedVariant ? selectedVariant.name : "Standard";
  const isOutOfStock = product.availability === "out-of-stock";

  const handleAddToCart = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      variantName,
      unitPrice: displayPrice,
      quantity,
      imageSrc: primaryImage.src,
      imageAlt: primaryImage.alt,
    });
    toast.success("Added to cart");
  };

  const handleBuyNow = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      variantName,
      unitPrice: displayPrice,
      quantity,
      imageSrc: primaryImage.src,
      imageAlt: primaryImage.alt,
    });
    router.push("/checkout");
  };

  return (
    <div className="space-y-5">
      {product.variants.length > 0 ? (
        <div>
          <h2 className="text-xs font-semibold tracking-[0.1em] text-charcoal uppercase">
            Select Variant
          </h2>
          <div
            className="mt-2.5 flex flex-wrap gap-2"
            role="radiogroup"
            aria-label="Product variants"
          >
            {product.variants.map((variant, idx) => (
              <button
                key={variant.id ?? variant.name}
                type="button"
                role="radio"
                aria-checked={selectedVariantIndex === idx}
                onClick={() => setSelectedVariantIndex(idx)}
                className={cn(
                  "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  selectedVariantIndex === idx
                    ? "border-forest bg-forest text-ivory"
                    : "border-border bg-ivory text-charcoal hover:border-sage"
                )}
              >
                {variant.name} — {formatCurrency(variant.price)}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <div className="flex items-center gap-3">
        <span className="text-xs font-semibold text-charcoal">Quantity</span>
        <div className="inline-flex items-center rounded-full border border-border bg-white">
          <button
            type="button"
            aria-label="Decrease quantity"
            onClick={() => setQuantity((q) => Math.max(1, q - 1))}
            className="inline-flex size-8 items-center justify-center rounded-full text-charcoal hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon
              icon={MinusSignIcon}
              strokeWidth={2}
              className="size-3.5"
              aria-hidden="true"
            />
          </button>
          <span
            className="min-w-8 text-center text-sm font-medium text-charcoal"
            aria-live="polite"
          >
            {quantity}
          </span>
          <button
            type="button"
            aria-label="Increase quantity"
            onClick={() => setQuantity((q) => q + 1)}
            className="inline-flex size-8 items-center justify-center rounded-full text-charcoal hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon
              icon={PlusSignIcon}
              strokeWidth={2}
              className="size-3.5"
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <Button
          type="button"
          disabled={isOutOfStock}
          onClick={handleAddToCart}
          className="w-full"
        >
          <HugeiconsIcon
            icon={ShoppingBag01Icon}
            strokeWidth={2}
            className="size-4"
            aria-hidden="true"
          />
          {isOutOfStock ? "Out of Stock" : "Add to Cart"}
        </Button>

        <Button
          type="button"
          variant="secondary"
          disabled={isOutOfStock}
          onClick={handleBuyNow}
          className="w-full"
        >
          Buy Now
        </Button>

        <Button
          type="button"
          variant="outline"
          onClick={() => setQuoteOpen(true)}
          className="w-full bg-white"
        >
          Request a Quote
        </Button>
      </div>

      <RequestQuoteModal
        product={product}
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
      />
    </div>
  );
}
