import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { api } from '../../api/client'
import Button from '../../components/Button'
import { useShell } from '../../components/shellContext'
import { count } from '../../lib/format'
import { usePageTitle } from '../../lib/usePageTitle'
import { useRemote } from '../../lib/useRemote'
import ListingDialog from './ListingDialog'
import ListingRow from './ListingRow'
import ListSearch from './ListSearch'
import RemoteList from './RemoteList'
import { useListParams } from './useListParams'

const STATUSES = [
  { value: '', label: 'All' },
  { value: 'pending', label: 'Waiting' },
  { value: 'approved', label: 'Approved' },
  { value: 'rejected', label: 'Needs a change' },
]

export default function ListingsPage() {
  usePageTitle('Admin listings')
  const params = useListParams()
  const status = STATUSES.some(({ value }) => value === params.status) ? params.status : ''
  const query = new URLSearchParams({ q: params.q, page: params.page, ...(status && { status }) }).toString()
  const { version, changed } = useShell()
  const remote = useRemote((signal) => api(`/admin/surveyors?${query}`, { signal }), `${query} ${version}`)
  const [dialog, setDialog] = useState(null) // { kind: 'review' | 'edit' | 'delete' | 'add', listing? }
  const info = remote.data ?? remote.stale

  // The last listing of the last page may just have been handled.
  const lastPage = remote.data?.pages
  useEffect(() => {
    if (lastPage && params.page > lastPage) params.update({ page: lastPage })
  })

  const close = () => setDialog(null)
  const done = (message) => {
    close()
    toast.success(message)
    changed()
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <ListSearch label="Name, postcode or phone" q={params.q} onSearch={(q) => params.update({ q })} />
        <Button onClick={() => setDialog({ kind: 'add' })}>Add New Surveyor</Button>
      </div>
      <div role="group" aria-label="Status" className="flex flex-wrap gap-2">
        {STATUSES.map(({ value, label }) => (
          <button
            key={label}
            type="button"
            aria-pressed={status === value}
            onClick={() => params.update({ status: value })}
            className="min-h-11 rounded-full border border-field px-4 hover:bg-mist aria-pressed:border-brand aria-pressed:bg-brand aria-pressed:font-semibold aria-pressed:text-white"
          >
            {label}
            {value === 'pending' && info?.pending > 0 && <span className="ml-2 rounded-full bg-warning-soft px-2 py-0.5 text-sm font-bold text-ink">{info.pending}</span>}
          </button>
        ))}
      </div>
      <p role="status" className="text-muted">{info ? count(info.total, 'listing', 'listings') : ''}</p>
      <RemoteList
        remote={remote}
        items="surveyors"
        title="The listings could not be loaded"
        filtered={Boolean(params.q || status)}
        onClear={() => params.update({ q: '', status: '' })}
        onPage={(page) => params.update({ page })}
      >
        {(listings) => (
          <ul className="divide-y divide-line border-y border-line">
            {listings.map((listing) => <ListingRow key={listing.id} listing={listing} onOpen={(kind) => setDialog({ kind, listing })} />)}
          </ul>
        )}
      </RemoteList>
      {dialog && <ListingDialog {...dialog} onClose={close} onDone={done} onOutdated={changed} />}
    </div>
  )
}
