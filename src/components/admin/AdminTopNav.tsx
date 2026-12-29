"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { Logout01Icon } from "@hugeicons/core-free-icons";
import { cn } from "cn";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/layout/Container";
import { authClient } from "@/lib/auth-client";

const adminNavLinks = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/products", label: "Products" },
  { href: "/admin/orders", label: "Orders" },
  { href: "/admin/quotations", label: "Quotations" },
  { href: "/admin/reviews", label: "Reviews" },
  { href: "/admin/blog", label: "Blog" },
  { href: "/admin/contact", label: "Contact" },
  { href: "/admin/newsletter", label: "Newsletter" },
];

export function AdminTopNav({ adminEmail }: { adminEmail: string }) {
  const pathname = usePathname();
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const isActive = (href: string) =>
    href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);

  const handleLogout = async () => {
    setSigningOut(true);
    try {
      await authClient.signOut();
      toast.success("Signed out");
      router.push("/admin/login");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <div className="border-b border-border bg-white">
      <Container className="py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span className="font-heading text-sm font-semibold tracking-wide text-forest uppercase">
              Zemyst Admin
            </span>
            <span className="hidden text-xs text-muted-foreground sm:inline">
              {adminEmail}
            </span>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={signingOut}
            onClick={handleLogout}
            className="bg-ivory/60"
          >
            <HugeiconsIcon
              icon={Logout01Icon}
              strokeWidth={2}
              className="size-3.5"
              aria-hidden="true"
            />
            {signingOut ? "Signing out..." : "Logout"}
          </Button>
        </div>

        <nav
          aria-label="Admin sections"
          className="mt-3 flex gap-1 overflow-x-auto pb-1"
        >
          {adminNavLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "bg-forest text-ivory"
                    : "text-charcoal/80 hover:bg-leaf/35 hover:text-forest"
                )}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>
      </Container>
    </div>
  );
}
