import type { ButtonHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string
}

export const IconButton = ({
  label,
  className,
  type = 'button',
  children,
  ...props
}: IconButtonProps) => (
  <button
    type={type}
    aria-label={label}
    title={label}
    className={cn(
      'inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500',
      'transition-colors hover:bg-slate-100 hover:text-slate-700',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400',
      className,
    )}
    {...props}
  >
    {children}
  </button>
)
