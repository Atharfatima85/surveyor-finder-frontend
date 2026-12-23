import { useQueryClient } from '@tanstack/react-query';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

import * as api from '../lib/api';

const SessionContext = createContext(null);

const SIGNED_OUT = { status: 'out', user: null, ended: false, error: null };
const signedIn = (user) => ({ status: 'in', user, ended: false, error: null });

async function lastSession() {
  try {
    const user = await api.restoreSession();
    return user ? signedIn(user) : SIGNED_OUT;
  } catch (error) {
    return error.status === 401 ? { ...SIGNED_OUT, ended: true } : { ...SIGNED_OUT, status: 'unreachable', error };
  }
}

/** status: "loading", "unreachable" (signed in before, but the server does not answer), "in" or "out". */
export function SessionProvider({ children }) {
  const queryClient = useQueryClient();
  const [state, setState] = useState({ ...SIGNED_OUT, status: 'loading' });

  const leave = useCallback((ended) => {
    queryClient.clear();
    setState({ ...SIGNED_OUT, ended });
  }, [queryClient]);

  const restore = useCallback(async () => setState(await lastSession()), []);

  useEffect(() => {
    api.setSessionEndedHandler(() => leave(true));
    lastSession().then(setState);
  }, [leave]);

  const value = useMemo(() => ({
    ...state,
    restore,
    signIn: async (email, password) => setState(signedIn(await api.signIn(email, password))),
    verifyEmail: async (token, code) => setState(signedIn(await api.verifyEmail(token, code))),
    changeName: async (name) => {
      const { user } = await api.api('/auth/me', { method: 'PATCH', body: { name } });
      setState(signedIn(user));
    },
    signOut: async () => {
      await api.signOut();
      leave(false);
    },
    deleteAccount: async (password) => {
      await api.deleteAccount(password);
      leave(false);
    },
  }), [state, restore, leave]);

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}

export const useSession = () => useContext(SessionContext);
