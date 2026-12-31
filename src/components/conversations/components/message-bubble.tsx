import Image from "next/image";

import { cn } from "@/lib/utils";

interface MessageBubbleProps {
  readonly body: string | null;
  readonly image: string | null;
  readonly isOwn: boolean;
  readonly onOpenImage?: (src: string) => void;
}

/** The message itself: a text bubble or a photo. */
export const MessageBubble = ({
  body,
  image,
  isOwn,
  onOpenImage,
}: MessageBubbleProps) =>
  image ? (
    <button
      type="button"
      onClick={() => onOpenImage?.(image)}
      className="focus-visible:ring-ring/50 block overflow-hidden rounded-2xl outline-none focus-visible:ring-3"
    >
      <Image
        src={image}
        alt="Photo message. Open full size."
        width={288}
        height={288}
        className="size-60 object-cover sm:size-72"
      />
    </button>
  ) : (
    <p
      className={cn(
        "w-fit rounded-2xl px-3.5 py-2 text-base leading-snug lg:text-[0.9375rem] lg:leading-normal wrap-anywhere whitespace-pre-wrap",
        isOwn
          ? "bg-primary text-primary-foreground rounded-tr-md"
          : "bg-background text-foreground rounded-tl-md border",
      )}
    >
      {body}
    </p>
  );
