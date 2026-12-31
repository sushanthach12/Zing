import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";

export interface ConversationDescription {
  readonly title: string;
  readonly status: string;
  /** The other person in a direct chat. Null for groups. */
  readonly otherUser: User | null;
}

/** Title and status line of a conversation, as the current user sees it. */
export const describeConversation = (
  conversation: Conversation,
  currentUserId: string,
  onlineEmails: ReadonlySet<string>,
): ConversationDescription => {
  if (conversation.isGroup) {
    return {
      title: conversation.name ?? "Group chat",
      status: `${conversation.users.length} members`,
      otherUser: null,
    };
  }

  const otherUser =
    conversation.users.find(({ id }) => id !== currentUserId) ?? null;

  return {
    title: conversation.name ?? otherUser?.name ?? "Deleted account",
    status: onlineEmails.has(otherUser?.email ?? "") ? "Online" : "Offline",
    otherUser,
  };
};
