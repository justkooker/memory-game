import type { ReactNode, MouseEvent } from 'react'
import { useAnimatedNavigate } from '@/hooks/useAnimatedNavigate'

interface MenuLinkProps {
  to: string
  children: ReactNode
}

const MenuLink = ({ to, children }: MenuLinkProps) => {
  const animatedNavigate = useAnimatedNavigate()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (e.button !== 0) return
    e.preventDefault()
    animatedNavigate(to)
  }

  return (
    <a href={to} onClick={handleClick} className="block">
      {children}
    </a>
  )
}

export default MenuLink
