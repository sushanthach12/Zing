import { UserAvatar } from "@/components/users";
import type { Conversation } from "@/domain/entities/conversations/conversation";
import type { User } from "@/domain/entities/users/user";

const POSITIONS = ["top-0 left-2.5", "bottom-0 left-0", "right-0 bottom-0"];

/** The other person's photo, or up to three members for a group. */
export const ConversationAvatar = ({
  conversation,
  otherUser,
}: {
  conversation: Conversation;
  otherUser: User | null;
}) => {
  if (!conversation.isGroup) {
    return (
      <UserAvatar
        user={otherUser ?? { name: null, email: null, image: null }}
        showPresence
      />
    );
  }

  return (
    <span className="relative size-10 shrink-0">
      {conversation.users.slice(0, 3).map((user, index) => (
        <UserAvatar
          key={user.id}
          user={user}
          size="xs"
          className={`absolute ${POSITIONS[index]}`}
        />
      ))}
    </span>
  );
};
