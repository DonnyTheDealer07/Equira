import { ChevronLeft, ChevronRight } from 'lucide-react'

export function BreedPagination({ page, pages, onPage }) {
  if (pages <= 1) return null
  const visible = [...new Set([1, ...[page - 1, page, page + 1].filter(value => value > 1 && value < pages), pages])]
  return <nav aria-label="Results pages" className="pagination">
    <button className="button button-secondary" type="button" disabled={page <= 1} onClick={() => onPage(page - 1)}>
      <ChevronLeft size={16} aria-hidden="true" /> Previous
    </button>
    <span className="directory-page-status">Page {page} of {pages}</span>
    <div className="directory-page-numbers">
      {visible.map((value, index) => <span key={value}>
        {index > 0 && value - visible[index - 1] > 1 && <span className="directory-page-gap" aria-hidden="true">…</span>}
        <button className="button button-secondary" type="button" aria-current={page === value ? 'page' : undefined}
          aria-label={`Page ${value}`} onClick={() => { if (page !== value) onPage(value) }}>{value}</button>
      </span>)}
    </div>
    <button className="button button-secondary" type="button" disabled={page >= pages} onClick={() => onPage(page + 1)}>
      Next <ChevronRight size={16} aria-hidden="true" />
    </button>
  </nav>
}
