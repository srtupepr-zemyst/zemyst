// Do NOT import this file in client components — server-only
import { headers } from "next/headers";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { nextCookies } from "better-auth/next-js";
import { db } from "@/lib/db";
import * as schema from "@/lib/db/schema";

const customerBaseURL =
  process.env.CUSTOMER_BETTER_AUTH_URL?.replace(/\/$/, "") ||
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "http://localhost:3000";

/**
 * Separate better-auth instance for END-USER (consumer) accounts.
 * Admin auth remains untouched in src/lib/auth.ts.
 *
 * Schema mapping approach:
 * Pass explicit table references to drizzleAdapter (`user -> customers`,
 * `session -> customerSessions`, `account -> customerAccounts`,
 * `verification -> customerVerifications`) combined with `modelName` and
 * `fields` mappings so better-auth operates directly on the snake_case
 * consumer tables and `customer_id` foreign keys without touching admin tables.
 */
export const customerAuth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
    schema: {
      customers: schema.customers,
      customer_sessions: schema.customerSessions,
      customer_accounts: schema.customerAccounts,
      customer_verifications: schema.customerVerifications,
    },
  }),
  secret: process.env.CUSTOMER_BETTER_AUTH_SECRET,
  baseURL: customerBaseURL,
  basePath: "/api/customer-auth",
  trustedOrigins: [customerBaseURL],
  emailAndPassword: {
    enabled: true,
    // Email verification and password reset are deferred to Stage 5 (Resend).
  },
  advanced: {
    cookiePrefix: "zemyst_customer",
  },
  user: {
    modelName: "customers",
    fields: {
      emailVerified: "email_verified",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  session: {
    modelName: "customer_sessions",
    expiresIn: 60 * 60 * 24 * 30, // 30 days
    updateAge: 60 * 60 * 24, // sliding renewal when older than 1 day
    fields: {
      userId: "customer_id",
      expiresAt: "expires_at",
      ipAddress: "ip_address",
      userAgent: "user_agent",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  account: {
    modelName: "customer_accounts",
    fields: {
      userId: "customer_id",
      providerId: "provider_id",
      accountId: "account_id",
      accessToken: "access_token",
      refreshToken: "refresh_token",
      idToken: "id_token",
      accessTokenExpiresAt: "access_token_expires_at",
      refreshTokenExpiresAt: "refresh_token_expires_at",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  verification: {
    modelName: "customer_verifications",
    fields: {
      expiresAt: "expires_at",
      createdAt: "created_at",
      updatedAt: "updated_at",
    },
  },
  plugins: [nextCookies()],
});

export async function getCustomerSession() {
  try {
    return await customerAuth.api.getSession({
      headers: await headers(),
    });
  } catch (error) {
    console.error("getCustomerSession error:", error);
    return null;
  }
}
