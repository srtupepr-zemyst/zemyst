import { NextResponse, type NextRequest } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { customerAuth } from "@/lib/customer-auth";
import { checkRateLimit } from "@/lib/rate-limit";

const handlers = toNextJsHandler(customerAuth);

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function withRateLimit(
  request: NextRequest,
  handler: (req: NextRequest) => Promise<Response>
) {
  const ip = getClientIp(request);
  const result = checkRateLimit(`customer-auth:${ip}`, 10, 60_000);

  if (!result.allowed) {
    return NextResponse.json(
      { error: "Too many authentication requests. Please try again later." },
      {
        status: 429,
        headers: {
          "Retry-After": String(result.retryAfterSeconds),
        },
      }
    );
  }

  return handler(request);
}

export async function GET(request: NextRequest) {
  return withRateLimit(request, handlers.GET);
}

export async function POST(request: NextRequest) {
  return withRateLimit(request, handlers.POST);
}
