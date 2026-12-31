"use client";

import { createContext, useContext } from "react";

import type { User } from "@/domain/entities/users/user";

const CurrentUserContext = createContext<User | null>(null);

/** Makes the signed-in user, loaded on the server, available to the chat UI. */
export const CurrentUserProvider = CurrentUserContext.Provider;

/** The signed-in user. Only valid inside the chat screens. */
export const useCurrentUser = (): User => {
  const user = useContext(CurrentUserContext);
  if (!user) throw new Error("useCurrentUser needs a CurrentUserProvider");
  return user;
};
