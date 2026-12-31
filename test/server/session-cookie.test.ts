import { expect, it, vi } from "vitest";

import { createSessionCookie } from "@/server/session-cookie";

vi.mock("@/lib/env/server", () => ({ serverEnv: {} }));

it("uses its own cookie name, readable over plain HTTP in development", () => {
  const cookie = createSessionCookie(false);

  expect(cookie.name).toBe("zing.session-token");
  expect(cookie.options).toMatchObject({ httpOnly: true, secure: false });
});

it("is a secure cookie over HTTPS", () => {
  const cookie = createSessionCookie(true);

  expect(cookie.name).toBe("__Secure-zing.session-token");
  expect(cookie.options).toMatchObject({ httpOnly: true, secure: true });
});
