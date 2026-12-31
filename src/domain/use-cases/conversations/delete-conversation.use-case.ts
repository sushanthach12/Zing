import { isMember } from "@/domain/entities/conversations/conversation";
import { notFoundError, type DomainError } from "@/domain/errors/domain-error";
import type {
  IConversationReader,
  IConversationWriter,
} from "@/domain/interfaces/conversations/conversation-repository.interface";
import type { IRealtimePublisher } from "@/domain/interfaces/realtime/realtime-publisher.interface";
import { err, ok, type Result } from "@/domain/shared/result";

interface Dependencies {
  readonly conversations: IConversationReader & IConversationWriter;
  readonly realtime: IRealtimePublisher;
}

/** Deletes a conversation for every member. Any member may do this. */
export const createDeleteConversation =
  ({ conversations, realtime }: Dependencies) =>
  async (
    userId: string,
    conversationId: string,
  ): Promise<Result<void, DomainError>> => {
    const conversation = await conversations.findById(conversationId);

    if (!conversation || !isMember(conversation, userId)) {
      return err(notFoundError());
    }

    await conversations.delete(conversationId);
    await realtime.conversationDeleted(conversation);

    return ok(undefined);
  };
