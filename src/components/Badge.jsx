export const Badge = ({ status }) => {
  const s = status?.toLowerCase()
  const isOk = s === 'intact'
  return (
    <span
      role="status"
      aria-label={`Statut: ${isOk ? 'INTACT' : 'MODIFIÉ'}`}
      className={`badge ${isOk ? 'badge-ok' : 'badge-err'}`}
    >
      <span className="badge-dot pulse-a" aria-hidden="true"/>
      {isOk ? 'INTACT' : 'MODIFIÉ'}
    </span>
  )
}
