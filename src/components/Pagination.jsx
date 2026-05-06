import { ChevronLeft, ChevronRight } from 'lucide-react'

export const Pagination = ({ page, totalPages, onChange }) => {
  if (totalPages <= 1) return null

  const range = []
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || Math.abs(i - page) <= 1) range.push(i)
    else if (range[range.length - 1] !== '…') range.push('…')
  }

  return (
    <nav role="navigation" aria-label="Pagination" className="flex items-center justify-center gap-1 flex-wrap">
      <button onClick={() => onChange(page - 1)} disabled={page === 1} aria-label="Page précédente"
        className="btn btn-ghost px-2.5 py-2">
        <ChevronLeft size={16} />
      </button>

      {range.map((p, i) =>
        p === '…'
          ? <span key={`e${i}`} className="t-sm text-[var(--txt-3)] px-1" aria-hidden="true">…</span>
          : <button
              key={p}
              onClick={() => onChange(p)}
              aria-label={`Page ${p}`}
              aria-current={p === page ? 'page' : undefined}
              className={`btn px-3 py-2 t-mono ${p === page
                ? 'bg-[var(--accent-ghost)] border border-[var(--accent)]/40 text-[var(--accent)]'
                : 'btn-ghost'}`}
            >
              {p}
            </button>
      )}

      <button onClick={() => onChange(page + 1)} disabled={page === totalPages} aria-label="Page suivante"
        className="btn btn-ghost px-2.5 py-2">
        <ChevronRight size={16} />
      </button>
    </nav>
  )
}
