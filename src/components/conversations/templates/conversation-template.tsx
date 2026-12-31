"use client";

import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";

import { ConversationAvatar } from "@/components/conversations/components/conversation-avatar";
import { useDeleteConversation } from "@/components/conversations/hooks/use-conversation-actions";
import { useMessages } from "@/components/conversations/hooks/use-messages";
import { describeConversation } from "@/components/conversations/lib/describe-conversation";
import { ComposerView } from "@/components/conversations/views/composer-view";
import { ConversationHeaderView } from "@/components/conversations/views/conversation-header-view";
import { DeleteDialogView } from "@/components/conversations/views/delete-dialog-view";
import { DetailsPanelView } from "@/components/conversations/views/details-panel-view";
import { DetailsSheetView } from "@/components/conversations/views/details-sheet-view";
import { MessageListView } from "@/components/conversations/views/message-list-view";
import { PhotoDialogView } from "@/components/conversations/views/photo-dialog-view";
import { useCurrentUser } from "@/components/shared/current-user-provider";
import { PhotoUpload } from "@/components/shared/photo-upload";
import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { Message } from "@/domain/entities/conversations/message";
import { useDetailsPanelStore } from "@/store/use-details-panel-store";
import { usePresenceStore } from "@/store/use-presence-store";

/** Tailwind's `xl`, where the details panel fits beside the chat. */
const HAS_ROOM_FOR_PANEL = "(min-width: 80rem)";

interface ConversationTemplateProps {
  readonly conversation: Conversation;
  readonly initialMessages: readonly Message[];
}

/** One open chat: header, messages, message box and details. */
export const ConversationTemplate = ({
  conversation,
  initialMessages,
}: ConversationTemplateProps) => {
  const currentUser = useCurrentUser();
  const onlineEmails = usePresenceStore((state) => state.onlineEmails);
  const { isOpen: isPanelOpen, toggle: togglePanel } = useDetailsPanelStore();
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [openPhoto, setOpenPhoto] = useState<string | null>(null);
  const endRef = useRef<HTMLDivElement>(null);

  const { messages, sendText, sendImage } = useMessages(
    conversation.id,
    initialMessages,
  );
  const deleteConversation = useDeleteConversation(() =>
    setIsDeleteOpen(false),
  );
  const form = useForm({ defaultValues: { message: "" } });

  const { title, status, otherUser } = describeConversation(
    conversation,
    currentUser.id,
    onlineEmails,
  );

  const latestId = messages.at(-1)?.id;
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [latestId]);

  const handleSend = ({ message }: { message: string }) => {
    if (!message.trim()) return;
    form.reset();
    // Give the text back if sending fails, unless a new one was started.
    sendText(message, () => {
      if (!form.getValues("message")) form.setValue("message", message);
    });
  };

  const avatar = (
    <ConversationAvatar conversation={conversation} otherUser={otherUser} />
  );
  const details = {
    conversation,
    title,
    status,
    otherUser,
    avatar: (
      <ConversationAvatar
        conversation={conversation}
        otherUser={otherUser}
        size="lg"
      />
    ),
    photos: messages.flatMap(({ image }) => image ?? []).toReversed(),
    onOpenImage: setOpenPhoto,
    onDelete: () => {
      setIsSheetOpen(false);
      setIsDeleteOpen(true);
    },
  };

  return (
    <>
      <main className="bg-surface flex min-w-0 flex-1 flex-col">
        <ConversationHeaderView
          avatar={avatar}
          title={title}
          status={status}
          onOpenDetails={() =>
            window.matchMedia(HAS_ROOM_FOR_PANEL).matches
              ? togglePanel()
              : setIsSheetOpen(true)
          }
        />
        <MessageListView
          messages={messages}
          currentUserId={currentUser.id}
          endRef={endRef}
          onOpenImage={setOpenPhoto}
        />
        <PhotoUpload onUploaded={sendImage}>
          {(openPicker) => (
            <ComposerView
              messageField={form.register("message")}
              onAddPhoto={openPicker}
              onSubmit={form.handleSubmit(handleSend)}
            />
          )}
        </PhotoUpload>
      </main>
      {isPanelOpen && <DetailsPanelView {...details} />}
      <DetailsSheetView
        isOpen={isSheetOpen}
        onOpenChange={setIsSheetOpen}
        {...details}
      />
      <DeleteDialogView
        isOpen={isDeleteOpen}
        isDeleting={deleteConversation.isPending}
        onOpenChange={setIsDeleteOpen}
        onConfirm={() => deleteConversation.mutate(conversation.id)}
      />
      <PhotoDialogView src={openPhoto} onClose={() => setOpenPhoto(null)} />
    </>
  );
};
