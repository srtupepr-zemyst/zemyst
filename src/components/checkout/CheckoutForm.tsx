"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  InformationCircleIcon,
  ShoppingBag01Icon,
} from "@hugeicons/core-free-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { createOrder } from "@/lib/actions/orders";
import {
  selectCartSubtotal,
  useCartStore,
} from "@/lib/store/cart";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations";
import { formatCurrency } from "@/lib/site";

export function CheckoutForm({
  initialCustomer,
}: {
  initialCustomer?: { name: string; email: string } | null;
}) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const items = useCartStore((state) => state.items);
  const clearCart = useCartStore((state) => state.clearCart);
  const subtotal = useCartStore(selectCartSubtotal);

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      customerName: initialCustomer?.name ?? "",
      customerEmail: initialCustomer?.email ?? "",
      customerPhone: "",
      shippingAddress: "",
    },
  });

  if (!mounted) {
    return (
      <div
        className="grid gap-8 lg:grid-cols-12"
        aria-busy="true"
        aria-label="Loading checkout"
      >
        <Skeleton className="h-96 w-full rounded-3xl bg-white lg:col-span-7" />
        <Skeleton className="h-72 w-full rounded-3xl bg-white lg:col-span-5" />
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
          Add at least one item to your cart before proceeding to checkout.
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

  const onSubmit = async (values: CheckoutInput) => {
    setSubmitting(true);
    try {
      const result = await createOrder({
        ...values,
        items: items.map((item) => ({
          productId: item.productId,
          variantName: item.variantName,
          quantity: item.quantity,
        })),
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      clearCart();
      router.push(`/checkout/success?orderId=${encodeURIComponent(result.orderId)}`);
    } catch {
      toast.error("Unable to submit order. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
          Checkout
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Enter your delivery details below to record your order.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5 rounded-3xl border border-border bg-white p-6 sm:p-8 lg:col-span-7"
          noValidate
        >
          <h2 className="font-heading text-lg font-semibold text-charcoal">
            Customer &amp; Shipping Details
          </h2>

          <div>
            <label
              htmlFor="checkout-name"
              className="mb-1.5 block text-sm font-medium text-charcoal"
            >
              Full Name *
            </label>
            <Input
              id="checkout-name"
              autoComplete="name"
              {...register("customerName")}
              placeholder="Your full name"
              aria-invalid={Boolean(errors.customerName)}
              aria-describedby={
                errors.customerName ? "checkout-name-error" : undefined
              }
              className="bg-ivory/60"
            />
            {errors.customerName ? (
              <p
                id="checkout-name-error"
                className="mt-1 text-xs text-destructive"
              >
                {errors.customerName.message}
              </p>
            ) : null}
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="checkout-email"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Email Address *
              </label>
              <Input
                id="checkout-email"
                type="email"
                autoComplete="email"
                {...register("customerEmail")}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.customerEmail)}
                aria-describedby={
                  errors.customerEmail ? "checkout-email-error" : undefined
                }
                className="bg-ivory/60"
              />
              {errors.customerEmail ? (
                <p
                  id="checkout-email-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.customerEmail.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="checkout-phone"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Phone Number *
              </label>
              <Input
                id="checkout-phone"
                type="tel"
                autoComplete="tel"
                {...register("customerPhone")}
                placeholder="+1 555 000 0000"
                aria-invalid={Boolean(errors.customerPhone)}
                aria-describedby={
                  errors.customerPhone ? "checkout-phone-error" : undefined
                }
                className="bg-ivory/60"
              />
              {errors.customerPhone ? (
                <p
                  id="checkout-phone-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.customerPhone.message}
                </p>
              ) : null}
            </div>
          </div>

          <div>
            <label
              htmlFor="checkout-address"
              className="mb-1.5 block text-sm font-medium text-charcoal"
            >
              Shipping Address *
            </label>
            <Textarea
              id="checkout-address"
              rows={4}
              autoComplete="street-address"
              {...register("shippingAddress")}
              placeholder="Street address, city, state/province, postal code, country"
              aria-invalid={Boolean(errors.shippingAddress)}
              aria-describedby={
                errors.shippingAddress ? "checkout-address-error" : undefined
              }
              className="bg-ivory/60"
            />
            {errors.shippingAddress ? (
              <p
                id="checkout-address-error"
                className="mt-1 text-xs text-destructive"
              >
                {errors.shippingAddress.message}
              </p>
            ) : null}
          </div>

          {/* Honest payment pending notice */}
          <div className="rounded-2xl border border-sage/45 bg-ivory p-4 text-xs leading-relaxed text-charcoal">
            <div className="flex items-start gap-2.5">
              <HugeiconsIcon
                icon={InformationCircleIcon}
                strokeWidth={2}
                className="mt-0.5 size-4 shrink-0 text-forest"
                aria-hidden="true"
              />
              <p>
                Payment integration is pending. Your order will be recorded with
                payment status &lsquo;pending&rsquo; and our team will contact
                you to complete payment.
              </p>
            </div>
          </div>

          <Button
            type="submit"
            disabled={submitting}
            size="lg"
            className="w-full"
          >
            {submitting ? "Placing Order..." : "Place Order"}
          </Button>
        </form>

        {/* Order summary sidebar */}
        <aside className="lg:col-span-5">
          <div className="sticky top-24 space-y-5 rounded-3xl border border-border bg-white p-6">
            <h2 className="font-heading text-lg font-semibold text-charcoal">
              Order Summary
            </h2>

            <ul className="divide-y divide-border/70">
              {items.map((item) => (
                <li
                  key={`${item.productId}-${item.variantName}`}
                  className="flex items-start justify-between gap-4 py-3 text-sm"
                >
                  <div>
                    <p className="font-medium text-charcoal">{item.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.variantName} &times; {item.quantity}
                    </p>
                  </div>
                  <span className="shrink-0 font-medium text-charcoal">
                    {formatCurrency(item.unitPrice * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>

            <dl className="space-y-2.5 border-t border-border/80 pt-4 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-muted-foreground">Subtotal</dt>
                <dd className="font-medium text-charcoal">
                  {formatCurrency(subtotal)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-border/60 pt-3 text-base">
                <dt className="font-semibold text-charcoal">Total</dt>
                <dd className="font-semibold text-forest">
                  {formatCurrency(subtotal)}
                </dd>
              </div>
            </dl>

            <p className="text-[11px] text-muted-foreground">
              Final totals are re-calculated on the server from current database
              prices when you submit.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
