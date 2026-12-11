import { useCrm } from '@/hooks/useAppContexts'
import { CloseIcon } from './Icons'
import './ToastContainer.css'

export function ToastContainer() {
  const { toasts, dismissToast } = useCrm()

  if (toasts.length === 0) return null

  return (
    <div className="cl-toasts" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={`cl-toast ${toast.type === 'info' ? 'cl-toast--info' : ''}`.trim()}
        >
          <span>{toast.message}</span>
          <button
            type="button"
            className="cl-toast__close"
            onClick={() => dismissToast(toast.id)}
            aria-label="Dismiss notification"
          >
            <CloseIcon size={13} />
          </button>
        </div>
      ))}
    </div>
  )
}
