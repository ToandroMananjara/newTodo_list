import { forwardRef, type InputHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

type InputProps = InputHTMLAttributes<HTMLInputElement>

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      className={cn(
        'h-10 w-full rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-900',
        'placeholder:text-slate-400',
        'transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100',
        className,
      )}
      {...props}
    />
  ),
)
Input.displayName = 'Input'
