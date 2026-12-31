import type { Conversation } from "@/domain/entities/conversations/conversation";
import {
  validationError,
  type DomainError,
} from "@/domain/errors/domain-error";
import type { IConversationWriter } from "@/domain/interfaces/conversations/conversation-repository.interface";
import type { IRealtimePublisher } from "@/domain/interfaces/realtime/realtime-publisher.interface";
import { err, ok, type Result } from "@/domain/shared/result";

/** Fewest people, besides the creator, that make a group. */
export const MIN_GROUP_INVITEES = 2;

interface Dependencies {
  readonly conversations: IConversationWriter;
  readonly realtime: IRealtimePublisher;
}

/** Creates a named group that includes its creator. */
export const createCreateGroupConversation =
  ({ conversations, realtime }: Dependencies) =>
  async (
    userId: string,
    input: { readonly name: string; readonly memberIds: readonly string[] },
  ): Promise<Result<Conversation, DomainError>> => {
    const invitees = new Set(input.memberIds.filter((id) => id !== userId));

    if (!input.name.trim() || invitees.size < MIN_GROUP_INVITEES) {
      return err(
        validationError("Add a group name and at least 2 other people"),
      );
    }

    const conversation = await conversations.create({
      name: input.name,
      isGroup: true,
      memberIds: [...invitees, userId],
    });
    await realtime.conversationCreated(conversation);

    return ok(conversation);
  };
