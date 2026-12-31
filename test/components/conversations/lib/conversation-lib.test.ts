import { describe, expect, it } from "vitest";

import { describeConversation } from "@/components/conversations/lib/describe-conversation";
import {
  sortByActivity,
  upsertMessage,
} from "@/components/conversations/lib/message-list";
import {
  buildConversation,
  buildMessage,
} from "@test/support/fakes/in-memory-chat";

describe("upsertMessage", () => {
  it("does not show a message twice when it arrives twice", () => {
    const list = upsertMessage([], buildMessage());

    expect(upsertMessage(list, buildMessage({ body: "Edited" }))).toEqual([
      buildMessage({ body: "Edited" }),
    ]);
  });
});

describe("sortByActivity", () => {
  it("puts the latest message first", () => {
    const at = (id: string, day: string) => ({
      ...buildConversation(["ana", "ben"], { id }),
      messages: [buildMessage({ createdAt: new Date(day) })],
    });

    expect(
      sortByActivity([at("old", "2026-01-01"), at("new", "2026-02-01")]).map(
        ({ id }) => id,
      ),
    ).toEqual(["new", "old"]);
  });
});

describe("describeConversation", () => {
  it("names the other person and says whether they are online", () => {
    const online = new Set(["ben@example.com"]);

    expect(
      describeConversation(buildConversation(["ana", "ben"]), "ana", online),
    ).toMatchObject({ title: "Ben", status: "Online" });
  });

  it("still works when the other account is gone", () => {
    expect(
      describeConversation(buildConversation(["ana"]), "ana", new Set()),
    ).toMatchObject({ title: "Deleted account", otherUser: null });
  });
});
