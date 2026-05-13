import { db } from '@/utils/firebase'
import {
  doc,
  getDoc,
  collection,
  query,
  where,
  getDocs,
} from 'firebase/firestore'
import type { GameItem, ThemeData } from '@/types/types'

export const fetchThemeData = async (themeId: string): Promise<ThemeData> => {
  try {
    const themeDocRef = doc(db, 'themes', themeId)
    const themeSnap = await getDoc(themeDocRef)
    if (!themeSnap.exists()) {
      throw new Error('Тема не найдена в базе')
    }

    const themeInfo = themeSnap.data()

    const itemsQuery = query(
      collection(db, 'characters'),
      where('themeId', '==', themeId)
    )
    const itemsSnap = await getDocs(itemsQuery)

    const items = itemsSnap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as GameItem[]

    return {
      name: themeInfo.name,
      cardBackImageId: themeInfo.cardBackImageId,
      items: items,
    }
  } catch (error) {
    console.error('Ошибка при загрузке темы:', error)
    throw error
  }
}
