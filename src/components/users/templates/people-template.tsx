"use client";

import { useState } from "react";

import { useOpenChat } from "@/components/users/hooks/use-open-chat";
import { PeopleView } from "@/components/users/views/people-view";
import type { User } from "@/domain/entities/users/user";
import { includesText } from "@/lib/utils";
import { usePresenceStore } from "@/store/use-presence-store";

/** People list, online first; choosing someone opens a direct chat. */
export const PeopleTemplate = ({ people }: { people: readonly User[] }) => {
  const [query, setQuery] = useState("");
  const onlineEmails = usePresenceStore((state) => state.onlineEmails);
  const openChat = useOpenChat();

  const isOnline = ({ email }: User) => onlineEmails.has(email ?? "");
  const matches = people
    .filter(({ name, email }) => includesText(`${name} ${email}`, query))
    .toSorted((a, b) => Number(isOnline(b)) - Number(isOnline(a)));

  return (
    <PeopleView
      people={matches}
      query={query}
      onQueryChange={setQuery}
      openingId={openChat.isPending ? openChat.variables : undefined}
      onSelect={(userId) => openChat.mutate(userId)}
    />
  );
};
