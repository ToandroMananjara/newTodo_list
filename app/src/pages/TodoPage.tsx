import { useCallback, useState } from 'react'
import type { FilterKind, SortKind, TodoUpdate } from '../types/todo'
import { useTodos } from '../hooks/useTodos'
import { useTodoView } from '../hooks/useTodoView'
import { useToast } from '../hooks/useToast'
import { TodoLayout } from '../components/templates/TodoLayout'
import { TodoForm } from '../components/organisms/TodoForm'
import { TodoToolbar } from '../components/organisms/TodoToolbar'
import { TodoList } from '../components/organisms/TodoList'

export const TodoPage = () => {
  const { todos, isLoading, addTodo, updateTodo, removeTodo, toggleTodo } =
    useTodos()
  const toast = useToast()
  const [filter, setFilter] = useState<FilterKind>('tous')
  const [sort, setSort] = useState<SortKind>('recent')
  const [search, setSearch] = useState('')

  const { visible, counts } = useTodoView({ todos, filter, sort, search })

  const handleAdd = useCallback(
    (title: string) => {
      addTodo({ title })
      toast.success('Tâche ajoutée')
    },
    [addTodo, toast],
  )

  const handleRemove = useCallback(
    (id: string) => {
      removeTodo(id)
      toast.success('Tâche supprimée')
    },
    [removeTodo, toast],
  )

  const handleToggle = useCallback(
    (id: string) => {
      const target = todos.find((t) => t.id === id)
      toggleTodo(id)
      if (target && !target.done) toast.success('Tâche terminée')
    },
    [toggleTodo, todos, toast],
  )

  const handleUpdate = useCallback(
    (id: string, patch: TodoUpdate) => {
      updateTodo(id, patch)
    },
    [updateTodo],
  )

  return (
    <TodoLayout>
      <div className="flex flex-col gap-5">
        <TodoForm onAdd={handleAdd} />
        <TodoToolbar
          search={search}
          onSearchChange={setSearch}
          sort={sort}
          onSortChange={setSort}
          filter={filter}
          onFilterChange={setFilter}
          counts={counts}
        />
        {isLoading ? (
          <p className="py-12 text-center text-sm text-slate-400">
            Chargement...
          </p>
        ) : (
          <TodoList
            todos={visible}
            totalCount={todos.length}
            onToggle={handleToggle}
            onUpdate={handleUpdate}
            onRemove={handleRemove}
          />
        )}
      </div>
    </TodoLayout>
  )
}
