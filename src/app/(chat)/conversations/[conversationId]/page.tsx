import type { Metadata } from "next";

import {
  ConversationNotFound,
  ConversationTemplate,
} from "@/components/conversations";
import { container } from "@/di/container";
import { verifySession } from "@/server/session";

export const metadata: Metadata = { title: "Chat" };

export default async function ConversationPage({
  params,
}: {
  params: Promise<{ conversationId: string }>;
}) {
  const user = await verifySession();
  const { conversationId } = await params;
  const result = await container.getConversation(user.id, conversationId);

  if (!result.ok) return <ConversationNotFound />;

  return (
    <ConversationTemplate
      key={conversationId}
      conversation={result.value.conversation}
      initialMessages={result.value.messages}
    />
  );
}
