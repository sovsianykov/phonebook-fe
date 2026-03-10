import { NextRequest, NextResponse } from "next/server";

const publicPaths = ["/login", "/register"];

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get("token");

  const isPublic = publicPaths.some((p) => pathname.startsWith(p));

  // Unauthenticated user trying to access protected route
  if (!token && !isPublic) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  // Authenticated user trying to access auth pages
  if (token && isPublic) {
    return NextResponse.redirect(new URL("/contacts", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Match all paths except static files and api routes
    "/((?!_next/static|_next/image|favicon.ico|apple-touch-icon.png|favicon.png).*)",
  ],
};
