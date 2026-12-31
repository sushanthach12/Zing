"use client";

import { useMutation } from "@tanstack/react-query";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

import { chatApi } from "@/di/browser";
import {
  INVALID_CREDENTIALS,
  networkError,
  unauthorizedError,
} from "@/domain/errors/domain-error";

const HOME = "/conversations";

export interface AuthValues {
  readonly name: string;
  readonly email: string;
  readonly password: string;
}

/** Signs in with a password, creating the account first when asked to. */
export const usePasswordAuth = (mode: "sign-in" | "sign-up") => {
  const router = useRouter();

  return useMutation({
    mutationFn: async (values: AuthValues) => {
      if (mode === "sign-up") await chatApi.register(values);

      const response = await signIn("credentials", {
        redirect: false,
        email: values.email,
        password: values.password,
      });
      if (response?.error === INVALID_CREDENTIALS) {
        throw unauthorizedError("Email or password is incorrect");
      }
      if (!response?.ok || response.error) {
        throw networkError("Sign-in is not working right now. Try again soon.");
      }
    },
    onSuccess: () => {
      router.replace(HOME);
      router.refresh();
    },
  });
};

/** Leaves the app for Google's sign-in page. */
export const useGoogleAuth = () =>
  useMutation({
    mutationFn: async () => {
      await signIn("google", { callbackUrl: HOME });
    },
  });
