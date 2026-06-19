import { useEffect, useMemo, useRef } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { clsx } from 'clsx'
import { useTranslation } from 'react-i18next'

import { fetchThemeData } from '@/api/gameApi'
import { saveUserRecord, clearIncompleteGame } from '@/api/userApi'
import { shuffleArray } from '@/utils/shuffle'
import { useStore } from '@/store/store'
import { useAuth } from '@/context/AuthContext'
import { getGameImageUrl } from '@/utils/cloudinary'

import GameInfo from '@/components/Game/components/GameInfo'
import GameVictoryScreen from '@/components/Game/components/GameVictoryScreen'

const Game = () => {
  const { user } = useAuth()
  const { t } = useTranslation()

  const isStarted = useStore((state) => state.isStarted)
  const hasSavedGame = useStore((state) => state.hasSavedGame)
  const setIsStarted = useStore((state) => state.setIsStarted)
  const isDisabled = useStore((state) => state.isDisabled)
  const setIsDisabled = useStore((state) => state.setIsDisabled)
  const activeCards = useStore((state) => state.activeCards)
  const setActiveCards = useStore((state) => state.setActiveCards)
  const cardBackImage = useStore((state) => state.cardBackImage)
  const steps = useStore((state) => state.steps)
  const mistakes = useStore((state) => state.mistakes)
  const timer = useStore((state) => state.timer)
  const increaseSteps = useStore((state) => state.increaseSteps)
  const setIsCompletedGame = useStore((state) => state.setIsCompletedGame)
  const increaseMistakes = useStore((state) => state.increaseMistakes)
  const setLoading = useStore((state) => state.setLoading)
  const setCardBackImage = useStore((state) => state.setCardBackImage)
  const cards = useStore((state) => state.cards)
  const setCards = useStore((state) => state.setCards)
  const isRestoredGame = useStore((state) => state.isRestoredGame)
  const stepsInSavedGame = useStore((state) => state.stepsInSavedGame)
  const saveGameAction = useStore((state) => state.saveGameAction)
  const increasePairsCompleted = useStore(
    (state) => state.increasePairsCompleted
  )
  const isCompletedGame = useStore((state) => state.isCompletedGame)
  const pairsCompleted = useStore((state) => state.pairsCompleted)
  const themeState = useStore((state) => state.theme)
  const grid = useStore((state) => state.gameGrid)
  const setIsRestoredGame = useStore((state) => state.setIsRestoredGame)
  const resetTimer = useStore((state) => state.resetTimer)
  const setTimer = useStore((state) => state.setTimer)

  const currentSteps = steps
  const timerRef = useRef<number | null>(null)
  const startTimeRef = useRef<number>(Date.now())
  const currentStepsRef = useRef(currentSteps)
  const isCompletedGameRef = useRef(isCompletedGame)

  const pairsQuantity = useMemo(() => {
    return (grid.row * grid.column) / 2
  }, [grid])

  const preloadImages = (urls: string[]): Promise<void[]> => {
    return Promise.all(
      urls.map(
        (url) =>
          new Promise<void>((resolve) => {
            const img = new Image()
            img.onload = () => resolve()
            img.onerror = () => resolve()
            img.src = url
          })
      )
    )
  }

  const initCardsField = async (pairs?: number) => {
    if (!hasSavedGame && pairs) {
      try {
        setLoading(true)
        const theme = await fetchThemeData(themeState)
        const shuffledData = shuffleArray(theme.characters)
        const cardBackImgUrl = getGameImageUrl(theme.cardBackImageId)

        setCardBackImage(cardBackImgUrl)
        const uniqueCards = Array.from({ length: pairs }, (_, index) => ({
          pairId: index,
          isFlipped: false,
          isCompleted: false,
          image: getGameImageUrl(shuffledData[index].imageId),
        }))
          .flatMap((pairItem) => {
            return [
              {
                ...pairItem,
                id: uuidv4(),
                isFlipped: false,
                isCompleted: false,
              },
              {
                ...pairItem,
                id: uuidv4(),
                isFlipped: false,
                isCompleted: false,
              },
            ]
          })
          .sort(() => Math.random() - 0.5)
        setCards(uniqueCards)

        const imageUrls = uniqueCards.map((card) => card.image)
        imageUrls.push(cardBackImgUrl)

        await preloadImages(imageUrls)
      } catch (error) {
        console.error('Ошибка при загрузке темы:', error)
      } finally {
        setLoading(false)
      }
    }
  }

  const stopTimer = () => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current)
      timerRef.current = null
    }
  }
  useEffect(() => {
    currentStepsRef.current = steps
  }, [steps])

  useEffect(() => {
    isCompletedGameRef.current = isCompletedGame
  }, [isCompletedGame])

  useEffect(() => {
    if (!user) return

    if (!hasSavedGame) {
      initCardsField(pairsQuantity)
    }

    return () => {
      try {
        if (
          user &&
          !isCompletedGame &&
          currentStepsRef.current > 0 &&
          currentStepsRef.current > stepsInSavedGame
        ) {
          saveGameAction(user.uid)
          setIsRestoredGame(false)
          setIsStarted(false)
        }
      } catch (error) {
        console.error('Ошибка при автосохранении незавершённой игры:', error)
      }
    }
  }, [user, hasSavedGame, pairsQuantity, stepsInSavedGame])

  useEffect(() => {
    if (!isRestoredGame) resetTimer()
    if (isStarted) {
      startTimeRef.current = Date.now() - timer * 1000
      timerRef.current = window.setInterval(() => {
        const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000)
        setTimer(elapsed)
      }, 1000)
    }

    return () => {
      stopTimer()
    }
  }, [isStarted])

  const checkVictory = () => {
    if (pairsCompleted + 1 === pairsQuantity) {
      stopTimer()
      setIsCompletedGame(true)

      if (user) {
        saveUserRecord(user.uid, {
          steps,
          mistakes,
          time: timer,
          pairsQuantity,
        }).catch((error) => {
          console.error('Ошибка сохранения рекорда:', error)
        })
      }
      if (user) {
        clearIncompleteGame(user.uid)
      }
    }
  }

  const handleCardClick = (index: number) => {
    setIsStarted(true)
    if (
      activeCards.length === 2 ||
      cards[index].isFlipped ||
      cards[index].isCompleted ||
      isDisabled
    )
      return
    const newCards = cards.map((card, idx) => {
      return idx === index ? { ...card, isFlipped: true } : card
    })

    setCards(newCards)

    const currentActiveCards = [...activeCards, index]

    if (currentActiveCards.length === 2) {
      const [firstIdx, secondIdx] = currentActiveCards
      setIsDisabled(true)

      if (cards[firstIdx].pairId === cards[secondIdx].pairId) {
        const matchedCards = cards.map((card, idx) =>
          idx === firstIdx || idx === secondIdx
            ? { ...card, isCompleted: true }
            : card
        )
        increaseSteps()
        setCards(matchedCards)
        setActiveCards([])
        increasePairsCompleted()
        setIsDisabled(false)

        checkVictory()
      } else {
        increaseSteps()
        increaseMistakes()
        setTimeout(() => {
          setCards((prevCards) =>
            prevCards.map((card, idx) =>
              idx === firstIdx || idx === secondIdx
                ? { ...card, isFlipped: false }
                : card
            )
          )
          setActiveCards([])
          setIsDisabled(false)
        }, 1000)
      }
    } else {
      increaseSteps()
      setActiveCards(currentActiveCards)
    }
  }

  return (
    <section className="relative w-full h-full py-3 sm:py-8 flex flex-col items-center justify-between font-sans select-none overflow-hidden">
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

      <div
        className={clsx(
          cards.length === 0 ? 'bg-[#02040a]' : 'bg-transparent',
          'fixed inset-0 pointer-events-none transition-colors duration-500 z-50'
        )}
      ></div>

      <article className="relative z-10 w-full h-auto max-w-[620px] p-3 rounded-3xl bg-slate-950/60 border border-cyan-500/20 backdrop-blur-md shadow-[0_0_40px_rgba(6,182,212,0.1)] mx-auto">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-0.5 bg-slate-950 border border-cyan-500/30 rounded-full text-[9px] font-bold uppercase tracking-[0.3em] text-cyan-400/80 shadow-sm">
          {t('space-grid')}
        </div>

        <ul
          className={clsx(
            'grid  w-full aspect-square list-none p-0 m-0 no-select gap-1 rounded-xl overflow-hidden',
            isDisabled ? 'card_disabled opacity-90' : ''
          )}
          style={{
            gridTemplateColumns: `repeat(${grid.column}, minmax(0, 1fr))`,
            gridTemplateRows: `repeat(${grid.row}, minmax(0, 1fr))`,
          }}
        >
          {cards.map(({ id }, index) => (
            <li
              key={id}
              className={clsx(
                'card-container relative aspect-square rounded-xl border border-slate-800 bg-slate-950/40 p-1 flex items-center justify-center transition-all duration-300 overflow-hidden',
                !cards[index].isCompleted &&
                  !cards[index].isFlipped &&
                  'hover:border-cyan-500/40 hover:shadow-[0_0_12px_rgba(6,182,212,0.15)] cursor-pointer'
              )}
              onClick={() => handleCardClick(index)}
            >
              {cards[index].isCompleted && (
                <div className="absolute inset-0 bg-cyan-500/5 animate-pulse pointer-events-none z-10 rounded-xl border border-cyan-500/30 shadow-[inset_0_0_10px_rgba(6,182,212,0.2)]" />
              )}

              <div
                className={clsx(
                  'card w-full h-full relative transition-transform duration-500 transform-style-3d',
                  (cards[index].isCompleted || cards[index].isFlipped) &&
                    'is-flipped'
                )}
              >
                <div className="card__front absolute inset-0 bg-slate-900 rounded-lg overflow-hidden border border-slate-700 flex items-center justify-center backface-hidden">
                  <img
                    src={cards[index].image}
                    alt=""
                    referrerPolicy="no-referrer"
                    draggable="false"
                    className="w-full h-full object-cover select-none"
                  />
                </div>

                <div className="card__back absolute inset-0 bg-slate-950 rounded-lg overflow-hidden border border-cyan-500/20 shadow-[inset_0_0_8px_rgba(6,182,212,0.1)] flex items-center justify-center backface-hidden">
                  <img
                    src={cardBackImage}
                    alt=""
                    draggable="false"
                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300 select-none"
                  />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </article>

      <div className="w-full max-w-[620px] mt-4 z-10">
        <GameInfo />
      </div>

      {isCompletedGame && <GameVictoryScreen initGame={initCardsField} />}
    </section>
  )
}

export default Game
