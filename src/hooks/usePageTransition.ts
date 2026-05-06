// hooks/usePageTransition.ts
import { useNavigate } from 'react-router'
import { useStore } from '@/store/store'

export const usePageTransition = () => {
  const navigate = useNavigate()
  const start = useStore((state) => state.start)

  const go = async (path: string) => {
    start()

    await new Promise((r) => setTimeout(r, 400))

    navigate(path)

    await new Promise((r) => setTimeout(r, 50))

    stop()
  }
  return { go }
}
