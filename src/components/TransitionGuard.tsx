import { useEffect } from 'react'

import { useStore } from '@/store/store'

interface TransitionGuardProps {
  keepOverlay: boolean
}

const TransitionGuard = ({ keepOverlay }: TransitionGuardProps) => {
  const startOverlay = useStore((state) => state.start)
  const stopOverlay = useStore((state) => state.stop)

  useEffect(() => {
    if (keepOverlay) {
      startOverlay()
    } else {
      stopOverlay()
    }

    return () => {
      stopOverlay()
    }
  }, [keepOverlay, startOverlay, stopOverlay])

  return null
}

export default TransitionGuard
