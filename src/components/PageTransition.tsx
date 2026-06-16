import type { ReactNode } from 'react'

import { useStore } from '@/store/store'

import Loader from './Loader'

const PageTransition = ({ children }: { children: ReactNode }) => {
  const isOverlayVisible = useStore((state) => state.isOverlayVisible)
  const isLoading = useStore((state) => state.isLoading)

  return (
    <>
      <div
        className={`overlay ${isOverlayVisible || isLoading ? 'active' : ''}`}
      >
        {isLoading && <Loader />}
      </div>
      {children}
    </>
  )
}

export default PageTransition
