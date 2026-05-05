import type { TextareaHTMLAttributes } from 'react'
import { cn } from '../../utils/cn'

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement>

export const Textarea = ({ className, ...props }: TextareaProps) => (
  <textarea
    className={cn(
      'min-h-[88px] w-full resize-y rounded-xl border border-slate-200 bg-white p-3 text-sm text-slate-900',
      'placeholder:text-slate-400',
      'transition-colors focus:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-100',
      className,
    )}
    {...props}
  />
)
