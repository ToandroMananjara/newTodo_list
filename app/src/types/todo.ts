export type Priority = 'aucune' | 'basse' | 'moyenne' | 'haute'

export type FilterKind = 'tous' | 'a-faire' | 'finies'

export type SortKind = 'recent' | 'echeance' | 'priorite' | 'alpha'

export interface Todo {
  id: string
  title: string
  done: boolean
  note: string
  dueDate: string | null
  priority: Priority
  createdAt: number
  updatedAt: number
}

export type NewTodoInput = Pick<Todo, 'title'> &
  Partial<Pick<Todo, 'note' | 'dueDate' | 'priority'>>

export type TodoUpdate = Partial<
  Pick<Todo, 'title' | 'done' | 'note' | 'dueDate' | 'priority'>
>
