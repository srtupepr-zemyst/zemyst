export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000";

export const SITE_NAME = "Zemyst";

export const SITE_DESCRIPTION =
  "Zemyst develops sustainable, plant-fiber materials and biodegradable alternatives grounded in honest sourcing, transparent testing status, and practical applications.";

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
  }).format(amount);
}
