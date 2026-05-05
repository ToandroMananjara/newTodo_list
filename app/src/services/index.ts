import { LocalStorageTodoRepository } from './localStorageRepository'
import type { TodoRepository } from './todoRepository'

export const todoRepository: TodoRepository = new LocalStorageTodoRepository()
export type { TodoRepository } from './todoRepository'
