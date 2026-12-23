import { useState } from 'react'
import { useSearchParams } from 'react-router'
import { api } from '../../api/client'
import LoadProblem from '../../components/LoadProblem'
import Modal from '../../components/Modal'
import Notice from '../../components/Notice'
import { useShell } from '../../components/shellContext'
import { count } from '../../lib/format'
import { DAYS, SLOTS } from '../../lib/schedule'
import { usePageTitle } from '../../lib/usePageTitle'
import { useRemote } from '../../lib/useRemote'
import ListingDetails from '../listing/ListingDetails'
import ScheduleFilters from './ScheduleFilters'
import SearchBar from './SearchBar'
import SurveyorCard from './SurveyorCard'

const MAX_RESULTS = 25

const toQuery = (search) => new URLSearchParams(Object.entries(search).filter(([, value]) => value)).toString()

/** Values typed into the address bar that the server would refuse are left out. */
function readSearch(params) {
  const known = (name, allowed) => (allowed.includes(params.get(name)) ? params.get(name) : '')
  return { q: (params.get('q') ?? '').trim().slice(0, 200), day: known('day', DAYS), slot: known('slot', SLOTS) }
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams()
  const search = readSearch(params)
  const query = search.q.length > 1 ? toQuery(search) : null
  const { version } = useShell()
  const { data, error, loading, reload } = useRemote((signal) => api(`/search?${query}`, { signal }), query && `${query} ${version}`)
  usePageTitle(search.q ? `Surveyors near ${search.q}` : 'Search')

  const go = (next) => setParams(toQuery(next))
  const filtered = Boolean(search.day || search.slot)

  return (
    <>
      <div className="hero">
        <p className="eyebrow">London RICS surveyors</p>
        <h1>Find a surveyor near your property</h1>
        <p className="lede">Search by address to see driving distance and travel time to available local surveyors.</p>
        <SearchBar q={search.q} loading={loading} onSearch={(q) => (q === search.q ? reload() : go({ ...search, q }))} />
      </div>
      <div className="main-content">
        {query === null && <p className="empty-state">Search an area or address to find nearby surveyors.</p>}
        {data?.results.length > 0 && (
          <p role="status" className="results-count wrap-break-word">
            {data.results.length === MAX_RESULTS ? `The ${MAX_RESULTS} surveyors nearest to ${data.place}` : `Found ${count(data.results.length, 'surveyor', 'surveyors')} near ${data.place}`}
          </p>
        )}
        {(filtered || data?.results.length > 0) && query !== null && (
          <div className="results-header"><ScheduleFilters day={search.day} slot={search.slot} onFilter={(change) => go({ ...search, ...change })} /></div>
        )}
        {loading && (
          <div className="loading" role="status">
            <span className="spinner" aria-hidden />
            <p>Searching for surveyors…</p>
          </div>
        )}
        {error && <SearchProblem error={error} onRetry={reload} />}
        {data && <Results data={data} filtered={filtered} />}
      </div>
    </>
  )
}

function SearchProblem({ error, onRetry }) {
  if (error.code !== 'PLACE_NOT_FOUND') return <LoadProblem title="The search did not finish" error={error} onRetry={onRetry} />
  return <Notice tone="danger" role="alert" title="Place not found">{error.message}</Notice>
}

function Results({ data, filtered }) {
  const { place, results, distanceType } = data
  const { select } = useShell()
  const [opened, setOpened] = useState(null)
  if (!results.length) {
    return <p role="status" className="empty-state">{filtered ? 'No surveyors match the selected schedule filter.' : `No surveyors found near ${place}.`}</p>
  }
  return (
    <>
      {distanceType === 'straight' && (
        <Notice tone="warning" title="Distances are in a straight line" className="mb-5">Driving distances are not available right now, so the real drive is longer. Search again later for the drive.</Notice>
      )}
      <ol className="card-grid">
        {results.map((surveyor, index) => (
          <li key={surveyor.id}>
            <SurveyorCard
              surveyor={surveyor}
              place={place}
              isNearest={index === 0 && !filtered}
              onOpen={() => {
                select(surveyor.id)
                setOpened(surveyor)
              }}
            />
          </li>
        ))}
      </ol>
      {opened && <Modal title={opened.name} onClose={() => setOpened(null)}><ListingDetails listing={opened} /></Modal>}
    </>
  )
}
