import clsx from 'clsx'
import { useEffect, useState, type ReactNode } from 'react'

import PopupCloseBtn from './components/PopupCloseBtn'

interface PopupProps {
  children: ReactNode
  onClose?: () => void
}
const Popup = ({ children, onClose }: PopupProps) => {
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    setTimeout(() => {
      setIsReady(true)
    }, 500)
    return () => {
      setIsReady(false)
    }
  }, [])

  return (
    <div className="popup fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm">
      <div
        className={clsx(
          isReady ? 'opacity-100' : 'opacity-0',
          'transition-all duration-700 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full max-w-max px-4'
        )}
      >
        <div className="relative">
          {onClose && <PopupCloseBtn onClose={onClose} />}
          <div>{children}</div>
        </div>
      </div>
    </div>
  )
}

export default Popup
