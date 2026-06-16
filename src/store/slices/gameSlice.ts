import type { StateCreator } from 'zustand'

import { type RootState } from '@/store/store'
import type { Card, Theme, GameDifficulty } from '@/types/types'
import { fetchConfig } from '@/api/gameApi'

export interface GameSlice {
  isFetching: boolean
  cellsQuantity: number
  pairsQuantity: number
  steps: number
  mistakes: number
  timer: number
  isCompletedGame: boolean
  pairsCompleted: number
  cards: Card[]
  cardBackImage: string
  isStarted: boolean
  isDisabled: boolean
  activeCards: number[]
  isRestoredGame: boolean
  stepsInSavedGame: number
  theme: string
  themes: Theme[]
  difficulties: GameDifficulty[]
  gameGrid: {
    row: number
    column: number
  }
  isGameReadyToStart: boolean
  setIsGameReadyToStart: (value: boolean) => void
  setStepsInSavedGame: (value: number) => void
  setIsCompletedGame: (value: boolean) => void
  increaseSteps: () => void
  resetSteps: () => void
  increaseMistakes: () => void
  resetTimer: () => void
  setTimer: (value: number) => void
  increasePairsCompleted: () => void
  setCards: (cardsOrFn: Card[] | ((prev: Card[]) => Card[])) => void
  setPairsQuantity: (value: number) => void
  setCardBackImage: (value: string) => void
  setIsStarted: (value: boolean) => void
  setIsDisabled: (value: boolean) => void
  setActiveCards: (value: number[]) => void
  resetGameSettings: () => void
  setIsRestoredGame: (value: boolean) => void
  fetchConfig: () => Promise<void>
  setTheme: (value: string) => void
  setThemes: (value: Theme[]) => void
  setDifficulties: (value: GameDifficulty[]) => void
  setGameGrid: (value: { row: number; column: number }) => void
}
export const createGameSlice: StateCreator<RootState, [], [], GameSlice> = (
  set
) => ({
  isFetching: false,
  cellsQuantity: 36,
  pairsQuantity: 18,
  steps: 0,
  mistakes: 0,
  timer: 0,
  isCompletedGame: false,
  pairsCompleted: 0,
  cardBackImage: '',
  cards: [],
  isRestoredGame: false,
  isStarted: false,
  isDisabled: false,
  activeCards: [],
  stepsInSavedGame: 0,
  theme: '',
  themes: [],
  difficulties: [],
  gameGrid: {
    row: 4,
    column: 4,
  },
  isGameReadyToStart: false,
  setIsGameReadyToStart: (value) => set({ isGameReadyToStart: value }),
  setTheme: (value) => set({ theme: value }),
  setThemes: (value) => set({ themes: value }),
  setIsStarted: (value) => set({ isStarted: value }),
  setIsDisabled: (value) => set({ isDisabled: value }),
  setActiveCards: (value) => set({ activeCards: value }),
  increasePairsCompleted: () =>
    set((state) => ({ pairsCompleted: state.pairsCompleted + 1 })),
  increaseMistakes: () => set((state) => ({ mistakes: state.mistakes + 1 })),
  increaseSteps: () => set((state) => ({ steps: state.steps + 1 })),
  resetSteps: () => set({ steps: 0 }),
  resetTimer: () => set({ timer: 0 }),
  setTimer: (value) => set({ timer: value }),
  setIsCompletedGame: (value) => set({ isCompletedGame: value }),
  setPairsQuantity: (value) => set({ pairsQuantity: value }),
  setIsRestoredGame: (value) => set({ isRestoredGame: value }),
  setStepsInSavedGame: (value) => set({ stepsInSavedGame: value }),
  setDifficulties: (value) => set({ difficulties: value }),
  setGameGrid: (value) => set({ gameGrid: value }),
  setCards: (cardsOrFn) =>
    set((state) => ({
      cards:
        typeof cardsOrFn === 'function' ? cardsOrFn(state.cards) : cardsOrFn,
    })),

  resetGameSettings: () =>
    set({
      pairsQuantity: 18,
      steps: 0,
      mistakes: 0,
      timer: 0,
      isCompletedGame: false,
      pairsCompleted: 0,
      isStarted: false,
      isDisabled: false,
      activeCards: [],
      cards: [],
      cardBackImage: '',
      hasSavedGame: false,
      isRestoredGame: false,
      stepsInSavedGame: 0,
      theme: '',
      isGameReadyToStart: false,
      gameGrid: {
        row: 4,
        column: 4,
      },
    }),
  setCardBackImage: (value) => set({ cardBackImage: value }),
  fetchConfig: async () => {
    set({ isFetching: true })
    try {
      const config = await fetchConfig()
      if (config) {
        set({ themes: config.themes })
        set({ difficulties: config.difficulties })
      }
    } catch (error) {
      console.error('Ошибка при загрузке тем:', error)
    } finally {
      set({ isFetching: false })
    }
  },
})
