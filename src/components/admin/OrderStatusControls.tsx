"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  updateOrderStatus,
  updatePaymentStatus,
} from "@/lib/actions/admin-orders";

export function OrderStatusControls({
  orderId,
  initialStatus,
  initialPaymentStatus,
}: {
  orderId: string;
  initialStatus: "pending" | "confirmed" | "fulfilled" | "cancelled";
  initialPaymentStatus: "pending" | "paid" | "failed" | "refunded";
}) {
  const router = useRouter();
  const [status, setStatus] = useState(initialStatus);
  const [paymentStatus, setPaymentStatus] = useState(initialPaymentStatus);
  const [note, setNote] = useState("");
  const [savingOrder, setSavingOrder] = useState(false);
  const [savingPayment, setSavingPayment] = useState(false);

  const handleOrderStatusSave = async () => {
    setSavingOrder(true);
    try {
      const result = await updateOrderStatus({ orderId, status });
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success(result.message);
      router.refresh();
    } catch {
      toast.error("Unable to update order status.");
    } finally {
      setSavingOrder(false);
    }
  };

  const handlePaymentStatusSave = async () => {
    setSavingPayment(true);
    try {
      const result = await updatePaymentStatus({
        orderId,
        paymentStatus,
        note,
      });
      if (!result.success) {
        toast.error(result.error);
        return;
      }
      toast.success(result.message);
      setNote("");
      router.refresh();
    } catch {
      toast.error("Unable to update payment status.");
    } finally {
      setSavingPayment(false);
    }
  };

  return (
    <div className="grid gap-6 md:grid-cols-2">
      <div className="space-y-3 rounded-2xl border border-border bg-ivory/60 p-4">
        <label
          htmlFor="admin-order-status"
          className="block text-xs font-semibold tracking-wide text-charcoal uppercase"
        >
          Order Status
        </label>
        <div className="flex flex-wrap gap-2">
          <Select
            value={status}
            onValueChange={(value) =>
              setStatus(
                (value as "pending" | "confirmed" | "fulfilled" | "cancelled") ??
                  "pending"
              )
            }
          >
            <SelectTrigger id="admin-order-status" className="min-w-44 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">pending</SelectItem>
              <SelectItem value="confirmed">confirmed</SelectItem>
              <SelectItem value="fulfilled">fulfilled</SelectItem>
              <SelectItem value="cancelled">cancelled</SelectItem>
            </SelectContent>
          </Select>
          <Button
            type="button"
            disabled={savingOrder}
            onClick={handleOrderStatusSave}
          >
            {savingOrder ? "Updating..." : "Update"}
          </Button>
        </div>
      </div>

      <div className="space-y-3 rounded-2xl border border-border bg-ivory/60 p-4">
        <label
          htmlFor="admin-payment-status"
          className="block text-xs font-semibold tracking-wide text-charcoal uppercase"
        >
          Payment Status (Manual Only)
        </label>
        <div className="flex flex-wrap gap-2">
          <Select
            value={paymentStatus}
            onValueChange={(value) =>
              setPaymentStatus(
                (value as "pending" | "paid" | "failed" | "refunded") ??
                  "pending"
              )
            }
          >
            <SelectTrigger id="admin-payment-status" className="min-w-44 bg-white">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">pending</SelectItem>
              <SelectItem value="paid">paid</SelectItem>
              <SelectItem value="failed">failed</SelectItem>
              <SelectItem value="refunded">refunded</SelectItem>
            </SelectContent>
          </Select>
          <Button
            type="button"
            disabled={savingPayment}
            onClick={handlePaymentStatusSave}
          >
            {savingPayment ? "Updating..." : "Update"}
          </Button>
        </div>
        <div>
          <label
            htmlFor="admin-payment-note"
            className="mb-1 block text-xs text-muted-foreground"
          >
            Manual note{" "}
            {paymentStatus !== "pending" ? "(required)" : "(optional)"}
          </label>
          <Input
            id="admin-payment-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Bank transfer confirmed ref #1234"
            className="bg-white"
          />
          <p className="mt-1 text-[11px] text-muted-foreground">
            Note is logged server-side in Stage 4 (DB audit column deferred).
          </p>
        </div>
      </div>
    </div>
  );
}
