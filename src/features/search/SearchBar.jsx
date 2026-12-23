import { Search } from 'lucide-react'
import { useRef } from 'react'
import { useDraft } from '../../lib/useDraft'

export default function SearchBar({ q, loading, onSearch }) {
  const [draft, setDraft] = useDraft(q)
  const inputRef = useRef(null)
  const ready = !loading && draft.trim().length > 1

  function submit(event) {
    event.preventDefault()
    if (!ready) return
    inputRef.current.blur() // closes the keyboard on phones
    onSearch(draft.trim())
  }

  return (
    <form role="search" className="search-bar" onSubmit={submit}>
      <label htmlFor="search-query" className="sr-only">Area or address</label>
      <input
        ref={inputRef}
        id="search-query"
        type="search"
        name="q"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        placeholder="Enter UK postcode or address (e.g. SW1A 1AA, SE1 1TQ, Whitechapel)"
        maxLength={200}
        autoComplete="off"
        enterKeyHint="search"
      />
      <button type="submit" disabled={!ready}>
        <Search aria-hidden className="size-4" />
        {loading ? 'Searching…' : 'Find surveyors'}
      </button>
    </form>
  )
}
