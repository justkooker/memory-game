import { useTranslation } from 'react-i18next'

import { clearIncompleteGame } from '@/api/userApi'
import { useAuth } from '@/context/AuthContext'
import { useStore } from '@/store/store'

import Popup from '@/components/Popup/Popup'
import Button from '@/components/Button'

const SavedGamePopup = () => {
  const { user } = useAuth()
  const { t } = useTranslation()
  const setIsRestoredGame = useStore((state) => state.setIsRestoredGame)
  const hasSavedGame = useStore((state) => state.hasSavedGame)
  const resetGameSettings = useStore((state) => state.resetGameSettings)
  const setIsPopupOpen = useStore((state) => state.setIsPopupOpen)
  const stopOverlay = useStore((state) => state.stop)

  const handleContinueGame = async () => {
    if (hasSavedGame) {
      setIsRestoredGame(true)
      setIsPopupOpen(false)
      stopOverlay()
    }
  }
  const handleNewGame = async () => {
    if (!user) return

    try {
      await clearIncompleteGame(user.uid)
    } catch (error) {
      console.error(
        'Не удалось удалить старую игру на сервере, но мы продолжаем:',
        error
      )
    } finally {
      resetGameSettings()
      setIsPopupOpen(false)
    }
  }

  return (
    <Popup>
      <div className="w-full max-w-[280px] mx-auto p-6 rounded-2xl bg-slate-950/90 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col items-center gap-6 text-center select-none font-sans">
        <div className="flex items-center gap-2 px-2.5 py-0.5 bg-amber-950/40 border border-amber-500/60 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] text-amber-400 drop-shadow-[0_0_4px_rgba(245,158,11,0.5)]">
          <span className="w-1.5 h-1.5 bg-amber-400 rounded-full animate-pulse" />
          {t('popup-data-found')}
        </div>

        <span className="text-sm font-bold text-white tracking-wide leading-relaxed drop-shadow-[0_0_2px_rgba(255,255,255,0.4)]">
          {t('popup-msg-incomplete-game')}
        </span>

        <div className="flex flex-col gap-3 w-full">
          <Button onClick={handleContinueGame}>
            {t('popup-btn-continue-game')}
          </Button>
          <Button variant="secondary" onClick={handleNewGame}>
            {t('popup-btn-new-game')}
          </Button>
        </div>
      </div>
    </Popup>
  )
}

export default SavedGamePopup
