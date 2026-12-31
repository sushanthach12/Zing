import "server-only";

import { createBcryptPasswordHasher } from "@/data/auth/bcrypt-password-hasher";
import { prisma } from "@/data/prisma-client";
import { pusherPublisher } from "@/data/realtime/pusher-server";
import { createConversationRepository } from "@/data/repositories/conversations/conversation-repository";
import { createMessageRepository } from "@/data/repositories/conversations/message-repository";
import { createUserRepository } from "@/data/repositories/users/user-repository";
import { createAuthenticateUser } from "@/domain/use-cases/auth/authenticate-user.use-case";
import { createRegisterUser } from "@/domain/use-cases/auth/register-user.use-case";
import { createCreateGroupConversation } from "@/domain/use-cases/conversations/create-group-conversation.use-case";
import { createDeleteConversation } from "@/domain/use-cases/conversations/delete-conversation.use-case";
import { createGetConversation } from "@/domain/use-cases/conversations/get-conversation.use-case";
import { createMarkConversationSeen } from "@/domain/use-cases/conversations/mark-conversation-seen.use-case";
import { createOpenDirectConversation } from "@/domain/use-cases/conversations/open-direct-conversation.use-case";
import { createSendMessage } from "@/domain/use-cases/conversations/send-message.use-case";
import { createUpdateProfile } from "@/domain/use-cases/users/update-profile.use-case";
import { serverEnv } from "@/lib/env/server";

const users = createUserRepository(prisma);
const conversations = createConversationRepository(prisma);
const messages = createMessageRepository(prisma);
const hasher = createBcryptPasswordHasher(serverEnv.CRYPTO_SECRET);
const realtime = pusherPublisher;

/**
 * Server composition root: the only place that connects use-cases to their
 * implementations. Everything here is stateless; never hold request data.
 */
export const container = {
  users,
  conversations,
  authenticateUser: createAuthenticateUser({ accounts: users, hasher }),
  registerUser: createRegisterUser({ accounts: users, hasher }),
  updateProfile: createUpdateProfile({ users }),
  getConversation: createGetConversation({ conversations, messages }),
  openDirectConversation: createOpenDirectConversation({
    conversations,
    realtime,
  }),
  createGroupConversation: createCreateGroupConversation({
    conversations,
    realtime,
  }),
  deleteConversation: createDeleteConversation({ conversations, realtime }),
  sendMessage: createSendMessage({ conversations, messages, realtime }),
  markConversationSeen: createMarkConversationSeen({
    conversations,
    messages,
    realtime,
  }),
} as const;
