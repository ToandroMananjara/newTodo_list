import type { Todo } from '../types/todo'

const pad = (n: number) => String(n).padStart(2, '0')

const toISODate = (d: Date): string =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`

export const todayISO = (): string => toISODate(new Date())

export const tomorrowISO = (): string => {
  const d = new Date()
  d.setDate(d.getDate() + 1)
  return toISODate(d)
}

export const isOverdue = (todo: Todo): boolean => {
  if (!todo.dueDate || todo.done) return false
  return todo.dueDate < todayISO()
}

export const formatRelative = (iso: string | null): string => {
  if (!iso) return ''
  const today = todayISO()
  if (iso === today) return "Aujourd'hui"
  if (iso === tomorrowISO()) return 'Demain'

  const target = new Date(`${iso}T00:00:00`)
  const now = new Date(`${today}T00:00:00`)
  const diffDays = Math.round(
    (target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24),
  )

  if (diffDays < 0) {
    const abs = Math.abs(diffDays)
    return abs === 1 ? 'Hier' : `Il y a ${abs} j`
  }
  if (diffDays <= 7) return `Dans ${diffDays} j`

  return target.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: 'short',
  })
}
