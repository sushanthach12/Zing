import type { UseFormRegisterReturn } from "react-hook-form";

import { ImageIcon, SendIcon } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface ComposerViewProps {
  readonly messageField: UseFormRegisterReturn;
  readonly onAddPhoto: () => void;
  readonly onSubmit: React.FormEventHandler<HTMLFormElement>;
}

/** Message box with photo and send buttons. */
export const ComposerView = ({
  messageField,
  onAddPhoto,
  onSubmit,
}: ComposerViewProps) => (
  <form
    onSubmit={onSubmit}
    className="flex shrink-0 items-center gap-2 border-t px-3 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-5"
  >
    <Button
      type="button"
      variant="ghost"
      size="icon-lg"
      aria-label="Send a photo"
      onClick={onAddPhoto}
    >
      <ImageIcon className="size-6" />
    </Button>
    <Input
      aria-label="Message"
      placeholder="Type a message"
      autoComplete="off"
      className="h-10"
      {...messageField}
    />
    <Button type="submit" size="icon-lg" aria-label="Send">
      <SendIcon className="size-5" />
    </Button>
  </form>
);
