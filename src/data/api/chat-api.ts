import { requestJson } from "@/data/http/fetch-http-client";
import {
  conversationSchema,
  messageSchema,
} from "@/data/mappers/conversations/conversation-wire.mapper";
import { ENDPOINTS } from "@/domain/api/endpoints";
import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";

/** Browser calls to the app's own API. Each throws a `DomainError` on failure. */
export const chatApi = {
  register: async (input: {
    name: string;
    email: string;
    password: string;
  }): Promise<void> => {
    await requestJson("POST", ENDPOINTS.auth.register, input);
  },

  updateProfile: async (input: {
    name: string;
    image: string | null;
  }): Promise<void> => {
    await requestJson("POST", ENDPOINTS.users.settings, input);
  },

  openDirect: async (userId: string): Promise<Conversation> =>
    conversationSchema.parse(
      await requestJson("POST", ENDPOINTS.conversations.root, { userId }),
    ),

  createGroup: async (input: {
    name: string;
    memberIds: string[];
  }): Promise<Conversation> =>
    conversationSchema.parse(
      await requestJson("POST", ENDPOINTS.conversations.root, {
        ...input,
        isGroup: true,
      }),
    ),

  deleteConversation: async (id: string): Promise<void> => {
    await requestJson("DELETE", ENDPOINTS.conversations.byId(id));
  },

  markSeen: async (id: string): Promise<void> => {
    await requestJson("POST", ENDPOINTS.conversations.seen(id));
  },

  sendMessage: async (input: {
    conversationId: string;
    message?: string;
    image?: string;
  }): Promise<Message> =>
    messageSchema.parse(
      await requestJson("POST", ENDPOINTS.messages.root, input),
    ),
};
