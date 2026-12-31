import "server-only";

import type { PrismaClient } from "@prisma/client";

import {
  MESSAGE_INCLUDE,
  toMessage,
} from "@/data/mappers/conversations/conversation.mapper";
import type {
  IMessageReader,
  IMessageWriter,
} from "@/domain/interfaces/conversations/message-repository.interface";

/** Messages stored in MongoDB through Prisma. */
export const createMessageRepository = (
  prisma: PrismaClient,
): IMessageReader & IMessageWriter => ({
  listByConversation: async (conversationId) => {
    const rows = await prisma.message.findMany({
      where: { conversationId },
      orderBy: { createdAt: "asc" },
      include: MESSAGE_INCLUDE,
    });
    return rows.map(toMessage);
  },

  findLatest: async (conversationId) => {
    const row = await prisma.message.findFirst({
      where: { conversationId },
      orderBy: { createdAt: "desc" },
      include: MESSAGE_INCLUDE,
    });
    return row && toMessage(row);
  },

  create: async ({ conversationId, senderId, body, image }) => {
    const row = await prisma.message.create({
      data: {
        body,
        image,
        conversation: { connect: { id: conversationId } },
        sender: { connect: { id: senderId } },
        seen: { connect: { id: senderId } },
      },
      include: MESSAGE_INCLUDE,
    });
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { lastMessageAt: row.createdAt },
    });
    return toMessage(row);
  },

  markSeen: async (messageId, userId) => {
    const row = await prisma.message.update({
      where: { id: messageId },
      data: { seen: { connect: { id: userId } } },
      include: MESSAGE_INCLUDE,
    });
    return toMessage(row);
  },
});
