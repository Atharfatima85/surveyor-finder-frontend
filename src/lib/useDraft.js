import { useState } from 'react'

/** Text being typed, which starts again from `saved` whenever that changes (for example with the back button). */
export function useDraft(saved) {
  const [draft, setDraft] = useState({ saved, text: saved })
  if (draft.saved !== saved) setDraft({ saved, text: saved })
  return [draft.text, (text) => setDraft({ saved, text })]
}
