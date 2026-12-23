import { useState } from 'react'
import { toast } from 'sonner'
import { api } from '../../api/client'
import Button from '../../components/Button'
import { count, formatDate } from '../../lib/format'
import { usePageTitle } from '../../lib/usePageTitle'
import { useRemote } from '../../lib/useRemote'
import { useSession } from '../../session/sessionContext'
import ListSearch from './ListSearch'
import RemoteList from './RemoteList'
import { useListParams } from './useListParams'

export default function PeoplePage() {
  usePageTitle('Admin people')
  const { q, page, update } = useListParams()
  const query = new URLSearchParams({ q, page }).toString()
  const remote = useRemote((signal) => api(`/admin/users?${query}`, { signal }), query)
  const info = remote.data ?? remote.stale
  return (
    <div className="space-y-6">
      <ListSearch label="Name or e-mail address" q={q} onSearch={(text) => update({ q: text })} />
      <p role="status" className="text-muted">{info ? count(info.total, 'person', 'people') : ''}</p>
      <RemoteList remote={remote} items="users" title="The people could not be loaded" filtered={Boolean(q)} onClear={() => update({ q: '' })} onPage={(next) => update({ page: next })}>
        {(people) => (
          <ul className="divide-y divide-line border-y border-line">
            {people.map((person) => <PersonRow key={person.id} person={person} onChanged={remote.reload} />)}
          </ul>
        )}
      </RemoteList>
    </div>
  )
}

function PersonRow({ person, onChanged }) {
  const { user } = useSession()
  const [busy, setBusy] = useState(false)
  const disabled = person.status === 'disabled'

  async function toggle() {
    setBusy(true)
    try {
      await api(`/admin/users/${person.id}`, { method: 'PATCH', body: { status: disabled ? 'active' : 'disabled' } })
      toast.success(disabled ? `${person.name} can sign in again.` : `${person.name} is signed out and can no longer sign in.`)
      onChanged()
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  const notes = [
    person.role === 'admin' && 'Administrator',
    !person.verified && 'E-mail not confirmed',
  ].filter(Boolean)

  return (
    <li className="flex items-center justify-between gap-4 py-4">
      <div className="min-w-0 wrap-break-word">
        <p className="font-semibold">{person.name}{disabled && <span className="ml-2 inline-block rounded-control bg-danger-soft px-2 text-sm text-danger">Disabled</span>}</p>
        <p className="text-sm text-muted">{person.email}</p>
        <p className="text-sm text-muted">Joined {formatDate(person.createdAt)}{notes.length > 0 && `. ${notes.join('. ')}.`}</p>
      </div>
      {person.id === user.id
        ? <span className="shrink-0 text-sm text-muted">You</span>
        : <Button variant={disabled ? 'secondary' : 'dangerQuiet'} busy={busy} onClick={toggle} className="shrink-0" aria-label={`${disabled ? 'Enable' : 'Disable'} ${person.name}`}>{disabled ? 'Enable' : 'Disable'}</Button>}
    </li>
  )
}
