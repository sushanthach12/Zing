import { SearchIcon } from "@/components/icons";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

interface ListPanelProps {
  readonly title: string;
  readonly action?: React.ReactNode;
  readonly searchLabel: string;
  readonly query: string;
  readonly onQueryChange: (query: string) => void;
  /** Small screens show either the list or the chat, never both. */
  readonly isHiddenOnMobile?: boolean;
  readonly children: React.ReactNode;
}

/** The column beside the navigation: a title, a search box and a list. */
export const ListPanel = ({
  title,
  action,
  searchLabel,
  query,
  onQueryChange,
  isHiddenOnMobile = false,
  children,
}: ListPanelProps) => (
  <aside
    className={cn(
      "w-full flex-col border-r lg:flex lg:w-80 lg:shrink-0",
      isHiddenOnMobile ? "hidden" : "flex",
    )}
  >
    <header className="flex h-16 shrink-0 items-center justify-between pr-3 pl-5">
      <h1 className="text-xl font-bold">{title}</h1>
      {action}
    </header>
    <div className="relative mx-3 mb-3 shrink-0">
      <SearchIcon className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2" />
      <Input
        type="search"
        aria-label={searchLabel}
        placeholder={searchLabel}
        autoComplete="off"
        value={query}
        onChange={(event) => onQueryChange(event.target.value)}
        className="bg-surface h-10 rounded-lg pl-9 shadow-none"
      />
    </div>
    {children}
  </aside>
);
