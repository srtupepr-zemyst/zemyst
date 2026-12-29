"use server";

import { db } from "@/lib/db";
import { quotations } from "@/lib/db/schema";
import {
  quotationInsertSchema,
  type QuotationFormInput,
} from "@/lib/validations";

export type CreateQuotationResult =
  | { success: true; quotationId: string }
  | { success: false; error: string };

export async function createQuotation(
  input: QuotationFormInput
): Promise<CreateQuotationResult> {
  const parsed = quotationInsertSchema.safeParse({
    company_name: input.companyName,
    contact_name: input.contactName,
    email: input.email,
    phone: input.phone ?? "",
    product_id: input.productId ?? null,
    application_scenario: input.applicationScenario,
    annual_usage: input.annualUsage,
    sample_requested: Boolean(input.sampleRequested),
    message: input.message ?? "",
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return {
      success: false,
      error: firstIssue?.message ?? "Please check your quote request details.",
    };
  }

  try {
    const [inserted] = await db
      .insert(quotations)
      .values({
        company_name: parsed.data.company_name,
        contact_name: parsed.data.contact_name,
        email: parsed.data.email,
        phone: parsed.data.phone,
        product_id: parsed.data.product_id ?? null,
        application_scenario: parsed.data.application_scenario,
        annual_usage: parsed.data.annual_usage,
        sample_requested: parsed.data.sample_requested,
        message: parsed.data.message,
        status: "new",
      })
      .returning({ id: quotations.id });

    return { success: true, quotationId: inserted.id };
  } catch (error) {
    console.error("createQuotation error:", error);
    return {
      success: false,
      error: "Unable to submit your quote request right now. Please try again.",
    };
  }
}
