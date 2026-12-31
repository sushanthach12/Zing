"use client";

import { format } from "date-fns";

import { useIsBrowser } from "@/components/shared/use-is-browser";

/** Formats a date in the reader's time zone, which the server cannot know. */
export const LocalTime = ({
  date,
  pattern,
  className,
}: {
  date: Date;
  /** A date-fns pattern, or a function for wording that depends on today. */
  pattern: string | ((date: Date) => string);
  className?: string;
}) => {
  const isBrowser = useIsBrowser();
  const text = () =>
    typeof pattern === "string" ? format(date, pattern) : pattern(date);

  return (
    <time dateTime={date.toISOString()} className={className}>
      {isBrowser ? text() : ""}
    </time>
  );
};
