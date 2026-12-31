import {
  ConversationDetails,
  type ConversationDetailsProps,
} from "@/components/conversations/components/conversation-details";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

interface DetailsSheetViewProps extends ConversationDetailsProps {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
  readonly avatar: React.ReactNode;
  readonly title: string;
  readonly status: string;
}

/** Details of the open chat, over it, on screens with no room for a panel. */
export const DetailsSheetView = ({
  isOpen,
  onOpenChange,
  avatar,
  title,
  status,
  ...details
}: DetailsSheetViewProps) => (
  <Sheet open={isOpen} onOpenChange={onOpenChange}>
    <SheetContent className="w-full gap-0 sm:max-w-sm">
      <SheetHeader className="items-center px-5 pt-12 pb-6 text-center">
        {avatar}
        <SheetTitle className="mt-2 text-lg">{title}</SheetTitle>
        <SheetDescription>{status}</SheetDescription>
      </SheetHeader>
      <ConversationDetails {...details} />
    </SheetContent>
  </Sheet>
);
