import { ChatIcon } from "@/components/icons";

/** Fills the chat area on wide screens until a conversation is opened. */
export const NoChatSelected = () => (
  <main className="bg-surface hidden flex-1 flex-col items-center justify-center gap-3 px-6 text-center lg:flex">
    <ChatIcon className="text-muted-foreground size-8" />
    <div className="space-y-1">
      <h2 className="text-base font-semibold">No chat open</h2>
      <p className="text-muted-foreground text-sm">
        Pick a chat, or choose someone in People to start one.
      </p>
    </div>
  </main>
);
