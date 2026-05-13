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

export interface ThemeData {
  name: string
  cardBackImageId: string
  items: GameItem[]
}
