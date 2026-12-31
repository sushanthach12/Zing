import Link from "next/link";

import { ChevronLeftIcon, MoreIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";

interface ConversationHeaderViewProps {
  readonly avatar: React.ReactNode;
  readonly title: string;
  readonly status: string;
  readonly onOpenDetails: () => void;
}

/** Who the open chat is with. */
export const ConversationHeaderView = ({
  avatar,
  title,
  status,
  onOpenDetails,
}: ConversationHeaderViewProps) => (
  <header className="flex h-16 shrink-0 items-center gap-3 border-b px-3 lg:px-5">
    <Button asChild variant="ghost" size="icon" className="lg:hidden">
      <Link href="/conversations" aria-label="Back to messages">
        <ChevronLeftIcon className="size-6" />
      </Link>
    </Button>
    {avatar}
    <div className="min-w-0 flex-1">
      <h1 className="truncate text-base leading-tight font-semibold">
        {title}
      </h1>
      <p className="text-muted-foreground text-sm leading-tight">{status}</p>
    </div>
    <Button
      variant="ghost"
      size="icon"
      aria-label="Chat details"
      onClick={onOpenDetails}
    >
      <MoreIcon className="size-6" />
    </Button>
  </header>
);
