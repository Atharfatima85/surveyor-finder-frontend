import { useCallback, useEffect, useMemo, useState } from 'react'
import { onSessionChange, refreshSession } from '../api/client'
import { SessionContext } from './sessionContext'

export default function SessionProvider({ children }) {
  const [session, setSession] = useState({ status: 'loading', user: null })

  const start = useCallback(() => {
    refreshSession().catch((error) => {
      if (error.status !== 401) setSession({ status: 'offline', user: null, message: error.message })
    })
  }, [])

  useEffect(() => {
    onSessionChange(({ user, reason }) => setSession({ status: user ? 'signedIn' : 'signedOut', user, reason }))
    start()
  }, [start])

  const value = useMemo(() => ({
    ...session,
    retry: () => {
      setSession({ status: 'loading', user: null })
      start()
    },
    setUser: (user) => setSession((current) => ({ ...current, user })),
    forgetReason: () => setSession(({ status, user }) => ({ status, user })),
  }), [session, start])

  return <SessionContext value={value}>{children}</SessionContext>
}
