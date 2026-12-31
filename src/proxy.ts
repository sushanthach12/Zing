import { getToken } from "next-auth/jwt";
import { NextResponse, type NextRequest } from "next/server";

import { sessionCookie } from "@/server/session-cookie";

/**
 * Early redirect for visitors with no session cookie. This is a convenience,
 * not the auth check: pages and API routes each verify the session themselves.
 */
export async function proxy(request: NextRequest) {
  const token = await getToken({
    req: request,
    cookieName: sessionCookie.name,
  });
  if (token) return NextResponse.next();

  return NextResponse.redirect(new URL("/sign-in", request.url));
}

export const config = {
  matcher: ["/users/:path*", "/conversations/:path*"],
};
