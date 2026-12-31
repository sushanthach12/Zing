import { differenceInCalendarDays, format } from "date-fns";

const wordFor = (date: Date, now: Date): string | null => {
  const days = differenceInCalendarDays(now, date);
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  return null;
};

/** Short time for a list row: a clock time today, then a day, then a date. */
export const formatActivity = (date: Date, now = new Date()): string => {
  const days = differenceInCalendarDays(now, date);
  if (days <= 0) return format(date, "p");
  return wordFor(date, now) ?? format(date, days < 7 ? "EEEE" : "d MMM yyyy");
};

/** Heading above the first message of a day. */
export const formatDay = (date: Date, now = new Date()): string =>
  wordFor(date, now) ?? format(date, "EEEE, d MMMM yyyy");
