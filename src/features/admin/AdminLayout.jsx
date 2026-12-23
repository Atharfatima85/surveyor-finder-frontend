import { NavLink, Outlet } from 'react-router'

const tabs = [
  { to: '/admin', label: 'Listings', end: true },
  { to: '/admin/people', label: 'People' },
  { to: '/admin/settings', label: 'Settings' },
]

export default function AdminLayout() {
  return (
    <div className="main-content">
      <h1 className="text-3xl leading-tight">Admin</h1>
      <nav aria-label="Admin" className="mb-8 mt-4 border-b border-line">
        <ul className="flex gap-6">
          {tabs.map(({ to, label, end }) => (
            <li key={to}>
              <NavLink to={to} end={end} className="-mb-px flex min-h-12 items-center border-b-3 border-transparent pt-1 text-muted hover:text-ink aria-[current=page]:border-brand aria-[current=page]:font-semibold aria-[current=page]:text-brand">{label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <Outlet />
    </div>
  )
}
