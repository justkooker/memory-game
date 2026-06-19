import { useTranslation } from 'react-i18next'

import { useStore } from '@/store/store'

import GameInfoItem from './GameInfoItem'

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

  const pairsCompletedMarkup = (
    <>
      {cardsCompleted}{' '}
      <span className="text-inherit text-slate-600 font-medium">/</span>{' '}
      {pairsQuantity}
    </>
  )
  return (
    <section className="w-full rounded-2xl bg-slate-950/50 border border-slate-800/80 backdrop-blur-md p-4 shadow-[0_4px_20px_rgba(0,0,0,0.4)] font-sans select-none">
      <div className="grid grid-cols-2 sm:flex sm:flex-row items-center justify-between gap-3 text-center">
        <GameInfoItem title={t('steps')} value={steps} />
        <GameInfoItem
          title={t('mistakes')}
          value={mistakes}
          valueClassNames="text-rose-400 drop-shadow-[0_0_6px_rgba(251,113,133,0.4)]"
        />
        <GameInfoItem
          title={t('time')}
          value={formatTime(timer)}
          valueClassNames="text-cyan-400 drop-shadow-[0_0_6px_rgba(34,211,238,0.4)]"
        />
        <GameInfoItem
          title={t('pairs-completed')}
          value={pairsCompletedMarkup}
          containerClassNames="col-span-1 sm:col-span-1"
          titleClassNames="text-emerald-500/70"
          valueClassNames="text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.4)]"
        />
      </div>
    </section>
  )
}

export default GameInfo
