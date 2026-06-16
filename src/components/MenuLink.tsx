import type { ReactNode, MouseEvent } from 'react'
import clsx from 'clsx'

import { usePageTransition } from '@/hooks/usePageTransition'

interface MenuLinkProps {
  to: string
  children: ReactNode
  className?: string
}

const MenuLink = ({ to, children, className }: MenuLinkProps) => {
  const { go } = usePageTransition()

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    if (e.button !== 0) return
    e.preventDefault()
    go(to)
  }

  return (
    <a href={to} onClick={handleClick} className={clsx('block', className)}>
      {children}
    </a>
  )
}

export default MenuLink
