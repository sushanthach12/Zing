"use client";

import type { Members } from "pusher-js";
import { useEffect } from "react";

import { getPusherClient } from "@/di/browser";
import { PRESENCE_CHANNEL } from "@/domain/interfaces/realtime/realtime-events";
import { usePresenceStore } from "@/store/use-presence-store";

/** Joins the presence channel and keeps the online list current. */
export const usePresence = () => {
  const { setAll, add, remove } = usePresenceStore.getState();

  useEffect(() => {
    const channel = getPusherClient().subscribe(PRESENCE_CHANNEL);

    channel.bind("pusher:subscription_succeeded", (members: Members) => {
      const emails: string[] = [];
      members.each((member: { id: string }) => emails.push(member.id));
      setAll(emails);
    });
    channel.bind("pusher:member_added", (member: { id: string }) =>
      add(member.id),
    );
    channel.bind("pusher:member_removed", (member: { id: string }) =>
      remove(member.id),
    );

    return () => {
      channel.unbind_all();
      getPusherClient().unsubscribe(PRESENCE_CHANNEL);
    };
  }, [setAll, add, remove]);
};
