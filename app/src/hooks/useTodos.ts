import { useEffect, useReducer, useRef, useCallback } from 'react'
import type { NewTodoInput, Todo, TodoUpdate } from '../types/todo'
import { todoRepository } from '../services'

type State = {
  todos: Todo[]
  isLoading: boolean
}

type Action =
  | { type: 'init'; todos: Todo[] }
  | { type: 'add'; todo: Todo }
  | { type: 'update'; id: string; patch: TodoUpdate }
  | { type: 'remove'; id: string }
  | { type: 'toggle'; id: string }

const reducer = (state: State, action: Action): State => {
  switch (action.type) {
    case 'init':
      return { todos: action.todos, isLoading: false }
    case 'add':
      return { ...state, todos: [action.todo, ...state.todos] }
    case 'update':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.id
            ? { ...t, ...action.patch, updatedAt: Date.now() }
            : t,
        ),
      }
    case 'remove':
      return { ...state, todos: state.todos.filter((t) => t.id !== action.id) }
    case 'toggle':
      return {
        ...state,
        todos: state.todos.map((t) =>
          t.id === action.id
            ? { ...t, done: !t.done, updatedAt: Date.now() }
            : t,
        ),
      }
  }
}

const initialState: State = { todos: [], isLoading: true }

export const useTodos = () => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const hydrated = useRef(false)

  useEffect(() => {
    let cancelled = false
    todoRepository.getAll().then((todos) => {
      if (!cancelled) {
        dispatch({ type: 'init', todos })
        hydrated.current = true
      }
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (!hydrated.current) return
    todoRepository.saveAll(state.todos)
  }, [state.todos])

  const addTodo = useCallback((input: NewTodoInput) => {
    const now = Date.now()
    const todo: Todo = {
      id: crypto.randomUUID(),
      title: input.title.trim(),
      done: false,
      note: input.note ?? '',
      dueDate: input.dueDate ?? null,
      priority: input.priority ?? 'aucune',
      createdAt: now,
      updatedAt: now,
    }
    dispatch({ type: 'add', todo })
  }, [])

  const updateTodo = useCallback((id: string, patch: TodoUpdate) => {
    dispatch({ type: 'update', id, patch })
  }, [])

  const removeTodo = useCallback((id: string) => {
    dispatch({ type: 'remove', id })
  }, [])

  const toggleTodo = useCallback((id: string) => {
    dispatch({ type: 'toggle', id })
  }, [])

  return {
    todos: state.todos,
    isLoading: state.isLoading,
    addTodo,
    updateTodo,
    removeTodo,
    toggleTodo,
  }
}
