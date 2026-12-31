"use client";

import Pusher from "pusher-js";

import { ENDPOINTS } from "@/domain/api/endpoints";
import { clientEnv } from "@/lib/env/client";

let client: Pusher | undefined;

/** The browser's single Pusher connection, opened on first use. */
export const getPusherClient = (): Pusher => {
  client ??= new Pusher(clientEnv.NEXT_PUBLIC_APP_KEY, {
    cluster: clientEnv.NEXT_PUBLIC_PUSHER_CLUSTER,
    channelAuthorization: {
      endpoint: ENDPOINTS.realtime.authorize,
      transport: "ajax",
    },
  });
  return client;
};
