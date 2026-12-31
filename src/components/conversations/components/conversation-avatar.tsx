import { UserAvatar } from "@/components/users";
import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";
import { cn } from "@/lib/utils";

const POSITIONS = ["top-0 left-1/4", "bottom-0 left-0", "right-0 bottom-0"];

/** The other person's photo, or up to three members for a group. */
export const ConversationAvatar = ({
  conversation,
  otherUser,
  size = "md",
}: {
  conversation: Conversation;
  otherUser: User | null;
  size?: "md" | "lg";
}) => {
  if (!conversation.isGroup) {
    return (
      <UserAvatar
        user={otherUser ?? { name: null, email: null, image: null }}
        size={size}
        showPresence={size === "md"}
      />
    );
  }

  return (
    <span
      className={cn("relative shrink-0", size === "lg" ? "size-20" : "size-10")}
    >
      {conversation.users.slice(0, 3).map((user, index) => (
        <UserAvatar
          key={user.id}
          user={user}
          size={size === "lg" ? "md" : "xs"}
          className={cn("absolute", POSITIONS[index])}
        />
      ))}
    </span>
  );
};
