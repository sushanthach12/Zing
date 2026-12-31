import Link from "next/link";

import { ConversationAvatar } from "@/components/conversations/components/conversation-avatar";
import { PlusIcon } from "@/components/icons";
import { LocalTime } from "@/components/shared/local-time";
import { Button } from "@/components/ui/button";
import type { ConversationSummary } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";
import { cn } from "@/lib/utils";

export interface ConversationRow {
  readonly conversation: ConversationSummary;
  readonly title: string;
  readonly otherUser: User | null;
  readonly preview: string;
  readonly sentAt: Date | null;
  readonly isUnread: boolean;
  readonly isOpen: boolean;
}

interface ConversationListViewProps {
  readonly rows: readonly ConversationRow[];
  /** Small screens show either the list or the chat, never both. */
  readonly isHiddenOnMobile: boolean;
  readonly onNewGroup: () => void;
}

/** The list of conversations. */
export const ConversationListView = ({
  rows,
  isHiddenOnMobile,
  onNewGroup,
}: ConversationListViewProps) => (
  <aside
    className={cn(
      "w-full flex-col border-r lg:flex lg:w-80 lg:shrink-0",
      isHiddenOnMobile ? "hidden" : "flex",
    )}
  >
    <header className="flex h-16 shrink-0 items-center justify-between pr-3 pl-5">
      <h1 className="text-xl font-semibold">Messages</h1>
      <Button variant="ghost" size="sm" onClick={onNewGroup}>
        <PlusIcon />
        New group
      </Button>
    </header>

    {rows.length === 0 ? (
      <p className="text-muted-foreground px-5 text-sm">
        No chats yet.{" "}
        <Link
          href="/users"
          className="text-primary font-medium underline-offset-4 hover:underline"
        >
          Choose someone in People
        </Link>{" "}
        to start one.
      </p>
    ) : (
      <ul className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-3 pb-3">
        {rows.map((row) => (
          <li key={row.conversation.id}>
            <Link
              href={`/conversations/${row.conversation.id}`}
              aria-current={row.isOpen ? "page" : undefined}
              className={cn(
                "hover:bg-accent focus-visible:ring-ring/50 flex items-center gap-3 rounded-lg p-2 transition-colors outline-none focus-visible:ring-3",
                row.isOpen && "bg-accent",
              )}
            >
              <ConversationAvatar
                conversation={row.conversation}
                otherUser={row.otherUser}
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span className="truncate text-sm font-medium">
                    {row.title}
                  </span>
                  {row.sentAt && (
                    <LocalTime
                      date={row.sentAt}
                      pattern="p"
                      className="text-muted-foreground shrink-0 text-xs tabular-nums"
                    />
                  )}
                </span>
                <span className="mt-0.5 flex items-center gap-2">
                  <span
                    className={cn(
                      "min-w-0 flex-1 truncate text-sm",
                      row.isUnread
                        ? "text-foreground font-medium"
                        : "text-muted-foreground",
                    )}
                  >
                    {row.preview}
                  </span>
                  {row.isUnread && (
                    <span className="bg-primary size-2 shrink-0 rounded-full">
                      <span className="sr-only">Unread</span>
                    </span>
                  )}
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    )}
  </aside>
);
