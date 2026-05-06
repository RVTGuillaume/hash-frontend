import { useState, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import {
  LayoutGrid, Search, RefreshCw, ChevronUp, ChevronDown,
  FileText, ExternalLink, SlidersHorizontal, ArrowUpDown
} from 'lucide-react'
import { Badge } from '../components/Badge'
import { Pagination } from '../components/Pagination'
import { SkeletonRow } from '../components/Spinner'
import { useToast } from '../context/ToastContext'
import { getFiles } from '../services/fileService'
import { formatSize, formatDateShort, truncateName, formatRelative } from '../utils/formatters'

export default function Dashboard() {
  const toast = useToast()
  const [files,   setFiles]   = useState([])
  const [meta,    setMeta]    = useState({ total:0, page:1, limit:10, totalPages:1 })
  const [busy,    setBusy]    = useState(true)
  const [search,  setSearch]  = useState('')
  const [status,  setStatus]  = useState('')
  const [sortBy,  setSortBy]  = useState('uploadedAt')
  const [order,   setOrder]   = useState('desc')
  const [page,    setPage]    = useState(1)

  const load = useCallback(async () => {
    setBusy(true)
    try {
      const params = { page, limit:10, sortBy, order }
      if (status) params.status = status
      const res = await getFiles(params)
      setFiles(res.data || [])
      setMeta(res.meta || {})
    } catch (e) {
      toast(e.message, 'error')
    } finally {
      setBusy(false)
    }
  }, [page, status, sortBy, order])

  useEffect(() => { load() }, [load])
  useEffect(() => { setPage(1) }, [status, sortBy, order])

  const toggleSort = (f) => {
    if (sortBy === f) setOrder(o => o === 'desc' ? 'asc' : 'desc')
    else { setSortBy(f); setOrder('desc') }
  }

  const SortBtn = ({ field, label }) => (
    <button
      onClick={() => toggleSort(field)}
      aria-label={`Trier par ${label}`}
      className="flex items-center gap-1 hover:text-[var(--txt)] transition-colors t-xs font-bold uppercase tracking-widest"
      style={{ minHeight:'unset', minWidth:'unset', background:'none', border:'none', cursor:'pointer', color:'inherit' }}
    >
      {label}
      {sortBy === field
        ? order === 'asc'
          ? <ChevronUp   size={12} className="text-[var(--accent)]"/>
          : <ChevronDown size={12} className="text-[var(--accent)]"/>
        : <ArrowUpDown size={11} className="opacity-30"/>
      }
    </button>
  )

  const displayed = search.trim()
    ? files.filter(f => f.originalName?.toLowerCase().includes(search.toLowerCase()))
    : files

  /* ─── État vide commun ─── */
  const EmptyState = () => (
    <div className="flex flex-col items-center gap-3 py-16 text-center">
      <FileText size={36} className="text-[var(--txt-3)] opacity-40" aria-hidden="true"/>
      <p className="t-sm text-[var(--txt-3)]">Aucun fichier trouvé</p>
      <Link to="/upload" className="t-sm text-[var(--accent)] hover:opacity-80 font-medium">
        Uploader votre premier fichier →
      </Link>
    </div>
  )

  return (
    <main className="cx py-8 pb-24 md:pb-8" aria-label="Tableau de bord des fichiers">

      {/* ── Header ── */}
      <div className="flex flex-wrap items-start justify-between gap-4 mb-6 a-fadeup">
        <div>
          <p className="t-xs t-mono text-[var(--accent)] uppercase tracking-widest mb-1 flex items-center gap-1.5">
            <LayoutGrid size={13} aria-hidden="true"/> Fichiers
          </p>
          <h1 className="t-h1">Tableau de bord</h1>
          <p className="t-sm text-[var(--txt-2)] mt-1">
            {busy ? '…' : `${meta.total} fichier${meta.total!==1?'s':''} enregistré${meta.total!==1?'s':''}`}
          </p>
        </div>
        <button onClick={load} aria-label="Rafraîchir la liste" className="btn btn-ghost px-3 py-2 t-sm">
          <RefreshCw size={14} className={busy ? 'spin' : ''} aria-hidden="true"/>
          Actualiser
        </button>
      </div>

      {/* ── Filtres ── */}
      <div
        role="search" aria-label="Filtres et recherche"
        className="card card-p mb-4 a-fadeup flex flex-col sm:flex-row gap-3"
        style={{ animationDelay:'.05s' }}
      >
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--txt-3)]" aria-hidden="true"/>
          <input
            type="search" value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Rechercher par nom…"
            aria-label="Rechercher un fichier par nom"
            className="input pl-9"
          />
        </div>
        <fieldset className="flex items-center gap-1 flex-wrap" aria-label="Filtrer par statut">
          <legend className="sr-only">Statut</legend>
          <SlidersHorizontal size={14} className="text-[var(--txt-3)] mr-1" aria-hidden="true"/>
          {[['','Tous'],['intact','Intact'],['modified','Modifié']].map(([v,l]) => (
            <button key={v} onClick={() => setStatus(v)} aria-pressed={status===v}
              className={`btn px-3 py-1.5 t-xs font-semibold
                ${status===v
                  ? 'bg-[var(--accent-ghost)] border border-[var(--accent)]/40 text-[var(--accent)]'
                  : 'btn-ghost'}`}>
              {l}
            </button>
          ))}
        </fieldset>
      </div>

      {/* ══════════════════════════════════════════
          VUE MOBILE  — cartes verticales (< sm)
          Aucun scroll horizontal possible
      ══════════════════════════════════════════ */}
      <div className="sm:hidden space-y-3 a-fadeup" aria-label="Liste des fichiers" style={{ animationDelay:'.1s' }}>
        {busy ? (
          /* Skeleton cartes mobile */
          Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="card card-p animate-pulse space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-[var(--r-sm)] bg-[var(--bg-3)] shrink-0"/>
                <div className="flex-1 space-y-1.5">
                  <div className="h-3 bg-[var(--bg-3)] rounded w-3/4"/>
                  <div className="h-2.5 bg-[var(--bg-3)] rounded w-1/3"/>
                </div>
              </div>
              <div className="h-2.5 bg-[var(--bg-3)] rounded w-1/2"/>
            </div>
          ))
        ) : displayed.length === 0 ? (
          <div className="card card-p">
            <EmptyState/>
          </div>
        ) : (
          displayed.map(f => (
            <article
              key={f._id}
              className="card card-p"
              aria-label={`Fichier : ${f.originalName}`}
            >
              {/* Ligne 1 : icône + nom + badge */}
              <div className="flex items-start gap-3 mb-3">
                <div
                  className="w-9 h-9 rounded-[var(--r-sm)] bg-[var(--bg-3)]
                    flex items-center justify-center shrink-0"
                  style={{ minHeight:'unset', minWidth:'unset' }}
                >
                  <FileText size={15} className="text-[var(--txt-3)]" aria-hidden="true"/>
                </div>
                <div className="flex-1 min-w-0">
                  <p
                    className="t-sm font-medium truncate"
                    title={f.originalName}
                  >
                    {truncateName(f.originalName)}
                  </p>
                  <p className="t-xs text-[var(--txt-3)] t-mono">{f.mimeType}</p>
                </div>
                <Badge status={f.status}/>
              </div>

              {/* Ligne 2 : taille + date */}
              <div className="flex items-center gap-4 mb-4">
                <div>
                  <p className="t-xs text-[var(--txt-3)] uppercase tracking-widest mb-0.5">Taille</p>
                  <p className="t-xs t-mono text-[var(--txt-2)]">{formatSize(f.size)}</p>
                </div>
                <div>
                  <p className="t-xs text-[var(--txt-3)] uppercase tracking-widest mb-0.5">Date</p>
                  <p className="t-xs t-mono text-[var(--txt-2)] whitespace-nowrap">{formatDateShort(f.uploadedAt)}</p>
                  <p className="t-xs text-[var(--txt-3)]">{formatRelative(f.uploadedAt)}</p>
                </div>
              </div>

              {/* Ligne 3 : actions pleine largeur */}
              <div className="flex gap-2">
                <Link
                  to={`/files/${f._id}`}
                  aria-label={`Détails de ${f.originalName}`}
                  className="btn btn-ghost flex-1 justify-center t-xs gap-1.5"
                  style={{ minHeight:'unset' }}
                >
                  <ExternalLink size={13}/> Détails
                </Link>
                <Link
                  to="/verify" state={{ fileId:f._id, fileName:f.originalName }}
                  aria-label={`Vérifier ${f.originalName}`}
                  className="btn btn-ghost flex-1 justify-center t-xs gap-1.5"
                  style={{ minHeight:'unset' }}
                >
                  <Search size={13}/> Vérifier
                </Link>
              </div>
            </article>
          ))
        )}
      </div>

      {/* ══════════════════════════════════════════
          VUE DESKTOP — table classique (≥ sm)
      ══════════════════════════════════════════ */}
      <div className="hidden sm:block card overflow-hidden a-fadeup" style={{ animationDelay:'.1s' }}>
        <div className="tbl-wrap">
          <table className="tbl" role="table" aria-label="Liste des fichiers">
            <thead>
              <tr role="row">
                <th scope="col"><SortBtn field="originalName" label="Nom"/></th>
                <th scope="col"><SortBtn field="size"         label="Taille"/></th>
                <th scope="col"><SortBtn field="uploadedAt"   label="Date"/></th>
                <th scope="col"><SortBtn field="status"       label="Statut"/></th>
                <th scope="col" className="t-xs font-bold uppercase tracking-widest text-[var(--txt-3)]">Actions</th>
              </tr>
            </thead>
            <tbody>
              {busy ? (
                Array.from({ length:5 }).map((_,i) => <SkeletonRow key={i}/>)
              ) : displayed.length === 0 ? (
                <tr>
                  <td colSpan={5}><EmptyState/></td>
                </tr>
              ) : (
                displayed.map(f => (
                  <tr key={f._id} role="row">
                    {/* Nom */}
                    <td role="cell">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-[var(--r-sm)] bg-[var(--bg-3)]
                            flex items-center justify-center shrink-0"
                          style={{ minHeight:'unset', minWidth:'unset' }}
                        >
                          <FileText size={14} className="text-[var(--txt-3)]" aria-hidden="true"/>
                        </div>
                        <div className="min-w-0">
                          <p className="t-sm font-medium truncate max-w-[10rem] sm:max-w-[16rem]"
                            title={f.originalName}>{truncateName(f.originalName)}</p>
                          <p className="t-xs text-[var(--txt-3)] t-mono">{f.mimeType}</p>
                        </div>
                      </div>
                    </td>
                    {/* Taille */}
                    <td role="cell" className="t-sm text-[var(--txt-2)] t-mono">
                      {formatSize(f.size)}
                    </td>
                    {/* Date */}
                    <td role="cell">
                      <p className="t-xs t-mono text-[var(--txt-2)] whitespace-nowrap">{formatDateShort(f.uploadedAt)}</p>
                      <p className="t-xs text-[var(--txt-3)]">{formatRelative(f.uploadedAt)}</p>
                    </td>
                    {/* Statut */}
                    <td role="cell"><Badge status={f.status}/></td>
                    {/* Actions */}
                    <td role="cell">
                      <div className="flex items-center gap-1">
                        <Link to={`/files/${f._id}`}
                          aria-label={`Détails de ${f.originalName}`}
                          className="btn btn-ghost px-2.5 py-1.5 t-xs gap-1"
                          style={{ minHeight:'unset' }}>
                          <ExternalLink size={12}/> Détails
                        </Link>
                        <Link to="/verify" state={{ fileId:f._id, fileName:f.originalName }}
                          aria-label={`Vérifier ${f.originalName}`}
                          className="btn btn-ghost px-2.5 py-1.5 t-xs gap-1"
                          style={{ minHeight:'unset' }}>
                          <Search size={12}/> Vérifier
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Pagination ── */}
      {meta.totalPages > 1 && (
        <div className="mt-5 a-fadeup">
          <Pagination page={page} totalPages={meta.totalPages} onChange={setPage}/>
        </div>
      )}

    </main>
  )
}