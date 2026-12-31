import "server-only";

import type { CookieOption } from "next-auth";

import { serverEnv } from "@/lib/env/server";

/**
 * Session cookie settings. Browsers share cookies between localhost ports, so
 * NextAuth's default name would pick up sessions from other apps.
 */
export const createSessionCookie = (isSecure: boolean): CookieOption => ({
  name: `${isSecure ? "__Secure-" : ""}zing.session-token`,
  options: { httpOnly: true, sameSite: "lax", path: "/", secure: isSecure },
});

/** Shared by NextAuth and the proxy, which must read the same cookie. */
export const sessionCookie = createSessionCookie(
  Boolean(serverEnv.VERCEL ?? serverEnv.NEXTAUTH_URL?.startsWith("https://")),
);
