import { isMember } from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";
import {
  notFoundError,
  validationError,
  type DomainError,
} from "@/domain/errors/domain-error";
import type { IConversationReader } from "@/domain/interfaces/conversations/conversation-repository.interface";
import type { IMessageWriter } from "@/domain/interfaces/conversations/message-repository.interface";
import type { IRealtimePublisher } from "@/domain/interfaces/realtime/realtime-publisher.interface";
import { err, ok, type Result } from "@/domain/shared/result";

interface Dependencies {
  readonly conversations: IConversationReader;
  readonly messages: IMessageWriter;
  readonly realtime: IRealtimePublisher;
}

/** Sends a text or image message and notifies every member. */
export const createSendMessage =
  ({ conversations, messages, realtime }: Dependencies) =>
  async (
    userId: string,
    input: {
      readonly conversationId: string;
      readonly body: string | null;
      readonly image: string | null;
    },
  ): Promise<Result<Message, DomainError>> => {
    if (!input.body && !input.image) {
      return err(validationError("Message is empty"));
    }

    const conversation = await conversations.findById(input.conversationId);
    if (!conversation || !isMember(conversation, userId)) {
      return err(notFoundError());
    }

    const message = await messages.create({ ...input, senderId: userId });
    const memberEmails = conversation.users.flatMap(({ email }) =>
      email ? [email] : [],
    );

    await Promise.all([
      realtime.messageCreated(message),
      realtime.conversationUpdated(memberEmails, {
        id: conversation.id,
        messages: [message],
      }),
    ]);

    return ok(message);
  };
