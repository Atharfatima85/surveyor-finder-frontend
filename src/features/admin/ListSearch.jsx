import Button from '../../components/Button'
import { TextField } from '../../components/fields'
import { useDraft } from '../../lib/useDraft'

export default function ListSearch({ label, q, onSearch }) {
  const [draft, setDraft] = useDraft(q)
  return (
    <form
      role="search"
      className="flex w-full max-w-md items-end gap-2"
      onSubmit={(event) => {
        event.preventDefault()
        onSearch(draft.trim())
      }}
    >
      <div className="min-w-0 flex-1">
        <TextField label={label} type="search" name="q" value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={100} autoComplete="off" />
      </div>
      <Button type="submit" variant="secondary">Search</Button>
    </form>
  )
}
