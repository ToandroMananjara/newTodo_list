import { ClipboardList, SearchX } from 'lucide-react'

interface EmptyStateProps {
  variant?: 'empty' | 'filtered'
}

export const EmptyState = ({ variant = 'empty' }: EmptyStateProps) => {
  const Icon = variant === 'empty' ? ClipboardList : SearchX
  const title =
    variant === 'empty' ? 'Aucune tâche pour le moment' : 'Aucun résultat'
  const desc =
    variant === 'empty'
      ? 'Ajoute ta première tâche ci-dessus pour commencer.'
      : 'Essaie de changer le filtre ou la recherche.'

  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-slate-100 text-slate-400">
        <Icon className="h-7 w-7" />
      </div>
      <div>
        <p className="text-sm font-medium text-slate-700">{title}</p>
        <p className="mt-1 text-xs text-slate-500">{desc}</p>
      </div>
    </div>
  )
}
