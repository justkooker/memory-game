import { usePageTransition } from '@/hooks/usePageTransition'

const Header = () => {
  const { go } = usePageTransition()
  return (
    <div className="relative z-10">
      <button onClick={() => go('')}>Back</button>
    </div>
  )
}

export default Header
