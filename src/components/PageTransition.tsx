import { useStore } from '@/store/store'
import type { ReactNode } from 'react'

// PageTransition.tsx — упрощаем
const PageTransition = ({ children }: { children: ReactNode }) => {
  const { isOverlayVisible, isLoading } = useStore()

  return (
    <>
      {children}
      <div
        className={`overlay ${isOverlayVisible || isLoading ? 'active' : ''}`}
      >
        {isLoading && <p className="text-white">isLoading</p>}
      </div>
    </>
  )
}

export default PageTransition
