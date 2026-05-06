// src/components/ProtectedRoute.tsx
import { Navigate, Outlet } from 'react-router'
import { useAuth } from '@/context/AuthContext'

const ProtectedRoute = () => {
  const { user, loading } = useAuth()

  if (loading) return <div>Загрузка...</div>

  return user ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoute
