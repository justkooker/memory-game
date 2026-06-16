import clsx from 'clsx'
import { twMerge } from 'tailwind-merge'

import {
  type ReactNode,
  type ElementType,
  type ComponentPropsWithRef,
} from 'react'

import { usePageTransition } from '@/hooks/usePageTransition'

interface ButtonOwnProps<E extends ElementType> {
  children: ReactNode
  className?: string
  variant?: 'primary' | 'secondary' | 'third'
  onClick?: (e: any) => void
  disabled?: boolean
  to?: string
  as?: E
}

type ButtonProps<E extends ElementType> = ButtonOwnProps<E> &
  Omit<ComponentPropsWithRef<E>, keyof ButtonOwnProps<E>>

const Button = <E extends ElementType = 'button'>({
  as,
  to,
  children,
  className,
  variant = 'primary',
  disabled = false,
  onClick,
  ...props
}: ButtonProps<E>) => {
  const { go } = usePageTransition()

  const Component = as || (to ? 'a' : 'button')

  const baseStyles =
    'flex items-center justify-center gap-1.5 group relative overflow-hidden rounded-xl py-3 px-4 text-white font-bold text-sm tracking-wider transition-all duration-300 cursor-pointer text-center border select-none'

  const variants = {
    primary: `${
      disabled
        ? 'opacity-20 border-slate-800 bg-slate-900/10 pointer-events-none cursor-not-allowed'
        : 'border-blue-500/50 bg-blue-950/20 hover:bg-blue-950/40 hover:border-blue-400 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] hover:-translate-y-0.5 cursor-pointer'
    }`,
    secondary:
      'border border-slate-800 bg-slate-900/40 hover:bg-slate-900/60 hover:border-blue-500/60 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] text-slate-300  drop-shadow-[0_0_2px_rgba(255,255,255,0.2)]',
    third: 'bg-transparent border-transparent text-slate-500 cursor-pointer',
  }

  const handleClick = (e: any) => {
    if (to) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      if (e.button !== 0) return
      e.preventDefault()
      go(to)
    }
    if (onClick) onClick(e)
  }

  return (
    <Component
      className={twMerge(clsx(baseStyles, variants[variant], className))}
      onClick={handleClick}
      href={to}
      {...props}
    >
      {children}
    </Component>
  )
}

export default Button
