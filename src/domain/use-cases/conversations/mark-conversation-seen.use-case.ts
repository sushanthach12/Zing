import { isMember } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";
import { notFoundError, type DomainError } from "@/domain/errors/domain-error";
import type { IConversationReader } from "@/domain/interfaces/conversations/conversation-repository.interface";
import type {
  IMessageReader,
  IMessageWriter,
} from "@/domain/interfaces/conversations/message-repository.interface";
import type { IRealtimePublisher } from "@/domain/interfaces/realtime/realtime-publisher.interface";
import { err, ok, type Result } from "@/domain/shared/result";

interface Dependencies {
  readonly conversations: IConversationReader;
  readonly messages: IMessageReader & IMessageWriter;
  readonly realtime: IRealtimePublisher;
}

/** Records that the user has read up to the newest message. */
export const createMarkConversationSeen =
  ({ conversations, messages, realtime }: Dependencies) =>
  async (
    user: User,
    conversationId: string,
  ): Promise<Result<void, DomainError>> => {
    const conversation = await conversations.findById(conversationId);
    if (!conversation || !isMember(conversation, user.id)) {
      return err(notFoundError());
    }

    const latest = await messages.findLatest(conversationId);
    if (!latest) return ok(undefined);

    const alreadySeen = latest.seen.some(({ id }) => id === user.id);
    const message = alreadySeen
      ? latest
      : await messages.markSeen(latest.id, user.id);

    if (user.email) {
      await realtime.conversationUpdated([user.email], {
        id: conversationId,
        messages: [message],
      });
    }
    if (!alreadySeen) await realtime.messageUpdated(message);

    return ok(undefined);
  };
