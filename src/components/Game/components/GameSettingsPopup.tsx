import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { useStore } from '@/store/store'

import Popup from '@/components/Popup/Popup'
import Button from '@/components/Button'

export const GameSettingsPopup = () => {
  const { t } = useTranslation()

  const themes = useStore((store) => store.themes)
  const difficulties = useStore((store) => store.difficulties)
  const setGameGrid = useStore((store) => store.setGameGrid)
  const setTheme = useStore((store) => store.setTheme)
  const setIsPopupOpen = useStore((store) => store.setIsPopupOpen)
  const setIsGameReadyToStart = useStore((store) => store.setIsGameReadyToStart)

  const [selectedTheme, setSelectedTheme] = useState(themes[0]?.id)
  const [selectedGrid, setSelectedGrid] = useState(difficulties[0].level)

  const handleStart = () => {
    const grid = difficulties.filter((diff) => diff.level === selectedGrid)[0]
      .grid
    setGameGrid(grid)
    setTheme(selectedTheme)
    setIsPopupOpen(false)
    setIsGameReadyToStart(true)
  }

  return (
    <Popup>
      <div className="w-full max-w-[280px] mx-auto p-6 rounded-2xl bg-slate-950/90 border border-cyan-500/30 shadow-[0_0_30px_rgba(6,182,212,0.15)] flex flex-col items-center gap-5 text-center select-none font-sans">
        <div className="flex items-center gap-2 px-2.5 py-0.5 bg-cyan-950/40 border border-cyan-500/40 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] text-cyan-400 drop-shadow-[0_0_4px_rgba(6,182,212,0.4)]">
          <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-pulse" />
          {t('popup-title-settings') || 'Configuration'}
        </div>
        <div className="flex flex-col gap-2 w-full text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 pl-1">
            {t('popup-label-theme') || 'Theme'}
          </span>
          <div className="relative w-full group">
            <select
              value={selectedTheme}
              onChange={(e) => setSelectedTheme(e.target.value)}
              className="w-full bg-slate-900/40 border border-slate-800 hover:border-slate-700 focus:border-cyan-500/60 rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-300 hover:text-white outline-none cursor-pointer appearance-none transition-all duration-300"
            >
              {themes.map((theme) => (
                <option
                  key={theme.id}
                  value={theme.id}
                  className="bg-slate-950 text-slate-300"
                >
                  {theme.name}
                </option>
              ))}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-500 group-hover:text-cyan-400 transition-colors duration-300">
              <svg
                className="fill-current h-3.5 w-3.5"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
              >
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 w-full text-left">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 pl-1">
            {t('popup-label-grid') || 'Grid Size'}
          </span>
          <div className="flex flex-wrap gap-2 w-full">
            {difficulties.map((size) => {
              const isActive = selectedGrid === size.level
              return (
                <button
                  key={size.label}
                  type="button"
                  onClick={() => setSelectedGrid(size.level)}
                  className={`py-2 px-1 rounded-xl border text-xs font-bold tracking-wide transition-all duration-300 transform active:scale-95 cursor-pointer text-center
                    ${
                      isActive
                        ? 'border-cyan-400 bg-cyan-950/40 text-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.2)] drop-shadow-[0_0_4px_rgba(6,182,212,0.4)]'
                        : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                >
                  {size.label}
                </button>
              )
            })}
          </div>
        </div>
        <div className="w-full h-[1px] bg-slate-800/60 my-0.5" />

        <div className="flex flex-col gap-2.5 w-full">
          <Button onClick={handleStart}>{t('popup-btn-start-game')}</Button>
          <Button as="a" to="/" variant="secondary">
            {t('home-btn')}
          </Button>
        </div>
      </div>
    </Popup>
  )
}

export default GameSettingsPopup
