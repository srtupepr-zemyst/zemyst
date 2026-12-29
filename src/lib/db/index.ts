// Do NOT import this file in client components — server-only
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import * as schema from "@/lib/db/schema";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error(
    "DATABASE_URL is missing. Set DATABASE_URL in .env.local before importing src/lib/db/index.ts."
  );
}

const sql = neon(databaseUrl);

export const db = drizzle(sql, { schema });

export * from "@/lib/db/schema";
