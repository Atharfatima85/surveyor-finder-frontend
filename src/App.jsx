import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router'
import Layout from './components/Layout'
import StartupScreen from './components/StartupScreen'
import AccountPage from './features/account/AccountPage'
import ForgotPasswordPage from './features/auth/ForgotPasswordPage'
import LoginPage from './features/auth/LoginPage'
import SignUpPage from './features/auth/SignUpPage'
import VerifyPage from './features/auth/VerifyPage'
import DeleteAccountPage from './features/info/DeleteAccountPage'
import NotFoundPage from './features/info/NotFoundPage'
import PrivacyPage from './features/info/PrivacyPage'
import ListingPage from './features/listing/ListingPage'
import SearchPage from './features/search/SearchPage'
import { AdminsOnly, SignedInOnly, VisitorsOnly } from './session/guards'

const AdminLayout = lazy(() => import('./features/admin/AdminLayout'))
const ListingsPage = lazy(() => import('./features/admin/ListingsPage'))
const PeoplePage = lazy(() => import('./features/admin/PeoplePage'))
const SettingsPage = lazy(() => import('./features/admin/SettingsPage'))

export default function App() {
  return (
    <Suspense fallback={<StartupScreen />}>
      <Routes>
        <Route element={<Layout />}>
          <Route element={<VisitorsOnly />}>
            <Route index element={<Navigate to="/login" replace />} />
            <Route path="signup" element={<SignUpPage />} />
            <Route path="verify" element={<VerifyPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="forgot-password" element={<ForgotPasswordPage />} />
          </Route>
          <Route element={<SignedInOnly />}>
            <Route path="search" element={<SearchPage />} />
            <Route path="listing" element={<ListingPage />} />
            <Route path="account" element={<AccountPage />} />
            <Route element={<AdminsOnly />}>
              <Route path="admin" element={<AdminLayout />}>
                <Route index element={<ListingsPage />} />
                <Route path="people" element={<PeoplePage />} />
                <Route path="settings" element={<SettingsPage />} />
                <Route path="*" element={<Navigate to="/admin" replace />} />
              </Route>
            </Route>
          </Route>
          <Route path="privacy" element={<PrivacyPage />} />
          <Route path="delete-account" element={<DeleteAccountPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </Suspense>
  )
}
