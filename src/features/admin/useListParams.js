import { useSearchParams } from 'react-router'

/** Filters and page of an admin list, kept in the address bar. A changed filter starts at page 1 again. */
export function useListParams() {
  const [params, setParams] = useSearchParams()
  const page = Math.min(Math.max(1, Number.parseInt(params.get('page'), 10) || 1), 10000)
  function update(change) {
    const next = { q: params.get('q') ?? '', status: params.get('status') ?? '', page: '', ...change }
    if (Number(next.page) === 1) next.page = ''
    setParams(Object.entries(next).filter(([, value]) => value).map(([name, value]) => [name, String(value)]))
  }
  return { q: (params.get('q') ?? '').slice(0, 100), status: params.get('status') ?? '', page, update }
}
