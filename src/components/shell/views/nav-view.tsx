import Image from "next/image";
import Link from "next/link";
import type { ComponentType, SVGProps } from "react";

import { LogOutIcon } from "@/components/icons";
import { cn } from "@/lib/utils";

export interface NavItem {
  readonly label: string;
  readonly href: string;
  readonly icon: ComponentType<SVGProps<SVGSVGElement>>;
  readonly activeIcon: ComponentType<SVGProps<SVGSVGElement>>;
  readonly isActive: boolean;
}

interface NavViewProps {
  readonly items: readonly NavItem[];
  readonly profile: React.ReactNode;
  readonly onOpenProfile: () => void;
  readonly onSignOut: () => void;
  /** Hides the bottom bar on small screens while a chat is open. */
  readonly isHiddenOnMobile: boolean;
}

const itemClass =
  "flex flex-1 flex-col items-center justify-center gap-1 rounded-lg py-2 text-xs font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/50 lg:w-16 lg:flex-none lg:text-primary-foreground lg:hover:bg-black/15 lg:hover:text-primary-foreground lg:focus-visible:ring-white/80";

/** Main navigation: a rail on wide screens, a bottom bar on small ones. */
export const NavView = ({
  items,
  profile,
  onOpenProfile,
  onSignOut,
  isHiddenOnMobile,
}: NavViewProps) => (
  <nav
    aria-label="Main"
    className={cn(
      "bg-background lg:bg-primary flex shrink-0 gap-1 border-t px-2 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:w-20 lg:flex-col lg:items-center lg:border-t-0 lg:pt-0 lg:pb-4",
      isHiddenOnMobile && "hidden lg:flex",
    )}
  >
    <Link
      href="/conversations"
      aria-label="Zing, go to chats"
      className="mb-2 hidden h-16 shrink-0 items-center rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-white/80 lg:flex"
    >
      <Image src="/images/logo.png" alt="" width={40} height={40} priority />
    </Link>
    {items.map(
      ({ label, href, icon: Icon, activeIcon: ActiveIcon, isActive }) => (
        <Link
          key={href}
          href={href}
          aria-current={isActive ? "page" : undefined}
          className={cn(
            itemClass,
            isActive &&
              "text-primary hover:text-primary lg:bg-background lg:text-primary lg:hover:bg-background lg:hover:text-primary font-semibold lg:shadow-sm",
          )}
        >
          {isActive ? (
            <ActiveIcon className="size-6" />
          ) : (
            <Icon className="size-6" />
          )}
          {label}
        </Link>
      ),
    )}
    <button
      type="button"
      onClick={onOpenProfile}
      className={cn(itemClass, "lg:mt-auto")}
    >
      {profile}
      Profile
    </button>
    <button type="button" onClick={onSignOut} className={itemClass}>
      <LogOutIcon className="size-6" />
      Sign out
    </button>
  </nav>
);
