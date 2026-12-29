"use client";

import { useRef, useState } from "react";
import { ProductCard } from "@/components/products/ProductCard";
import { ProductDetailModal } from "@/components/products/ProductDetailModal";
import type { ProductView } from "@/lib/types";

type FeaturedProductsPreviewProps = {
  products: ProductView[];
};

export function FeaturedProductsPreview({
  products,
}: FeaturedProductsPreviewProps) {
  const [activeProduct, setActiveProduct] = useState<ProductView | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const triggerRef = useRef<HTMLElement | null>(null);

  const handleSelect = (
    product: ProductView,
    triggerElement: HTMLElement | null
  ) => {
    triggerRef.current = triggerElement;
    setActiveProduct(product);
    setModalOpen(true);
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onSelect={handleSelect}
          />
        ))}
      </div>

      <ProductDetailModal
        product={activeProduct}
        open={modalOpen}
        onOpenChange={setModalOpen}
        returnFocusRef={triggerRef}
      />
    </>
  );
}
