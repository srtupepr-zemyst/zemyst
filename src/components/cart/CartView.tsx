"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  Delete02Icon,
  MinusSignIcon,
  PlusSignIcon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import {
  selectCartSubtotal,
  useCartStore,
} from "@/lib/store/cart";
import { formatCurrency } from "@/lib/site";

export function CartView() {
  const [mounted, setMounted] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  const items = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  const removeItem = useCartStore((state) => state.removeItem);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = useCartStore(selectCartSubtotal);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="grid gap-8 lg:grid-cols-12" aria-busy="true" aria-label="Loading cart">
        <div className="space-y-4 lg:col-span-8">
          <Skeleton className="h-28 w-full rounded-3xl bg-white" />
          <Skeleton className="h-28 w-full rounded-3xl bg-white" />
        </div>
        <div className="lg:col-span-4">
          <Skeleton className="h-64 w-full rounded-3xl bg-white" />
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-xl flex-col items-center rounded-3xl border border-border bg-white px-6 py-14 text-center sm:px-10">
        <div className="flex size-14 items-center justify-center rounded-2xl bg-leaf/45 text-forest">
          <HugeiconsIcon
            icon={ShoppingBag01Icon}
            strokeWidth={2}
            className="size-7"
            aria-hidden="true"
          />
        </div>
        <h1 className="mt-5 font-heading text-2xl font-semibold text-charcoal sm:text-3xl">
          Your cart is empty
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          Browse our sustainable material catalogue to add items to your cart.
        </p>
        <Link
          href="/products"
          className={cn(
            buttonVariants({ variant: "default", size: "lg" }),
            "mt-7"
          )}
        >
          Browse Products
          <HugeiconsIcon
            icon={ArrowRight01Icon}
            strokeWidth={2}
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
          Shopping Cart
        </h1>
        {confirmClear ? (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">
              Clear all items?
            </span>
            <Button
              type="button"
              variant="destructive"
              size="sm"
              onClick={() => {
                clearCart();
                setConfirmClear(false);
              }}
            >
              Confirm
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setConfirmClear(false)}
              className="bg-white"
            >
              Cancel
            </Button>
          </div>
        ) : (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setConfirmClear(true)}
            className="text-muted-foreground hover:text-destructive"
          >
            <HugeiconsIcon
              icon={Delete02Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
            Clear cart
          </Button>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Item list */}
        <ul className="space-y-4 lg:col-span-8">
          {items.map((item) => {
            const lineTotal = item.unitPrice * item.quantity;
            return (
              <li
                key={`${item.productId}-${item.variantName}`}
                className="flex flex-col gap-4 rounded-3xl border border-border bg-white p-4 sm:flex-row sm:items-center sm:p-5"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl border border-border bg-ivory sm:h-24 sm:w-28"
                >
                  <Image
                    src={item.imageSrc}
                    alt={item.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 120px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col gap-2">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-heading text-base font-semibold text-charcoal hover:text-forest"
                      >
                        {item.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">
                        {item.variantName}
                      </p>
                    </div>
                    <button
                      type="button"
                      aria-label="Remove item"
                      onClick={() => removeItem(item.productId, item.variantName)}
                      className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    >
                      <HugeiconsIcon
                        icon={Delete02Icon}
                        strokeWidth={2}
                        className="size-4"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
                    <div className="inline-flex items-center rounded-full border border-border bg-ivory/60">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variantName,
                            item.quantity - 1
                          )
                        }
                        className="inline-flex size-8 items-center justify-center rounded-full text-charcoal hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(
                            item.productId,
                            item.variantName,
                            item.quantity + 1
                          )
                        }
                        className="inline-flex size-8 items-center justify-center rounded-full text-charcoal hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <HugeiconsIcon
                          icon={PlusSignIcon}
                          strokeWidth={2}
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {formatCurrency(item.unitPrice)} each
                      </p>
                      <p className="text-sm font-semibold text-forest">
                        {formatCurrency(lineTotal)}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Summary card */}
        <aside className="lg:col-span-4">
          <div className="sticky top-24 space-y-5 rounded-3xl border border-border bg-white p-6">
            <h2 className="font-heading text-lg font-semibold text-charcoal">
              Order Summary
            </h2>

            <dl className="space-y-3 border-y border-border/80 py-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium text-charcoal">
                  {formatCurrency(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Shipping</dt>
                <dd className="text-right text-xs text-muted-foreground">
                  Calculated at checkout
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3 text-base">
                <dt className="font-semibold text-charcoal">Total</dt>
                <dd className="font-semibold text-forest">
                  {formatCurrency(subtotal)}
                </dd>
              </div>
            </dl>

            <div className="space-y-3">
              <Link
                href="/checkout"
                className={cn(
                  buttonVariants({ variant: "default", size: "lg" }),
                  "w-full"
                )}
              >
                Proceed to Checkout
                <HugeiconsIcon
                  icon={ArrowRight01Icon}
                  strokeWidth={2}
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/products"
                className={cn(
                  buttonVariants({ variant: "outline", size: "default" }),
                  "w-full bg-white"
                )}
              >
                Continue Shopping
              </Link>
            </div>

            <p className="text-[11px] leading-relaxed text-muted-foreground">
              Final prices are verified server-side against the catalogue when
              you place your order.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
