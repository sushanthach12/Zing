import { cn } from "@/lib/utils";

/** Shows that an action is in progress. Decorative; label the control itself. */
export const Spinner = ({ className }: { className?: string }) => (
  <span
    aria-hidden="true"
    className={cn(
      "size-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent",
      className,
    )}
  />
);
