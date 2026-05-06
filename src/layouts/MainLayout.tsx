import BackgroundRenderer from '@/components/BackgroundRenderer'
import { type ReactNode } from 'react'
import Header from '@/layouts/Header'

interface BackgroudProps {
  children: ReactNode
}
const MainLayout = ({ children }: BackgroudProps) => {
  return (
    <div className="size-screen">
      <Header />
      <BackgroundRenderer />
      <div className=""> {children}</div>
    </div>
  )
}

export default MainLayout
