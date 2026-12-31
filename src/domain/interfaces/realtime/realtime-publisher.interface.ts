import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";

/** Sidebar refresh: the conversation and its newest message. */
export interface ConversationUpdate {
  readonly id: string;
  readonly messages: readonly Message[];
}

/** Pushes changes to connected members. */
export interface IRealtimePublisher {
  conversationCreated(conversation: Conversation): Promise<void>;
  conversationDeleted(conversation: Conversation): Promise<void>;
  conversationUpdated(
    memberEmails: readonly string[],
    update: ConversationUpdate,
  ): Promise<void>;
  messageCreated(message: Message): Promise<void>;
  messageUpdated(message: Message): Promise<void>;
}
