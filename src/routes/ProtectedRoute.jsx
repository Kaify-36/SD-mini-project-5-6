import { Navigate, Outlet, useLocation } from 'react-router-dom'
import LoadingScreen from '@/components/LoadingScreen'
import { useAuth } from '@/hooks/useAuth'

// Guards /dashboard and /notes. "user" is only set for verified ac.bd accounts.
export default function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  // Wait for Firebase to restore the session, so a refresh does not redirect.
  if (loading) return <LoadingScreen label="Checking your session…" />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}
