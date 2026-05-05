import { Check } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

type CheckboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'>

export const Checkbox = ({ className, checked, ...props }: CheckboxProps) => (
  <label className={cn('relative inline-flex cursor-pointer', className)}>
    <input
      type="checkbox"
      checked={checked}
      className="peer sr-only"
      {...props}
    />
    <span
      className={cn(
        'flex h-5 w-5 items-center justify-center rounded-md border-2 border-slate-300 bg-white transition-colors',
        'peer-checked:border-indigo-500 peer-checked:bg-indigo-500',
        'peer-focus-visible:ring-2 peer-focus-visible:ring-indigo-300',
      )}
    >
      <Check
        className={cn(
          'h-3.5 w-3.5 text-white opacity-0 transition-opacity',
          checked && 'opacity-100',
        )}
        strokeWidth={3}
      />
    </span>
  </label>
)
