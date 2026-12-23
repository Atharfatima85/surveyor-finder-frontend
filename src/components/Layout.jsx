import { CircleUserRound, ClipboardList, LogOut, Search, ShieldCheck, User } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router'
import { api } from '../api/client'
import { useRemote } from '../lib/useRemote'
import { useSession } from '../session/sessionContext'
import { useSignOut } from '../session/useSignOut'
import ErrorBoundary from './ErrorBoundary'
import { ShellContext } from './shellContext'
import Sidebar from './Sidebar'

const links = [
  { to: '/search', label: 'Search', Icon: Search },
  { to: '/listing', label: 'My listing', Icon: ClipboardList },
  { to: '/admin', label: 'Admin', Icon: ShieldCheck, adminOnly: true },
  { to: '/account', label: 'Account', Icon: CircleUserRound },
]

/** In the top bar on wide screens, in the sidebar on others. */
function MainNav({ user }) {
  return (
    <nav aria-label="Main" className="main-nav">
      {links.filter((link) => !link.adminOnly || user.role === 'admin').map(({ to, label, Icon }) => (
        <NavLink key={to} to={to}><Icon aria-hidden />{label}</NavLink>
      ))}
    </nav>
  )
}

function InfoLinks() {
  return (
    <footer className="flex flex-wrap justify-center gap-x-6 text-sm text-muted">
      <Link to="/privacy" className="flex min-h-10 items-center hover:text-brand hover:underline">Privacy</Link>
      <Link to="/delete-account" className="flex min-h-10 items-center hover:text-brand hover:underline">Delete an account</Link>
    </footer>
  )
}

export default function Layout() {
  const { user } = useSession()
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const lastPath = useRef(pathname)

  useEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    window.scrollTo(0, 0)
    mainRef.current.focus({ preventScroll: true })
  }, [pathname])

  const page = (
    <main id="main" ref={mainRef} tabIndex={-1} className="flex w-full flex-1 flex-col">
      <ErrorBoundary key={pathname}><Outlet /></ErrorBoundary>
    </main>
  )
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-control focus:bg-paper focus:px-4 focus:py-2">Skip to the content</a>
      {user ? <SignedInShell key={user.id} user={user} pathname={pathname}>{page}</SignedInShell> : <div className="login-wrapper">{page}<InfoLinks /></div>}
    </>
  )
}

function SignedInShell({ user, pathname, children }) {
  const signOut = useSignOut()
  const menuRef = useRef(null)
  const [openAt, setOpenAt] = useState(null) // the page on which the sidebar was opened: another page closes it
  const [version, setVersion] = useState(0)
  const [selectedId, select] = useState(null)
  // Asks again when "My listing" is opened, because an administrator may have decided in the meantime.
  const own = useRemote((signal) => api('/listing', { signal }), pathname === '/listing' ? 'page' : 'sidebar')
  const shell = useMemo(() => ({ own, version, selectedId, select, changed: () => setVersion((value) => value + 1) }), [own, version, selectedId])

  const open = openAt === pathname
  const close = () => {
    setOpenAt(null)
    menuRef.current.focus()
  }

  return (
    <ShellContext value={shell}>
      <div className="app-shell">
        {open && <button type="button" className="sidebar-backdrop" aria-label="Close sidebar" onClick={close} />}
        <Sidebar user={user} open={open} onClose={close} onSignOut={signOut} nav={<MainNav user={user} />} />
        <div className="main-panel">
          <header className="hero-top-bar">
            <button type="button" ref={menuRef} className="menu-toggle" aria-expanded={open} onClick={() => setOpenAt(pathname)}>Menu</button>
            <MainNav user={user} />
            <div className="hero-user-badge">
              <span className="hero-user-avatar"><User aria-hidden className="size-3.5" /></span>
              <span className="hero-user-email">{user.email}</span>
              <button type="button" className="btn-hero-logout" onClick={signOut}>
                <LogOut aria-hidden className="size-3" />
                <span>Sign Out</span>
              </button>
            </div>
          </header>
          {children}
          <div className="pb-4"><InfoLinks /></div>
        </div>
      </div>
    </ShellContext>
  )
}
