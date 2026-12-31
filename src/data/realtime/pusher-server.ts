import "server-only";

import Pusher from "pusher";

import type { Conversation } from "@/domain/entities/conversations/conversation";
import { REALTIME_EVENTS } from "@/domain/interfaces/realtime/realtime-events";
import type { IRealtimePublisher } from "@/domain/interfaces/realtime/realtime-publisher.interface";
import { clientEnv } from "@/lib/env/client";
import { serverEnv } from "@/lib/env/server";
import { logger } from "@/lib/logger";

export const pusherServer = new Pusher({
  appId: clientEnv.NEXT_PUBLIC_APP_ID,
  key: clientEnv.NEXT_PUBLIC_APP_KEY,
  secret: serverEnv.PUSHER_SECRET,
  cluster: clientEnv.NEXT_PUBLIC_PUSHER_CLUSTER,
  useTLS: true,
});

/**
 * The data is already saved when an event is sent, so a failed push is logged
 * rather than reported to the sender as a failed action.
 */
const publish = async (channel: string, event: string, payload: unknown) => {
  try {
    await pusherServer.trigger(channel, event, payload);
  } catch (error) {
    logger.error("Realtime publish failed", { event, error });
  }
};

const emailsOf = (conversation: Conversation) =>
  conversation.users.flatMap(({ email }) => (email ? [email] : []));

const publishToAll = async (
  channels: readonly string[],
  event: string,
  payload: unknown,
) => {
  await Promise.all(
    channels.map((channel) => publish(channel, event, payload)),
  );
};

/** Sends realtime updates through Pusher. */
export const pusherPublisher: IRealtimePublisher = {
  conversationCreated: (conversation) =>
    publishToAll(
      emailsOf(conversation),
      REALTIME_EVENTS.conversationCreated,
      conversation,
    ),
  conversationDeleted: (conversation) =>
    publishToAll(emailsOf(conversation), REALTIME_EVENTS.conversationDeleted, {
      id: conversation.id,
    }),
  conversationUpdated: (memberEmails, update) =>
    publishToAll(memberEmails, REALTIME_EVENTS.conversationUpdated, update),
  messageCreated: (message) =>
    publish(message.conversationId, REALTIME_EVENTS.messageCreated, message),
  messageUpdated: (message) =>
    publish(message.conversationId, REALTIME_EVENTS.messageUpdated, message),
};
