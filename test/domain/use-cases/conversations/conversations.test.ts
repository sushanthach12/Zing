import { describe, expect, it } from "vitest";

import { createCreateGroupConversation } from "@/domain/use-cases/conversations/create-group-conversation.use-case";
import { createDeleteConversation } from "@/domain/use-cases/conversations/delete-conversation.use-case";
import { createGetConversation } from "@/domain/use-cases/conversations/get-conversation.use-case";
import { createMarkConversationSeen } from "@/domain/use-cases/conversations/mark-conversation-seen.use-case";
import { createOpenDirectConversation } from "@/domain/use-cases/conversations/open-direct-conversation.use-case";
import { createSendMessage } from "@/domain/use-cases/conversations/send-message.use-case";
import {
  buildConversation,
  buildUser,
  createInMemoryChat,
} from "@test/support/fakes/in-memory-chat";

const text = { conversationId: "c1", body: "Hi", image: null };

describe("someone who is not in the conversation", () => {
  it("cannot read, post, mark seen or delete", async () => {
    const chat = createInMemoryChat([buildConversation(["ana", "ben"])]);

    const results = await Promise.all([
      createGetConversation(chat)("eve", "c1"),
      createSendMessage(chat)("eve", text),
      createMarkConversationSeen(chat)(buildUser("eve"), "c1"),
      createDeleteConversation(chat)("eve", "c1"),
    ]);

    for (const result of results) {
      expect(result).toMatchObject({ ok: false, error: { code: "NOT_FOUND" } });
    }
    expect(chat.store.conversations).toHaveLength(1);
    expect(chat.store.messages).toHaveLength(0);
    expect(chat.store.events).toEqual([]);
  });
});

describe("sending a message", () => {
  it("saves it and notifies every member", async () => {
    const chat = createInMemoryChat([buildConversation(["ana", "ben"])]);

    const result = await createSendMessage(chat)("ana", text);

    expect(result).toMatchObject({ ok: true, value: { body: "Hi" } });
    expect(chat.store.events).toEqual([
      "messageCreated",
      "conversationUpdated:ana@example.com,ben@example.com",
    ]);
  });

  it("rejects a message with neither text nor a photo", async () => {
    const chat = createInMemoryChat([buildConversation(["ana", "ben"])]);

    const result = await createSendMessage(chat)("ana", { ...text, body: "" });

    expect(result).toMatchObject({ ok: false, error: { code: "VALIDATION" } });
  });
});

describe("marking a conversation seen", () => {
  it("tells the chat once, and only refreshes the reader after that", async () => {
    const chat = createInMemoryChat([buildConversation(["ana", "ben"])]);
    await createSendMessage(chat)("ana", text);
    chat.store.events.length = 0;
    const markSeen = createMarkConversationSeen(chat);

    await markSeen(buildUser("ben"), "c1");
    await markSeen(buildUser("ben"), "c1");

    expect(chat.store.events).toEqual([
      "conversationUpdated:ben@example.com",
      "messageUpdated",
      "conversationUpdated:ben@example.com",
    ]);
    expect(chat.store.messages[0]?.seen.map(({ id }) => id)).toEqual([
      "ana",
      "ben",
    ]);
  });
});

describe("starting conversations", () => {
  it("reuses an existing direct chat", async () => {
    const chat = createInMemoryChat();
    const open = createOpenDirectConversation(chat);

    const first = await open("ana", "ben");
    const second = await open("ben", "ana");

    expect(second.id).toBe(first.id);
    expect(chat.store.events).toEqual(["conversationCreated"]);
  });

  it("creates a group that includes its creator", async () => {
    const chat = createInMemoryChat();

    const result = await createCreateGroupConversation(chat)("ana", {
      name: "Trip",
      memberIds: ["ben", "cam"],
    });

    expect(result.ok && result.value.users.map(({ id }) => id)).toEqual([
      "ben",
      "cam",
      "ana",
    ]);
  });

  it("does not count duplicates or the creator toward the minimum", async () => {
    const chat = createInMemoryChat();

    const result = await createCreateGroupConversation(chat)("ana", {
      name: "Trip",
      memberIds: ["ben", "ben", "ana"],
    });

    expect(result).toMatchObject({ ok: false, error: { code: "VALIDATION" } });
  });
});

describe("deleting a conversation", () => {
  it("removes it and notifies members", async () => {
    const chat = createInMemoryChat([buildConversation(["ana", "ben"])]);

    const result = await createDeleteConversation(chat)("ben", "c1");

    expect(result.ok).toBe(true);
    expect(chat.store.conversations).toHaveLength(0);
    expect(chat.store.events).toEqual(["conversationDeleted"]);
  });
});
