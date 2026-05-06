/** Precise date: DD/MM/YYYY HH:mm:ss.mmm */
export const formatDate = (iso) => {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d)) return '—'
  const pad = (n, l = 2) => String(n).padStart(l, '0')
  return (
    `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ` +
    `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}.${pad(d.getMilliseconds(), 3)}`
  )
}

/** Short date for tables */
export const formatDateShort = (iso) => {
  if (!iso) return '—'
  const d = new Date(iso)
  if (isNaN(d)) return '—'
  const pad = (n) => String(n).padStart(2, '0')
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** Relative time */
export const formatRelative = (iso) => {
  if (!iso) return '—'
  const diff = Date.now() - new Date(iso).getTime()
  const s = Math.floor(diff / 1000)
  if (s < 60)   return `Il y a ${s}s`
  const m = Math.floor(s / 60)
  if (m < 60)   return `Il y a ${m}min`
  const h = Math.floor(m / 60)
  if (h < 24)   return `Il y a ${h}h`
  const days = Math.floor(h / 24)
  return `Il y a ${days}j`
}

/** Human-readable file size */
export const formatSize = (bytes) => {
  if (!bytes && bytes !== 0) return '—'
  if (bytes === 0) return '0 B'
  const k = 1024
  const units = ['B', 'KB', 'MB', 'GB']
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), units.length - 1)
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(i === 0 ? 0 : 1))} ${units[i]}`
}

/** Truncate filename */
export const truncateName = (name = '', max = 30) =>
  name.length > max ? `${name.slice(0, max - 1)}…` : name

/** Truncate hash for display */
export const truncateHash = (hash = '', head = 18, tail = 6) =>
  hash ? `${hash.slice(0, head)}…${hash.slice(-tail)}` : '—'
