import { createContext, useContext } from 'react'

export const ShellContext = createContext(null)

/**
 * What the sidebar and the pages share.
 * { own: the person's own listing as a useRemote result, version: grows when an administrator changed a listing,
 *   changed(), selectedId, select(id) }
 */
export const useShell = () => useContext(ShellContext)
