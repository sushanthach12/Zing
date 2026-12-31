import { Fragment } from "react";

import { DayDivider } from "@/components/conversations/components/day-divider";
import { MessageBubble } from "@/components/conversations/components/message-bubble";
import { LocalTime } from "@/components/shared/local-time";
import { UserAvatar } from "@/components/users";
import type { Message } from "@/domain/entities/conversations/message";
import { cn } from "@/lib/utils";

interface MessageListViewProps {
  readonly messages: readonly Message[];
  readonly currentUserId: string;
  readonly endRef: React.Ref<HTMLDivElement>;
  readonly onOpenImage: (src: string) => void;
}

const GROUP_GAP_MS = 5 * 60 * 1000;

/** Messages, with consecutive ones from the same person kept together. */
export const MessageListView = ({
  messages,
  currentUserId,
  endRef,
  onOpenImage,
}: MessageListViewProps) => {
  const latest = messages.at(-1);
  const seenBy =
    latest?.sender.id === currentUserId
      ? latest.seen
          .filter(({ id }) => id !== currentUserId)
          .map(({ name }) => name)
          .join(", ")
      : "";

  return (
    <div className="min-h-0 flex-1 overflow-y-auto">
      <div
        role="log"
        aria-label="Messages"
        className="mx-auto flex min-h-full max-w-[59rem] flex-col justify-end px-4 py-5 lg:px-6"
      >
        {messages.length === 0 && (
          <p className="text-muted-foreground m-auto text-sm">
            No messages yet. Say hello.
          </p>
        )}
        {messages.map((message, index) => {
          const previous = messages[index - 1];
          const isOwn = message.sender.id === currentUserId;
          const startsGroup =
            !previous ||
            previous.sender.id !== message.sender.id ||
            message.createdAt.getTime() - previous.createdAt.getTime() >
              GROUP_GAP_MS;

          return (
            <Fragment key={message.id}>
              <DayDivider
                date={message.createdAt}
                previous={previous?.createdAt}
              />
              <div
                className={cn(
                  "flex gap-2.5",
                  isOwn && "justify-end",
                  index > 0 && (startsGroup ? "mt-6" : "mt-1"),
                )}
              >
                {!isOwn && (
                  <div className="w-10 shrink-0">
                    {startsGroup && <UserAvatar user={message.sender} />}
                  </div>
                )}
                <div
                  className={cn(
                    "flex max-w-[80%] min-w-0 flex-col lg:max-w-[65%]",
                    isOwn ? "items-end" : "items-start",
                  )}
                >
                  {startsGroup && (
                    <p className="text-muted-foreground mb-1.5 flex items-baseline gap-2 text-xs">
                      {!isOwn && (
                        <span className="text-foreground text-sm font-semibold">
                          {message.sender.name}
                        </span>
                      )}
                      <LocalTime
                        date={message.createdAt}
                        pattern="p"
                        className="tabular-nums"
                      />
                    </p>
                  )}
                  <MessageBubble
                    body={message.body}
                    image={message.image}
                    isOwn={isOwn}
                    onOpenImage={onOpenImage}
                  />
                </div>
              </div>
            </Fragment>
          );
        })}
        {seenBy && (
          <p className="text-muted-foreground mt-1.5 text-right text-xs">
            Seen by {seenBy}
          </p>
        )}
        <div ref={endRef} />
      </div>
    </div>
  );
};
