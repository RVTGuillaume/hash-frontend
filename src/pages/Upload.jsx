import { useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { UploadCloud, X, FileText, CheckCircle, ArrowRight, AlertCircle } from 'lucide-react'
import { DropZone } from '../components/DropZone'
import { HashDisplay } from '../components/HashDisplay'
import { Badge } from '../components/Badge'
import { Spinner } from '../components/Spinner'
import { useToast } from '../context/ToastContext'
import * as svc from '../services/fileService'
import { formatSize, formatDate, truncateName } from '../utils/formatters'

export default function Upload() {
  const [files,   setFiles]   = useState([])
  const [results, setResults] = useState([])
  const [pct,     setPct]     = useState(0)
  const [busy,    setBusy]    = useState(false)
  const [err,     setErr]     = useState('')
  const toast = useToast()

  const onFiles = useCallback(selected => {
    setFiles(selected); setResults([]); setErr('')
  }, [])

  const removeFile = i => setFiles(p => p.filter((_,idx) => idx !== i))

  const upload = async () => {
    if (!files.length) return
    setBusy(true); setPct(0); setErr('')
    try {
      const res = files.length === 1
        ? [await svc.uploadFile(files[0], setPct)]
        : await svc.uploadMultiple(files, setPct)
      setResults(res)
      setFiles([])
      toast(`${res.length} fichier(s) uploadé(s) avec succès`, 'success')
    } catch (e) {
      setErr(e.message)
      toast(e.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main
      className="cx-narrow py-8 pb-24 md:pb-8 min-h-[calc(100dvh-4rem)] flex flex-col justify-center"
      aria-label="Page d'upload"
    >
      {/* Header */}
      <div className="mb-6 a-fadeup">
        <p className="t-xs t-mono text-[var(--accent)] uppercase tracking-widest mb-1 flex items-center gap-1.5">
          <UploadCloud size={13} aria-hidden="true"/> Upload
        </p>
        <h1 className="t-h1">Déposer des fichiers</h1>
        <p className="t-sm text-[var(--txt-2)] mt-1">
          SHA-512 et SHA3-512 générés automatiquement côté serveur.
        </p>
      </div>

      {/* Dropzone */}
      <div className="a-fadeup" style={{animationDelay:'.05s'}}>
        <DropZone onFiles={onFiles} multiple disabled={busy}
          label="Zone de dépôt — cliquez ou glissez vos fichiers ici" />
      </div>

      {/* Selected files */}
      {files.length > 0 && (
        <section aria-label="Fichiers sélectionnés" className="mt-4 a-fadeup">
          <p className="t-xs t-mono text-[var(--txt-3)] uppercase tracking-wider mb-2">
            {files.length} fichier(s) sélectionné(s)
          </p>
          <ul className="space-y-2" role="list">
            {files.map((f,i) => (
              <li key={i} className="flex items-center gap-3 p-3 card card-p"
                style={{padding:'0.75rem'}}>
                <FileText size={18} className="text-[var(--txt-3)] shrink-0" aria-hidden="true"/>
                <div className="flex-1 min-w-0">
                  <p className="t-sm font-medium truncate" title={f.name}>{f.name}</p>
                  <p className="t-xs text-[var(--txt-3)]">{formatSize(f.size)}</p>
                </div>
                <button onClick={() => removeFile(i)} disabled={busy}
                  aria-label={`Retirer ${f.name}`}
                  className="text-[var(--txt-3)] hover:text-[var(--err)] transition-colors rounded p-1"
                  style={{minHeight:'unset',minWidth:'unset'}}>
                  <X size={15}/>
                </button>
              </li>
            ))}
          </ul>

          {/* Progress */}
          {busy && (
            <div className="mt-3" role="progressbar" aria-valuenow={pct}
              aria-valuemin={0} aria-valuemax={100}
              aria-label={`Upload: ${pct}%`}>
              <div className="flex justify-between t-xs text-[var(--txt-3)] mb-1">
                <span>Upload en cours…</span><span>{pct}%</span>
              </div>
              <div className="prg-track">
                <div className="prg-fill" style={{width:`${pct}%`}}/>
              </div>
            </div>
          )}

          {/* Error */}
          {err && (
            <div role="alert" className="mt-3 flex items-start gap-2 p-3 rounded-[var(--r-sm)]
              bg-[var(--err-ghost)] border border-[var(--err-border)] text-[var(--err)] t-sm">
              <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true"/>
              {err}
            </div>
          )}

          <button onClick={upload} disabled={busy} aria-busy={busy}
            className="btn btn-primary btn-full mt-3">
            {busy
              ? <><Spinner size={16}/> Upload en cours…</>
              : <><UploadCloud size={16}/> Uploader {files.length > 1 ? `${files.length} fichiers` : 'le fichier'}</>
            }
          </button>

          <button onClick={() => { setFiles([]); setErr('') }} disabled={busy}
            aria-label="Annuler et vider la sélection"
            className="btn btn-ghost btn-full mt-2 t-sm">
            Annuler
          </button>
        </section>
      )}

      {/* Results */}
      {results.length > 0 && (
        <section aria-label="Résultats d'upload" className="mt-8 a-fadeup">
          <h2 className="t-h3 flex items-center gap-2 mb-4">
            <CheckCircle size={18} className="text-[var(--ok)]" aria-hidden="true"/>
            {results.length > 1 ? `${results.length} fichiers uploadés` : 'Fichier uploadé'}
          </h2>
          <div className="space-y-4">
            {results.map((r,i) => (
              <article key={r._id||i} className="card card-p"
                aria-label={`Fichier: ${r.originalName}`}>
                <div className="flex items-start justify-between gap-2 mb-4 flex-wrap">
                  <div className="min-w-0">
                    <p className="font-semibold truncate" title={r.originalName}>
                      {truncateName(r.originalName, 35)}
                    </p>
                    <p className="t-xs text-[var(--txt-3)] mt-0.5 t-mono">
                      {formatSize(r.size)} · {formatDate(r.uploadedAt)}
                    </p>
                  </div>
                  <Badge status={r.status}/>
                </div>
                <div className="space-y-2 mb-4">
                  <HashDisplay label="SHA-512"  value={r.sha512}/>
                  <HashDisplay label="SHA3-512" value={r.sha3}/>
                </div>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <p className="t-xs t-mono text-[var(--txt-3)] truncate">ID: {r._id}</p>
                  <Link to="/verify" state={{fileId:r._id, fileName:r.originalName}}
                    className="flex items-center gap-1 t-xs text-[var(--accent)] hover:opacity-80 font-medium">
                    Vérifier l'intégrité <ArrowRight size={13}/>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}
    </main>
  )
}