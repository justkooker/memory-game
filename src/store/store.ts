import { create } from 'zustand'
import { type GameSlice, createGameSlice } from './slices/gameSlice'
import { type UiSlice, createUiSlice } from './slices/uiSlice'
import {
  type PageTransitionSlice,
  createTransitionSlice,
} from './slices/pageTransitionSlice'

export type RootState = GameSlice & UiSlice & PageTransitionSlice

export const useStore = create<RootState>()((...a) => ({
  ...createGameSlice(...a),
  ...createUiSlice(...a),
  ...createTransitionSlice(...a),
}))
