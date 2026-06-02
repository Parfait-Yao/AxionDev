import { cn } from '@/lib/utils'
import { type ButtonHTMLAttributes, forwardRef } from 'react'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
}

/**
 * Composant Button réutilisable avec variantes et support thème
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          // Base
          'inline-flex items-center justify-center gap-2 rounded-xl font-semibold',
          'transition-all duration-200 focus:outline-none focus-visible:ring-2',
          'focus-visible:ring-blue-500 focus-visible:ring-offset-2',
          'focus-visible:ring-offset-white dark:focus-visible:ring-offset-gray-950',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          'active:scale-95',
          // Sizes
          size === 'sm' && 'px-4 py-2 text-sm min-h-[40px]',
          size === 'md' && 'px-6 py-3 text-base min-h-[48px]',
          size === 'lg' && 'px-8 py-4 text-lg min-h-[56px]',
          // Variants — mode sombre
          variant === 'primary' && [
            'bg-gradient-to-r from-blue-600 to-violet-600',
            'text-white shadow-lg shadow-blue-500/25',
            'hover:from-blue-500 hover:to-violet-500',
            'hover:shadow-xl hover:shadow-blue-500/40',
          ],
          variant === 'secondary' && [
            'bg-white/10 dark:bg-white/5 text-white',
            'border border-white/20 dark:border-white/10',
            'hover:bg-white/20 dark:hover:bg-white/10',
          ],
          variant === 'outline' && [
            'border-2 border-blue-500 text-blue-500',
            'hover:bg-blue-500 hover:text-white',
            'dark:border-blue-400 dark:text-blue-400',
            'dark:hover:bg-blue-500 dark:hover:text-white',
          ],
          variant === 'ghost' && [
            'text-gray-700 dark:text-gray-300',
            'hover:bg-gray-100 dark:hover:bg-white/5',
          ],
          className
        )}
        {...props}
      >
        {children}
      </button>
    )
  }
)

Button.displayName = 'Button'
