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
  <div className="shrink-0 px-3 pt-1 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:px-6 lg:pb-5">
    <form
      onSubmit={onSubmit}
      className="bg-background border-input focus-within:border-ring focus-within:ring-ring/30 mx-auto flex max-w-4xl items-center gap-1 rounded-xl border p-1.5 shadow-sm transition-[border-color,box-shadow] focus-within:ring-3"
    >
      <Button
        type="button"
        variant="ghost"
        size="icon-lg"
        aria-label="Send a photo"
        className="text-muted-foreground"
        onClick={onAddPhoto}
      >
        <ImageIcon className="size-6" />
      </Button>
      <Input
        aria-label="Message"
        placeholder="Type a message"
        autoComplete="off"
        className="h-10 border-0 px-2 shadow-none focus-visible:ring-0 md:text-[0.9375rem]"
        {...messageField}
      />
      <Button type="submit" size="icon-lg" aria-label="Send">
        <SendIcon className="size-5" />
      </Button>
    </form>
  </div>
);
