import type { StateCreator } from 'zustand'

import type { RootState } from '@/store/store'
import type { RecordItem, IncompleteGame } from '@/types/types'
import {
  fetchIncompleteGame,
  fetchUser,
  saveIncompleteGame,
} from '@/api/userApi'

export interface UserSlice {
  userName: string
  avatarUrl: string
  hasSavedGame: boolean
  records: RecordItem[]
  incompleteGame: IncompleteGame | null
  isFetching: boolean
  setUserName: (value: string) => void
  setAvatarUrl: (value: string) => void
  setHasSavedGame: (value: boolean) => void
  checkSavedGameAction: (userId: string) => Promise<void>
  saveGameAction: (userId: string) => Promise<void>
  fetchUserData: (userId: string) => Promise<void>
  setRecords: (value: RecordItem[]) => void
  setIncompleteGame: (value: IncompleteGame | null) => void
}
export const createUserSlice: StateCreator<RootState, [], [], UserSlice> = (
  set,
  get
) => ({
  records: [],
  hasSavedGame: false,
  userName: '',
  avatarUrl: '',
  incompleteGame: null,
  setUserName: (value) => set({ userName: value }),
  setAvatarUrl: (value) => set({ avatarUrl: value }),
  setHasSavedGame: (value) => set({ hasSavedGame: value }),
  setRecords: (value) => set({ records: value }),
  setIncompleteGame: (value) => set({ incompleteGame: value }),
  isFetching: false,
  checkSavedGameAction: async (userId: string) => {
    set({ isFetching: true })
    try {
      const fetchedGame = await fetchIncompleteGame(userId)
      set({ hasSavedGame: !!(fetchedGame && fetchedGame.steps > 0) })
      if (fetchedGame) {
        set({
          steps: fetchedGame.steps,
          mistakes: fetchedGame.mistakes,
          timer: fetchedGame.timer,
          isCompletedGame: fetchedGame.isCompletedGame,
          pairsCompleted: fetchedGame.pairsCompleted,
          pairsQuantity: fetchedGame.pairsQuantity,
          cards: fetchedGame.cards,
          cardBackImage: fetchedGame.cardBackImage,
          stepsInSavedGame: fetchedGame.steps,
          isStarted: fetchedGame.isStarted,
          activeCards: fetchedGame.activeCards,
        })
      }
    } catch (error) {
      console.error('Ошибка проверки сохраненной игры:', error)
      set({ hasSavedGame: false })
    } finally {
      set({ isFetching: false })
    }
  },
  saveGameAction: async (userId: string) => {
    set({ isFetching: true })
    try {
      const state = get()
      const gameData = {
        steps: state.steps,
        mistakes: state.mistakes,
        timer: state.timer,
        isCompletedGame: state.isCompletedGame,
        pairsCompleted: state.pairsCompleted,
        pairsQuantity: state.pairsQuantity,
        cards: state.cards,
        cardBackImage: state.cardBackImage,
        isStarted: state.isStarted,
        stepsInSavedGame: state.stepsInSavedGame,
        activeCards: state.activeCards,
        grid: state.gameGrid,
        theme: state.theme,
      }
      await saveIncompleteGame(userId, gameData)
      set({ hasSavedGame: true })
      set({ isRestoredGame: false })
    } catch (error) {
      console.error('Ошибка при сохранении игры:', error)
    } finally {
      set({ isFetching: false })
    }
  },
  fetchUserData: async (userId: string) => {
    set({ isFetching: true })
    try {
      const userData = await fetchUser(userId)
      if (userData) {
        set({
          userName: userData.userName,
          avatarUrl: userData.avatarUrl,
          records: userData.records,
          incompleteGame: userData.incompleteGame,
          hasSavedGame: !!(
            userData.incompleteGame && userData.incompleteGame.steps > 0
          ),
        })
        if (userData.incompleteGame) {
          const {
            steps,
            mistakes,
            timer,
            isCompletedGame,
            pairsCompleted,
            pairsQuantity,
            cards,
            cardBackImage,
            isStarted,
            activeCards,
            grid,
            theme,
          } = userData.incompleteGame

          set({
            steps: steps,
            mistakes: mistakes,
            timer: timer,
            isCompletedGame: isCompletedGame,
            pairsCompleted: pairsCompleted,
            pairsQuantity: pairsQuantity,
            cards: cards,
            cardBackImage: cardBackImage,
            stepsInSavedGame: steps,
            isStarted: isStarted,
            activeCards: activeCards,
            gameGrid: grid,
            theme: theme,
          })
        }
      }
    } catch (error) {
      console.error('Ошибка при загрузке данных пользователя:', error)
    } finally {
      set({ isFetching: false })
    }
  },
})
