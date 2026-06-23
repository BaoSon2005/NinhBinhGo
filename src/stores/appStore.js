import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from '../services/storage/mmkvService';

export const useAppStore = create(
  persist(
    (set) => ({
      hasSeenWelcome: false,
      lastSelectedPlaceId: null,
      setHasSeenWelcome: (value) => set({ hasSeenWelcome: Boolean(value) }),
      setLastSelectedPlaceId: (placeId) => set({ lastSelectedPlaceId: placeId }),
    }),
    {
      name: 'app-preferences',
      storage: createJSONStorage(() => zustandStorage),
      partialize: ({ hasSeenWelcome, lastSelectedPlaceId }) => ({
        hasSeenWelcome,
        lastSelectedPlaceId,
      }),
    },
  ),
);
