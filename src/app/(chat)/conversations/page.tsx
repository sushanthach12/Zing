import type { Metadata } from "next";
import Link from "next/link";

import { UserPlusIcon } from "@/components/icons";
import { NoChatSelected } from "@/components/shared/states/no-chat-selected";
import { Button } from "@/components/ui/button";
import { verifySession } from "@/server/session";

export const metadata: Metadata = { title: "Messages" };

export default async function ConversationsPage() {
  await verifySession();
  return (
    <NoChatSelected
      title="Pick up a conversation"
      hint="Open a chat from the list, or find someone new to message."
      action={
        <Button asChild variant="outline">
          <Link href="/users">
            <UserPlusIcon />
            Find someone
          </Link>
        </Button>
      }
    />
  );
}
