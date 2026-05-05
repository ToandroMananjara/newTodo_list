import { todayISO, tomorrowISO } from '../../utils/date'
import { Button } from '../atoms/Button'
import { Input } from '../atoms/Input'
import { cn } from '../../utils/cn'

interface DueDatePickerProps {
  value: string | null
  onChange: (value: string | null) => void
}

export const DueDatePicker = ({ value, onChange }: DueDatePickerProps) => {
  const today = todayISO()
  const tomorrow = tomorrowISO()

  const PresetButton = ({
    label,
    target,
  }: {
    label: string
    target: string
  }) => {
    const active = value === target
    return (
      <button
        type="button"
        onClick={() => onChange(active ? null : target)}
        className={cn(
          'h-9 rounded-lg border px-3 text-sm font-medium transition-colors',
          active
            ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
            : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50',
        )}
      >
        {label}
      </button>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      <PresetButton label="Aujourd'hui" target={today} />
      <PresetButton label="Demain" target={tomorrow} />
      <Input
        type="date"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value || null)}
        className="h-9 max-w-[160px]"
      />
      {value && (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => onChange(null)}
          className="text-slate-500"
        >
          Effacer
        </Button>
      )}
    </div>
  )
}
