import type { Message } from "@/domain/entities/conversations/message";

/** One line about the latest message, naming the sender where it is unclear. */
export const previewMessage = (
  message: Message | undefined,
  { currentUserId, isGroup }: { currentUserId: string; isGroup: boolean },
): string => {
  if (!message) return "No messages yet";

  const isOwn = message.sender.id === currentUserId;
  const text = message.image ? "Sent a photo" : (message.body ?? "");
  if (isOwn) return `You: ${text}`;

  const firstName = message.sender.name?.split(" ")[0];
  return isGroup && firstName ? `${firstName}: ${text}` : text;
};
