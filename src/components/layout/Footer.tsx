"use client";

import { useState } from "react";
import Link from "next/link";
import { HugeiconsIcon } from "@hugeicons/react";
import { Leaf01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const companyLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

const productLinks = [
  { href: "/products", label: "All Products" },
  { href: "/cart", label: "Cart" },
  { href: "/checkout", label: "Checkout" },
];

const resourceLinks = [
  { href: "/blog", label: "Blog" },
  { href: "/admin", label: "Admin" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  return (
    <footer className="mt-auto border-t border-border bg-white text-charcoal">
      <Container className="py-12 lg:py-16">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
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
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Redefining materials and rethinking tomorrow through honest
              feedstock sourcing, transparent testing status, and practical
              biodegradable alternatives.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">
              Stage 1 preview — product and article entries shown are sample
              data.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-4">
            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-forest uppercase">
                Company
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {companyLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-forest"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-forest uppercase">
                Products
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-forest"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-[0.12em] text-forest uppercase">
                Resources
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm">
                {resourceLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-muted-foreground transition-colors hover:text-forest"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xs font-semibold tracking-[0.12em] text-forest uppercase">
              Newsletter
            </h3>
            <p className="mt-3 text-sm text-muted-foreground">
              Occasional notes on material development and publications.
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="mt-4 space-y-3"
              aria-label="Footer newsletter form"
            >
              <div>
                <label htmlFor="footer-newsletter-email" className="sr-only">
                  Email address
                </label>
                <Input
                  id="footer-newsletter-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="bg-ivory/70"
                />
              </div>
              <div className="flex items-start gap-2.5">
                <Checkbox
                  id="footer-newsletter-consent"
                  checked={consent}
                  onCheckedChange={(checked) => setConsent(checked === true)}
                />
                <label
                  htmlFor="footer-newsletter-consent"
                  className="text-xs leading-snug text-muted-foreground"
                >
                  I agree to receive email updates from Zemyst.
                </label>
              </div>
              <div className="flex flex-col items-start gap-1">
                <Button
                  type="button"
                  disabled
                  aria-label="Available in Stage 5"
                  className="w-full sm:w-auto"
                >
                  Subscribe
                </Button>
                <span className="text-[11px] text-muted-foreground">
                  Coming in Stage 5
                </span>
              </div>
            </form>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <p>© 2026 Zemyst. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a
              href="#privacy"
              className="transition-colors hover:text-forest"
            >
              Privacy
            </a>
            <a
              href="#terms"
              className="transition-colors hover:text-forest"
            >
              Terms
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
