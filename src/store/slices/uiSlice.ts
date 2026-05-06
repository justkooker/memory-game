import type { StateCreator } from 'zustand'

export interface UiSlice {
  isPending: boolean
  setPending: (val: boolean) => void
}

export const createUiSlice: StateCreator<UiSlice, [], [], UiSlice> = (set) => ({
  isPending: false,
  setPending: (val) => set({ isPending: val }),
})
