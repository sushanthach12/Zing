import type { Metadata } from "next";

import { NoChatSelected } from "@/components/shared/states/no-chat-selected";
import { verifySession } from "@/server/session";

export const metadata: Metadata = { title: "Messages" };

export default async function ConversationsPage() {
  await verifySession();
  return <NoChatSelected />;
}
