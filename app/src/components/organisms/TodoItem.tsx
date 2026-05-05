import { useState } from 'react'
import { ChevronDown, Trash2, AlertCircle } from 'lucide-react'
import type { Todo, TodoUpdate } from '../../types/todo'
import { Checkbox } from '../atoms/Checkbox'
import { Button } from '../atoms/Button'
import { IconButton } from '../atoms/IconButton'
import { Textarea } from '../atoms/Textarea'
import { Input } from '../atoms/Input'
import {
  PriorityPicker,
  PRIORITY_COLOR,
} from '../molecules/PriorityPicker'
import { DueDatePicker } from '../molecules/DueDatePicker'
import { ConfirmDialog } from '../molecules/ConfirmDialog'
import { formatRelative, isOverdue } from '../../utils/date'
import { cn } from '../../utils/cn'

interface TodoItemProps {
  todo: Todo
  onToggle: (id: string) => void
  onUpdate: (id: string, patch: TodoUpdate) => void
  onRemove: (id: string) => void
}

export const TodoItem = ({
  todo,
  onToggle,
  onUpdate,
  onRemove,
}: TodoItemProps) => {
  const [expanded, setExpanded] = useState(false)
  const [editing, setEditing] = useState(false)
  const [titleDraft, setTitleDraft] = useState(todo.title)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const overdue = isOverdue(todo)

  const commitTitle = () => {
    const trimmed = titleDraft.trim()
    if (trimmed && trimmed !== todo.title) {
      onUpdate(todo.id, { title: trimmed })
    } else {
      setTitleDraft(todo.title)
    }
    setEditing(false)
  }

  return (
    <li
      className={cn(
        'group relative overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow',
        'hover:shadow-sm',
      )}
    >
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 w-1"
        style={{ backgroundColor: PRIORITY_COLOR[todo.priority] }}
      />

      <div className="flex items-center gap-3 px-4 py-3 pl-5">
        <Checkbox
          checked={todo.done}
          onChange={() => onToggle(todo.id)}
          aria-label={todo.done ? 'Marquer comme à faire' : 'Marquer comme finie'}
        />

        <div className="min-w-0 flex-1">
          {editing ? (
            <Input
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={commitTitle}
              onKeyDown={(e) => {
                if (e.key === 'Enter') commitTitle()
                if (e.key === 'Escape') {
                  setTitleDraft(todo.title)
                  setEditing(false)
                }
              }}
              className="h-8"
            />
          ) : (
            <button
              type="button"
              onClick={() => setEditing(true)}
              className={cn(
                'block w-full truncate text-left text-sm font-medium text-slate-800',
                todo.done && 'text-slate-400 line-through',
              )}
            >
              {todo.title}
            </button>
          )}
        </div>

        {todo.dueDate && (
          <span
            className={cn(
              'flex items-center gap-1 whitespace-nowrap text-xs font-medium',
              overdue ? 'text-red-600' : 'text-slate-500',
            )}
          >
            {overdue && <AlertCircle className="h-3.5 w-3.5" />}
            {formatRelative(todo.dueDate)}
          </span>
        )}

        <IconButton
          label={expanded ? 'Réduire' : 'Détails'}
          onClick={() => setExpanded((v) => !v)}
        >
          <ChevronDown
            className={cn(
              'h-4 w-4 transition-transform',
              expanded && 'rotate-180',
            )}
          />
        </IconButton>
      </div>

      {expanded && (
        <div className="grid gap-4 border-t border-slate-100 bg-slate-50/60 px-5 py-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className="mb-1.5 block text-xs font-medium text-slate-600">
              Note
            </label>
            <Textarea
              value={todo.note}
              onChange={(e) => onUpdate(todo.id, { note: e.target.value })}
              placeholder="Ajouter des détails..."
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600">
              Échéance
            </label>
            <DueDatePicker
              value={todo.dueDate}
              onChange={(v) => onUpdate(todo.id, { dueDate: v })}
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-600">
              Priorité
            </label>
            <PriorityPicker
              value={todo.priority}
              onChange={(v) => onUpdate(todo.id, { priority: v })}
            />
          </div>
          <div className="sm:col-span-2 flex justify-end">
            <Button variant="danger" onClick={() => setConfirmOpen(true)}>
              <Trash2 className="h-4 w-4" />
              Supprimer
            </Button>
          </div>
        </div>
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Supprimer cette tâche ?"
        description={`« ${todo.title} » sera supprimée définitivement.`}
        confirmLabel="Supprimer"
        cancelLabel="Annuler"
        tone="danger"
        onCancel={() => setConfirmOpen(false)}
        onConfirm={() => {
          setConfirmOpen(false)
          onRemove(todo.id)
        }}
      />
    </li>
  )
}
