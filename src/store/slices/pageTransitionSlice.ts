import type { StateCreator } from 'zustand'
import type { RootState } from '@/store/store'

export interface PageTransitionSlice {
  isOverlayVisible: boolean
  start: () => void
  stop: () => void
  isLoading: boolean
  setLoading: (value: boolean) => void
}

export const createTransitionSlice: StateCreator<
  RootState,
  [],
  [],
  PageTransitionSlice
> = (set) => ({
  isOverlayVisible: false,
  isLoading: false,
  start: () => set({ isOverlayVisible: true }),
  stop: () => set({ isOverlayVisible: false }),
  setLoading: (v) => set({ isLoading: v }),
})
