import React from 'react'
import { useLocation } from 'react-router'

import { usePageTransition } from '@/hooks/usePageTransition'
import { useStore } from '@/store/store'

const BackToHomeBtn = ({ children }: { children: React.ReactNode }) => {
  const { go } = usePageTransition()
  const location = useLocation()
  const isPopupOpen = useStore((state) => state.isPopupOpen)

  if (location.pathname === '/' || isPopupOpen) {
    return null
  }
  return (
    <button
      onClick={() => go('/')}
      className="px-3.5 py-1.5 rounded-xl border border-cyan-500/20 bg-slate-950/60 backdrop-blur-md font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-cyan-400/80 shadow-[0_0_15px_rgba(6,182,212,0.05)] transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-950/40 hover:text-white hover:shadow-[0_0_15px_rgba(6,182,212,0.4)] hover:drop-shadow-[0_0_4px_rgba(6,182,212,0.6)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer select-none z-50"
    >
      <span className="flex items-center justify-center gap-1.5">
        {children}
      </span>
    </button>
  )
}

export default BackToHomeBtn
