import type { StateCreator } from 'zustand'
import type { RootState } from '@/store/store'

export interface AppSlice {
  isAppReady: boolean
  isPopupOpen: boolean
  isFirebaseSaving: boolean
  setIsAppReady: (value: boolean) => void
  setIsPopupOpen: (value: boolean) => void
  setIsFirebaseSaving: (value: boolean) => void
}

export const createAppSlice: StateCreator<RootState, [], [], AppSlice> = (
  set
) => ({
  isAppReady: false,
  isPopupOpen: false,
  isFirebaseSaving: false,
  setIsPopupOpen: (value) => set(() => ({ isPopupOpen: value })),
  setIsAppReady: (value) => set(() => ({ isAppReady: value })),
  setIsFirebaseSaving: (value) => set(() => ({ isFirebaseSaving: value })),
})
