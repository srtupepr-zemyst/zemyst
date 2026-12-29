"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { cn } from "cn";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ShoppingBag01Icon,
  Menu01Icon,
  Leaf01Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Container } from "@/components/layout/Container";
import { selectCartItemCount, useCartStore } from "@/lib/store/cart";
import { customerAuthClient } from "@/lib/customer-auth-client";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const storeItemCount = useCartStore(selectCartItemCount);
  const { data: customerSession } = customerAuthClient.useSession();

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemCount = mounted ? storeItemCount : 0;
  const activeCustomer = mounted ? customerSession?.user : null;
  const customerDisplayName = activeCustomer
    ? activeCustomer.name?.trim() ||
      activeCustomer.email?.split("@")[0] ||
      "Account"
    : "";

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await customerAuthClient.signOut();
      setMobileOpen(false);
      toast.success("Signed out");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to sign out.");
    } finally {
      setSigningOut(false);
    }
  };

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-ivory/90 backdrop-blur-md">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-ivory focus:outline-none"
      >
        Skip to main content
      </a>

      <Container className="flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          <span className="flex size-8 items-center justify-center rounded-full bg-forest text-ivory">
            <HugeiconsIcon
              icon={Leaf01Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
          </span>
          <span className="font-heading text-lg font-semibold tracking-tight">
            Zemyst
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active = isActive(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active
                        ? "bg-leaf/55 text-forest"
                        : "text-charcoal/80 hover:bg-leaf/30 hover:text-forest"
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {/* Desktop consumer auth area (hydration-safe) */}
          <div className="hidden items-center gap-1.5 md:flex">
            {activeCustomer ? (
              <>
                <Link
                  href="/account"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "gap-1.5 text-charcoal hover:text-forest"
                  )}
                >
                  <HugeiconsIcon
                    icon={UserIcon}
                    strokeWidth={2}
                    className="size-3.5 text-forest"
                    aria-hidden="true"
                  />
                  <span className="max-w-28 truncate">
                    {customerDisplayName}
                  </span>
                </Link>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={signingOut}
                  onClick={handleSignOut}
                  className="bg-white"
                >
                  Sign out
                </Button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "sm" }),
                    "text-charcoal hover:text-forest"
                  )}
                >
                  Sign in
                </Link>
                <Link
                  href="/signup"
                  className={cn(
                    buttonVariants({ variant: "default", size: "sm" })
                  )}
                >
                  Sign up
                </Link>
              </>
            )}
          </div>

          <Link
            href="/cart"
            aria-label={`Shopping cart, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
            className="relative inline-flex h-9 items-center gap-2 rounded-full border border-border bg-white px-3 text-sm font-medium text-charcoal transition-colors hover:border-sage hover:bg-leaf/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <HugeiconsIcon
              icon={ShoppingBag01Icon}
              strokeWidth={2}
              className="size-4 text-forest"
              aria-hidden="true"
            />
            <span className="sr-only sm:not-sr-only">Cart</span>
            {itemCount > 0 ? (
              <span
                className="inline-flex min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-[11px] font-semibold text-ivory"
                aria-hidden="true"
              >
                {itemCount}
              </span>
            ) : null}
          </Link>

          <div className="md:hidden">
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger
                render={
                  <Button
                    variant="outline"
                    size="icon"
                    aria-label="Open navigation menu"
                    className="bg-white"
                  />
                }
              >
                <HugeiconsIcon
                  icon={Menu01Icon}
                  strokeWidth={2}
                  className="size-5 text-charcoal"
                  aria-hidden="true"
                />
              </SheetTrigger>
              <SheetContent side="right" className="bg-ivory">
                <SheetHeader className="border-b border-border/80">
                  <SheetTitle className="flex items-center gap-2 text-charcoal">
                    <span className="flex size-7 items-center justify-center rounded-full bg-forest text-ivory">
                      <HugeiconsIcon
                        icon={Leaf01Icon}
                        strokeWidth={2}
                        className="size-3.5"
                        aria-hidden="true"
                      />
                    </span>
                    Zemyst
                  </SheetTitle>
                </SheetHeader>
                <nav aria-label="Mobile navigation" className="p-6">
                  <ul className="flex flex-col gap-1.5">
                    {navLinks.map((link) => {
                      const active = isActive(link.href);
                      return (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            aria-current={active ? "page" : undefined}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              "block rounded-2xl px-4 py-2.5 text-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                              active
                                ? "bg-leaf/60 text-forest"
                                : "text-charcoal hover:bg-leaf/30 hover:text-forest"
                            )}
                          >
                            {link.label}
                          </Link>
                        </li>
                      );
                    })}
                    <li className="mt-2 border-t border-border/80 pt-3">
                      <Link
                        href="/cart"
                        onClick={() => setMobileOpen(false)}
                        className="flex items-center justify-between rounded-2xl border border-border bg-white px-4 py-2.5 text-base font-medium text-charcoal hover:bg-leaf/20"
                      >
                        <span className="inline-flex items-center gap-2">
                          <HugeiconsIcon
                            icon={ShoppingBag01Icon}
                            strokeWidth={2}
                            className="size-4 text-forest"
                            aria-hidden="true"
                          />
                          Cart
                        </span>
                        {itemCount > 0 ? (
                          <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-forest px-1.5 text-xs font-semibold text-ivory">
                            {itemCount}
                          </span>
                        ) : null}
                      </Link>
                    </li>

                    {/* Mobile consumer auth area (hydration-safe) */}
                    <li className="mt-2 space-y-2 border-t border-border/80 pt-3">
                      {activeCustomer ? (
                        <>
                          <Link
                            href="/account"
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              buttonVariants({ variant: "outline" }),
                              "w-full justify-start gap-2 bg-white"
                            )}
                          >
                            <HugeiconsIcon
                              icon={UserIcon}
                              strokeWidth={2}
                              className="size-4 text-forest"
                              aria-hidden="true"
                            />
                            <span className="truncate">
                              {customerDisplayName} (Account)
                            </span>
                          </Link>
                          <Button
                            type="button"
                            variant="ghost"
                            disabled={signingOut}
                            onClick={handleSignOut}
                            className="w-full justify-start text-charcoal"
                          >
                            Sign out
                          </Button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/login"
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              buttonVariants({ variant: "outline" }),
                              "w-full bg-white"
                            )}
                          >
                            Sign in
                          </Link>
                          <Link
                            href="/signup"
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                              buttonVariants({ variant: "default" }),
                              "w-full"
                            )}
                          >
                            Sign up
                          </Link>
                        </>
                      )}
                    </li>
                  </ul>
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </Container>
    </header>
  );
}
