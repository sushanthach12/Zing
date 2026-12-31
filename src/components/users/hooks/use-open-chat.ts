"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { chatApi } from "@/di/browser";

/** Opens the direct chat with a person, creating it when needed. */
export const useOpenChat = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: chatApi.openDirect,
    onSuccess: ({ id }) => router.push(`/conversations/${id}`),
  });
};
