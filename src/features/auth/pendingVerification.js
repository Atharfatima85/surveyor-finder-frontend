const KEY = 'sf_verification'

/** { verificationToken, email, sentAt }: kept for this tab, so that a reload does not lose the code screen. */
export function readPendingVerification() {
  try {
    return JSON.parse(sessionStorage.getItem(KEY))
  } catch {
    return null
  }
}

export const savePendingVerification = (value) => sessionStorage.setItem(KEY, JSON.stringify(value))
export const clearPendingVerification = () => sessionStorage.removeItem(KEY)
