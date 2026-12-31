/** Channel and event names shared by the publisher and the subscribers. */
export const PRESENCE_CHANNEL = "presence-messenger";

export const REALTIME_EVENTS = {
  conversationCreated: "conversation:new",
  conversationUpdated: "conversation:update",
  conversationDeleted: "conversation:delete",
  messageCreated: "messages:new",
  messageUpdated: "message:update",
} as const;
