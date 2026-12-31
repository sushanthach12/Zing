import { expect, it } from "vitest";

import { avatarColor } from "@/components/users/lib/avatar-color";

it("always gives the same person the same colour", () => {
  expect(avatarColor("ben@example.com")).toBe(avatarColor("ben@example.com"));
});

it("spreads people over every colour", () => {
  const colors = Array.from({ length: 200 }, (_, index) =>
    avatarColor(`person${index}@example.com`),
  );

  expect(new Set(colors).size).toBe(8);
});
