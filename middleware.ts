import { NextRequest, NextResponse } from "next/server";

export function middleware(request: NextRequest) {
  const response = NextResponse.next();

  // Security Headers
  response.headers.set("X-Frame-Options", "DENY");
  response.headers.set("X-Content-Type-Options", "nosniff");
  response.headers.set("Referrer-Policy", "strict-origin-when-cross-origin");
  response.headers.set(
    "Permissions-Policy",
    "camera=(), microphone=(), geolocation=()"
  );

  // Optional Custom Header
  response.headers.set("X-Powered-By", "The History Project");

  return response;
}

export const config = {
  matcher: [
    /*
     * Apply middleware to all routes except:
     * - API routes
     * - Next.js internal assets
     * - Image optimization
     * - Favicon
     * - Static files
     */
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\..*).*)",
  ],
};