import { z } from "zod";

/** JSON turns dates into strings, so every payload is parsed back here. */
export const userSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  email: z.string().nullable(),
  image: z.string().nullable(),
  createdAt: z.coerce.date(),
});

export const messageSchema = z.object({
  id: z.string(),
  body: z.string().nullable(),
  image: z.string().nullable(),
  createdAt: z.coerce.date(),
  conversationId: z.string(),
  sender: userSchema,
  seen: z.array(userSchema),
});

export const conversationSchema = z.object({
  id: z.string(),
  name: z.string().nullable(),
  isGroup: z.boolean(),
  createdAt: z.coerce.date(),
  lastMessageAt: z.coerce.date(),
  users: z.array(userSchema),
});

export const conversationUpdateSchema = z.object({
  id: z.string(),
  messages: z.array(messageSchema),
});

export const conversationRefSchema = z.object({ id: z.string() });
