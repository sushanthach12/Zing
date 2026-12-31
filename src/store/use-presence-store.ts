import { create } from "zustand";

interface PresenceState {
  readonly onlineEmails: ReadonlySet<string>;
  setAll: (emails: readonly string[]) => void;
  add: (email: string) => void;
  remove: (email: string) => void;
}

/** Who is online right now, keyed by email. */
export const usePresenceStore = create<PresenceState>((set) => ({
  onlineEmails: new Set(),
  setAll: (emails) => set({ onlineEmails: new Set(emails) }),
  add: (email) =>
    set((state) => ({ onlineEmails: new Set(state.onlineEmails).add(email) })),
  remove: (email) =>
    set((state) => ({
      onlineEmails: new Set(
        [...state.onlineEmails].filter((online) => online !== email),
      ),
    })),
}));
