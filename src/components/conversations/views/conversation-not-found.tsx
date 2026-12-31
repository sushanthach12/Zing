import Link from "next/link";

import { Button } from "@/components/ui/button";

/** Shown when a chat was deleted or the user is not in it. */
export const ConversationNotFound = () => (
  <main className="bg-surface flex flex-1 flex-col items-center justify-center gap-4 px-6 text-center">
    <div className="space-y-1">
      <h1 className="text-base font-semibold">This chat is not available</h1>
      <p className="text-muted-foreground text-sm">
        It may have been deleted, or you may not be a member.
      </p>
    </div>
    <Button asChild variant="outline">
      <Link href="/conversations">Back to messages</Link>
    </Button>
  </main>
);
