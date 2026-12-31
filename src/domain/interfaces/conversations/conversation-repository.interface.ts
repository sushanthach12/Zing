import type {
  Conversation,
  ConversationSummary,
} from "@/domain/entities/conversations/conversation";

export interface IConversationReader {
  findById(id: string): Promise<Conversation | null>;
  findDirect(userId: string, otherUserId: string): Promise<Conversation | null>;
  /** The user's conversations, most recently active first. */
  listForUser(userId: string): Promise<readonly ConversationSummary[]>;
}

export interface IConversationWriter {
  create(input: {
    readonly name?: string;
    readonly isGroup: boolean;
    readonly memberIds: readonly string[];
  }): Promise<Conversation>;
  delete(id: string): Promise<void>;
}
