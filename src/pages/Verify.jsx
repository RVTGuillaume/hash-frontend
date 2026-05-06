import { useState, useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { Search, ShieldCheck, ShieldAlert, AlertCircle, RotateCcw, FileText } from 'lucide-react'
import { DropZone } from '../components/DropZone'
import { HashDisplay } from '../components/HashDisplay'
import { Spinner } from '../components/Spinner'
import { useToast } from '../context/ToastContext'
import { verifyFile } from '../services/fileService'
import { formatDate, formatSize } from '../utils/formatters'

export default function Verify() {
  const loc   = useLocation()
  const toast = useToast()

  const [fileId,  setFileId]  = useState(loc.state?.fileId   || '')
  const [fname,   setFname]   = useState(loc.state?.fileName || '')
  const [file,    setFile]    = useState(null)
  const [result,  setResult]  = useState(null)
  const [busy,    setBusy]    = useState(false)
  const [errs,    setErrs]    = useState({})
  const [apiErr,  setApiErr]  = useState('')

  useEffect(() => { setResult(null); setApiErr('') }, [fileId, file])

  const validate = () => {
    const e = {}
    if (!fileId.trim()) e.fileId = 'L\'ID du fichier est requis'
    if (!file)          e.file   = 'Veuillez sélectionner un fichier'
    setErrs(e)
    return !Object.keys(e).length
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (!validate()) return
    setBusy(true); setApiErr('')
    try {
      const data = await verifyFile(fileId.trim(), file)
      setResult(data)
      const intact = data.result === 'INTACT'
      toast(intact ? '✅ Fichier intact !' : '❌ Fichier modifié détecté !',
            intact ? 'success' : 'error')
    } catch (e) {
      setApiErr(e.message)
      toast(e.message, 'error')
    } finally {
      setBusy(false)
    }
  }

  const reset = () => {
    setResult(null); setFile(null); setApiErr(''); setErrs({})
  }

  const isIntact = result?.result === 'INTACT'

  return (
    <main
      className="cx-narrow py-8 pb-24 md:pb-8 min-h-[calc(100dvh-4rem)] flex flex-col justify-center"
      aria-label="Page de vérification d'intégrité"
    >
      {/* Header */}
      <div className="mb-6 a-fadeup">
        <p className="t-xs t-mono text-[var(--accent)] uppercase tracking-widest mb-1 flex items-center gap-1.5">
          <Search size={13} aria-hidden="true"/> Vérification
        </p>
        <h1 className="t-h1">Vérifier l'intégrité</h1>
        <p className="t-sm text-[var(--txt-2)] mt-1">
          Re-déposez votre fichier pour comparer ses hashes avec ceux stockés.
        </p>
      </div>

      <form onSubmit={submit} noValidate aria-label="Formulaire de vérification" className="a-fadeup">
        {/* File ID */}
        <div className="mb-4">
          <label htmlFor="fileId" className="label">
            ID du fichier original
            <span aria-hidden="true" className="text-[var(--err)] ml-0.5">*</span>
          </label>
          {fname && (
            <p className="t-xs t-mono text-[var(--accent)] mb-1.5 flex items-center gap-1">
              <FileText size={11}/> {fname}
            </p>
          )}
          <input
            id="fileId" type="text"
            value={fileId}
            onChange={e => { setFileId(e.target.value); setErrs(p=>({...p,fileId:''})) }}
            placeholder="ex: 69fa4e672941046c40ebc830"
            aria-required="true"
            aria-invalid={!!errs.fileId}
            aria-describedby={errs.fileId ? 'err-fid' : undefined}
            className={`input t-mono ${errs.fileId ? 'input-err' : ''}`}
          />
          {errs.fileId && (
            <p id="err-fid" role="alert" className="field-err">{errs.fileId}</p>
          )}
          <p className="t-xs text-[var(--txt-3)] mt-1">
            Trouvez l'ID dans votre historique ou dans le résultat d'un upload.
          </p>
        </div>

        {/* File */}
        <div className="mb-5">
          <p className="label">
            Fichier à vérifier
            <span aria-hidden="true" className="text-[var(--err)] ml-0.5">*</span>
          </p>

          {file ? (
            <div className="flex items-center gap-3 p-3 card"
              style={{padding:'0.75rem'}}
              aria-label={`Fichier sélectionné: ${file.name}`}>
              <div className="w-9 h-9 rounded-[var(--r-sm)] bg-[var(--accent-ghost)]
                flex items-center justify-center shrink-0"
                style={{minHeight:'unset',minWidth:'unset'}}>
                <Search size={16} className="text-[var(--accent)]" aria-hidden="true"/>
              </div>
              <div className="flex-1 min-w-0">
                <p className="t-sm font-medium truncate">{file.name}</p>
                <p className="t-xs text-[var(--txt-3)]">{formatSize(file.size)}</p>
              </div>
              <button type="button" onClick={() => { setFile(null); setErrs(p=>({...p,file:''})) }}
                aria-label="Retirer le fichier"
                className="text-[var(--txt-3)] hover:text-[var(--err)] transition-colors rounded p-1"
                style={{minHeight:'unset',minWidth:'unset'}}>
                ✕
              </button>
            </div>
          ) : (
            <DropZone
              onFiles={([f]) => { setFile(f); setErrs(p=>({...p,file:''})) }}
              multiple={false} disabled={busy}
              label="Zone de dépôt pour la vérification"
            />
          )}
          {errs.file && (
            <p id="err-file" role="alert" className="field-err">{errs.file}</p>
          )}
        </div>

        {/* API error */}
        {apiErr && (
          <div role="alert" className="flex items-start gap-2 p-3 rounded-[var(--r-sm)]
            bg-[var(--err-ghost)] border border-[var(--err-border)] text-[var(--err)] t-sm mb-4">
            <AlertCircle size={15} className="shrink-0 mt-0.5" aria-hidden="true"/>
            {apiErr}
          </div>
        )}

        <button type="submit" disabled={busy} aria-busy={busy}
          className="btn btn-primary btn-full">
          {busy
            ? <><Spinner size={16}/> Vérification en cours…</>
            : <><Search size={16}/> Vérifier l'intégrité</>
          }
        </button>
      </form>

      {/* ── RESULT ── */}
      {result && (
        <section
          aria-label={`Résultat: fichier ${isIntact ? 'intact' : 'modifié'}`}
          aria-live="polite"
          className={`mt-8 p-5 rounded-[var(--r)] a-fadeup ${isIntact ? 'result-ok' : 'result-err'}`}
        >
          {/* Big indicator */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 mb-6 text-center sm:text-left">
            <div className={`w-16 h-16 rounded-[var(--r-xl)] flex items-center justify-center shrink-0
              ${isIntact ? 'bg-[var(--ok-ghost)]' : 'bg-[var(--err-ghost)]'}`}
              style={{minHeight:'unset',minWidth:'unset'}}>
              {isIntact
                ? <ShieldCheck size={32} className="text-[var(--ok)]"/>
                : <ShieldAlert  size={32} className="text-[var(--err)]"/>
              }
            </div>
            <div>
              <p className={`text-2xl font-bold t-mono tracking-wider ${isIntact ? 'text-[var(--ok)]' : 'text-[var(--err)]'}`}>
                {result.result}
              </p>
              <p className="t-sm text-[var(--txt-2)] mt-1 max-w-sm leading-relaxed">
                {isIntact
                  ? 'Le fichier est authentique. Aucune modification détectée depuis son upload original.'
                  : 'Attention — ce fichier a été modifié depuis son enregistrement. Les hashes ne correspondent pas.'}
              </p>
            </div>
          </div>

          {/* Meta — 1 colonne sur mobile, 2 sur sm+ pour éviter les coupures */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">

            <div className="bg-[var(--bg-2)]/60 rounded-[var(--r-sm)] p-3">
              <p className="t-xs t-mono text-[var(--txt-3)] uppercase tracking-widest mb-1">Fichier</p>
              <p className="t-sm font-medium truncate" title={result.originalName}>
                {result.originalName || '—'}
              </p>
            </div>

            <div className="bg-[var(--bg-2)]/60 rounded-[var(--r-sm)] p-3">
              <p className="t-xs t-mono text-[var(--txt-3)] uppercase tracking-widest mb-1">Statut DB</p>
              <p className="t-sm font-medium capitalize">{result.status || '—'}</p>
            </div>

            <div className="bg-[var(--bg-2)]/60 rounded-[var(--r-sm)] p-3">
              <p className="t-xs t-mono text-[var(--txt-3)] uppercase tracking-widest mb-1">Vérifié le</p>
              <p className="t-sm font-medium t-mono whitespace-nowrap overflow-hidden text-ellipsis">
                {formatDate(result.lastVerifiedAt) || '—'}
              </p>
            </div>

            <div className="bg-[var(--bg-2)]/60 rounded-[var(--r-sm)] p-3">
              <p className="t-xs t-mono text-[var(--txt-3)] uppercase tracking-widest mb-1">ID</p>
              <p className="t-sm font-medium t-mono truncate" title={result.fileId}>
                {result.fileId || '—'}
              </p>
            </div>

          </div>

          {/* Hashes */}
          <div className="space-y-2 mb-5">
            <p className="t-xs t-mono text-[var(--txt-3)] uppercase tracking-widest">
              Empreintes de référence
            </p>
            <HashDisplay label="SHA-512"  value={result.hashes?.sha512}/>
            <HashDisplay label="SHA3-512" value={result.hashes?.sha3}/>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-2">
            <button onClick={reset} className="btn btn-ghost flex items-center gap-2">
              <RotateCcw size={15}/> Nouvelle vérification
            </button>
          </div>
        </section>
      )}
    </main>
  )
}