import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { type GameSlice, createGameSlice } from './slices/gameSlice'
import { type UiSlice, createUiSlice } from './slices/uiSlice'
import {
  type PageTransitionSlice,
  createTransitionSlice,
} from './slices/pageTransitionSlice'
import { type UserSlice, createUserSlice } from './slices/userSlice'
import { createAppSlice, type AppSlice } from './slices/appSlice'

export type RootState = GameSlice &
  UiSlice &
  PageTransitionSlice &
  AppSlice &
  UserSlice

export const useStore = create<RootState>()(
  devtools(
    (...a) => ({
      ...createAppSlice(...a),
      ...createGameSlice(...a),
      ...createUiSlice(...a),
      ...createTransitionSlice(...a),
      ...createUserSlice(...a),
    }),
    {
      name: 'MemoryGameStore',
      enabled: import.meta.env.DEV,
    }
  )
)
