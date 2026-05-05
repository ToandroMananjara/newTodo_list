import { useMemo } from 'react'
import type { FilterKind, Priority, SortKind, Todo } from '../types/todo'
import { isOverdue } from '../utils/date'

const PRIORITY_RANK: Record<Priority, number> = {
  haute: 0,
  moyenne: 1,
  basse: 2,
  aucune: 3,
}

const matchesFilter = (todo: Todo, filter: FilterKind): boolean => {
  if (filter === 'tous') return true
  if (filter === 'a-faire') return !todo.done
  return todo.done
}

const matchesSearch = (todo: Todo, search: string): boolean => {
  if (!search) return true
  const q = search.toLowerCase()
  return (
    todo.title.toLowerCase().includes(q) ||
    todo.note.toLowerCase().includes(q)
  )
}

const compare = (a: Todo, b: Todo, sort: SortKind): number => {
  switch (sort) {
    case 'recent':
      return b.createdAt - a.createdAt
    case 'echeance': {
      if (!a.dueDate && !b.dueDate) return b.createdAt - a.createdAt
      if (!a.dueDate) return 1
      if (!b.dueDate) return -1
      return a.dueDate.localeCompare(b.dueDate)
    }
    case 'priorite':
      return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority]
    case 'alpha':
      return a.title.localeCompare(b.title, 'fr', { sensitivity: 'base' })
  }
}

export interface ViewParams {
  todos: Todo[]
  filter: FilterKind
  sort: SortKind
  search: string
}

export const useTodoView = ({ todos, filter, sort, search }: ViewParams) => {
  return useMemo(() => {
    const visible = todos
      .filter((t) => matchesFilter(t, filter) && matchesSearch(t, search))
      .slice()
      .sort((a, b) => compare(a, b, sort))

    const counts = {
      all: todos.length,
      todo: todos.filter((t) => !t.done).length,
      done: todos.filter((t) => t.done).length,
      overdue: todos.filter(isOverdue).length,
    }

    return { visible, counts }
  }, [todos, filter, sort, search])
}
