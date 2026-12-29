"use client";

import { createAuthClient } from "better-auth/react";

export const customerAuthClient = createAuthClient({
  baseURL:
    typeof window !== "undefined"
      ? window.location.origin
      : process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  basePath: "/api/customer-auth",
});

export const { signIn, signUp, signOut, useSession } = customerAuthClient;
