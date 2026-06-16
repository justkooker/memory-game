import { useTranslation } from 'react-i18next'

const Loader = () => {
  const { t } = useTranslation()

  return (
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center gap-4 z-50">
      <div className="relative w-16 h-16 rounded-full border border-cyan-500/10 bg-cyan-950/5 flex items-center justify-center shadow-[inset_0_0_15px_rgba(6,182,212,0.05)]">
        <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-ping opacity-25" />

        <div className="absolute inset-1 rounded-full border-t-2 border-r-2 border-cyan-400 border-l-transparent border-b-transparent animate-spin" />

        <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.8)] animate-pulse" />

        <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-cyan-500/10 pointer-events-none" />
        <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-cyan-500/10 pointer-events-none" />
      </div>

      <div className="flex flex-col items-center gap-1">
        <span className="text-[10px] font-black uppercase tracking-[0.25em] text-cyan-400 drop-shadow-[0_0_5px_rgba(6,182,212,0.5)] animate-pulse">
          {t('loading')}
        </span>
        <span className="text-[8px] font-mono font-bold text-slate-500 uppercase tracking-widest animate-pulse [animation-delay:200ms]">
          {t('config-loading')}
        </span>
      </div>
    </div>
  )
}

export default Loader
