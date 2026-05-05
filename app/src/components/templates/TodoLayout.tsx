import type { ReactNode } from 'react'
import { ListChecks } from 'lucide-react'

interface TodoLayoutProps {
  children: ReactNode
}

export const TodoLayout = ({ children }: TodoLayoutProps) => (
  <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
    <div className="mx-auto w-full max-w-3xl px-4 py-8 sm:py-12">
      <header className="mb-6 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-sm">
          <ListChecks className="h-5 w-5" />
        </div>
        <div>
          <h1 className="text-xl font-semibold text-slate-800">Todo List</h1>
          <p className="text-xs text-slate-500">
            Organise tes tâches simplement
          </p>
        </div>
      </header>
      <main className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
        {children}
      </main>
    </div>
  </div>
)
