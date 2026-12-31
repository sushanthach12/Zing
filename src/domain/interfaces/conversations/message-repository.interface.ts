import type { Message } from "@/domain/entities/conversations/message";

export interface IMessageReader {
  /** All messages in a conversation, oldest first. */
  listByConversation(conversationId: string): Promise<readonly Message[]>;
  findLatest(conversationId: string): Promise<Message | null>;
}

export interface IMessageWriter {
  /** Saves the message and marks the conversation as just active. */
  create(input: {
    readonly conversationId: string;
    readonly senderId: string;
    readonly body: string | null;
    readonly image: string | null;
  }): Promise<Message>;
  markSeen(messageId: string, userId: string): Promise<Message>;
}
