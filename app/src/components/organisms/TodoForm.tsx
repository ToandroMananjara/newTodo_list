import { useState, type FormEvent } from 'react'
import { Plus } from 'lucide-react'
import { Input } from '../atoms/Input'
import { Button } from '../atoms/Button'

interface TodoFormProps {
  onAdd: (title: string) => void
}

export const TodoForm = ({ onAdd }: TodoFormProps) => {
  const [value, setValue] = useState('')

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    onAdd(trimmed)
    setValue('')
  }

  return (
    <form onSubmit={submit} className="flex items-center gap-2">
      <Input
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nouvelle tâche..."
        aria-label="Nouvelle tâche"
        autoFocus
      />
      <Button type="submit" disabled={!value.trim()}>
        <Plus className="h-4 w-4" />
        <span className="hidden sm:inline">Ajouter</span>
      </Button>
    </form>
  )
}
