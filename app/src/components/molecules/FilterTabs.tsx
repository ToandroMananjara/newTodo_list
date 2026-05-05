import type { FilterKind } from '../../types/todo'
import { cn } from '../../utils/cn'

interface FilterTabsProps {
  value: FilterKind
  onChange: (value: FilterKind) => void
  counts: { all: number; todo: number; done: number }
}

const TABS: { value: FilterKind; label: string; key: keyof FilterTabsProps['counts'] }[] =
  [
    { value: 'tous', label: 'Tous', key: 'all' },
    { value: 'a-faire', label: 'À faire', key: 'todo' },
    { value: 'finies', label: 'Finies', key: 'done' },
  ]

export const FilterTabs = ({ value, onChange, counts }: FilterTabsProps) => (
  <div
    role="tablist"
    className="inline-flex rounded-xl border border-slate-200 bg-white p-1"
  >
    {TABS.map((tab) => {
      const active = value === tab.value
      return (
        <button
          key={tab.value}
          type="button"
          role="tab"
          aria-selected={active}
          onClick={() => onChange(tab.value)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors',
            active
              ? 'bg-indigo-500 text-white shadow-sm'
              : 'text-slate-600 hover:bg-slate-100',
          )}
        >
          <span>{tab.label}</span>
          <span
            className={cn(
              'inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-xs font-semibold',
              active ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-500',
            )}
          >
            {counts[tab.key]}
          </span>
        </button>
      )
    })}
  </div>
)
