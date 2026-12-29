"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { Logout01Icon } from "@hugeicons/core-free-icons";
import { Button } from "@/components/ui/button";
import { customerAuthClient } from "@/lib/customer-auth-client";

export function CustomerSignOutButton({
  className,
}: {
  className?: string;
}) {
  const router = useRouter();
  const [signingOut, setSigningOut] = useState(false);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await customerAuthClient.signOut();
      toast.success("Signed out");
      router.push("/");
      router.refresh();
    } catch {
      toast.error("Unable to sign out. Please try again.");
    } finally {
      setSigningOut(false);
    }
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="sm"
      disabled={signingOut}
      onClick={handleSignOut}
      className={className}
    >
      <HugeiconsIcon
        icon={Logout01Icon}
        strokeWidth={2}
        className="size-3.5"
        aria-hidden="true"
      />
      {signingOut ? "Signing out..." : "Sign out"}
    </Button>
  );
}
