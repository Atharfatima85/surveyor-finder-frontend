const key = (userId) => `sf_listing_draft_${userId}`

/** Unsaved input of "My listing", kept for this tab so that a reload or an expired session does not lose it. */
export function readListingDraft(userId) {
  try {
    return JSON.parse(sessionStorage.getItem(key(userId)))
  } catch {
    return null
  }
}

export const saveListingDraft = (userId, values) => sessionStorage.setItem(key(userId), JSON.stringify(values))
export const clearListingDraft = (userId) => sessionStorage.removeItem(key(userId))
