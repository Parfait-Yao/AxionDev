import { cn } from '@/lib/utils'
import { type HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'glass' | 'solid' | 'bordered'
}

/**
 * Carte glassmorphism adaptée aux deux thèmes
 */
export function Card({ className, variant = 'glass', children, ...props }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl overflow-hidden transition-all duration-300',
        variant === 'glass' && [
          // Dark mode
          'bg-white/5 backdrop-blur-xl border border-white/10',
          'dark:bg-white/5 dark:border-white/10',
          // Light mode
          'light:bg-white/80 light:border-gray-200/80',
        ],
        variant === 'solid' && [
          'bg-white dark:bg-gray-900',
          'border border-gray-200 dark:border-gray-800',
          'shadow-lg dark:shadow-none',
        ],
        variant === 'bordered' && [
          'bg-transparent',
          'border-2 border-blue-500/30 dark:border-blue-400/20',
        ],
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
