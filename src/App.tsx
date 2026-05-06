import { Routes, Route } from 'react-router'
import { AuthProvider } from '@/context/AuthContext'
import ProtectedRoute from '@/components/ProtectedRoute'
import MainPage from '@/pages/MainPage'
import GamePage from '@/pages/GamePage'

import PageTransition from '@/components/PageTransition'
import { useEffect } from 'react'
import MainLayout from '@/layouts/MainLayout'
import Auth from '@/pages/Auth'
import { auth } from './utils/firebase'

const App = () => {
  useEffect(() => {
    const body = document.body
    const container = document.getElementById('loader-container')
    const loader = document.getElementById('loader')
    const bar = document.getElementById('progress-bar')

    const loaderWindow = window as Window & {
      __loaderInterval?: ReturnType<typeof setInterval>
    }
    clearInterval(loaderWindow.__loaderInterval)

    if (bar) bar.style.width = '100%'

    setTimeout(() => {
      if (container && loader) {
        loader.style.opacity = '0'
        loader.style.transition = 'opacity 2s ease'
        body.style.transition = 'background 2s easy'
        body.style.background = 'transparent'

        setTimeout(() => container.remove(), 2000)
      }
    }, 1000)
  }, [])
  return (
    <AuthProvider>
      <MainLayout>
        <PageTransition>
          <Routes>
            <Route path="/login" element={<Auth />} />

            <Route element={<ProtectedRoute />}>
              <Route path="/" element={<MainPage />} />
              <Route path="/game" element={<GamePage />} />
            </Route>

            <Route path="*" element={<Auth />} />
          </Routes>
        </PageTransition>
      </MainLayout>
    </AuthProvider>
  )
}

export default App
