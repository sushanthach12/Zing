import type { Conversation } from "@/domain/entities/conversations/conversation";
import type {
  IConversationReader,
  IConversationWriter,
} from "@/domain/interfaces/conversations/conversation-repository.interface";
import type { IRealtimePublisher } from "@/domain/interfaces/realtime/realtime-publisher.interface";

interface Dependencies {
  readonly conversations: IConversationReader & IConversationWriter;
  readonly realtime: IRealtimePublisher;
}

/** Returns the existing chat between two people, or starts one. */
export const createOpenDirectConversation =
  ({ conversations, realtime }: Dependencies) =>
  async (userId: string, otherUserId: string): Promise<Conversation> => {
    const existing = await conversations.findDirect(userId, otherUserId);
    if (existing) return existing;

    const conversation = await conversations.create({
      isGroup: false,
      memberIds: [userId, otherUserId],
    });
    await realtime.conversationCreated(conversation);

    return conversation;
  };
