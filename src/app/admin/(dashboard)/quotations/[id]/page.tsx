import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { Badge } from "@/components/ui/badge";
import { QuotationStatusControls } from "@/components/admin/QuotationStatusControls";
import { getAdminQuotationById } from "@/lib/db/queries/admin";

export const metadata: Metadata = {
  title: "Quotation Details — Admin",
};

export default async function AdminQuotationDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const record = await getAdminQuotationById(id);

  if (!record) {
    notFound();
  }

  const { quotation, linkedProduct } = record;

  return (
    <div className="space-y-6">
      <div>
        <Link
          href="/admin/quotations"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-forest hover:underline"
        >
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            strokeWidth={2}
            className="size-3.5"
            aria-hidden="true"
          />
          Back to Quotations
        </Link>
        <div className="mt-2 flex flex-wrap items-center gap-3">
          <h1 className="font-heading text-2xl font-semibold text-charcoal">
            {quotation.company_name}
          </h1>
          <Badge variant="outline" className="border-sage text-forest">
            {quotation.status}
          </Badge>
        </div>
      </div>

      <div className="space-y-6 rounded-3xl border border-border bg-white p-6">
        <dl className="grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs font-semibold text-forest uppercase">
              Contact Name
            </dt>
            <dd className="mt-1 text-sm text-charcoal">
              {quotation.contact_name}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-forest uppercase">
              Email / Phone
            </dt>
            <dd className="mt-1 text-sm text-charcoal">
              {quotation.email}
              {quotation.phone ? ` · ${quotation.phone}` : ""}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-forest uppercase">
              Annual Usage
            </dt>
            <dd className="mt-1 text-sm text-charcoal">
              {quotation.annual_usage || "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold text-forest uppercase">
              Sample Requested
            </dt>
            <dd className="mt-1 text-sm text-charcoal">
              {quotation.sample_requested ? "Yes" : "No"}
            </dd>
          </div>
          {linkedProduct ? (
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-forest uppercase">
                Referenced Product
              </dt>
              <dd className="mt-1 text-sm">
                <Link
                  href={`/products/${linkedProduct.slug}`}
                  className="font-medium text-forest hover:underline"
                >
                  {linkedProduct.name}
                </Link>
              </dd>
            </div>
          ) : null}
          <div className="sm:col-span-2">
            <dt className="text-xs font-semibold text-forest uppercase">
              Application Scenario
            </dt>
            <dd className="mt-1 whitespace-pre-line text-sm text-charcoal">
              {quotation.application_scenario || "—"}
            </dd>
          </div>
          {quotation.message ? (
            <div className="sm:col-span-2">
              <dt className="text-xs font-semibold text-forest uppercase">
                Additional Message
              </dt>
              <dd className="mt-1 whitespace-pre-line text-sm text-muted-foreground">
                {quotation.message}
              </dd>
            </div>
          ) : null}
        </dl>

        <div className="border-t border-border pt-6">
          <QuotationStatusControls
            quotationId={quotation.id}
            initialStatus={quotation.status}
          />
        </div>
      </div>
    </div>
  );
}
