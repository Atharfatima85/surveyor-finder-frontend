import { Link } from 'react-router'
import PageHeading from '../../components/PageHeading'
import { useSession } from '../../session/sessionContext'

export default function TextPage({ title, intro, children }) {
  const { user } = useSession()
  return (
    <div className="main-content my-4 max-w-3xl! rounded-panel">
      {!user && <Link to="/login" className="mb-6 inline-flex min-h-10 items-center gap-2 font-bold"><span aria-hidden>📍</span>Nearest Surveyor</Link>}
      <PageHeading title={title}>{intro}</PageHeading>
      <div className="max-w-prose space-y-8 [&_a]:font-semibold [&_a]:text-brand [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mb-2 [&_h2]:text-xl [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_section>*+*:not(h2+*)]:mt-3 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">{children}</div>
    </div>
  )
}
