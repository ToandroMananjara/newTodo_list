import type { Todo, TodoUpdate } from '../../types/todo'
import { TodoItem } from './TodoItem'
import { EmptyState } from '../molecules/EmptyState'

interface TodoListProps {
  todos: Todo[]
  totalCount: number
  onToggle: (id: string) => void
  onUpdate: (id: string, patch: TodoUpdate) => void
  onRemove: (id: string) => void
}

export const TodoList = ({
  todos,
  totalCount,
  onToggle,
  onUpdate,
  onRemove,
}: TodoListProps) => {
  if (todos.length === 0) {
    return <EmptyState variant={totalCount === 0 ? 'empty' : 'filtered'} />
  }

  return (
    <ul className="flex flex-col gap-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onUpdate={onUpdate}
          onRemove={onRemove}
        />
      ))}
    </ul>
  )
}
