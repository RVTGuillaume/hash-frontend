import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  ArrowLeft, ExternalLink, Search, FileText,
  Calendar, HardDrive, Hash, Clock
} from 'lucide-react'
import { Badge } from '../components/Badge'
import { HashDisplay } from '../components/HashDisplay'
import { PageLoader } from '../components/Spinner'
import { useToast } from '../context/ToastContext'
import { getFile } from '../services/fileService'
import { formatSize, formatDate } from '../utils/formatters'

export default function FileDetail() {
  const { id }   = useParams()
  const navigate = useNavigate()
  const toast    = useToast()
  const [file,   setFile]   = useState(null)
  const [busy,   setBusy]   = useState(true)

  useEffect(() => {
    getFile(id)
      .then(setFile)
      .catch(e => { toast(e.message, 'error'); navigate('/dashboard') })
      .finally(() => setBusy(false))
  }, [id])

  if (busy) return <PageLoader/>

  const META = [
    { icon: HardDrive, label: 'Taille',      value: formatSize(file.size) },
    { icon: FileText,  label: 'Type MIME',   value: file.mimeType },
    { icon: Calendar,  label: 'Uploadé le',  value: formatDate(file.uploadedAt) },
    { icon: Clock,     label: 'Vérifié le',  value: formatDate(file.lastVerifiedAt) },
    { icon: Hash,      label: 'ID MongoDB',  value: file._id },
    { icon: Hash,      label: 'Cloudinary',  value: file.filename },
  ]

  return (
    <main className="cx-narrow py-8 pb-24 md:pb-8 a-fadeup"
      aria-label={`Détails du fichier ${file.originalName}`}>

      {/* Back */}
      <button onClick={() => navigate(-1)} aria-label="Retour à la page précédente"
        className="flex items-center gap-2 t-sm text-[var(--txt-2)] hover:text-[var(--txt)]
          transition-colors mb-6 group"
        style={{minHeight:'unset',minWidth:'unset',background:'none',border:'none',cursor:'pointer'}}>
        <ArrowLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" aria-hidden="true"/>
        Retour
      </button>

      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-6 flex-wrap">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-12 h-12 rounded-[var(--r)] bg-[var(--bg-3)] border border-[var(--border)]
            flex items-center justify-center shrink-0"
            style={{minHeight:'unset',minWidth:'unset'}}>
            <FileText size={22} className="text-[var(--txt-3)]" aria-hidden="true"/>
          </div>
          <div className="min-w-0">
            <h1 className="t-h2 break-all">{file.originalName}</h1>
            <p className="t-xs t-mono text-[var(--txt-3)] mt-0.5">{file.mimeType}</p>
          </div>
        </div>
        <Badge status={file.status}/>
      </div>

      {/* Metadata grid */}
      <section aria-label="Métadonnées" className="card card-p mb-4">
        <h2 className="t-h3 mb-4">Informations</h2>
        <dl className="grid gap-3"
          style={{gridTemplateColumns:'repeat(auto-fill, minmax(min(14rem,100%),1fr))'}}>
          {META.map(({ icon: Icon, label, value }) => (
            <div key={label} className="bg-[var(--bg-3)] rounded-[var(--r-sm)] p-3">
              <dt className="flex items-center gap-1.5 t-xs t-mono uppercase tracking-widest
                text-[var(--txt-3)] mb-1">
                <Icon size={11} aria-hidden="true"/> {label}
              </dt>
              <dd className="t-sm font-medium t-mono break-all text-[var(--txt)]">
                {value || '—'}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Hashes */}
      <section aria-label="Empreintes cryptographiques" className="card card-p mb-4">
        <h2 className="t-h3 flex items-center gap-2 mb-4">
          <Hash size={16} className="text-[var(--accent)]" aria-hidden="true"/>
          Empreintes cryptographiques
        </h2>
        <div className="space-y-3">
          <HashDisplay label="SHA-512"  value={file.sha512}/>
          <HashDisplay label="SHA3-512" value={file.sha3}/>
        </div>
      </section>

      {/* Cloudinary */}
      <section aria-label="Lien Cloudinary" className="card card-p mb-6">
        <h2 className="t-h3 mb-3">Stockage Cloudinary</h2>
        <a href={file.cloudinaryUrl} target="_blank" rel="noopener noreferrer"
          aria-label="Ouvrir le fichier sur Cloudinary (nouvel onglet)"
          className="flex items-start gap-2 t-sm text-[var(--accent)] hover:opacity-80
            transition-opacity break-all">
          <ExternalLink size={14} className="shrink-0 mt-0.5" aria-hidden="true"/>
          {file.cloudinaryUrl}
        </a>
      </section>

      {/* CTA */}
      <Link to="/verify" state={{ fileId: file._id, fileName: file.originalName }}
        className="btn btn-primary btn-full">
        <Search size={16} aria-hidden="true"/>
        Vérifier l'intégrité de ce fichier
      </Link>
    </main>
  )
}
