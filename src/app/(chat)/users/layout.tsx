import { PeopleTemplate } from "@/components/users";
import { container } from "@/di/container";
import { verifySession } from "@/server/session";

export default async function UsersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = await verifySession();

  return (
    <>
      <PeopleTemplate people={await container.users.listOthers(user.id)} />
      {children}
    </>
  );
}
