import { useEffect } from 'react'

import { useStore } from '@/store/store'

import SavedGamePopup from '@/components/Game/components/SavedGamePopup'
import Game from '@/components/Game/Game'
import TransitionGuard from '@/components/TransitionGuard'
import GameSettingsPopup from '@/components/Game/components/GameSettingsPopup'

function GamePage() {
  const hasSavedGame = useStore((state) => state.hasSavedGame)
  const isRestoredGame = useStore((state) => state.isRestoredGame)
  const isPopupOpen = useStore((state) => state.isPopupOpen)
  const setIsPopupOpen = useStore((state) => state.setIsPopupOpen)
  const isGameReadyToStart = useStore((state) => state.isGameReadyToStart)
  const theme = useStore((state) => state.theme)

  const shouldOpenPopup = hasSavedGame && !isRestoredGame

  const isScreenLockedBySavedGame =
    (hasSavedGame && !isRestoredGame) || isPopupOpen

  const isScreeLockedByGameSettings =
    (!hasSavedGame && !isRestoredGame && !isGameReadyToStart && !theme) ||
    isPopupOpen

  useEffect(() => {
    setIsPopupOpen(shouldOpenPopup)
    console.log(shouldOpenPopup)
  }, [shouldOpenPopup, setIsPopupOpen])

  return (
    <>
      <TransitionGuard
        keepOverlay={isScreenLockedBySavedGame || isScreeLockedByGameSettings}
      />

      {isScreenLockedBySavedGame ? (
        <SavedGamePopup />
      ) : isScreeLockedByGameSettings ? (
        <GameSettingsPopup />
      ) : (
        <Game />
      )}
    </>
  )
}

export default GamePage
