import type { Message } from "@/domain/entities/conversations/message";
import type { User } from "@/domain/entities/users/user";

/** A direct or group chat with its members. */
export interface Conversation {
  readonly id: string;
  readonly name: string | null;
  readonly isGroup: boolean;
  readonly createdAt: Date;
  readonly lastMessageAt: Date;
  readonly users: readonly User[];
}

/** A conversation as listed in the sidebar; `messages` is oldest first. */
export interface ConversationSummary extends Conversation {
  readonly messages: readonly Message[];
}

/** Whether the user belongs to the conversation. */
export const isMember = (conversation: Conversation, userId: string): boolean =>
  conversation.users.some((user) => user.id === userId);
