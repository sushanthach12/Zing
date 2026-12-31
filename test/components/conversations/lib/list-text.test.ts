import { expect, it } from "vitest";

import {
  formatActivity,
  formatDay,
} from "@/components/conversations/lib/format-activity";
import { previewMessage } from "@/components/conversations/lib/preview-message";
import { includesText } from "@/lib/utils";
import { buildMessage, buildUser } from "@test/support/fakes/in-memory-chat";

const now = new Date(2026, 5, 17, 12, 0);

it("shortens times by age", () => {
  expect(formatActivity(new Date(2026, 5, 17, 9, 5), now)).toBe("9:05 AM");
  expect(formatActivity(new Date(2026, 5, 16, 23, 59), now)).toBe("Yesterday");
  expect(formatActivity(new Date(2026, 5, 14, 9, 0), now)).toBe("Sunday");
  expect(formatActivity(new Date(2026, 4, 2, 9, 0), now)).toBe("2 May 2026");
});

it("names the day", () => {
  expect(formatDay(new Date(2026, 5, 17, 0, 1), now)).toBe("Today");
  expect(formatDay(new Date(2026, 5, 10), now)).toBe("Wednesday, 10 June 2026");
});

it("names the sender only where it is unclear", () => {
  const message = buildMessage({ sender: buildUser("ben") });
  const preview = (currentUserId: string, isGroup: boolean) =>
    previewMessage(message, { currentUserId, isGroup });

  expect(preview("ben", false)).toBe("You: Hello");
  expect(preview("ana", false)).toBe("Hello");
  expect(preview("ana", true)).toBe("Ben: Hello");
});

it("searches without regard to case or outer spaces", () => {
  expect(includesText("Maya Costa", " costa ")).toBe(true);
  expect(includesText("Maya Costa", "ben")).toBe(false);
});
