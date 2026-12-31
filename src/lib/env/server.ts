import "server-only";

import { z } from "zod";

const optional = z
  .string()
  .optional()
  .transform((value) => value || undefined);

const schema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  NEXTAUTH_SECRET: z.string().min(1),
  NEXTAUTH_URL: optional,
  /** Set by Vercel, which always serves over HTTPS. */
  VERCEL: optional,
  CRYPTO_SECRET: z.string().min(1),
  GOOGLE_CLIENT_ID: z.string().default(""),
  GOOGLE_CLIENT_SECRET: z.string().default(""),
  GITHUB_ID: optional,
  GITHUB_SECRET: optional,
  PUSHER_SECRET: z.string().min(1),
});

/** Validated server environment. A missing variable fails at startup. */
export const serverEnv = schema.parse(process.env);
