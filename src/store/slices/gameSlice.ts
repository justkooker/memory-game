import type { StateCreator } from 'zustand'
import { type RootState } from '@/store/store'
export interface GameSlice {
  steps: number
  increaseSteps: () => void
  resetSteps: () => void
}
export const createGameSlice: StateCreator<RootState, [], [], GameSlice> = (
  set
) => ({
  steps: 0,
  increaseSteps: () => set((state) => ({ steps: state.steps + 1 })),
  resetSteps: () => set({ steps: 0 }),
})
