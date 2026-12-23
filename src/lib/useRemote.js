import { useEffect, useState } from 'react'

/**
 * Loads data whenever `key` changes and ignores answers that belong to an older key. A null key loads nothing.
 * `stale` is the last data, for lists that should not flash while the next page loads.
 */
export function useRemote(load, key) {
  const [attempt, setAttempt] = useState(0)
  const [answer, setAnswer] = useState({ request: null })
  const request = key === null ? null : `${attempt} ${key}`

  useEffect(() => {
    if (request === null) return undefined
    const controller = new AbortController()
    const finish = (result) => {
      if (!controller.signal.aborted) setAnswer((last) => ({ stale: last.data ?? last.stale, ...result, request }))
    }
    load(controller.signal).then((data) => finish({ data }), (error) => finish({ error }))
    return () => controller.abort()
    // `load` is new on every render; `request` says when it really asks for something else.
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [request])

  const answered = answer.request === request
  return {
    data: answered ? answer.data : undefined,
    error: answered ? answer.error : undefined,
    stale: answer.data ?? answer.stale,
    loading: request !== null && !answered,
    reload: () => setAttempt((value) => value + 1),
    setData: (data) => setAnswer({ data, request }),
  }
}
