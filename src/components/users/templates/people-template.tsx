"use client";

import { useOpenChat } from "@/components/users/hooks/use-open-chat";
import { PeopleView } from "@/components/users/views/people-view";
import type { User } from "@/domain/entities/users/user";

/** People list; choosing someone opens a direct chat. */
export const PeopleTemplate = ({ people }: { people: readonly User[] }) => {
  const openChat = useOpenChat();

  return (
    <PeopleView
      people={people}
      openingId={openChat.isPending ? openChat.variables : undefined}
      onSelect={(userId) => openChat.mutate(userId)}
    />
  );
};
