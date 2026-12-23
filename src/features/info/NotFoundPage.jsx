import { Link } from 'react-router'
import { buttonClass } from '../../components/buttonStyles'
import { usePageTitle } from '../../lib/usePageTitle'

export default function NotFoundPage() {
  usePageTitle('Page not found')
  return (
    <div className="main-content max-w-3xl! py-16!">
      <h1 className="text-3xl leading-tight">There is no page here</h1>
      <p className="mb-7 mt-3 max-w-prose text-lg text-muted">The address may be mistyped, or the page has moved.</p>
      <Link to="/" className={buttonClass()}>Go to the start</Link>
    </div>
  )
}
