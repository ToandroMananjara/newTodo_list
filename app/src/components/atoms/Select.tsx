import type { SelectHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

type SelectProps = SelectHTMLAttributes<HTMLSelectElement>

export const Select = ({ className, children, ...props }: SelectProps) => (
  <select
    className={cn(
      'h-10 w-full appearance-none rounded-xl border border-slate-200 bg-white px-3 pr-9 text-sm text-slate-900',
      'bg-[length:1rem] bg-[right_0.75rem_center] bg-no-repeat',
      'transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100',
      className,
    )}
    style={{
      backgroundImage:
        "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' fill='none' stroke='%2364748b' stroke-width='2' viewBox='0 0 24 24'><polyline points='6 9 12 15 18 9'/></svg>\")",
    }}
    {...props}
  >
    {children}
  </select>
)
