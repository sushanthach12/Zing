import "server-only";

import type { PrismaClient } from "@prisma/client";

import {
  CONVERSATION_INCLUDE,
  MESSAGE_INCLUDE,
  toConversation,
  toMessage,
} from "@/data/mappers/conversations/conversation.mapper";
import type {
  IConversationReader,
  IConversationWriter,
} from "@/domain/interfaces/conversations/conversation-repository.interface";

const OBJECT_ID = /^[a-f\d]{24}$/i;

/** Conversations stored in MongoDB through Prisma. */
export const createConversationRepository = (
  prisma: PrismaClient,
): IConversationReader & IConversationWriter => ({
  findById: async (id) => {
    // Prisma throws on a malformed id; to callers that is simply "not found".
    if (!OBJECT_ID.test(id)) return null;

    const row = await prisma.conversation.findUnique({
      where: { id },
      include: CONVERSATION_INCLUDE,
    });
    return row && toConversation(row);
  },

  findDirect: async (userId, otherUserId) => {
    const row = await prisma.conversation.findFirst({
      where: {
        OR: [
          { userIds: { equals: [userId, otherUserId] } },
          { userIds: { equals: [otherUserId, userId] } },
        ],
      },
      include: CONVERSATION_INCLUDE,
    });
    return row && toConversation(row);
  },

  listForUser: async (userId) => {
    // The sidebar only shows the newest message, so load just that one.
    const rows = await prisma.conversation.findMany({
      where: { userIds: { has: userId } },
      orderBy: { lastMessageAt: "desc" },
      include: {
        ...CONVERSATION_INCLUDE,
        messages: {
          orderBy: { createdAt: "desc" },
          take: 1,
          include: MESSAGE_INCLUDE,
        },
      },
    });
    return rows.map((row) => ({
      ...toConversation(row),
      messages: row.messages.map(toMessage),
    }));
  },

  create: async ({ name, isGroup, memberIds }) => {
    const row = await prisma.conversation.create({
      data: {
        ...(name && { name }),
        ...(isGroup && { isGroup }),
        users: { connect: memberIds.map((id) => ({ id })) },
      },
      include: CONVERSATION_INCLUDE,
    });
    return toConversation(row);
  },

  delete: async (id) => {
    await prisma.conversation.deleteMany({ where: { id } });
  },
});
