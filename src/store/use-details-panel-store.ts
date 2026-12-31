import { create } from "zustand";

interface DetailsPanelState {
  readonly isOpen: boolean;
  toggle: () => void;
}

/** Whether the wide-screen details panel is open, kept between chats. */
export const useDetailsPanelStore = create<DetailsPanelState>((set) => ({
  isOpen: true,
  toggle: () => set((state) => ({ isOpen: !state.isOpen })),
}));
