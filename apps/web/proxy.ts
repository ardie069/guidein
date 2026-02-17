import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const PUBLIC_ROUTES = ["/", "/about"];
const IS_STEALTH_MODE = process.env.PUBLIC_RELEASE === "true";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname.startsWith("/_next") ||
    pathname.startsWith("/api/waitlist") ||
    pathname.match(/\.(.*)$/)
  ) {
    return NextResponse.next();
  }

  const normalizedPath =
    pathname === "/" ? pathname : pathname.replace(/\/$/, "");

  if (IS_STEALTH_MODE) {
    if (!PUBLIC_ROUTES.includes(normalizedPath)) {
      return NextResponse.redirect(new URL("/", request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
