"use client";

import { signOut } from "next-auth/react";
import { useParams, usePathname } from "next/navigation";
import { useState } from "react";

import {
  ChatIcon,
  ChatSolidIcon,
  UserIcon,
  UserSolidIcon,
} from "@/components/icons";
import { CurrentUserProvider } from "@/components/shared/current-user-provider";
import { usePresence } from "@/components/shell/hooks/use-presence";
import { NavView } from "@/components/shell/views/nav-view";
import { ProfileTemplate, UserAvatar } from "@/components/users";
import type { User } from "@/domain/entities/users/user";

/** Frame around every chat screen: navigation, presence and profile. */
export const AppShell = ({
  currentUser,
  children,
}: {
  currentUser: User;
  children: React.ReactNode;
}) => {
  const pathname = usePathname();
  const { conversationId } = useParams();
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  usePresence();

  return (
    <CurrentUserProvider value={currentUser}>
      <div className="flex h-dvh flex-col-reverse overflow-hidden lg:flex-row">
        <NavView
          items={[
            {
              label: "Chats",
              href: "/conversations",
              icon: ChatIcon,
              activeIcon: ChatSolidIcon,
              isActive: pathname.startsWith("/conversations"),
            },
            {
              label: "People",
              href: "/users",
              icon: UserIcon,
              activeIcon: UserSolidIcon,
              isActive: pathname.startsWith("/users"),
            },
          ]}
          profile={
            <UserAvatar
              user={currentUser}
              size="sm"
              className="rounded-full lg:ring-2 lg:ring-white"
            />
          }
          onOpenProfile={() => setIsProfileOpen(true)}
          onSignOut={() => signOut({ callbackUrl: "/" })}
          isHiddenOnMobile={Boolean(conversationId)}
        />
        <div className="flex min-h-0 min-w-0 flex-1">{children}</div>
      </div>
      <ProfileTemplate
        currentUser={currentUser}
        isOpen={isProfileOpen}
        onOpenChange={setIsProfileOpen}
      />
    </CurrentUserProvider>
  );
};
