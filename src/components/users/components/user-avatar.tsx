"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { avatarColor } from "@/components/users/lib/avatar-color";
import type { User } from "@/domain/entities/users/user";
import { cn } from "@/lib/utils";
import { usePresenceStore } from "@/store/use-presence-store";

const SIZES = {
  xs: "size-5 text-[0.625rem]",
  sm: "size-6 text-[0.625rem]",
  md: "size-10 text-sm",
  lg: "size-20 text-2xl",
} as const;

const initialsOf = (name: string | null) =>
  (name ?? "?")
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => [...word][0]?.toUpperCase() ?? "")
    .join("");

interface UserAvatarProps {
  readonly user: Pick<User, "name" | "email" | "image">;
  readonly size?: keyof typeof SIZES;
  readonly showPresence?: boolean;
  readonly className?: string;
}

/** A person's photo, or their initials, with an optional online dot. */
export const UserAvatar = ({
  user,
  size = "md",
  showPresence = false,
  className,
}: UserAvatarProps) => {
  const isOnline = usePresenceStore(({ onlineEmails }) =>
    onlineEmails.has(user.email ?? ""),
  );

  return (
    <span className={cn("relative inline-flex shrink-0", className)}>
      <Avatar className={SIZES[size]}>
        <AvatarImage
          src={user.image ?? undefined}
          alt=""
          referrerPolicy="no-referrer"
          className="object-cover"
        />
        <AvatarFallback
          className={cn(
            "text-[length:inherit] font-semibold text-white",
            avatarColor(user.email ?? user.name ?? ""),
          )}
        >
          {initialsOf(user.name).slice(0, size === "xs" ? 1 : 2)}
        </AvatarFallback>
      </Avatar>
      {showPresence && isOnline && (
        <span className="bg-success ring-background absolute right-0 bottom-0 size-2.5 rounded-full ring-2">
          <span className="sr-only">Online</span>
        </span>
      )}
    </span>
  );
};
