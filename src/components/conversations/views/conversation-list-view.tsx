import Link from "next/link";

import { ConversationAvatar } from "@/components/conversations/components/conversation-avatar";
import { formatActivity } from "@/components/conversations/lib/format-activity";
import { PlusIcon } from "@/components/icons";
import { ListPanel } from "@/components/shared/list-panel";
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
  readonly query: string;
  readonly onQueryChange: (query: string) => void;
  /** Small screens show either the list or the chat, never both. */
  readonly isHiddenOnMobile: boolean;
  readonly onNewGroup: () => void;
}

/** The list of conversations. */
export const ConversationListView = ({
  rows,
  query,
  onQueryChange,
  isHiddenOnMobile,
  onNewGroup,
}: ConversationListViewProps) => (
  <ListPanel
    title="Messages"
    searchLabel="Search chats"
    query={query}
    onQueryChange={onQueryChange}
    isHiddenOnMobile={isHiddenOnMobile}
    action={
      <Button variant="ghost" size="sm" onClick={onNewGroup}>
        <PlusIcon />
        New group
      </Button>
    }
  >
    {rows.length === 0 && query ? (
      <p className="text-muted-foreground px-5 py-2 text-sm">
        No chat has that name.
      </p>
    ) : rows.length === 0 ? (
      <p className="text-muted-foreground px-5 py-2 text-sm">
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
                "focus-visible:ring-ring/50 flex items-center gap-3 rounded-lg p-2.5 transition-colors outline-none focus-visible:ring-3",
                row.isOpen ? "bg-accent" : "hover:bg-accent/60",
              )}
            >
              <ConversationAvatar
                conversation={row.conversation}
                otherUser={row.otherUser}
              />
              <span className="min-w-0 flex-1">
                <span className="flex items-baseline justify-between gap-2">
                  <span
                    className={cn(
                      "truncate text-[0.9375rem]",
                      row.isUnread ? "font-bold" : "font-semibold",
                    )}
                  >
                    {row.title}
                  </span>
                  {row.sentAt && (
                    <LocalTime
                      date={row.sentAt}
                      pattern={formatActivity}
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
  </ListPanel>
);
