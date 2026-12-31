import type { Metadata } from "next";
import { redirect } from "next/navigation";

import { AuthTemplate } from "@/components/auth";
import { getCurrentUser } from "@/server/session";

export const metadata: Metadata = { title: "Create account" };

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string | string[] }>;
}) {
  if (await getCurrentUser()) redirect("/conversations");
  const { error } = await searchParams;

  return <AuthTemplate mode="sign-up" hasProviderError={Boolean(error)} />;
}
