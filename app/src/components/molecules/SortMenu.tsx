import type { SortKind } from '../../types/todo'
import { Select } from '../atoms/Select'

interface SortMenuProps {
  value: SortKind
  onChange: (value: SortKind) => void
}

const OPTIONS: { value: SortKind; label: string }[] = [
  { value: 'recent', label: 'Récents' },
  { value: 'echeance', label: 'Échéance' },
  { value: 'priorite', label: 'Priorité' },
  { value: 'alpha', label: 'Alphabétique' },
]

export const SortMenu = ({ value, onChange }: SortMenuProps) => (
  <Select
    value={value}
    onChange={(e) => onChange(e.target.value as SortKind)}
    aria-label="Trier par"
    className="max-w-[180px]"
  >
    {OPTIONS.map((opt) => (
      <option key={opt.value} value={opt.value}>
        {opt.label}
      </option>
    ))}
  </Select>
)
