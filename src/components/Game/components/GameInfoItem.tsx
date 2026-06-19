import { clsx } from 'clsx'
import type { ReactNode } from 'react'
import { twMerge } from 'tailwind-merge'
interface GameInfoItemProps {
  title: string
  value: number | ReactNode
  titleClassNames?: string
  valueClassNames?: string
  containerClassNames?: string
}
const GameInfoItem = ({
  title,
  value,
  titleClassNames,
  valueClassNames,
  containerClassNames,
}: GameInfoItemProps) => {
  return (
    <div
      className={twMerge(
        clsx(
          'flex flex-col items-center justify-center flex-1 p-1 sm:p-2.5 rounded-xl bg-slate-900/40 border border-slate-800/60 min-w-[100px]',
          containerClassNames
        )
      )}
    >
      <span
        className={twMerge(
          clsx(
            'text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1',
            titleClassNames
          )
        )}
      >
        {title}
      </span>
      <span
        className={twMerge(
          clsx(
            'text-lg font-black text-white drop-shadow-[0_0_2px_rgba(255,255,255,0.2)]',
            valueClassNames
          )
        )}
      >
        {value}
      </span>
    </div>
  )
}

export default GameInfoItem
