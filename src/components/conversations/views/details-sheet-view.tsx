import { TrashIcon } from "@/components/icons";
import { LocalTime } from "@/components/shared/local-time";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { UserAvatar } from "@/components/users";
import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";

interface DetailsSheetViewProps {
  readonly isOpen: boolean;
  readonly onOpenChange: (isOpen: boolean) => void;
  readonly conversation: Conversation;
  readonly title: string;
  readonly status: string;
  readonly otherUser: User | null;
  readonly onDelete: () => void;
}

/** Details of the open chat: its members, or the other person. */
export const DetailsSheetView = ({
  isOpen,
  onOpenChange,
  conversation,
  title,
  status,
  otherUser,
  onDelete,
}: DetailsSheetViewProps) => (
  <Sheet open={isOpen} onOpenChange={onOpenChange}>
    <SheetContent className="w-full gap-0 sm:max-w-sm">
      <SheetHeader className="items-center px-6 pt-12 pb-6 text-center">
        {otherUser && (
          <UserAvatar user={otherUser} size="lg" className="mb-2" />
        )}
        <SheetTitle className="text-lg">{title}</SheetTitle>
        <SheetDescription>{status}</SheetDescription>
      </SheetHeader>

      <div className="min-h-0 flex-1 overflow-y-auto border-t px-6 py-5">
        {conversation.isGroup ? (
          <>
            <h3 className="mb-3 text-sm font-medium">Members</h3>
            <ul className="space-y-3">
              {conversation.users.map((user) => (
                <li key={user.id} className="flex items-center gap-3">
                  <UserAvatar user={user} showPresence />
                  <div className="min-w-0 text-sm">
                    <p className="truncate font-medium">{user.name}</p>
                    <p className="text-muted-foreground truncate">
                      {user.email}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </>
        ) : (
          otherUser && (
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-muted-foreground">Email</dt>
                <dd className="mt-0.5 wrap-anywhere">{otherUser.email}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">Joined</dt>
                <dd className="mt-0.5">
                  <LocalTime date={otherUser.createdAt} pattern="PP" />
                </dd>
              </div>
            </dl>
          )
        )}
      </div>

      <div className="border-t p-4">
        <Button
          variant="ghost"
          className="text-destructive hover:text-destructive w-full"
          onClick={onDelete}
        >
          <TrashIcon />
          Delete chat
        </Button>
      </div>
    </SheetContent>
  </Sheet>
);
