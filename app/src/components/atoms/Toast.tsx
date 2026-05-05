import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react'
import { cn } from '../../utils/cn'

export type ToastTone = 'success' | 'error' | 'info'

interface ToastProps {
  tone: ToastTone
  message: string
  onClose: () => void
}

const TONES: Record<
  ToastTone,
  { icon: typeof CheckCircle2; iconColor: string }
> = {
  success: { icon: CheckCircle2, iconColor: 'text-emerald-500' },
  error: { icon: AlertCircle, iconColor: 'text-red-500' },
  info: { icon: Info, iconColor: 'text-indigo-500' },
}

export const Toast = ({ tone, message, onClose }: ToastProps) => {
  const { icon: Icon, iconColor } = TONES[tone]
  return (
    <div
      role="status"
      className={cn(
        'pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-xl border border-slate-200 bg-white px-3 py-2.5 shadow-lg',
        'animate-[toast-in_180ms_ease-out]',
      )}
    >
      <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', iconColor)} />
      <p className="flex-1 text-sm text-slate-700">{message}</p>
      <button
        type="button"
        onClick={onClose}
        aria-label="Fermer la notification"
        className="-mr-1 -mt-1 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-slate-400 hover:bg-slate-100 hover:text-slate-600"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
