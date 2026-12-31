import { AppShell } from "@/components/shell";
import { verifySession } from "@/server/session";

export default async function ChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <AppShell currentUser={await verifySession()}>{children}</AppShell>;
}
