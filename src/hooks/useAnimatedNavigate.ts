import { useStore } from '@/store/store'
import { useNavigate } from 'react-router'

export const useAnimatedNavigate = () => {
  const navigate = useNavigate()
  const { start, stop, isLoading } = useStore()

  const animatedNavigate = async (path: string) => {
    start()

    await new Promise((r) => setTimeout(r, 400))
    if (!isLoading) {
      navigate(path)

      await new Promise((r) => setTimeout(r, 400))
      stop()
    }
  }

  return animatedNavigate
}
