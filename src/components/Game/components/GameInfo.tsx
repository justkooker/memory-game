import { useTranslation } from 'react-i18next'

import { useStore } from '@/store/store'

const formatTime = (seconds: number) => {
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0')
  const secs = String(seconds % 60).padStart(2, '0')
  return `${minutes}:${secs}`
}

const GameInfo = () => {
  const { t } = useTranslation()
  const steps = useStore((state) => state.steps)
  const timer = useStore((state) => state.timer)
  const mistakes = useStore((state) => state.mistakes)
  const cardsCompleted = useStore((state) => state.pairsCompleted)
  const pairsQuantity = useStore((state) => state.pairsQuantity) / 2

  return (
    <section className="w-full rounded-2xl bg-slate-950/50 border border-slate-800/80 backdrop-blur-md p-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] font-sans select-none">
      <div className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-between gap-3 text-center">
        <div className="flex flex-col items-center justify-center flex-1 p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 min-w-[100px]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
            {t('steps')}
          </span>
          <span className="text-lg font-black text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.2)]">
            {steps}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center flex-1 p-2.5 rounded-xl bg-slate-900/40 border border-cyan-500/10 min-w-[100px] shadow-[inset_0_0_10px_rgba(6,182,212,0.02)]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-cyan-500/70 mb-1">
            {t('time')}
          </span>
          <span className="text-lg font-black text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.4)]">
            {formatTime(timer)}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center flex-1 p-2.5 rounded-xl bg-slate-900/40 border border-rose-500/10 min-w-[100px] shadow-[inset_0_0_10px_rgba(244,63,94,0.02)]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-rose-500/70 mb-1">
            {t('mistakes')}
          </span>
          <span className="text-lg font-black text-rose-400 drop-shadow-[0_0_6px_rgba(251,113,133,0.4)]">
            {mistakes}
          </span>
        </div>

        <div className="flex flex-col items-center justify-center flex-1 col-span-2 sm:col-span-1 p-2.5 rounded-xl bg-slate-900/40 border border-emerald-500/10 min-w-[130px] shadow-[inset_0_0_10px_rgba(16,185,129,0.02)]">
          <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-500/70 mb-1">
            {t('pairs-completed')}
          </span>
          <span className="text-lg font-black text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.4)]">
            {cardsCompleted}{' '}
            <span className="text-xs text-slate-600 font-medium">/</span>{' '}
            {pairsQuantity}
          </span>
        </div>
      </div>
    </section>
  )
}

export default GameInfo
