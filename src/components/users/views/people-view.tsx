import { Spinner } from "@/components/shared/spinner";
import { UserAvatar } from "@/components/users/components/user-avatar";
import type { User } from "@/domain/entities/users/user";

interface PeopleViewProps {
  readonly people: readonly User[];
  /** The person whose chat is being opened. */
  readonly openingId: string | undefined;
  readonly onSelect: (userId: string) => void;
}

/** Everyone the user can message. */
export const PeopleView = ({
  people,
  openingId,
  onSelect,
}: PeopleViewProps) => (
  <aside className="flex w-full flex-col border-r lg:w-80 lg:shrink-0">
    <header className="flex h-16 shrink-0 items-center px-5">
      <h1 className="text-xl font-semibold">People</h1>
    </header>
    {people.length === 0 ? (
      <p className="text-muted-foreground px-5 text-sm">
        No one else has joined yet. Invite someone to create an account.
      </p>
    ) : (
      <ul className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-3 pb-3">
        {people.map((person) => (
          <li key={person.id}>
            <button
              type="button"
              disabled={openingId !== undefined}
              onClick={() => onSelect(person.id)}
              className="hover:bg-accent focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-lg p-2 text-left transition-colors outline-none focus-visible:ring-3"
            >
              <UserAvatar user={person} showPresence />
              <span className="min-w-0 flex-1 truncate text-sm font-medium">
                {person.name}
              </span>
              {openingId === person.id && (
                <Spinner className="text-muted-foreground" />
              )}
            </button>
          </li>
        ))}
      </ul>
    )}
  </aside>
);
