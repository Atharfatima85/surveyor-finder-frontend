import { LogOut, User } from 'lucide-react'
import { useEffect, useRef } from 'react'
import AllListings from '../features/admin/SidebarListings'
import OwnListing from '../features/listing/SidebarListing'

/** Always there on wide screens; on others the Menu button opens it. */
export default function Sidebar({ user, open, onClose, onSignOut, nav }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    closeRef.current.focus()
    const onKey = (event) => event.key === 'Escape' && !event.defaultPrevented && onClose()
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
    // oxlint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  const closeButton = <button type="button" ref={closeRef} className="sidebar-close-mobile" onClick={onClose} aria-label="Close sidebar">×</button>
  const Listings = user.role === 'admin' ? AllListings : OwnListing
  return (
    <aside aria-label="Surveyors" className={`sidebar${open ? ' open' : ''}`}>
      <Listings closeButton={closeButton} nav={nav} />
      <div className="sidebar-footer">
        <div className="sidebar-user-info">
          <User className="sidebar-user-icon size-3.5" aria-hidden />
          <span className="sidebar-user-email">{user.email}</span>
        </div>
        <button type="button" className="btn-sidebar-logout" onClick={onSignOut}>
          <LogOut aria-hidden className="size-3" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  )
}
