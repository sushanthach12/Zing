import { ListPanel } from "@/components/shared/list-panel";
import { Spinner } from "@/components/shared/spinner";
import { UserAvatar } from "@/components/users/components/user-avatar";
import type { User } from "@/domain/entities/users/user";

interface PeopleViewProps {
  readonly people: readonly User[];
  readonly query: string;
  readonly onQueryChange: (query: string) => void;
  /** The person whose chat is being opened. */
  readonly openingId: string | undefined;
  readonly onSelect: (userId: string) => void;
}

/** Everyone the user can message. */
export const PeopleView = ({
  people,
  query,
  onQueryChange,
  openingId,
  onSelect,
}: PeopleViewProps) => (
  <ListPanel
    title="People"
    searchLabel="Search people"
    query={query}
    onQueryChange={onQueryChange}
  >
    {people.length === 0 ? (
      <p className="text-muted-foreground px-5 py-2 text-sm">
        {query
          ? "No one matches that name or email."
          : "No one else has joined yet. Invite someone to create an account."}
      </p>
    ) : (
      <ul className="min-h-0 flex-1 space-y-0.5 overflow-y-auto px-3 pb-3">
        {people.map((person) => (
          <li key={person.id}>
            <button
              type="button"
              disabled={openingId !== undefined}
              onClick={() => onSelect(person.id)}
              className="hover:bg-accent/60 focus-visible:ring-ring/50 flex w-full items-center gap-3 rounded-lg p-2.5 text-left transition-colors outline-none focus-visible:ring-3"
            >
              <UserAvatar user={person} showPresence />
              <span className="min-w-0 flex-1 text-sm">
                <span className="block truncate text-[0.9375rem] font-semibold">
                  {person.name}
                </span>
                <span className="text-muted-foreground block truncate">
                  {person.email}
                </span>
              </span>
              {openingId === person.id && (
                <Spinner className="text-muted-foreground" />
              )}
            </button>
          </li>
        ))}
      </ul>
    )}
  </ListPanel>
);
