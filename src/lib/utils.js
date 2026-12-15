import { clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// Standard shadcn/ui helper: joins class names and resolves Tailwind conflicts.
export function cn(...inputs) {
  return twMerge(clsx(inputs))
}
