import { Routes, Route } from 'react-router'
import { useEffect } from 'react'

import { useAuth } from '@/context/AuthContext'
import { useStore } from './store/store'

import ProtectedRoute from '@/components/ProtectedRoute'
import MainPage from '@/pages/MainPage'
import GamePage from '@/pages/GamePage'
import RecordsPage from '@/pages/RecordsPage'
import PageTransition from '@/components/PageTransition'
import MainLayout from '@/layouts/MainLayout'
import Auth from '@/pages/Auth'
import SettingsPage from './pages/SettingsPage'

const App = () => {
  const { user, loading: authLoading } = useAuth()
  const isAppReady = useStore((state) => state.isAppReady)
  const setIsAppReady = useStore((state) => state.setIsAppReady)
  const fetchUserData = useStore((state) => state.fetchUserData)
  const fetchConfig = useStore((state) => state.fetchConfig)

  useEffect(() => {
    const initializeApp = async () => {
      if (authLoading) return
      if (user) {
        await fetchUserData(user.uid)
        await fetchConfig()
        setIsAppReady(true)
      } else {
        setIsAppReady(true)
      }
    }
    initializeApp()
  }, [user, authLoading, setIsAppReady])

  useEffect(() => {
    if (!isAppReady) return

    const body = document.body
    const container = document.getElementById('loader-container')
    const loader = document.getElementById('loader')
    const bar = document.getElementById('progress-bar')

    const loaderWindow = window as Window & {
      __loaderInterval?: ReturnType<typeof setInterval>
    }
    clearInterval(loaderWindow.__loaderInterval)

    if (bar) bar.style.width = '100%'

    const fadeTimeout = setTimeout(() => {
      if (container && loader) {
        loader.style.opacity = '0'
        loader.style.transition = 'opacity 2s ease'
        body.style.transition = 'background 2s ease'
        body.style.background = 'transparent'

        if (document.getElementById('loader-container')) {
          container.remove()
        }
      }
    }, 1000)
    return () => {
      clearTimeout(fadeTimeout)
    }
  }, [isAppReady])

  if (authLoading || !isAppReady) {
    return null
  }

  return (
    <MainLayout>
      <PageTransition>
        <Routes>
          <Route path="/login" element={<Auth />} />

          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<MainPage />} />
            <Route path="/game" element={<GamePage />} />
            <Route path="/records" element={<RecordsPage />} />
            <Route path="/settings" element={<SettingsPage />} />
          </Route>

          <Route path="*" element={<Auth />} />
        </Routes>
      </PageTransition>
    </MainLayout>
  )
}

export default App
