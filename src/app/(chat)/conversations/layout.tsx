import { ConversationListTemplate } from "@/components/conversations";
import { container } from "@/di/container";
import { verifySession } from "@/server/session";

export default async function ConversationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await verifySession();
  const [conversations, people] = await Promise.all([
    container.conversations.listForUser(user.id),
    container.users.listOthers(user.id),
  ]);

  return (
    <>
      <ConversationListTemplate
        initialConversations={conversations}
        people={people}
      />
      {children}
    </>
  );
}
