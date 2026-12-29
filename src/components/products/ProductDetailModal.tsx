"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  MinusSignIcon,
  PlusSignIcon,
  ShoppingBag01Icon,
  ArrowRight01Icon,
} from "@hugeicons/core-free-icons";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { MaterialSourceTag } from "@/components/trust/MaterialSourceTag";
import { CertificationStatus } from "@/components/trust/CertificationStatus";
import { DisposalGuidance } from "@/components/trust/DisposalGuidance";
import { ClaimsBoundary } from "@/components/trust/ClaimsBoundary";
import { RequestQuoteModal } from "@/components/products/RequestQuoteModal";
import { useCartStore } from "@/lib/store/cart";
import { formatCurrency } from "@/lib/site";
import type { ProductView } from "@/lib/types";

type ProductDetailModalProps = {
  product: ProductView | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  returnFocusRef?: React.RefObject<HTMLElement | null>;
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mediaQuery.matches);
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

function ProductDetailBody({
  product,
  onOpenQuote,
}: {
  product: ProductView;
  onOpenQuote: () => void;
}) {
  const router = useRouter();
  const addItem = useCartStore((state) => state.addItem);
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const images =
    product.images.length > 0
      ? product.images
      : [{ src: "/images/product-1.jpg", alt: product.name }];
  const activeImage = images[activeImageIndex] ?? images[0];
  const primaryImage = images[0];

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

  const availabilityLabel: Record<ProductView["availability"], string> = {
    "in-stock": "In stock (sample)",
    "out-of-stock": "Out of stock (sample)",
    "pre-order": "Pre-order (sample)",
  };

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-12">
        {/* Image gallery */}
        <div className="space-y-3 md:col-span-5">
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border bg-ivory">
            <Image
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              sizes="(max-width: 768px) 100vw, 420px"
              className="object-cover"
            />
          </div>
          {images.length > 1 ? (
            <div
              className="flex gap-2 overflow-x-auto pb-1"
              role="group"
              aria-label="Product image thumbnails"
            >
              {images.map((image, idx) => (
                <button
                  key={`${image.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  aria-label={`View image ${idx + 1} of ${images.length}`}
                  aria-pressed={idx === activeImageIndex}
                  className={cn(
                    "relative h-16 w-20 shrink-0 overflow-hidden rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                    idx === activeImageIndex
                      ? "border-forest ring-2 ring-forest/25"
                      : "border-border hover:border-sage"
                  )}
                >
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    sizes="80px"
                    className="object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Material-first details */}
        <div className="flex flex-col gap-4 md:col-span-7">
          <div className="flex flex-wrap items-center gap-2">
            <Badge className="bg-leaf/60 text-forest">{product.category}</Badge>
            {product.isSample ? (
              <Badge variant="outline" className="border-sage text-forest">
                Sample data
              </Badge>
            ) : null}
            <span className="text-xs text-muted-foreground">
              {availabilityLabel[product.availability]}
            </span>
          </div>

          {/* PROMINENT Raw Materials Section — above price */}
          <div className="rounded-2xl border border-sage/50 bg-leaf/30 p-3.5">
            <p className="text-[11px] font-semibold tracking-[0.1em] text-forest uppercase">
              Raw Material Source
            </p>
            <div className="mt-1.5">
              <MaterialSourceTag source={product.materialSource} />
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-3">
            <span className="text-2xl font-semibold text-forest">
              {formatCurrency(displayPrice)}
            </span>
            {product.isSample ? (
              <span className="text-xs text-muted-foreground">
                Sample placeholder pricing
              </span>
            ) : null}
          </div>

          <p className="text-sm leading-relaxed text-muted-foreground">
            {product.description}
          </p>

          {/* Variants selector (UI only) */}
          {product.variants.length > 0 ? (
            <div>
              <p className="mb-2 text-xs font-semibold text-charcoal">
                Variants (preview only)
              </p>
              <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Product variants">
                {product.variants.map((variant, idx) => (
                  <button
                    key={variant.name}
                    type="button"
                    role="radio"
                    aria-checked={selectedVariantIndex === idx}
                    onClick={() => setSelectedVariantIndex(idx)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none",
                      selectedVariantIndex === idx
                        ? "border-forest bg-forest text-ivory"
                        : "border-border bg-white text-charcoal hover:border-sage"
                    )}
                  >
                    {variant.name} — {formatCurrency(variant.price)}
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          {/* Quantity selector (UI only) */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-semibold text-charcoal">
              Quantity (preview)
            </span>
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

          {/* Action CTAs — enabled in Stage 3 */}
          <div className="grid gap-3 pt-1 sm:grid-cols-3">
            <Button
              type="button"
              disabled={isOutOfStock}
              onClick={handleAddToCart}
              aria-label={`Add ${product.name} to cart`}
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
              aria-label={`Buy ${product.name} now`}
              className="w-full"
            >
              Buy Now
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onOpenQuote}
              aria-label={`Request a quote for ${product.name}`}
              className="w-full bg-white"
            >
              Request a Quote
            </Button>
          </div>
        </div>
      </div>

      {/* Specifications & Applications */}
      <div className="grid gap-5 border-t border-border pt-5 md:grid-cols-2">
        <div>
          <h3 className="font-heading text-sm font-semibold text-charcoal">
            Specifications
          </h3>
          <dl className="mt-3 divide-y divide-border/70 rounded-2xl border border-border bg-ivory/60 px-4">
            {product.specifications.map((spec) => (
              <div
                key={spec.key}
                className="flex items-start justify-between gap-4 py-2.5 text-xs"
              >
                <dt className="font-medium text-muted-foreground">{spec.key}</dt>
                <dd className="text-right font-medium text-charcoal">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div>
          <h3 className="font-heading text-sm font-semibold text-charcoal">
            Applications
          </h3>
          <ul className="mt-3 space-y-2 rounded-2xl border border-border bg-ivory/60 p-4 text-xs text-charcoal">
            {product.applications.map((application) => (
              <li key={application} className="flex items-start gap-2">
                <span
                  className="mt-1.5 size-1.5 shrink-0 rounded-full bg-forest"
                  aria-hidden="true"
                />
                <span>{application}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Trust Layer */}
      <div className="space-y-3 border-t border-border pt-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <CertificationStatus
            status={product.certificationStatus}
            number={product.certificationNumber ?? undefined}
          />
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-forest underline-offset-4 hover:underline"
          >
            Open dedicated product page
            <HugeiconsIcon
              icon={ArrowRight01Icon}
              strokeWidth={2}
              className="size-3.5"
              aria-hidden="true"
            />
          </Link>
        </div>
        <DisposalGuidance />
        <ClaimsBoundary />
      </div>

      {/* Reviews — honest empty state unless approved reviews exist */}
      <div className="border-t border-border pt-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-heading text-sm font-semibold text-charcoal">
            Reviews
          </h3>
          {product.approvedReviewCount > 0 ? (
            <span className="text-xs text-muted-foreground">
              {product.approvedReviewCount} approved{" "}
              {product.approvedReviewCount === 1 ? "review" : "reviews"}
            </span>
          ) : null}
        </div>
        {product.approvedReviews && product.approvedReviews.length > 0 ? (
          <ul className="mt-3 space-y-3">
            {product.approvedReviews.map((review) => (
              <li
                key={review.id}
                className="rounded-2xl border border-border bg-ivory/50 p-4 text-sm"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-medium text-charcoal">
                    {review.authorName}
                  </span>
                  <span className="text-xs text-forest">
                    {review.rating}/5
                  </span>
                </div>
                {review.comment ? (
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                    {review.comment}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : product.approvedReviewCount > 0 ? (
          <div className="mt-2 rounded-2xl border border-border bg-ivory/50 px-4 py-5 text-center text-sm text-muted-foreground">
            <Link
              href={`/products/${product.slug}`}
              className="font-medium text-forest hover:underline"
            >
              View {product.approvedReviewCount} approved{" "}
              {product.approvedReviewCount === 1 ? "review" : "reviews"} on the
              product page
            </Link>
          </div>
        ) : (
          <div className="mt-2 rounded-2xl border border-dashed border-border bg-ivory/50 px-4 py-6 text-center text-sm text-muted-foreground">
            No reviews yet
          </div>
        )}
      </div>
    </div>
  );
}

export function ProductDetailModal({
  product,
  open,
  onOpenChange,
  returnFocusRef,
}: ProductDetailModalProps) {
  const isDesktop = useIsDesktop();
  const [quoteOpen, setQuoteOpen] = useState(false);

  useEffect(() => {
    if (!open && !quoteOpen && returnFocusRef?.current) {
      const target = returnFocusRef.current;
      requestAnimationFrame(() => {
        target.focus();
      });
    }
  }, [open, quoteOpen, returnFocusRef]);

  if (!product) return null;

  const modalContent = isDesktop ? (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[88vh] overflow-y-auto rounded-3xl border border-border bg-white p-6 sm:max-w-3xl motion-reduce:animate-none">
        <DialogHeader className="pr-8">
          <DialogTitle className="font-heading text-xl font-semibold text-charcoal">
            {product.name}
          </DialogTitle>
          <DialogDescription className="text-sm text-muted-foreground">
            {product.shortDescription}
          </DialogDescription>
        </DialogHeader>
        <ProductDetailBody
          product={product}
          onOpenQuote={() => setQuoteOpen(true)}
        />
      </DialogContent>
    </Dialog>
  ) : (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="max-h-[90vh] overflow-y-auto rounded-t-3xl border-t border-border bg-white px-5 pb-8 motion-reduce:transition-none"
      >
        <SheetHeader className="px-0 pt-5 pr-8 text-left">
          <SheetTitle className="font-heading text-lg font-semibold text-charcoal">
            {product.name}
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            {product.shortDescription}
          </SheetDescription>
        </SheetHeader>
        <ProductDetailBody
          product={product}
          onOpenQuote={() => setQuoteOpen(true)}
        />
      </SheetContent>
    </Sheet>
  );

  return (
    <>
      {modalContent}
      <RequestQuoteModal
        product={product}
        open={quoteOpen}
        onOpenChange={setQuoteOpen}
      />
    </>
  );
}
