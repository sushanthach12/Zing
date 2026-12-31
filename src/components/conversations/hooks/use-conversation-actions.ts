"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { chatApi } from "@/di/browser";

/** Creates a group chat, then opens it. */
export const useCreateGroup = (onCreated: () => void) => {
  const router = useRouter();

  return useMutation({
    mutationFn: chatApi.createGroup,
    onSuccess: ({ id }) => {
      onCreated();
      router.push(`/conversations/${id}`);
      router.refresh();
    },
  });
};

/** Deletes a conversation, then returns to the list. */
export const useDeleteConversation = (onDeleted: () => void) => {
  const router = useRouter();

  return useMutation({
    mutationFn: chatApi.deleteConversation,
    onSuccess: () => {
      onDeleted();
      router.push("/conversations");
      router.refresh();
    },
  });
};
