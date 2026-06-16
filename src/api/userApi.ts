import { db } from '@/utils/firebase'
import { doc, getDoc, setDoc, updateDoc } from 'firebase/firestore'

import type {
  IncompleteGame,
  RecordItem,
  User as UserType,
} from '@/types/types'

import type { FirestoreDataConverter } from 'firebase/firestore'
const userConverter: FirestoreDataConverter<UserType> = {
  toFirestore: (user) => user,
  fromFirestore: (snapshot, options) => {
    const data = snapshot.data(options)

    return data as UserType
  },
}
export const fetchUser = async (
  userId: string
): Promise<UserType | undefined> => {
  const userDocRef = doc(db, 'users', userId).withConverter(userConverter)
  try {
    const userDoc = await getDoc(userDocRef)
    if (userDoc.exists()) {
      const userData = userDoc.data()
      return userData
    } else {
      console.log('User not found')
      return undefined
    }
  } catch (error) {
    console.error('Error fetching user:', error)
    return undefined
  }
}

export const saveUserRecord = async (
  userId: string,
  newRecord: Omit<RecordItem, 'id' | 'createdAt'>
): Promise<void> => {
  const userDocRef = doc(db, 'users', userId)

  try {
    const userDoc = await getDoc(userDocRef)
    let currentRecords: any[] = []

    if (userDoc.exists()) {
      const data = userDoc.data()
      if (data && Array.isArray(data.records)) {
        currentRecords = data.records
      }
    }

    const recordToAdd = {
      ...newRecord,
      createdAt: new Date().toISOString(),
    }

    const updatedRecords = [...currentRecords, recordToAdd]

    updatedRecords.sort((a, b) => a.time - b.time)

    const top10Records = updatedRecords.slice(0, 10)

    if (userDoc.exists()) {
      await updateDoc(userDocRef, { records: top10Records })
    } else {
      await setDoc(userDocRef, { records: top10Records })
    }

    console.log('Бортовой журнал успешно отсортирован по времени и обновлен!')
  } catch (error) {
    console.error('Ошибка при сохранении рекорда по времени:', error)
    throw error
  }
}

export const fetchUserRecords = async (userId: string): Promise<any[]> => {
  try {
    const userDocRef = doc(db, 'users', userId)
    const userDoc = await getDoc(userDocRef)

    if (userDoc.exists()) {
      console.log(userDoc.data().records)
      const data = userDoc.data()
      return data?.records || []
    }

    return []
  } catch (error) {
    console.error('Ошибка при получении массива рекордов:', error)
    throw error
  }
}

export const fetchIncompleteGame = async (
  userId: string
): Promise<IncompleteGame | null> => {
  try {
    const userDocRef = doc(db, 'users', userId)
    const userSnap = await getDoc(userDocRef)

    if (userSnap.exists()) {
      const userData = userSnap.data()
      return userData.incompleteGame || null
    }

    return null
  } catch (error) {
    console.error('Ошибка при загрузке незавершенной игры:', error)
    return null
  }
}
export const saveIncompleteGame = async (
  userId: string,
  game: IncompleteGame
): Promise<void> => {
  try {
    const userDocRef = doc(db, 'users', userId)
    await setDoc(userDocRef, { incompleteGame: game }, { merge: true })
    console.log('Игра сохранена', game)
  } catch (error) {
    console.error('Ошибка при сохранении незавершенной игры:', error)
    throw error
  }
}

export const clearIncompleteGame = async (userId: string): Promise<void> => {
  try {
    const userDocRef = doc(db, 'users', userId)

    await updateDoc(userDocRef, {
      incompleteGame: null,
    })
    console.log('Незавершенная игра успешно стерта (установлен null)')
  } catch (error) {
    console.error('Ошибка при очистке игры:', error)
    throw error
  }
}

export const saveUserAvatar = async (
  userId: string,
  avatarUrl: string
): Promise<void> => {
  try {
    const userDocRef = doc(db, 'users', userId)
    await updateDoc(userDocRef, { avatarUrl })
    console.log('Аватар пользователя успешно обновлен!')
  } catch (error) {
    console.error('Ошибка при обновлении аватара пользователя:', error)
    throw error
  }
}

export const saveUserName = async (
  userId: string,
  userName: string
): Promise<void> => {
  try {
    const userDocRef = doc(db, 'users', userId)
    await updateDoc(userDocRef, { userName })
    console.log('Имя пользователя успешно обновлено!')
  } catch (error) {
    console.error('Ошибка при обновлении имени пользователя:', error)
    throw error
  }
}
