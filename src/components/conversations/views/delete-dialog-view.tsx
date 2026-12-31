import { Spinner } from "@/components/shared/spinner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

interface DeleteDialogViewProps {
  readonly isOpen: boolean;
  readonly isDeleting: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
  readonly onConfirm: () => void;
}

/** Asks before deleting a chat for everyone. */
export const DeleteDialogView = ({
  isOpen,
  isDeleting,
  onOpenChange,
  onConfirm,
}: DeleteDialogViewProps) => (
  <AlertDialog open={isOpen} onOpenChange={onOpenChange}>
    <AlertDialogContent className="sm:max-w-md">
      <AlertDialogHeader>
        <AlertDialogTitle>Delete this chat?</AlertDialogTitle>
        <AlertDialogDescription>
          All messages are removed for everyone in it. This cannot be undone.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
        <Button variant="destructive" disabled={isDeleting} onClick={onConfirm}>
          {isDeleting && <Spinner />}
          Delete chat
        </Button>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
);
