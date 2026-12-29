"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { updateQuotationStatus } from "@/lib/actions/admin-quotations";

type QuotationStatus =
  | "new"
  | "contacted"
  | "quoted"
  | "won"
  | "lost"
  | "archived";

export function QuotationStatusControls({
  quotationId,
  initialStatus,
}: {
  quotationId: string;
  initialStatus: QuotationStatus;
}) {
  const router = useRouter();
  const [status, setStatus] = useState<QuotationStatus>(initialStatus);
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    try {
      const result = await updateQuotationStatus({ quotationId, status });
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success(result.message);
      router.refresh();
    } catch {
      toast.error("Unable to update quotation status.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-2xl border border-border bg-ivory/60 p-4">
      <label
        htmlFor="admin-quote-status"
        className="text-xs font-semibold tracking-wide text-charcoal uppercase"
      >
        Status
      </label>
      <Select
        value={status}
        onValueChange={(value) =>
          setStatus((value as QuotationStatus) ?? "new")
        }
      >
        <SelectTrigger id="admin-quote-status" className="min-w-44 bg-white">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="new">new</SelectItem>
          <SelectItem value="contacted">contacted</SelectItem>
          <SelectItem value="quoted">quoted</SelectItem>
          <SelectItem value="won">won</SelectItem>
          <SelectItem value="lost">lost</SelectItem>
          <SelectItem value="archived">archived</SelectItem>
        </SelectContent>
      </Select>
      <Button type="button" disabled={saving} onClick={handleSave}>
        {saving ? "Updating..." : "Update"}
      </Button>
    </div>
  );
}
