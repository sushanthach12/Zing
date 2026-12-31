"use client";

import { isSameDay } from "date-fns";

import { formatDay } from "@/components/conversations/lib/format-activity";
import { useIsBrowser } from "@/components/shared/use-is-browser";

/** Names the day when a message is the first of it in the reader's time zone. */
export const DayDivider = ({
  date,
  previous,
}: {
  date: Date;
  previous: Date | undefined;
}) => {
  const isBrowser = useIsBrowser();
  if (!isBrowser || (previous && isSameDay(date, previous))) return null;

  return (
    <p className="text-muted-foreground mt-8 mb-5 flex items-center gap-4 text-xs font-medium first:mt-0 before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
      {formatDay(date)}
    </p>
  );
};
