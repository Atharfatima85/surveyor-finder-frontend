import { ApiError } from './errors';
import { clearToken, readToken, saveToken } from './storage';

const SERVER = (process.env.EXPO_PUBLIC_API_URL || '').trim().replace(/\/+$/, '');
const TIMEOUT_MS = 45000; // sending an email can take the server about 30 seconds
const REFRESH_TIMEOUT_MS = 12000;
const CLIENT = 'mobile';

export const PRIVACY_URL = `${SERVER}/privacy`;

let accessToken = null;
let refreshing = null;
let sessionNumber = 0; // changes when somebody signs in or out, so a late refresh cannot overwrite the new state
let onSessionEnded = () => {};

export const setSessionEndedHandler = (handler) => { onSessionEnded = handler; };

async function send(path, { method = 'GET', body, token, signal, timeout = TIMEOUT_MS } = {}) {
  if (!SERVER) throw new ApiError(0, 'NOT_CONFIGURED', 'The address of the server is missing. Set EXPO_PUBLIC_API_URL.');
  const controller = new AbortController();
  const abort = () => controller.abort();
  const timer = setTimeout(abort, timeout);
  signal?.addEventListener('abort', abort);
  try {
    const response = await fetch(`${SERVER}/api/v1${path}`, {
      method,
      headers: {
        Accept: 'application/json',
        ...(body ? { 'Content-Type': 'application/json' } : {}),
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
      },
      body: body && JSON.stringify(body),
      signal: controller.signal,
    });
    return await readAnswer(response);
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError(0, 'NETWORK', 'We could not reach Nearest Surveyor. Check your internet connection and try again.');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}

async function readAnswer(response) {
  const text = await response.text();
  let data = null;
  try {
    data = JSON.parse(text);
  } catch {
    // Not from the API, for example an error page of a proxy or a Wi-Fi sign-in page. Handled below.
  }
  if (response.ok && data) return data;
  const error = data?.error;
  throw new ApiError(
    response.ok ? 502 : response.status,
    error?.code || 'BAD_ANSWER',
    error?.message || 'The service is not available right now. Please try again in a moment.',
    error?.details,
  );
}

/** The refresh token is stored before anything uses the new session: the server only accepts the newest one. */
async function startSession(session) {
  sessionNumber += 1;
  await saveToken(session.refreshToken);
  accessToken = session.accessToken;
  return session.user;
}

async function endSession() {
  sessionNumber += 1;
  accessToken = null;
  await clearToken();
}

// When an answer gets lost the server accepts the old token for another 30 seconds, so one quick retry saves the session.
async function requestNewTokens(refreshToken) {
  const request = () => send('/auth/refresh', { method: 'POST', body: { client: CLIENT, refreshToken }, timeout: REFRESH_TIMEOUT_MS });
  try {
    return await request();
  } catch (error) {
    if (error.code !== 'NETWORK') throw error;
    return request();
  }
}

async function rotate() {
  const startedIn = sessionNumber;
  const stored = await readToken();
  if (!stored) return null;
  try {
    const session = await requestNewTokens(stored);
    return startedIn === sessionNumber ? await startSession(session) : null;
  } catch (error) {
    if (error.status === 401 && startedIn === sessionNumber) {
      await endSession();
      onSessionEnded();
    }
    throw error;
  }
}

/** One refresh at a time. Only a 401 ends the session; without a connection it stays. */
function refresh() {
  refreshing ??= rotate().finally(() => { refreshing = null; });
  return refreshing;
}

/** A request of a signed-in person. */
export async function api(path, options) {
  if (!accessToken) await refresh();
  const used = accessToken;
  try {
    return await send(path, { ...options, token: used });
  } catch (error) {
    if (error.status !== 401) throw error;
    if (accessToken === used) await refresh();
    return send(path, { ...options, token: accessToken });
  }
}

const post = (path, body) => send(path, { method: 'POST', body });

/** The signed-in person from the last visit, or null. Throws when the server cannot be reached. */
export const restoreSession = () => refresh();

export const signUp = (person) => post('/auth/signup', person);
export const resendCode = (verificationToken) => post('/auth/verify-email/resend', { verificationToken });
export const verifyEmail = async (verificationToken, code) =>
  startSession(await post('/auth/verify-email', { verificationToken, code, client: CLIENT }));
export const signIn = async (email, password) =>
  startSession(await post('/auth/login', { email, password, client: CLIENT }));
export const forgotPassword = (email) => post('/auth/forgot-password', { email });
export const resetPassword = (values) => post('/auth/reset-password', values);

export async function changePassword(currentPassword, newPassword) {
  await startSession(await api('/auth/change-password', { method: 'POST', body: { currentPassword, newPassword, client: CLIENT } }));
}

export async function deleteAccount(password) {
  await api('/auth/delete-account', { method: 'POST', body: { password } });
  await endSession();
}

export async function signOut() {
  const refreshToken = await readToken().catch(() => null);
  await endSession();
  // The phone is signed out already. Without a connection the session on the server runs out by itself.
  if (refreshToken) post('/auth/logout', { client: CLIENT, refreshToken }).catch(() => {});
}
