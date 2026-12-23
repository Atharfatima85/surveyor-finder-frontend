import { useEffect } from 'react'
import { Navigate, Outlet, useLocation } from 'react-router'
import StartupScreen from '../components/StartupScreen'
import { useSession } from './sessionContext'

/** Pages for signed-in people. The key resets every page when another account takes over. */
export function SignedInOnly() {
  const { status, user, reason } = useSession()
  const location = useLocation()
  if (status === 'signedIn') return <Outlet key={user.id} />
  if (status !== 'signedOut') return <StartupScreen />
  if (reason === 'left') return <Navigate to="/login" replace />
  return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
}

/** Pages for visitors. After signing in people continue where they wanted to go. */
export function VisitorsOnly() {
  const { status, reason, forgetReason } = useSession()
  const { state } = useLocation()

  // Only the page that was left goes to the home page; later visits ask to sign in again.
  useEffect(() => {
    if (reason === 'left') forgetReason()
  }, [reason, forgetReason])

  if (status === 'signedOut') return <Outlet />
  if (status === 'signedIn') return <Navigate to={state?.from ?? '/search'} replace />
  return <StartupScreen />
}

export function AdminsOnly() {
  const { user } = useSession()
  return user.role === 'admin' ? <Outlet /> : <Navigate to="/search" replace />
}
