import type { ConversationSummary } from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";

/** Adds a message, or replaces the copy already in the list. */
export const upsertMessage = (
  messages: readonly Message[],
  incoming: Message,
): readonly Message[] =>
  messages.some(({ id }) => id === incoming.id)
    ? messages.map((message) =>
        message.id === incoming.id ? incoming : message,
      )
    : [...messages, incoming];

const lastActivity = ({ messages, lastMessageAt }: ConversationSummary) =>
  (messages.at(-1)?.createdAt ?? lastMessageAt).getTime();

/** Most recently active conversation first. */
export const sortByActivity = (
  conversations: readonly ConversationSummary[],
): readonly ConversationSummary[] =>
  conversations.toSorted((a, b) => lastActivity(b) - lastActivity(a));
