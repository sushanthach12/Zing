"use client";

import { useParams } from "next/navigation";
import { useState } from "react";

import { useConversationList } from "@/components/conversations/hooks/use-conversation-list";
import { describeConversation } from "@/components/conversations/lib/describe-conversation";
import { sortByActivity } from "@/components/conversations/lib/message-list";
import { previewMessage } from "@/components/conversations/lib/preview-message";
import { NewGroupTemplate } from "@/components/conversations/templates/new-group-template";
import {
  ConversationListView,
  type ConversationRow,
} from "@/components/conversations/views/conversation-list-view";
import { useCurrentUser } from "@/components/shared/current-user-provider";
import type { ConversationSummary } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";
import { includesText } from "@/lib/utils";
import { usePresenceStore } from "@/store/use-presence-store";

interface ConversationListTemplateProps {
  readonly initialConversations: readonly ConversationSummary[];
  readonly people: readonly User[];
}

/** Live conversation list and the button to create a group. */
export const ConversationListTemplate = ({
  initialConversations,
  people,
}: ConversationListTemplateProps) => {
  const currentUser = useCurrentUser();
  const openId = useParams<{ conversationId?: string }>().conversationId;
  const [isNewGroupOpen, setIsNewGroupOpen] = useState(false);
  const [query, setQuery] = useState("");
  const onlineEmails = usePresenceStore((state) => state.onlineEmails);
  const conversations = useConversationList(
    initialConversations,
    currentUser.email,
    openId,
  );

  const rows = sortByActivity(conversations).map(
    (conversation): ConversationRow => {
      const isOpen = conversation.id === openId;
      const latest = conversation.messages.at(-1);
      const { title, otherUser } = describeConversation(
        conversation,
        currentUser.id,
        onlineEmails,
      );

      return {
        conversation,
        title,
        otherUser,
        preview: previewMessage(latest, {
          currentUserId: currentUser.id,
          isGroup: conversation.isGroup,
        }),
        sentAt: latest?.createdAt ?? null,
        isUnread:
          !isOpen &&
          latest !== undefined &&
          !latest.seen.some(({ id }) => id === currentUser.id),
        isOpen,
      };
    },
  );

  return (
    <>
      <ConversationListView
        rows={rows.filter(({ title }) => includesText(title, query))}
        query={query}
        onQueryChange={setQuery}
        isHiddenOnMobile={Boolean(openId)}
        onNewGroup={() => setIsNewGroupOpen(true)}
      />
      <NewGroupTemplate
        people={people}
        isOpen={isNewGroupOpen}
        onOpenChange={setIsNewGroupOpen}
      />
    </>
  );
};
