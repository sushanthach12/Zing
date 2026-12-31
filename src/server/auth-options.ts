import "server-only";

import { PrismaAdapter } from "@next-auth/prisma-adapter";
import type { AuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import GoogleProvider from "next-auth/providers/google";

import { prisma } from "@/data/prisma-client";
import { container } from "@/di/container";
import { serverEnv } from "@/lib/env/server";

const { GITHUB_ID, GITHUB_SECRET } = serverEnv;

/** NextAuth configuration: Google, optional GitHub, and email with password. */
export const authOptions: AuthOptions = {
  adapter: PrismaAdapter(prisma),
  providers: [
    ...(GITHUB_ID && GITHUB_SECRET
      ? [GithubProvider({ clientId: GITHUB_ID, clientSecret: GITHUB_SECRET })]
      : []),
    GoogleProvider({
      clientId: serverEnv.GOOGLE_CLIENT_ID,
      clientSecret: serverEnv.GOOGLE_CLIENT_SECRET,
    }),
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "email", type: "email" },
        password: { label: "password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials?.email || !credentials.password) {
          throw new Error("Missing credentials");
        }

        const result = await container.authenticateUser(
          credentials.email,
          credentials.password,
        );
        if (!result.ok) throw new Error(result.error.message);

        const { id, name, email, image } = result.value;
        return { id, name, email, image };
      },
    }),
  ],
  pages: { signIn: "/sign-in", error: "/sign-in" },
  session: { strategy: "jwt" },
  secret: serverEnv.NEXTAUTH_SECRET,
};
