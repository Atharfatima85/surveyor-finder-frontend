const BASE = '/api/v1'
const TIMEOUT_MS = 60_000 // signing up waits up to 30 seconds for the mail server

export class ApiError extends Error {
  constructor(status, code, message, details) {
    super(message)
    this.status = status
    this.code = code
    this.details = details
  }
}

let accessToken = null
let userId = null
let refreshing = null
let sessionListener = () => {}

/** Calls listener({ user }) when the session changes and listener({ user: null, reason }) when it ends. */
export function onSessionChange(listener) {
  sessionListener = listener
}

export function startSession({ user, accessToken: token }) {
  accessToken = token
  userId = user.id
  sessionListener({ user })
}

export function replaceAccessToken(token) {
  accessToken = token
}

export function endSession(reason) {
  accessToken = null
  userId = null
  sessionListener({ user: null, reason })
}

function parseJson(text) {
  try {
    return JSON.parse(text)
  } catch {
    return null // for example an HTML error page from a proxy
  }
}

async function send(path, { method = 'GET', body, signal } = {}, token) {
  const timeout = AbortSignal.timeout(TIMEOUT_MS)
  let response
  let data
  try {
    response = await fetch(BASE + path, {
      method,
      headers: {
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: signal ? AbortSignal.any([signal, timeout]) : timeout,
    })
    data = parseJson(await response.text())
  } catch (error) {
    if (signal?.aborted) throw error
    throw new ApiError(0, 'NETWORK', 'We could not reach Nearest Surveyor. Check your connection and try again.')
  }
  if (response.ok && data) return data
  const { code = 'UNKNOWN', message = 'Something went wrong on our side. Please try again.', details } = data?.error ?? {}
  throw new ApiError(response.ok ? 502 : response.status, code, message, details)
}

/** Every caller shares the refresh that is already running. */
export function refreshSession() {
  refreshing ??= send('/auth/refresh', { method: 'POST', body: { client: 'web' } })
    .then(startSession)
    .catch((error) => {
      if (error.status === 401) endSession('expired')
      throw error
    })
    .finally(() => {
      refreshing = null
    })
  return refreshing
}

/** For requests that need no session. */
export const publicApi = (path, options) => send(path, options)

/** For signed-in requests: renews the access token once when the server no longer accepts it. */
export async function api(path, options = {}) {
  const usedToken = accessToken
  const usedBy = userId
  try {
    return await send(path, options, usedToken)
  } catch (error) {
    if (error.code !== 'UNAUTHENTICATED') throw error
  }
  if (accessToken === usedToken) await refreshSession()
  options.signal?.throwIfAborted()
  // Another tab may have signed in as somebody else; this request was not meant for that account.
  if (userId !== usedBy) throw new ApiError(409, 'ACCOUNT_CHANGED', 'You are now signed in with another account. Check the page and try again.')
  return send(path, options, accessToken)
}

/** Waits for a running refresh, otherwise its late answer would sign the person in again. */
export async function signOut() {
  await refreshing?.catch(() => {})
  await publicApi('/auth/logout', { method: 'POST', body: { client: 'web' } })
  endSession('left')
}
