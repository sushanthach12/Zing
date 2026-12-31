import Image from "next/image";

import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";

/** A photo message at full size. */
export const PhotoDialogView = ({
  src,
  onClose,
}: {
  src: string | null;
  onClose: () => void;
}) => (
  <Dialog open={src !== null} onOpenChange={(isOpen) => !isOpen && onClose()}>
    <DialogContent className="pt-12 sm:max-w-3xl">
      <DialogTitle className="sr-only">Photo</DialogTitle>
      {src && (
        <div className="relative h-[70dvh]">
          <Image
            src={src}
            alt="Photo message"
            fill
            sizes="(min-width: 48rem) 45rem, 100vw"
            className="object-contain"
          />
        </div>
      )}
    </DialogContent>
  </Dialog>
);
