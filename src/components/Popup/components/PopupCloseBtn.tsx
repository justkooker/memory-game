import { SiSpacex } from 'react-icons/si'

interface PopupCloseBtnProps {
  onClose?: () => void
}

export const PopupCloseBtn = ({ onClose }: PopupCloseBtnProps) => {
  const handleClick = () => {
    onClose?.()
  }
  return (
    <button
      onClick={handleClick}
      className="absolute -top-3 -right-3 z-[110] w-7 h-7 flex items-center justify-center cursor-pointer disabled:pointer-events-none bg-black rounded-full  outline-none overflow-visible [&_svg]:overflow-visible transform -rotate-[70deg] border-l border-t border-cyan-500 group"
    >
      <SiSpacex
        size={28}
        className="transform rotate-[68deg] translate-x-[6px] translate-y-[6px] text-cyan-400 transition-transform duration-200 group-hover:scale-[1.2] "
      />
    </button>
  )
}

export default PopupCloseBtn
