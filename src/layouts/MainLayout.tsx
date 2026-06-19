import { type ReactNode } from 'react'

import Header from '@/layouts/Header'
import BackgroundRenderer from '@/components/BackgroundRenderer'

interface BackgroudProps {
  children: ReactNode
}
const MainLayout = ({ children }: BackgroudProps) => {
  return (
    <div className="w-screen h-[calc(h-screen - 37px)]  px-2">
      <Header />
      <BackgroundRenderer />
      <div className=""> {children}</div>
    </div>
  )
}

export default MainLayout
