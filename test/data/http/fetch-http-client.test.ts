import { afterEach, describe, expect, it, vi } from "vitest";

import { requestJson } from "@/data/http/fetch-http-client";

const respondWith = (response: Response | Error) =>
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => {
      if (response instanceof Error) throw response;
      return response;
    }),
  );

afterEach(() => vi.unstubAllGlobals());

describe("requestJson", () => {
  it("returns parsed JSON, and undefined for an empty body", async () => {
    respondWith(Response.json({ id: "1" }));
    expect(await requestJson("POST", "/x", {})).toEqual({ id: "1" });

    respondWith(new Response(null, { status: 204 }));
    expect(await requestJson("DELETE", "/x")).toBeUndefined();
  });

  it("throws the server's message for an expected failure", async () => {
    respondWith(new Response("User already exists", { status: 409 }));

    await expect(requestJson("POST", "/x", {})).rejects.toMatchObject({
      code: "CONFLICT",
      message: "User already exists",
    });
  });

  it.each([
    new Response("secret stack trace", { status: 500 }),
    new TypeError("Failed to fetch"),
  ])("stays generic when the server or network breaks", async (failure) => {
    respondWith(failure);

    await expect(requestJson("POST", "/x", {})).rejects.toMatchObject({
      code: "NETWORK",
      message: "Something went wrong. Please try again.",
    });
  });
});
