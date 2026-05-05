import type { Todo, Priority } from '../types/todo'
import type { TodoRepository } from './todoRepository'

const STORAGE_KEY = 'todos:v2'
const LEGACY_KEY = 'todos'

interface LegacyTodo {
  id: number | string
  title: string
  state: boolean
  isMore?: boolean
  note?: string
  dateEcheance?: string
  priorite?: Priority
}

const isLegacyTodo = (value: unknown): value is LegacyTodo =>
  typeof value === 'object' &&
  value !== null &&
  'title' in value &&
  'state' in value

const migrateLegacy = (raw: string): Todo[] | null => {
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed)) return null
    const now = Date.now()
    return parsed.filter(isLegacyTodo).map((item, idx) => ({
      id: String(item.id ?? crypto.randomUUID()),
      title: item.title,
      done: Boolean(item.state),
      note: item.note ?? '',
      dueDate: item.dateEcheance ? item.dateEcheance : null,
      priority: (item.priorite ?? 'aucune') as Priority,
      createdAt: now - idx,
      updatedAt: now - idx,
    }))
  } catch {
    return null
  }
}

const isTodo = (value: unknown): value is Todo =>
  typeof value === 'object' &&
  value !== null &&
  'id' in value &&
  'title' in value &&
  'done' in value

const readCurrent = (): Todo[] | null => {
  const raw = localStorage.getItem(STORAGE_KEY)
  if (!raw) return null
  try {
    const parsed = JSON.parse(raw) as unknown
    if (!Array.isArray(parsed) || !parsed.every(isTodo)) return null
    return parsed
  } catch {
    return null
  }
}

export class LocalStorageTodoRepository implements TodoRepository {
  async getAll(): Promise<Todo[]> {
    const current = readCurrent()
    if (current) return current

    const legacyRaw = localStorage.getItem(LEGACY_KEY)
    if (legacyRaw) {
      const migrated = migrateLegacy(legacyRaw)
      if (migrated) {
        await this.saveAll(migrated)
        return migrated
      }
    }
    return []
  }

  async saveAll(todos: Todo[]): Promise<void> {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos))
  }
}
