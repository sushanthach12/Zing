"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";

import { chatApi } from "@/di/browser";

/** Saves the signed-in user's name and photo. */
export const useUpdateProfile = (onSaved: () => void) => {
  const router = useRouter();

  return useMutation({
    mutationFn: chatApi.updateProfile,
    onSuccess: () => {
      router.refresh();
      onSaved();
    },
  });
};
