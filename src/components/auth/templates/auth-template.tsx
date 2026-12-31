"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";

import {
  useGoogleAuth,
  usePasswordAuth,
} from "@/components/auth/hooks/use-auth";
import { AuthView } from "@/components/auth/views/auth-view";

const signInSchema = z.object({
  name: z.string(),
  email: z.email("Enter a valid email address"),
  password: z.string().min(1, "Enter your password"),
});

const signUpSchema = signInSchema.extend({
  name: z.string().trim().min(1, "Enter your name"),
  password: z
    .string()
    .min(1, "Choose a password")
    .refine(
      (value) => new TextEncoder().encode(value).length <= 72,
      "Use a shorter password (72 characters at most)",
    ),
});

interface AuthTemplateProps {
  readonly mode: "sign-in" | "sign-up";
  readonly hasProviderError: boolean;
}

/** Sign-in and sign-up pages. */
export const AuthTemplate = ({ mode, hasProviderError }: AuthTemplateProps) => {
  const passwordAuth = usePasswordAuth(mode);
  const googleAuth = useGoogleAuth();
  const form = useForm({
    resolver: zodResolver(mode === "sign-in" ? signInSchema : signUpSchema),
    defaultValues: { name: "", email: "", password: "" },
  });

  return (
    <AuthView
      mode={mode}
      register={form.register}
      errors={form.formState.errors}
      hasProviderError={hasProviderError}
      isSubmitting={passwordAuth.isPending}
      isRedirecting={googleAuth.isPending}
      onSubmit={form.handleSubmit((values) => passwordAuth.mutate(values))}
      onGoogle={() => googleAuth.mutate()}
    />
  );
};
