import Image from "next/image";

import { TrashIcon } from "@/components/icons";
import { LocalTime } from "@/components/shared/local-time";
import { Button } from "@/components/ui/button";
import { UserAvatar } from "@/components/users";
import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";

export interface ConversationDetailsProps {
  readonly conversation: Conversation;
  readonly otherUser: User | null;
  /** Photos sent in the chat, newest first. */
  readonly photos: readonly string[];
  readonly onOpenImage: (src: string) => void;
  readonly onDelete: () => void;
}

/** Facts about a chat, shown in the side panel and the small-screen sheet. */
export const ConversationDetails = ({
  conversation,
  otherUser,
  photos,
  onOpenImage,
  onDelete,
}: ConversationDetailsProps) => (
  <>
    <div className="min-h-0 flex-1 space-y-7 overflow-y-auto border-t px-5 py-5">
      {conversation.isGroup && (
        <section>
          <h3 className="mb-3 text-sm font-semibold">Members</h3>
          <ul className="space-y-3">
            {conversation.users.map((user) => (
              <li key={user.id} className="flex items-center gap-3">
                <UserAvatar user={user} showPresence />
                <div className="min-w-0 text-sm">
                  <p className="truncate font-semibold">{user.name}</p>
                  <p className="text-muted-foreground truncate">{user.email}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {otherUser && (
        <dl className="space-y-4 text-sm">
          <div>
            <dt className="text-muted-foreground">Email</dt>
            <dd className="mt-0.5 font-medium wrap-anywhere">
              {otherUser.email}
            </dd>
          </div>
          <div>
            <dt className="text-muted-foreground">Joined</dt>
            <dd className="mt-0.5 font-medium">
              <LocalTime date={otherUser.createdAt} pattern="PP" />
            </dd>
          </div>
        </dl>
      )}

      <section>
        <h3 className="mb-3 text-sm font-semibold">Photos</h3>
        {photos.length === 0 ? (
          <p className="text-muted-foreground text-sm">
            Photos sent in this chat appear here.
          </p>
        ) : (
          <ul className="grid grid-cols-3 gap-2">
            {photos.map((src, index) => (
              <li key={`${src}-${index}`}>
                <button
                  type="button"
                  onClick={() => onOpenImage(src)}
                  className="focus-visible:ring-ring/50 block w-full overflow-hidden rounded-lg outline-none focus-visible:ring-3"
                >
                  <Image
                    src={src}
                    alt={`Open photo ${index + 1}`}
                    width={112}
                    height={112}
                    className="aspect-square w-full object-cover"
                  />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>

    <div className="border-t p-3">
      <Button
        variant="ghost"
        className="text-destructive hover:text-destructive w-full"
        onClick={onDelete}
      >
        <TrashIcon />
        Delete chat
      </Button>
    </div>
  </>
);
