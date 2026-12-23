import Button from './Button'

export default function Pager({ page, pages, onPage }) {
  if (pages <= 1) return null
  return (
    <nav aria-label="Pages" className="flex flex-wrap items-center gap-3">
      {page > 1 && <Button variant="secondary" onClick={() => onPage(page - 1)}>Previous</Button>}
      <p className="tabular-nums">Page {page} of {pages}</p>
      {page < pages && <Button variant="secondary" onClick={() => onPage(page + 1)}>Next</Button>}
    </nav>
  )
}
