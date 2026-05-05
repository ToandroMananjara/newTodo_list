import type { Todo } from '../types/todo'

export interface TodoRepository {
  getAll(): Promise<Todo[]>
  saveAll(todos: Todo[]): Promise<void>
}
