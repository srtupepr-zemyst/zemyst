"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { updateReviewStatus } from "@/lib/actions/admin-reviews";

export function ReviewModerationButtons({
  reviewId,
  currentStatus,
}: {
  reviewId: string;
  currentStatus: "pending" | "approved" | "rejected";
}) {
  const router = useRouter();
  const [busy, setBusy] = useState<"approved" | "rejected" | null>(null);

  const handleAction = async (status: "approved" | "rejected") => {
    setBusy(status);
    try {
      const result = await updateReviewStatus({ reviewId, status });
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success(result.message);
      router.refresh();
    } catch {
      toast.error("Unable to update review.");
    } finally {
      setBusy(null);
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      <Button
        type="button"
        size="sm"
        disabled={busy !== null || currentStatus === "approved"}
        onClick={() => handleAction("approved")}
      >
        {busy === "approved" ? "..." : "Approve"}
      </Button>
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={busy !== null || currentStatus === "rejected"}
        onClick={() => handleAction("rejected")}
        className="bg-white"
      >
        {busy === "rejected" ? "..." : "Reject"}
      </Button>
    </div>
  );
}
