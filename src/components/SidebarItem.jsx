import { useState } from 'react'
import { toast } from 'sonner'
import { formatPhone } from '../lib/format'

/** One surveyor in the sidebar. `onToggle` changes the availability; `children` are the other actions. */
export default function SidebarItem({ listing, selected = false, onToggle, children }) {
  const [busy, setBusy] = useState(false)
  const { name, phone, availableDays, timeSlots, isAvailable, status } = listing
  const note = { pending: 'Waiting for approval', rejected: 'Needs a change' }[status]

  async function toggle() {
    if (busy) return
    setBusy(true)
    try {
      await onToggle(!isAvailable)
    } catch (error) {
      toast.error(error.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <article className={`sidebar-item${selected ? ' selected' : ''}`}>
      <div className="sidebar-item-top">
        <h3 className="min-w-0 wrap-break-word">{name}</h3>
        <span className={`status-dot ${isAvailable && !note ? 'available' : 'unavailable'}`} />
      </div>
      <p className="sidebar-phone">{formatPhone(phone)}</p>
      <div className="sidebar-schedule-badge">
        <span>{availableDays.length} {availableDays.length === 1 ? 'day' : 'days'}/wk</span>
        <span>• {timeSlots.join(', ')}</span>
      </div>
      {note && <p className="mb-2 text-sm font-semibold text-[#b45309]">{note}</p>}
      <div className="sidebar-actions">
        <button
          type="button"
          className={`btn-toggle-status ${isAvailable ? 'btn-active' : 'btn-inactive'}`}
          title={isAvailable ? 'Click to deactivate' : 'Click to activate'}
          aria-label={`${name}: ${isAvailable ? 'active, deactivate' : 'inactive, activate'}`}
          aria-disabled={busy || undefined}
          onClick={toggle}
        >
          {isAvailable ? 'Active' : 'Inactive'}
        </button>
        {children}
      </div>
    </article>
  )
}
