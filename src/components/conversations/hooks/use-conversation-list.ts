"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import {
  conversationRefSchema,
  conversationSchema,
  conversationUpdateSchema,
  getPusherClient,
} from "@/di/browser";
import type { ConversationSummary } from "@/domain/entities/conversations/conversation";
import { REALTIME_EVENTS } from "@/domain/interfaces/realtime/realtime-events";

/** The sidebar's conversations, kept live by the user's own channel. */
export const useConversationList = (
  initial: readonly ConversationSummary[],
  userEmail: string | null,
  openConversationId: string | undefined,
) => {
  const router = useRouter();
  const [conversations, setConversations] = useState(initial);
  const [lastInitial, setLastInitial] = useState(initial);

  // A router refresh delivers a newer list from the server; adopt it.
  if (initial !== lastInitial) {
    setLastInitial(initial);
    setConversations(initial);
  }

  useEffect(() => {
    if (!userEmail) return;
    const channel = getPusherClient().subscribe(userEmail);

    const handleCreated = (payload: unknown) => {
      const conversation = conversationSchema.parse(payload);
      setConversations((current) =>
        current.some(({ id }) => id === conversation.id)
          ? current
          : [{ ...conversation, messages: [] }, ...current],
      );
    };
    const handleUpdated = (payload: unknown) => {
      const { id, messages } = conversationUpdateSchema.parse(payload);
      setConversations((current) =>
        current.map((conversation) =>
          conversation.id === id ? { ...conversation, messages } : conversation,
        ),
      );
    };
    const handleDeleted = (payload: unknown) => {
      const { id } = conversationRefSchema.parse(payload);
      setConversations((current) =>
        current.filter((conversation) => conversation.id !== id),
      );
      if (openConversationId === id) router.replace("/conversations");
    };

    channel.bind(REALTIME_EVENTS.conversationCreated, handleCreated);
    channel.bind(REALTIME_EVENTS.conversationUpdated, handleUpdated);
    channel.bind(REALTIME_EVENTS.conversationDeleted, handleDeleted);

    return () => {
      channel.unbind_all();
      getPusherClient().unsubscribe(userEmail);
    };
  }, [userEmail, openConversationId, router]);

  return conversations;
};
