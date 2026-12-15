import { Navigate, Outlet, useLocation } from 'react-router-dom'
import LoadingScreen from '@/components/LoadingScreen'
import { useAuth } from '@/hooks/useAuth'

const RETURN_PATHS = ['/dashboard', '/notes']

// Login and register are only for signed-out visitors.
export default function GuestRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <LoadingScreen />
  if (user) {
    const from = location.state?.from
    return <Navigate to={RETURN_PATHS.includes(from) ? from : '/dashboard'} replace />
  }
  return <Outlet />
}
