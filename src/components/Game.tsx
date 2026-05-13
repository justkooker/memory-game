import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { clsx } from 'clsx'

import type { Card, GameItem } from '@/types/types'

import { fetchThemeData } from '@/api/gameApi'
import { shuffleArray } from '@/utils/shuffle'
import { useStore } from '@/store/store'
import GameInfo from '@/components/GameInfo'
import { getGameImageUrl } from '@/utils/cloudinary'

const Game = () => {
  const [activeCards, setActiveCards] = useState<number[]>([])
  const [cards, setCards] = useState<Card[]>([])
  const [cardBack, setCardBack] = useState('')
  const [isDisabled, setIsDisabled] = useState(false)
  const increaseSteps = useStore((state) => state.increaseSteps)
  const setLoading = useStore((state) => state.setLoading)
  // const cells = 36
  // const pairsQuantity: number = cells / 2
  const pairsQuantity: number = 2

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

  const initCardsField = async (pairs: number) => {
    try {
      setLoading(true)
      const theme = await fetchThemeData('mlp')
      const shuffledData = shuffleArray(theme.items)
      const cardBackImgUrl = getGameImageUrl(theme.cardBackImageId)

      setCardBack(cardBackImgUrl)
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
      setLoading(false)
    } catch (error) {
      setLoading(false)
      console.error('Ошибка при загрузке темы:', error)
    }
  }

  useEffect(() => {
    initCardsField(pairsQuantity)
  }, [])

  const handleCardClick = (index: number) => {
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
        setCards((prev) =>
          prev.map((card, idx) =>
            idx === firstIdx || idx === secondIdx
              ? { ...card, isCompleted: true }
              : card
          )
        )
        setActiveCards([])
        setIsDisabled(false)
        increaseSteps()
      } else {
        setTimeout(() => {
          setCards((prev) =>
            prev.map((card, idx) =>
              idx === firstIdx || idx === secondIdx
                ? { ...card, isFlipped: false }
                : card
            )
          )
          setActiveCards([])
          setIsDisabled(false)
        }, 1000)
        increaseSteps()
      }
    } else {
      setActiveCards(currentActiveCards)
      increaseSteps()
    }
  }

  return (
    <section className="">
      <article className="w-100 h-[690px] max-w-[690px] border border-1 border-red-700 mx-auto ">
        <ul
          className={clsx(
            'grid grid-cols-6 w-full aspect-square list-none p-0 m-0 no-select',
            isDisabled ? 'card_disabled' : ''
          )}
        >
          {cards.map(({ id }, index) => (
            <li
              key={id}
              className="card-container border border-1 border-black "
              onClick={() => handleCardClick(index)}
            >
              <div
                className={clsx(
                  'card',
                  (cards[index].isCompleted || cards[index].isFlipped) &&
                    'is-flipped'
                )}
              >
                <div className="card__front">
                  <img
                    src={cards[index].image}
                    alt=""
                    referrerPolicy="no-referrer"
                    draggable="false"
                  />
                </div>
                <div className="card__back">
                  <img src={cardBack} alt="" draggable="false" />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </article>
      <GameInfo />
    </section>
  )
}

export default Game
