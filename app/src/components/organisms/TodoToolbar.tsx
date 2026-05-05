import type { FilterKind, SortKind } from '../../types/todo'
import { SearchBar } from '../molecules/SearchBar'
import { SortMenu } from '../molecules/SortMenu'
import { FilterTabs } from '../molecules/FilterTabs'
import { Badge } from '../atoms/Badge'

interface TodoToolbarProps {
  search: string
  onSearchChange: (value: string) => void
  sort: SortKind
  onSortChange: (value: SortKind) => void
  filter: FilterKind
  onFilterChange: (value: FilterKind) => void
  counts: { all: number; todo: number; done: number; overdue: number }
}

export const TodoToolbar = ({
  search,
  onSearchChange,
  sort,
  onSortChange,
  filter,
  onFilterChange,
  counts,
}: TodoToolbarProps) => (
  <div className="flex flex-col gap-3">
    <div className="flex flex-col items-stretch gap-2 sm:flex-row">
      <SearchBar value={search} onChange={onSearchChange} />
      <SortMenu value={sort} onChange={onSortChange} />
    </div>
    <div className="flex flex-wrap items-center justify-between gap-2">
      <FilterTabs
        value={filter}
        onChange={onFilterChange}
        counts={counts}
      />
      {counts.overdue > 0 && (
        <Badge tone="danger">
          {counts.overdue} en retard
        </Badge>
      )}
    </div>
  </div>
)
