import { NextResponse, type NextRequest } from "next/server";
import { getSessionCookie } from "better-auth/cookies";

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Admin route protection (Stage 4 — separate cookie prefix "zemyst")
  if (pathname.startsWith("/admin")) {
    if (pathname === "/admin/login" || pathname.startsWith("/admin/login/")) {
      return NextResponse.next();
    }

    const adminSessionCookie = getSessionCookie(request, {
      cookiePrefix: "zemyst",
    });

    if (!adminSessionCookie) {
      const loginUrl = new URL("/admin/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  // Consumer route protection (Stage 4.5 — separate cookie prefix "zemyst_customer")
  const customerSessionCookie = getSessionCookie(request, {
    cookiePrefix: "zemyst_customer",
  });

  if (pathname.startsWith("/account")) {
    if (!customerSessionCookie) {
      const loginUrl = new URL("/login", request.url);
      loginUrl.searchParams.set("from", pathname);
      return NextResponse.redirect(loginUrl);
    }

    return NextResponse.next();
  }

  if (pathname === "/login" || pathname === "/signup") {
    if (customerSessionCookie) {
      return NextResponse.redirect(new URL("/account", request.url));
    }

    return NextResponse.next();
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*", "/login", "/signup"],
};
