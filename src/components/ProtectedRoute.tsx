import { useTranslation } from 'react-i18next'
import { Navigate, Outlet } from 'react-router'

import { useAuth } from '@/context/AuthContext'

const ProtectedRoute = () => {
  const { user, loading } = useAuth()
  const { t } = useTranslation()

  if (loading) return <div>{t('loading')}...</div>

  return user ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
