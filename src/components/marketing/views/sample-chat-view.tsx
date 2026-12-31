import { MessageBubble } from "@/components/conversations";
import { cn } from "@/lib/utils";

const MESSAGES = [
  { from: "Maya", body: "Train gets in at 6:40. Who's picking me up?" },
  { from: "Dad", body: "Me. I'll be the one waving too much" },
  { from: null, body: "I'm bringing Biscuit, he's been at the door all day" },
  { from: "Maya", body: "Tell him I have treats" },
  { from: null, body: "He heard you" },
] as const;

/** An example group chat, drawn with the app's real message bubbles. */
export const SampleChatView = () => (
  <figure className="w-full max-w-md">
    <div className="bg-background text-foreground rounded-2xl p-5 shadow-[0_24px_60px_-20px_oklch(0.2_0.12_261/0.55)]">
      <div className="mb-5 border-b pb-4">
        <p className="font-semibold">Home for the weekend</p>
        <p className="text-muted-foreground text-sm">4 members</p>
      </div>
      <ol className="space-y-3">
        {MESSAGES.map(({ from, body }, index) => (
          <li
            key={body}
            style={{ animationDelay: `${250 + index * 450}ms` }}
            className={cn(
              "motion-safe:animate-message-in flex flex-col",
              from ? "items-start" : "items-end",
            )}
          >
            {from && <span className="mb-1 text-sm font-medium">{from}</span>}
            <MessageBubble body={body} image={null} isOwn={!from} />
          </li>
        ))}
      </ol>
      <p className="text-muted-foreground mt-1.5 text-right text-xs">
        Seen by Maya, Dad
      </p>
    </div>
    <figcaption className="mt-3 text-center text-sm text-white/80">
      Example chat
    </figcaption>
  </figure>
);
