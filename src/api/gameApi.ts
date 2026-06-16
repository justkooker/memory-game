import { db } from '@/utils/firebase'
import { doc, getDoc } from 'firebase/firestore'

import type { ThemeData, GameConfig } from '@/types/types'

export const fetchConfig = async (): Promise<GameConfig> => {
  try {
    const configDocQuery = doc(db, 'gameSettings', 'config')
    const configSnap = await getDoc(configDocQuery)

    if (configSnap.exists()) {
      const config = configSnap.data() as GameConfig
      console.log(config)
      return config
    }

    return {
      difficulties: [],
      themes: [],
    }
  } catch (error) {
    console.error('Ошибка при загрузке тем:', error)
    throw error
  }
}

export const fetchThemeData = async (themeId: string): Promise<ThemeData> => {
  try {
    const themeDocRef = doc(db, 'characters', themeId)
    const themeSnap = await getDoc(themeDocRef)
    if (!themeSnap.exists()) {
      throw new Error('Тема не найдена в базе')
    }
    const themeInfo = themeSnap.data()

    return {
      cardBackImageId: themeInfo.cardBackImageId,
      characters: themeInfo.characters,
    }
  } catch (error) {
    console.error('Ошибка при загрузке темы:', error)
    throw error
  }
}
