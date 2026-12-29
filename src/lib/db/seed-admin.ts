import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { neon } from "@neondatabase/serverless";
import { drizzle } from "drizzle-orm/neon-http";
import { eq } from "drizzle-orm";
import { hashPassword } from "better-auth/crypto";
import * as schema from "./schema";

function loadEnvLocal() {
  const envPath = path.join(process.cwd(), ".env.local");
  if (!fs.existsSync(envPath)) return;

  for (const line of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
    if (match && !process.env[match[1]]) {
      process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

async function seedAdmin() {
  loadEnvLocal();

  const databaseUrl = process.env.DATABASE_URL;
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not set in .env.local.");
  }
  if (!adminEmail || !adminPassword) {
    throw new Error("ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env.local.");
  }

  const sql = neon(databaseUrl);
  const db = drizzle(sql, { schema });

  const existingAdmin = await db
    .select({ id: schema.users.id, email: schema.users.email })
    .from(schema.users)
    .where(eq(schema.users.role, "admin"))
    .limit(1);

  if (existingAdmin.length > 0) {
    console.log("Admin already exists — skipping");
    return;
  }

  const existingByEmail = await db
    .select({ id: schema.users.id })
    .from(schema.users)
    .where(eq(schema.users.email, adminEmail))
    .limit(1);

  if (existingByEmail.length > 0) {
    console.log("Admin already exists — skipping");
    return;
  }

  const userId = crypto.randomUUID();
  const accountId = crypto.randomUUID();
  const passwordHash = await hashPassword(adminPassword);

  await db.batch([
    db.insert(schema.users).values({
      id: userId,
      email: adminEmail,
      name: "Admin",
      email_verified: true,
      role: "admin",
    }),
    db.insert(schema.accounts).values({
      id: accountId,
      user_id: userId,
      provider_id: "credential",
      account_id: userId,
      password: passwordHash,
    }),
  ]);

  console.log(`Seeded admin: ${adminEmail}`);
}

seedAdmin().catch((err) => {
  console.error("Seed admin failed:", err);
  process.exit(1);
});
