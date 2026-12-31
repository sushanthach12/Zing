import "server-only";

import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { cache } from "react";

import { container } from "@/di/container";
import type { User } from "@/domain/entities/users/user";
import { authOptions } from "@/server/auth-options";

/** The signed-in user, or null. Looked up at most once per request. */
export const getCurrentUser = cache(async (): Promise<User | null> => {
  const session = await getServerSession(authOptions);
  const email = session?.user?.email;

  return email ? container.users.findByEmail(email) : null;
});

/** The signed-in user; sends everyone else to the sign-in page. */
export const verifySession = async (): Promise<User> =>
  (await getCurrentUser()) ?? redirect("/sign-in");
