import Confetti from 'react-confetti'
import { useTranslation } from 'react-i18next'

import { useStore } from '@/store/store'
import { usePageTransition } from '@/hooks/usePageTransition'

const GameVictoryScreen = ({
  initGame,
}: {
  initGame: (pairsQuantity: number) => void
}) => {
  const { t } = useTranslation()
  const { go } = usePageTransition()

  const steps = useStore((state) => state.steps)
  const timer = useStore((state) => state.timer)
  const mistakes = useStore((state) => state.mistakes)
  const resetGameSettings = useStore((state: any) => state.resetGameSettings)
  const pairsQuantity = useStore((state) => state.pairsQuantity)

  const handleGoToHome = () => {
    resetGameSettings()
    go('/')
  }

  const handlePlayAgain = () => {
    resetGameSettings()
    initGame(pairsQuantity)
  }

  return (
    <div className="fixed inset-0 w-screen h-screen bg-black/40 backdrop-blur-md z-[999] flex items-center justify-center select-none font-sans">
      <div className="relative flex flex-col items-center justify-between w-full max-w-[280px] min-h-[420px] rounded-2xl bg-slate-950/95 border border-emerald-500/40 shadow-[0_0_40px_rgba(16,185,129,0.2)] p-6 text-center animate-fade-in">
        <div className="flex items-center gap-2 px-2.5 py-0.5 bg-emerald-950/60 border border-emerald-400 rounded-full text-[10px] font-bold uppercase tracking-[0.25em] text-emerald-400 drop-shadow-[0_0_4px_rgba(52,211,153,0.5)]">
          <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
          {t('victory-screen-header')}
        </div>

        <h1 className="text-3xl font-black text-white tracking-wider uppercase mt-4 drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]">
          {t('victory')}
        </h1>

        <div className="flex flex-col gap-3.5 w-full my-6 p-4 rounded-xl bg-slate-900/40 border border-slate-800/80 text-left text-xs tracking-wide">
          <div className="flex justify-between items-center border-b border-slate-800/50 pb-2">
            <span className="text-slate-400">Ходов выполнено:</span>
            <span className="font-bold text-white text-sm drop-shadow-[0_0_2px_rgba(255,255,255,0.3)]">
              {steps}
            </span>
          </div>

          <div className="flex justify-between items-center border-b border-slate-800/50 pb-2">
            <span className="text-slate-400">Время миссии:</span>
            <span className="font-bold text-cyan-400 text-sm drop-shadow-[0_0_3px_rgba(34,211,238,0.4)]">
              {timer} сек
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-400">Аномалий (ошибок):</span>
            <span className="font-bold text-rose-400 text-sm drop-shadow-[0_0_3px_rgba(251,113,133,0.4)]">
              {mistakes}
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-3 w-full">
          <button
            onClick={handlePlayAgain}
            className="group relative overflow-hidden rounded-xl border border-emerald-400 bg-emerald-950/40 hover:bg-emerald-950/60 shadow-[0_0_10px_rgba(16,185,129,0.2)] hover:shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:border-emerald-300 py-3 px-4 font-bold text-sm tracking-wider text-emerald-400 hover:text-white drop-shadow-[0_0_4px_rgba(16,185,129,0.6)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            Играть снова
          </button>

          <button
            onClick={handleGoToHome}
            className="group relative overflow-hidden rounded-xl border border-slate-800 bg-slate-900/40 hover:bg-slate-900/60 hover:border-blue-500/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] py-2.5 px-4 font-semibold text-sm tracking-wider text-slate-300 hover:text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.2)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            На главную
          </button>
        </div>
      </div>

      <Confetti recycle={false} numberOfPieces={120} />
    </div>
  )
}

export default GameVictoryScreen
