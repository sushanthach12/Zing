"use client";

import { format } from "date-fns";
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Formats a date in the reader's time zone, which the server cannot know. */
export const LocalTime = ({
  date,
  pattern,
  className,
}: {
  date: Date;
  pattern: string;
  className?: string;
}) => {
  const isBrowser = useSyncExternalStore(
    subscribe,
    () => true,
    () => false,
  );

  return (
    <time dateTime={date.toISOString()} className={className}>
      {isBrowser ? format(date, pattern) : ""}
    </time>
  );
};
