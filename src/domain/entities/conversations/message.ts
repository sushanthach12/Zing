import type { User } from "@/domain/entities/users/user";

/** One chat message: text, an image, or both. */
export interface Message {
  readonly id: string;
  readonly body: string | null;
  readonly image: string | null;
  readonly createdAt: Date;
  readonly conversationId: string;
  readonly sender: User;
  readonly seen: readonly User[];
}
