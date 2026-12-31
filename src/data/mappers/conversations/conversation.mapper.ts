import { toUser, USER_SELECT } from "@/data/mappers/users/user.mapper";
import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";
import type { User } from "@/domain/entities/users/user";

export const CONVERSATION_INCLUDE = { users: { select: USER_SELECT } } as const;

export const MESSAGE_INCLUDE = {
  sender: { select: USER_SELECT },
  seen: { select: USER_SELECT },
} as const;

interface ConversationRow {
  id: string;
  name: string | null;
  isGroup: boolean | null;
  createdAt: Date;
  lastMessageAt: Date;
  users: User[];
}

interface MessageRow {
  id: string;
  body: string | null;
  image: string | null;
  createdAt: Date;
  conversationId: string;
  sender: User;
  seen: User[];
}

/** Database row to entity. Older direct chats store `isGroup` as null. */
export const toConversation = (row: ConversationRow): Conversation => ({
  id: row.id,
  name: row.name,
  isGroup: row.isGroup ?? false,
  createdAt: row.createdAt,
  lastMessageAt: row.lastMessageAt,
  users: row.users.map(toUser),
});

/** Database row to entity. */
export const toMessage = (row: MessageRow): Message => ({
  id: row.id,
  body: row.body,
  image: row.image,
  createdAt: row.createdAt,
  conversationId: row.conversationId,
  sender: toUser(row.sender),
  seen: row.seen.map(toUser),
});
