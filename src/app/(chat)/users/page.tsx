import type { Metadata } from "next";

import { NoChatSelected } from "@/components/shared/states/no-chat-selected";
import { verifySession } from "@/server/session";

export const metadata: Metadata = { title: "People" };

export default async function UsersPage() {
  await verifySession();
  return (
    <NoChatSelected
      title="Who do you want to talk to?"
      hint="Choose someone from the list to open your chat with them."
    />
  );
}
