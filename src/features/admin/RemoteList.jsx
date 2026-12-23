import Button from '../../components/Button'
import LoadProblem from '../../components/LoadProblem'
import Pager from '../../components/Pager'

/** Loading, error, empty and paged states shared by the admin lists. `children` draws the rows. */
export default function RemoteList({ remote, items, title, filtered, onClear, onPage, children }) {
  const { error, loading, reload } = remote
  const shown = remote.data ?? (loading ? remote.stale : undefined)
  if (error) return <LoadProblem title={title} error={error} onRetry={reload} />
  if (!shown) {
    return (
      <div role="status" className="space-y-3">
        <span className="sr-only">Loading</span>
        {[0, 1, 2, 3].map((index) => <div key={index} className="h-16 animate-pulse rounded-control bg-mist" />)}
      </div>
    )
  }
  const rows = shown[items]
  if (!rows.length) {
    return (
      <div className="space-y-4 rounded-panel bg-mist p-6">
        <p>{filtered ? 'Nothing matches this search.' : 'There is nothing here yet.'}</p>
        {filtered && <Button variant="secondary" onClick={onClear}>Show everything</Button>}
      </div>
    )
  }
  return (
    <div className={`space-y-6 ${loading ? 'opacity-60' : ''}`} aria-busy={loading}>
      {children(rows)}
      <Pager page={shown.page} pages={shown.pages} onPage={onPage} />
    </div>
  )
}
