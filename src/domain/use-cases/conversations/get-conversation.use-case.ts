import {
  isMember,
  type Conversation,
} from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";
import { notFoundError, type DomainError } from "@/domain/errors/domain-error";
import type { IConversationReader } from "@/domain/interfaces/conversations/conversation-repository.interface";
import type { IMessageReader } from "@/domain/interfaces/conversations/message-repository.interface";
import { err, ok, type Result } from "@/domain/shared/result";

interface Dependencies {
  readonly conversations: IConversationReader;
  readonly messages: IMessageReader;
}

/** Loads a conversation and its messages, for members only. */
export const createGetConversation =
  ({ conversations, messages }: Dependencies) =>
  async (
    userId: string,
    conversationId: string,
  ): Promise<
    Result<
      {
        readonly conversation: Conversation;
        readonly messages: readonly Message[];
      },
      DomainError
    >
  > => {
    const conversation = await conversations.findById(conversationId);

    if (!conversation || !isMember(conversation, userId)) {
      return err(notFoundError());
    }

    return ok({
      conversation,
      messages: await messages.listByConversation(conversationId),
    });
  };
