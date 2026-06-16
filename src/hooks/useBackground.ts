import { useMemo } from 'react'
import { useLocation } from 'react-router'

import spaceBg from '../../public/video/main-bg-video.webm'

export type BackgroundType = 'image' | 'video'

export interface BackgroundConfig {
  type: BackgroundType
  source: string
}

export const useBackground = () => {
  const { pathname } = useLocation()

  const backgroundConfig = useMemo(() => {
    const backgroundMap: Record<string, BackgroundConfig> = {
      '/': { type: 'video', source: spaceBg },
      '/login': { type: 'image', source: '' },
      '/game': { type: 'image', source: '' },
      '/records': { type: 'image', source: '' },
      '/settings': { type: 'image', source: '' },
    }
    return backgroundMap[pathname]
  }, [pathname])

  return { backgroundConfig }
}
