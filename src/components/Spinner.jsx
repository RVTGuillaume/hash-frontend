export const Spinner = ({ size = 20, className = '' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    className={`spin ${className}`} aria-hidden="true">
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.2"/>
    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round"/>
  </svg>
)

export const PageLoader = () => (
  <div role="status" aria-label="Chargement" className="fixed inset-0 flex flex-col items-center justify-center gap-4" style={{background:'var(--bg)'}}>
    <div className="relative w-14 h-14">
      <div className="absolute inset-0 rounded-full border-2 border-[var(--accent)] pulse-a opacity-20"/>
      <div className="absolute inset-0 rounded-full border-2 border-t-[var(--accent)] border-r-transparent border-b-transparent border-l-transparent spin"/>
    </div>
    <p className="t-mono text-[var(--txt-3)] tracking-widest uppercase">Chargement…</p>
  </div>
)

export const SkeletonRow = () => (
  <tr aria-hidden="true">
    {[40,18,28,12,16].map((w,i) => (
      <td key={i} className="px-4 py-4">
        <div className="skeleton h-4 rounded" style={{width:`${w}%`,minWidth:'2rem'}}/>
      </td>
    ))}
  </tr>
)
