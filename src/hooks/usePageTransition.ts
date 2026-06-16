import { useNavigate } from 'react-router'

import { useStore } from '@/store/store'

export const usePageTransition = () => {
  const navigate = useNavigate()
  const start = useStore((state) => state.start)

  const go = async (to: string | number) => {
    start()

    await new Promise((r) => setTimeout(r, 400))
    if (typeof to === 'number') {
      navigate(to)
    } else {
      navigate(to)
    }

    await new Promise((r) => setTimeout(r, 50))
  }
  return { go }
}
