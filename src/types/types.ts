export interface User {
  userName: string
  avatarUrl: string
  incompleteGame: IncompleteGame | null
  records: RecordItem[]
}
export interface Card {
  id: string
  pairId: number
  isFlipped: boolean
  isCompleted: boolean
  image: string
}

export interface GameItem {
  id: string
  name: string
  imageId: string
  themeId: string
}

export interface Theme {
  name: string
  id: string
}
export interface Themes {
  themes: Theme[]
}
export interface GameDifficulty {
  label: string
  level: number
  grid: GameGrid
}
export interface GameGrid {
  row: number
  column: number
}
export interface ThemeData {
  cardBackImageId: string
  characters: GameItem[]
}
export interface GameConfig {
  difficulties: GameDifficulty[]
  themes: Theme[]
}
export interface RecordItem {
  id: string
  steps: number
  mistakes: number
  time: number
  pairsQuantity: number
  createdAt: string | null
}

export interface IncompleteGame {
  steps: number
  mistakes: number
  timer: number
  pairsQuantity: number
  cards: Card[]
  pairsCompleted: number
  isCompletedGame: boolean
  cardBackImage: string
  isStarted: boolean
  activeCards: number[]
  grid: GameGrid
  theme: string
}
