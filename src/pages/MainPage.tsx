import { useEffect } from 'react'
import { useTranslation } from 'react-i18next'

import { useStore } from '@/store/store'
import { useAuth } from '@/context/AuthContext'

import Button from '@/components/Button'

const MainPage = () => {
  const { user } = useAuth()
  const { t } = useTranslation()

  const hasSavedGame = useStore((state) => state.hasSavedGame)
  const resetGameSettings = useStore((state) => state.resetGameSettings)
  const setIsRestoredGame = useStore((state) => state.setIsRestoredGame)
  const fetchConfig = useStore((state) => state.fetchConfig)
  const fetchUserData = useStore((state) => state.fetchUserData)
  const isFetchingData = useStore((state) => state.isFetching)

  useEffect(() => {
    const fetchGameConfig = async () => {
      if (user) {
        await fetchConfig()
      }
    }
    resetGameSettings()
    fetchGameConfig()
    if (user) fetchUserData(user.uid)
  }, [])

  const handleResumeGame = () => {
    if (user) {
      setIsRestoredGame(true)
    }
  }

  return (
    <section className="fixed inset-0 w-screen h-screen  flex items-center justify-center overflow-hidden font-sans select-none">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/3 w-72 h-72 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="relative z-10 w-full max-w-[280px] mx-4 p-6 rounded-2xl bg-slate-950/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col items-center gap-6">
        <div className="flex items-center gap-2 px-2.5 py-0.5 bg-cyan-950/60 border border-cyan-400 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400 drop-shadow-[0_0_4px_rgba(34,211,238,0.6)]">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-ping" />
          {t('system-ready')}
        </div>
        <ul className="flex flex-col gap-3 w-full text-center">
          <Button
            as={hasSavedGame ? 'a' : 'button'}
            to={hasSavedGame ? '/game' : undefined}
            disabled={!hasSavedGame}
            onClick={handleResumeGame}
          >
            {isFetchingData
              ? t('cheching-games-resume-btn')
              : t('menu-resume-btn')}
          </Button>
          <Button as="a" to="/game">
            {t('menu-new-game-btn')}
          </Button>
          <Button as="a" to="/records">
            {t('menu-records-btn')}
          </Button>
          <Button as="a" to="/settings">
            {t('menu-settings-btn')}
          </Button>
        </ul>
      </div>
    </section>
  )
}

export default MainPage
