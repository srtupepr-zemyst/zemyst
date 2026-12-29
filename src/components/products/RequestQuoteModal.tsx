"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { createQuotation } from "@/lib/actions/quotations";
import {
  ANNUAL_USAGE_OPTIONS,
  quotationFormSchema,
  type QuotationFormInput,
} from "@/lib/validations";
import type { ProductView } from "@/lib/types";

type RequestQuoteModalProps = {
  product?: ProductView | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  return isDesktop;
}

function QuoteFormBody({
  product,
  onSuccess,
}: {
  product?: ProductView | null;
  onSuccess: () => void;
}) {
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors },
  } = useForm<QuotationFormInput>({
    resolver: zodResolver(quotationFormSchema) as never,
    defaultValues: {
      companyName: "",
      contactName: "",
      email: "",
      phone: "",
      productId: product?.id ?? null,
      applicationScenario: "",
      annualUsage: "",
      sampleRequested: false,
      message: "",
    },
  });

  useEffect(() => {
    setValue("productId", product?.id ?? null);
  }, [product?.id, setValue]);

  const annualUsage = watch("annualUsage");
  const sampleRequested = watch("sampleRequested");

  const onSubmit = async (values: QuotationFormInput) => {
    setSubmitting(true);
    try {
      const result = await createQuotation({
        ...values,
        productId: product?.id ?? null,
      });

      if (!result.success) {
        toast.error(result.error);
        return;
      }

      toast.success(
        "Quote request submitted. Our team will contact you shortly."
      );
      reset();
      onSuccess();
    } catch {
      toast.error("Something went wrong submitting your quote request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
      noValidate
    >
      {product ? (
        <div className="rounded-2xl border border-sage/45 bg-leaf/25 px-4 py-3 text-xs text-charcoal">
          <span className="font-semibold text-forest">Product:</span>{" "}
          {product.name}
        </div>
      ) : null}

      <input type="hidden" {...register("productId")} />

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-company-name"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Company Name *
          </label>
          <Input
            id="quote-company-name"
            {...register("companyName")}
            placeholder="Your company or organization"
            aria-invalid={Boolean(errors.companyName)}
            aria-describedby={
              errors.companyName ? "quote-company-name-error" : undefined
            }
            className="bg-ivory/60"
          />
          {errors.companyName ? (
            <p
              id="quote-company-name-error"
              className="mt-1 text-xs text-destructive"
            >
              {errors.companyName.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="quote-contact-name"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Contact Name *
          </label>
          <Input
            id="quote-contact-name"
            {...register("contactName")}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.contactName)}
            aria-describedby={
              errors.contactName ? "quote-contact-name-error" : undefined
            }
            className="bg-ivory/60"
          />
          {errors.contactName ? (
            <p
              id="quote-contact-name-error"
              className="mt-1 text-xs text-destructive"
            >
              {errors.contactName.message}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="quote-email"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Work Email *
          </label>
          <Input
            id="quote-email"
            type="email"
            {...register("email")}
            placeholder="name@company.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "quote-email-error" : undefined}
            className="bg-ivory/60"
          />
          {errors.email ? (
            <p
              id="quote-email-error"
              className="mt-1 text-xs text-destructive"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="quote-phone"
            className="mb-1 block text-xs font-medium text-charcoal"
          >
            Phone <span className="text-muted-foreground">(optional)</span>
          </label>
          <Input
            id="quote-phone"
            type="tel"
            {...register("phone")}
            placeholder="+1 555 000 0000"
            className="bg-ivory/60"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="quote-application"
          className="mb-1 block text-xs font-medium text-charcoal"
        >
          Application Scenario *
        </label>
        <Textarea
          id="quote-application"
          rows={3}
          {...register("applicationScenario")}
          placeholder="e.g., Food packaging for takeaway, protective shipping inserts..."
          aria-invalid={Boolean(errors.applicationScenario)}
          aria-describedby={
            errors.applicationScenario ? "quote-application-error" : undefined
          }
          className="bg-ivory/60"
        />
        {errors.applicationScenario ? (
          <p
            id="quote-application-error"
            className="mt-1 text-xs text-destructive"
          >
            {errors.applicationScenario.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="quote-annual-usage"
          className="mb-1 block text-xs font-medium text-charcoal"
        >
          Estimated Annual Usage *
        </label>
        <Select
          value={annualUsage}
          onValueChange={(value) =>
            setValue("annualUsage", value ?? "", { shouldValidate: true })
          }
        >
          <SelectTrigger
            id="quote-annual-usage"
            className="w-full bg-ivory/60"
            aria-invalid={Boolean(errors.annualUsage)}
            aria-describedby={
              errors.annualUsage ? "quote-annual-usage-error" : undefined
            }
          >
            <SelectValue placeholder="Select annual volume range" />
          </SelectTrigger>
          <SelectContent>
            {ANNUAL_USAGE_OPTIONS.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {errors.annualUsage ? (
          <p
            id="quote-annual-usage-error"
            className="mt-1 text-xs text-destructive"
          >
            {errors.annualUsage.message}
          </p>
        ) : null}
      </div>

      <div className="flex items-start gap-2.5">
        <Checkbox
          id="quote-sample-requested"
          checked={sampleRequested}
          onCheckedChange={(checked) =>
            setValue("sampleRequested", checked === true)
          }
        />
        <label
          htmlFor="quote-sample-requested"
          className="text-xs leading-snug text-charcoal"
        >
          I need a material sample
        </label>
      </div>

      <div>
        <label
          htmlFor="quote-message"
          className="mb-1 block text-xs font-medium text-charcoal"
        >
          Additional Message{" "}
          <span className="text-muted-foreground">(optional)</span>
        </label>
        <Textarea
          id="quote-message"
          rows={3}
          {...register("message")}
          placeholder="Dimensions, timelines, or documentation requirements..."
          className="bg-ivory/60"
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" disabled={submitting} size="lg" className="w-full sm:w-auto">
          {submitting ? "Submitting..." : "Submit Quote Request"}
        </Button>
      </div>
    </form>
  );
}

export function RequestQuoteModal({
  product,
  open,
  onOpenChange,
}: RequestQuoteModalProps) {
  const isDesktop = useIsDesktop();

  if (isDesktop) {
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto rounded-3xl border border-border bg-white p-6 sm:max-w-xl">
          <DialogHeader className="pr-8">
            <DialogTitle className="font-heading text-xl font-semibold text-charcoal">
              Request a Quote
            </DialogTitle>
            <DialogDescription className="text-sm text-muted-foreground">
              Share your B2B requirements and our team will respond with pricing
              and availability details.
            </DialogDescription>
          </DialogHeader>
          <QuoteFormBody
            product={product}
            onSuccess={() => onOpenChange(false)}
          />
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="bottom"
        className="max-h-[92vh] overflow-y-auto rounded-t-3xl border-t border-border bg-white px-5 pb-8"
      >
        <SheetHeader className="px-0 pt-5 pr-8 text-left">
          <SheetTitle className="font-heading text-lg font-semibold text-charcoal">
            Request a Quote
          </SheetTitle>
          <SheetDescription className="text-xs text-muted-foreground">
            Share your B2B requirements and our team will follow up.
          </SheetDescription>
        </SheetHeader>
        <QuoteFormBody
          product={product}
          onSuccess={() => onOpenChange(false)}
        />
      </SheetContent>
    </Sheet>
  );
}
