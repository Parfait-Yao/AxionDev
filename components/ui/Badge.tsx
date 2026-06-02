import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'blue' | 'violet' | 'green' | 'orange' | 'gray'
  className?: string
}

/**
 * Badge / tag de technologie ou catégorie
 */
export function Badge({ children, variant = 'blue', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold',
        'transition-colors duration-200',
        variant === 'blue' && 'bg-blue-500/15 text-blue-400 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-500/20',
        variant === 'violet' && 'bg-violet-500/15 text-violet-500 dark:bg-violet-500/20 dark:text-violet-300 border border-violet-500/20',
        variant === 'green' && 'bg-emerald-500/15 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-500/20',
        variant === 'orange' && 'bg-orange-500/15 text-orange-500 dark:bg-orange-500/20 dark:text-orange-300 border border-orange-500/20',
        variant === 'gray' && 'bg-gray-200 text-gray-600 dark:bg-white/10 dark:text-gray-300 border border-gray-200 dark:border-white/10',
        className
      )}
    >
      {children}
    </span>
  )
}
