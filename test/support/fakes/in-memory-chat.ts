import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";
import type { User } from "@/domain/entities/users/user";
import type {
  IConversationReader,
  IConversationWriter,
} from "@/domain/interfaces/conversations/conversation-repository.interface";
import type {
  IMessageReader,
  IMessageWriter,
} from "@/domain/interfaces/conversations/message-repository.interface";
import type { IRealtimePublisher } from "@/domain/interfaces/realtime/realtime-publisher.interface";

export const buildUser = (id: string): User => ({
  id,
  name: id[0]!.toUpperCase() + id.slice(1),
  email: `${id}@example.com`,
  image: null,
  createdAt: new Date("2026-01-01T00:00:00Z"),
});

export const buildMessage = (overrides: Partial<Message> = {}): Message => ({
  id: "m1",
  body: "Hello",
  image: null,
  createdAt: new Date("2026-01-02T10:00:00Z"),
  conversationId: "c1",
  sender: buildUser("ana"),
  seen: [buildUser("ana")],
  ...overrides,
});

export const buildConversation = (
  memberIds: readonly string[],
  overrides: Partial<Conversation> = {},
): Conversation => ({
  id: "c1",
  name: null,
  isGroup: memberIds.length > 2,
  createdAt: new Date("2026-01-01T00:00:00Z"),
  lastMessageAt: new Date("2026-01-01T00:00:00Z"),
  users: memberIds.map(buildUser),
  ...overrides,
});

/** In-memory storage plus a list of the realtime events that were sent. */
export const createInMemoryChat = (seed: readonly Conversation[] = []) => {
  const store = {
    conversations: [...seed],
    messages: [] as Message[],
    events: [] as string[],
  };

  const conversations: IConversationReader & IConversationWriter = {
    findById: async (id) =>
      store.conversations.find((item) => item.id === id) ?? null,
    findDirect: async (a, b) =>
      store.conversations.find(
        ({ isGroup, users }) =>
          !isGroup && [a, b].every((id) => users.some((u) => u.id === id)),
      ) ?? null,
    listForUser: async () => [],
    create: async ({ name, isGroup, memberIds }) => {
      const created = buildConversation(memberIds, {
        id: `c${store.conversations.length + 1}`,
        name: name ?? null,
        isGroup,
      });
      store.conversations.push(created);
      return created;
    },
    delete: async (id) => {
      store.conversations = store.conversations.filter((c) => c.id !== id);
    },
  };

  const messages: IMessageReader & IMessageWriter = {
    listByConversation: async (id) =>
      store.messages.filter((m) => m.conversationId === id),
    findLatest: async (id) =>
      store.messages.filter((m) => m.conversationId === id).at(-1) ?? null,
    create: async ({ conversationId, senderId, body, image }) => {
      const created = buildMessage({
        id: `m${store.messages.length + 1}`,
        conversationId,
        body,
        image,
        sender: buildUser(senderId),
        seen: [buildUser(senderId)],
      });
      store.messages.push(created);
      return created;
    },
    markSeen: async (messageId, userId) => {
      const index = store.messages.findIndex(({ id }) => id === messageId);
      const current = store.messages[index]!;
      const updated = {
        ...current,
        seen: [...current.seen, buildUser(userId)],
      };
      store.messages[index] = updated;
      return updated;
    },
  };

  const record = (event: string) => async () => {
    store.events.push(event);
  };
  const realtime: IRealtimePublisher = {
    conversationCreated: record("conversationCreated"),
    conversationDeleted: record("conversationDeleted"),
    conversationUpdated: async (emails) => {
      store.events.push(`conversationUpdated:${emails.join(",")}`);
    },
    messageCreated: record("messageCreated"),
    messageUpdated: record("messageUpdated"),
  };

  return { store, conversations, messages, realtime };
};
