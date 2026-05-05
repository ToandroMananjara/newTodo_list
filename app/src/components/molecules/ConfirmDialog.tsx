import { AlertTriangle } from 'lucide-react'
import { Modal } from '../atoms/Modal'
import { Button } from '../atoms/Button'

interface ConfirmDialogProps {
  open: boolean
  title: string
  description?: string
  confirmLabel?: string
  cancelLabel?: string
  tone?: 'danger' | 'primary'
  onConfirm: () => void
  onCancel: () => void
}

export const ConfirmDialog = ({
  open,
  title,
  description,
  confirmLabel = 'Confirmer',
  cancelLabel = 'Annuler',
  tone = 'danger',
  onConfirm,
  onCancel,
}: ConfirmDialogProps) => (
  <Modal open={open} onClose={onCancel} labelledBy="confirm-dialog-title">
    <div className="flex gap-4">
      <div
        className={
          tone === 'danger'
            ? 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600'
            : 'flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600'
        }
      >
        <AlertTriangle className="h-5 w-5" />
      </div>
      <div className="flex-1">
        <h2
          id="confirm-dialog-title"
          className="text-base font-semibold text-slate-800"
        >
          {title}
        </h2>
        {description && (
          <p className="mt-1 text-sm text-slate-500">{description}</p>
        )}
      </div>
    </div>
    <div className="mt-6 flex justify-end gap-2">
      <Button variant="ghost" onClick={onCancel}>
        {cancelLabel}
      </Button>
      <Button variant={tone === 'danger' ? 'danger' : 'primary'} onClick={onConfirm}>
        {confirmLabel}
      </Button>
    </div>
  </Modal>
)
