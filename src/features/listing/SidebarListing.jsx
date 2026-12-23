import { useNavigate } from 'react-router'
import { api } from '../../api/client'
import { useShell } from '../../components/shellContext'
import SidebarItem from '../../components/SidebarItem'

/** The sidebar of people who are not administrators: their own listing. */
export default function SidebarListing({ closeButton, nav }) {
  const { own } = useShell()
  const navigate = useNavigate()
  const answer = own.data ?? own.stale
  const listing = answer?.listing

  async function setAvailable(isAvailable) {
    own.setData(await api('/listing/availability', { method: 'PATCH', body: { isAvailable } }))
  }

  return (
    <>
      <div className="sidebar-header">
        <div className="sidebar-title-row"><h2>My listing</h2>{closeButton}</div>
        {nav}
        {answer && !listing && <button type="button" className="add-btn" onClick={() => navigate('/listing')}>+ Add yourself as a surveyor</button>}
      </div>
      <div className="sidebar-list">
        {own.loading && !answer && <p className="sidebar-status">Loading…</p>}
        {own.error && <p className="sidebar-status">Your listing could not be loaded.</p>}
        {answer && !listing && <p className="sidebar-status">Are you a surveyor? Add your details. You appear in search once we have approved them.</p>}
        {listing && (
          <SidebarItem listing={listing} onToggle={setAvailable}>
            <button type="button" className="btn-view" onClick={() => navigate('/listing')}>View</button>
          </SidebarItem>
        )}
      </div>
    </>
  )
}
