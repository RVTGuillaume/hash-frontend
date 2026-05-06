import { createContext, useContext, useState, useCallback, useId } from 'react'
import { CheckCircle, XCircle, AlertTriangle, Info, X } from 'lucide-react'

const Ctx = createContext(null)

const CONFIG = {
  success: { icon: CheckCircle, cls: 'border-[var(--ok-border)] bg-[var(--ok-ghost)] text-[var(--ok)]' },
  error:   { icon: XCircle,     cls: 'border-[var(--err-border)] bg-[var(--err-ghost)] text-[var(--err)]' },
  warning: { icon: AlertTriangle,cls: 'border-[var(--warn-ghost)] bg-[var(--warn-ghost)] text-[var(--warn)]' },
  info:    { icon: Info,         cls: 'border-[var(--border-2)] bg-[var(--bg-3)] text-[var(--txt-2)]' },
}

let id = 0

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const toast = useCallback((message, type = 'info', duration = 5000) => {
    const tid = ++id
    setToasts(p => [...p, { id: tid, message, type }])
    setTimeout(() => setToasts(p => p.filter(t => t.id !== tid)), duration)
    return tid
  }, [])

  const dismiss = useCallback((tid) =>
    setToasts(p => p.filter(t => t.id !== tid)), [])

  return (
    <Ctx.Provider value={{ toast }}>
      {children}
      <div
        role="region"
        aria-label="Notifications"
        aria-live="polite"
        aria-atomic="false"
        className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 w-[min(22rem,calc(100vw-2rem))]"
        style={{ pointerEvents: 'none' }}
      >
        {toasts.map(t => {
          const { icon: Icon, cls } = CONFIG[t.type] ?? CONFIG.info
          return (
            <div
              key={t.id}
              role="alert"
              aria-live="assertive"
              className={`a-slide flex items-start gap-3 px-4 py-3 rounded-[var(--r)] border
                backdrop-blur-md shadow-lg text-sm font-medium ${cls}`}
              style={{ pointerEvents: 'auto' }}
            >
              <Icon size={16} className="shrink-0 mt-0.5" aria-hidden="true" />
              <span className="flex-1 t-sm leading-snug">{t.message}</span>
              <button
                onClick={() => dismiss(t.id)}
                aria-label="Fermer cette notification"
                className="shrink-0 opacity-60 hover:opacity-100 transition-opacity rounded p-0.5"
                style={{ minHeight: 'unset', minWidth: 'unset' }}
              >
                <X size={14} />
              </button>
            </div>
          )
        })}
      </div>
    </Ctx.Provider>
  )
}

export const useToast = () => useContext(Ctx).toast
