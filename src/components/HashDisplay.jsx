import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { truncateHash } from '../utils/formatters'

export const HashDisplay = ({ label, value }) => {
  const [ok, setOk] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(value)
    setOk(true)
    setTimeout(() => setOk(false), 2000)
  }

  return (
    <div>
      <p className="t-xs t-mono uppercase tracking-widest text-[var(--txt-3)] mb-1">{label}</p>
      <div className="flex items-center gap-2 bg-[var(--bg)] border border-[var(--border)] rounded-[var(--r-sm)] px-3 py-2">
        <span
          className="t-mono text-[var(--accent)] flex-1 overflow-hidden text-ellipsis whitespace-nowrap"
          title={value}
          aria-label={`Hash ${label}`}
        >
          {truncateHash(value)}
        </span>
        <button
          onClick={copy}
          aria-label={`Copier le hash ${label}`}
          title="Copier"
          className="shrink-0 text-[var(--txt-3)] hover:text-[var(--accent)] transition-colors rounded p-1"
          style={{minHeight:'unset',minWidth:'unset'}}
        >
          {ok
            ? <Check size={13} className="text-[var(--ok)]" />
            : <Copy  size={13} />
          }
        </button>
      </div>
    </div>
  )
}
