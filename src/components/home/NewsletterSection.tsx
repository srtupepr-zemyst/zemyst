"use client";

import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);

  return (
    <div className="rounded-3xl border border-sage/40 bg-white p-8 shadow-xs sm:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="text-xs font-semibold tracking-[0.14em] text-forest uppercase">
            Newsletter
          </p>
          <h2 className="mt-2 font-heading text-2xl font-semibold tracking-tight text-charcoal sm:text-3xl">
            Stay updated on material research and releases
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            Receive occasional updates when new documentation, articles, or
            product evaluations are published. Duplicate subscriptions will be
            prevented once live signup opens in Stage 5.
          </p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="space-y-4 lg:col-span-6"
          aria-label="Homepage newsletter subscription form"
        >
          <div>
            <label
              htmlFor="home-newsletter-email"
              className="mb-1.5 block text-xs font-medium text-charcoal"
            >
              Email address
            </label>
            <div className="relative">
              <HugeiconsIcon
                icon={Mail01Icon}
                strokeWidth={2}
                className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                id="home-newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                autoComplete="email"
                className="bg-ivory/70 pl-10"
              />
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Checkbox
              id="home-newsletter-consent"
              checked={consent}
              onCheckedChange={(checked) => setConsent(checked === true)}
            />
            <label
              htmlFor="home-newsletter-consent"
              className="text-xs leading-relaxed text-muted-foreground"
            >
              I consent to receiving occasional emails from Zemyst. You can
              unsubscribe at any time once live mailings begin.
            </label>
          </div>

          <div className="flex flex-col items-start gap-1">
            <Button
              type="button"
              disabled
              aria-label="Available in Stage 5"
              size="lg"
              className="w-full sm:w-auto"
            >
              Subscribe to Updates
            </Button>
            <span className="text-[11px] text-muted-foreground">
              Coming in Stage 5 — live email storage and duplicate prevention
            </span>
          </div>
        </form>
      </div>
    </div>
  );
}
