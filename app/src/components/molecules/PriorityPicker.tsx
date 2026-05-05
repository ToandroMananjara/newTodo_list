import type { Priority } from '../../types/todo'
import { Select } from '../atoms/Select'

interface PriorityPickerProps {
  value: Priority
  onChange: (value: Priority) => void
  id?: string
}

const OPTIONS: { value: Priority; label: string }[] = [
  { value: 'aucune', label: 'Aucune' },
  { value: 'basse', label: 'Basse' },
  { value: 'moyenne', label: 'Moyenne' },
  { value: 'haute', label: 'Haute' },
]

export const PriorityPicker = ({ value, onChange, id }: PriorityPickerProps) => (
  <Select
    id={id}
    value={value}
    onChange={(e) => onChange(e.target.value as Priority)}
  >
    {OPTIONS.map((opt) => (
      <option key={opt.value} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </Select>
)

export const PRIORITY_COLOR: Record<Priority, string> = {
  aucune: 'transparent',
  basse: '#f59e0b',
  moyenne: '#3b82f6',
  haute: '#ef4444',
}
