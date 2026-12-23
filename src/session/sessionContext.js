import { createContext, useContext } from 'react'

export const SessionContext = createContext(null)

/** { status: 'loading' | 'offline' | 'signedOut' | 'signedIn', user, reason, message, retry, setUser, forgetReason } */
export const useSession = () => useContext(SessionContext)
