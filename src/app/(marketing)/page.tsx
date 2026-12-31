import { redirect } from "next/navigation";

import { LandingTemplate } from "@/components/marketing";
import { getCurrentUser } from "@/server/session";

export default async function HomePage() {
  if (await getCurrentUser()) redirect("/conversations");

  return <LandingTemplate />;
}
