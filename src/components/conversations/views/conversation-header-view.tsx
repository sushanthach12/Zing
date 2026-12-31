import Link from "next/link";

import { ChevronLeftIcon, InfoCircleIcon } from "@/components/icons";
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
  <header className="bg-background flex h-16 shrink-0 items-center gap-3 border-b px-3 lg:px-6">
    <Button
      asChild
      variant="ghost"
      size="icon-lg"
      className="-ml-1 max-lg:size-11 lg:hidden"
    >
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
      size="icon-lg"
      className="text-muted-foreground max-lg:size-11"
      aria-label="Chat details"
      onClick={onOpenDetails}
    >
      <InfoCircleIcon className="size-6" />
    </Button>
  </header>
);
