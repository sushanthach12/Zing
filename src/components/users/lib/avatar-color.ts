const COLORS = [
  "bg-avatar-1",
  "bg-avatar-2",
  "bg-avatar-3",
  "bg-avatar-4",
  "bg-avatar-5",
  "bg-avatar-6",
  "bg-avatar-7",
  "bg-avatar-8",
] as const;

/** Background for a person's initials. The same key always gives the same one. */
export const avatarColor = (key: string): string => {
  let hash = 0;
  for (const character of key) {
    hash = (hash * 31 + character.codePointAt(0)!) >>> 0;
  }
  return COLORS[hash % COLORS.length]!;
};
