import { lazy, Suspense, useState } from 'react'
import { Link } from 'react-router'
import { toast } from 'sonner'
import { api } from '../../api/client'
import { useShell } from '../../components/shellContext'
import SidebarItem from '../../components/SidebarItem'
import { useRemote } from '../../lib/useRemote'

const ListingDialog = lazy(() => import('./ListingDialog'))

/** The sidebar of administrators: every surveyor, those waiting for approval first. */
export default function SidebarListings({ closeButton, nav }) {
  const { version, changed, selectedId } = useShell()
  const [wanted, setPage] = useState(1)
  const [dialog, setDialog] = useState(null) // { kind: 'review' | 'edit' | 'delete' | 'add', listing? }
  const remote = useRemote((signal) => api(`/admin/surveyors?page=${wanted}`, { signal }), `${wanted} ${version}`)
  const shown = remote.data ?? remote.stale
  // The last listing of the last page may just have been deleted.
  if (remote.data && wanted > remote.data.pages) setPage(remote.data.pages)

  const setAvailable = (listing) => async (isAvailable) => {
    await api(`/admin/surveyors/${listing.id}/availability`, { method: 'PATCH', body: { isAvailable } })
    changed()
  }
  const close = () => setDialog(null)

  return (
    <>
      <div className="sidebar-header">
        <div className="sidebar-title-row"><h2>Surveyors</h2>{closeButton}</div>
        {nav}
        <button type="button" className="add-btn" onClick={() => setDialog({ kind: 'add' })}>+ Add New Surveyor</button>
        {shown?.pending > 0 && <Link to="/admin?status=pending" className="sidebar-pending">{shown.pending} waiting for approval</Link>}
      </div>
      <div className="sidebar-list">
        {!shown && remote.loading && <p className="sidebar-status">Loading…</p>}
        {remote.error && <p className="sidebar-status">{remote.error.message} <button type="button" className="font-semibold text-brand underline" onClick={remote.reload}>Try again</button></p>}
        {!remote.error && shown?.surveyors.length === 0 && <p className="sidebar-status">No surveyors yet.</p>}
        {!remote.error && shown?.surveyors.map((listing) => (
          <SidebarItem key={listing.id} listing={listing} selected={listing.id === selectedId} onToggle={setAvailable(listing)}>
            <button type="button" className="btn-view" aria-label={`View ${listing.name}`} onClick={() => setDialog({ kind: 'review', listing })}>View</button>
            <button type="button" className="btn-edit" aria-label={`Edit ${listing.name}`} onClick={() => setDialog({ kind: 'edit', listing })}>Edit</button>
            <button type="button" className="btn-delete" aria-label={`Delete ${listing.name}`} onClick={() => setDialog({ kind: 'delete', listing })}>Delete</button>
          </SidebarItem>
        ))}
        {shown?.pages > 1 && (
          <nav aria-label="Pages of surveyors" className="sidebar-pager">
            <button type="button" disabled={wanted <= 1} onClick={() => setPage(wanted - 1)}>Previous</button>
            <span>Page {shown.page} of {shown.pages}</span>
            <button type="button" disabled={wanted >= shown.pages} onClick={() => setPage(wanted + 1)}>Next</button>
          </nav>
        )}
      </div>
      {dialog && (
        <Suspense fallback={null}>
          <ListingDialog
            {...dialog}
            onClose={close}
            onOutdated={changed}
            onDone={(message) => {
              close()
              toast.success(message)
              changed()
            }}
          />
        </Suspense>
      )}
    </>
  )
}
