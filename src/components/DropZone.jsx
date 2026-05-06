import { useRef, useState, useCallback } from 'react'
import { UploadCloud, FileCheck } from 'lucide-react'

export const DropZone = ({ onFiles, multiple = false, disabled = false, label = 'Déposer un fichier' }) => {
  const ref = useRef(null)
  const [drag, setDrag] = useState(false)

  const handle = useCallback((files) => {
    if (!files.length || disabled) return
    onFiles(multiple ? Array.from(files) : [files[0]])
  }, [disabled, multiple, onFiles])

  const onDrop = e => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files) }
  const onChange = e => { handle(e.target.files); e.target.value = '' }
  const onKey = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); ref.current?.click() } }

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label={label}
      aria-disabled={disabled}
      onDragOver={e => { e.preventDefault(); !disabled && setDrag(true) }}
      onDragLeave={() => setDrag(false)}
      onDrop={onDrop}
      onClick={() => !disabled && ref.current?.click()}
      onKeyDown={onKey}
      className={`dropzone ${drag ? 'drag-over' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
    >
      <div className="flex flex-col items-center gap-3 pointer-events-none">
        <div className={`w-14 h-14 rounded-[var(--r)] border border-[var(--border-2)] bg-[var(--bg-2)]
          flex items-center justify-center transition-colors ${drag ? 'border-[var(--accent)] bg-[var(--accent-ghost)]' : ''}`}
          style={{minHeight:'unset',minWidth:'unset'}}>
          {drag
            ? <FileCheck size={26} className="text-[var(--accent)]" />
            : <UploadCloud size={26} className="text-[var(--txt-3)]" />
          }
        </div>
        <div className="text-center">
          <p className="t-body font-semibold text-[var(--txt)]">
            {drag ? 'Relâchez pour déposer' : 'Glissez votre fichier ici'}
          </p>
          <p className="t-sm text-[var(--txt-3)] mt-1">
            ou <span className="text-[var(--accent)] font-medium">parcourez</span>
          </p>
          <p className="t-xs text-[var(--txt-3)] mt-2">
            {multiple ? 'Plusieurs fichiers acceptés' : 'Un fichier à la fois'} · Max 50 MB
          </p>
        </div>
      </div>
      <input ref={ref} type="file" multiple={multiple} onChange={onChange}
        disabled={disabled} className="sr-only" aria-hidden="true" tabIndex={-1} />
    </div>
  )
}
