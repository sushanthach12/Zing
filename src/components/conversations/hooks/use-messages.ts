"use client";

import { useMutation } from "@tanstack/react-query";
import { useCallback, useEffect, useState } from "react";

import { upsertMessage } from "@/components/conversations/lib/message-list";
import { chatApi, getPusherClient, messageSchema } from "@/di/browser";
import type { Message } from "@/domain/entities/conversations/message";
import { REALTIME_EVENTS } from "@/domain/interfaces/realtime/realtime-events";

// Read receipts are best effort: a missed one is corrected by the next.
const markSeen = (conversationId: string) => {
  chatApi.markSeen(conversationId).catch(() => undefined);
};

/** Messages of the open conversation, kept live, plus sending. */
export const useMessages = (
  conversationId: string,
  initialMessages: readonly Message[],
) => {
  const [messages, setMessages] = useState(initialMessages);

  const receive = useCallback(
    (message: Message) =>
      setMessages((current) => upsertMessage(current, message)),
    [],
  );

  useEffect(() => {
    const channel = getPusherClient().subscribe(conversationId);
    markSeen(conversationId);

    channel.bind(REALTIME_EVENTS.messageCreated, (payload: unknown) => {
      receive(messageSchema.parse(payload));
      markSeen(conversationId);
    });
    channel.bind(REALTIME_EVENTS.messageUpdated, (payload: unknown) =>
      receive(messageSchema.parse(payload)),
    );

    return () => {
      channel.unbind_all();
      getPusherClient().unsubscribe(conversationId);
    };
  }, [conversationId, receive]);

  const { mutate, isPending } = useMutation({
    mutationFn: chatApi.sendMessage,
    // The live event brings the same message; whichever is second replaces it.
    onSuccess: receive,
  });

  return {
    messages,
    isSending: isPending,
    sendText: (message: string, onFailed: () => void) =>
      mutate({ conversationId, message }, { onError: onFailed }),
    sendImage: (image: string) => mutate({ conversationId, image }),
  };
};
